// Frequencies are integer tenths of a MHz so the lock and 0.6 MHz boundary are exact.
export const STATION = 1220;

export function radioFor(audio, onSignalChange) {
    const existing = window.__rsolventRadioAudio;
    if (existing?.audio === audio) return existing;
    const radio = new RadioAudio(audio, onSignalChange);
    window.__rsolventRadioAudio = radio;
    return radio;
}

class RadioAudio {
    constructor(audio, onSignalChange) {
        this.audio = audio;
        this.onSignalChange = onSignalChange;
        this.frequency = STATION;
        for (const event of ['playing', 'waiting', 'seeking', 'seeked', 'pause', 'ended',
                             'emptied', 'error', 'volumechange']) {
            audio.addEventListener(event, () => this.mix());
        }
    }

    // Start only on a user gesture and keep the graph across PJAX navigation.
    activate() {
        if (this.nativeOnly) return;
        if (this.context) {
            if (this.context.state === 'suspended' || this.context.state === 'interrupted') {
                this.context.resume().catch(() => {});
            }
            return;
        }
        this.connect();
    }

    async connect() {
        try {
            const Context = window.AudioContext || window.webkitAudioContext;
            const url = new URL(this.audio.currentSrc || this.audio.src, location.href);
            if (!Context || !/^https?:$/.test(url.protocol) || url.origin !== location.origin) {
                this.nativeOnly = true;
                return;
            }

            // Resume during the gesture. Never bind a suspended context or an opaque
            // resource: a MediaElementSource cannot be detached from its element.
            const ctx = this.context = new Context();
            const [response] = await Promise.all([
                fetch(url, { method: 'HEAD', mode: 'same-origin', redirect: 'error' }),
                ctx.resume(),
            ]);
            if (!response.ok || ctx.state !== 'running') throw new Error('Audio route unavailable');

            this.buildNodes(ctx);
            this.source = ctx.createMediaElementSource(this.audio);
            this.source.connect(this.dryGain);
            this.source.connect(this.highpass);
            this.source.connect(this.analyser);
            this.mix();
            ctx.addEventListener('statechange', () => {
                this.mix();
                this.onSignalChange();
            });
        } catch {
            this.nativeOnly = true;
            this.analyser = null;
            if (this.source) {
                // If a branch failed *after* binding, keep the same live source audible.
                this.noise.stop();
                this.source.disconnect();
                this.source.connect(this.context.destination);
            } else {
                this.context?.close().catch(() => {});
            }
        }
        this.onSignalChange();
    }

    buildNodes(ctx) {
        const gain = value => {
            const node = ctx.createGain();
            node.gain.value = value;
            return node;
        };
        const filter = (type, frequency, q) => {
            const node = ctx.createBiquadFilter();
            node.type = type;
            node.frequency.value = frequency;
            if (q !== undefined) node.Q.value = q;
            return node;
        };

        this.dryGain = gain(1);
        this.dryGain.connect(ctx.destination);
        this.wetGain = gain(0);
        this.highpass = filter('highpass', 350);
        this.lowpass = filter('lowpass', 2600);
        this.bandpass = filter('bandpass', 1150, 1.4);
        this.highpass.connect(this.lowpass).connect(this.bandpass)
            .connect(this.wetGain).connect(ctx.destination);

        const buffer = ctx.createBuffer(1, ctx.sampleRate * 2, ctx.sampleRate);
        const samples = buffer.getChannelData(0);
        for (let i = 0; i < samples.length; i++) samples[i] = Math.random() * 2 - 1;
        this.noise = ctx.createBufferSource();
        this.noise.buffer = buffer;
        this.noise.loop = true;
        // Synthetic noise doesn't inherit the media element's volume.
        this.noiseVolume = gain(this.audio.volume);
        this.noiseGain = gain(0);
        this.noise.connect(this.noiseVolume).connect(filter('bandpass', 1600, 0.8))
            .connect(this.noiseGain).connect(ctx.destination);
        this.noise.start();

        this.analyser = ctx.createAnalyser();
        this.analyser.fftSize = 2048;
        this.analyser.smoothingTimeConstant = 0.74;
        this.spectrum = new Uint8Array(this.analyser.frequencyBinCount);
        this.bins = [60, 135, 230, 380, 610, 970, 1600, 2700]
            .map(hz => Math.round(hz * this.analyser.fftSize / ctx.sampleRate));
    }

    mix() {
        if (!this.source || this.nativeOnly) return;
        const { audio, context } = this;
        const delta = Math.abs(this.frequency - STATION);
        const near = Math.min(1, delta / 6);
        const far = 1 - Math.exp(-Math.max(0, delta - 6) / 13);
        const silent = audio.paused || audio.ended || audio.muted || !audio.volume ||
            audio.seeking || audio.readyState < audio.HAVE_FUTURE_DATA || audio.error ||
            context.state !== 'running';
        const now = context.currentTime;
        this.dryGain.gain.setTargetAtTime(1 - near, now, 0.04);
        this.wetGain.gain.setTargetAtTime(0.85 * near - 0.64 * far, now, 0.04);
        this.noiseVolume.gain.setTargetAtTime(audio.volume, now, 0.04);
        this.noiseGain.gain.setTargetAtTime(silent ? 0 : 0.03 * near + 0.007 * far, now, 0.04);
    }

    // One FFT per frame, with wider bands toward the upper midrange.
    readLevels(bars) {
        this.analyser.getByteFrequencyData(this.spectrum);
        const strength = 1 / (1 + Math.abs(this.frequency - STATION) / 14);
        bars.forEach((bar, i) => {
            const start = this.bins[i];
            const end = this.bins[i + 1];
            let sum = 0;
            for (let j = start; j < end; j++) sum += this.spectrum[j];
            const level = sum / (255 * Math.max(1, end - start));
            bar.style.height = (5 + 11 * Math.pow(level, 1.25) * strength).toFixed(1) + 'px';
        });
    }
}
