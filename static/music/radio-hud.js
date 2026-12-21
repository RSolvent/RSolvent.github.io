import { radioFor, STATION } from './radio-audio.js';

// 按秒数从小到大填写。插入一条 text 为空的记录，即可结束上一句。
const LYRICS = [
    { time: 0, text: "" },
];

const clock = seconds => [Math.floor(seconds / 60), Math.floor(seconds % 60)]
    .map(n => String(n).padStart(2, '0')).join(':');

export function mountRadio(shell, player) {
    const audio = player.audio;
    const get = id => shell.querySelector('#radio-' + id);
    const panel = get('panel');
    const dock = get('dock');
    const title = get('title');
    const tuner = get('tuner');
    const frequency = get('frequency');
    const play = get('play');
    const mute = get('mute');
    const volume = get('volume');
    const seek = get('seek');
    const time = get('time');
    const ring = get('ring');
    const lyrics = get('lyrics');
    const bars = shell.querySelectorAll('.radio-wave i');
    const mobile = matchMedia('(max-width: 639.98px)');
    const reduced = matchMedia('(prefers-reduced-motion: reduce)');
    const radio = radioFor(audio, syncWave);
    const pauseKey = 'rsolvent.radio.paused';
    const wasPaused = () => {
        try { return sessionStorage.getItem(pauseKey) === '1'; }
        catch { return false; }
    };
    function rememberPause(paused) {
        try {
            if (paused) sessionStorage.setItem(pauseKey, '1');
            else sessionStorage.removeItem(pauseKey);
        } catch { /* Storage can be unavailable in private browsing. */ }
    }

    let firstPlay = true;
    let fadeFrame;
    let fadeTarget = null;
    const muted = () => audio.muted || (fadeTarget ?? audio.volume) === 0;

    // Don't write intermediate gain values to APlayer's saved volume.
    function finishFade() {
        cancelAnimationFrame(fadeFrame);
        if (fadeTarget !== null) audio.volume = fadeTarget;
        fadeTarget = null;
    }
    function start() {
        if (!audio.paused) return;
        if (firstPlay && fadeTarget === null && !muted()) {
            fadeTarget = audio.volume;
            audio.volume = 0;
        }
        radio.activate();
        player.play();
    }
    audio.addEventListener('playing', () => {
        if (!firstPlay) return;
        firstPlay = false;
        rememberPause(false);
        if (fadeTarget === null) return;
        const began = performance.now();
        function fade(now) {
            if (audio.paused || now >= began + 1200) return finishFade();
            const fraction = Math.max(0, (now - began) / 1200);
            audio.volume = fadeTarget * (1 - Math.cos(Math.PI * fraction)) / 2;
            fadeFrame = requestAnimationFrame(fade);
        }
        fadeFrame = requestAnimationFrame(fade);
    });
    audio.addEventListener('pause', finishFade);
    audio.addEventListener('error', finishFade);

    let expanded = false;
    let pinned = false;
    let hoverTimer;
    let frame;
    let lyricTimer;
    let currentLine = '';
    let savedVolume = audio.volume || 0.5;

    function localize() {
        const zh = document.documentElement.lang === 'zh';
        const label = (element, cn, en) => element.setAttribute('aria-label', zh ? cn : en);
        label(shell, '音乐播放器', 'Music player');
        label(play, audio.paused ? '播放' : '暂停', audio.paused ? 'Play' : 'Pause');
        label(mute, muted() ? '取消静音' : '静音', muted() ? 'Unmute' : 'Mute');
        label(volume, '音量', 'Volume');
        label(seek, '播放进度', 'Playback progress');
        label(dock, expanded ? '收起播放器' : '展开播放器', expanded ? 'Close player' : 'Open player');
        const song = title.firstElementChild.textContent;
        const canPin = expanded && !pinned && !mobile.matches;
        label(title, song + (canPin ? '，固定展开' : expanded ? '，收起' : '，展开'),
            song + (canPin ? ', pin controls' : expanded ? ', collapse' : ', expand'));
    }

    function expand(open) {
        clearTimeout(hoverTimer);
        expanded = open;
        shell.classList.toggle('is-open', open);
        panel.inert = mobile.matches && !open;
        get('details').inert = !open;
        dock.setAttribute('aria-expanded', open);
        title.setAttribute('aria-expanded', open);
        localize();
        syncWave();
    }

    function collapse() {
        pinned = false;
        expand(false);
    }

    shell.addEventListener('pointerover', event => {
        if (mobile.matches || event.pointerType !== 'mouse' || expanded) return;
        clearTimeout(hoverTimer);
        // Don't move Play or the wheel target out from under a stationary pointer.
        if (event.target.closest('#radio-tuner, #radio-play')) return;
        hoverTimer = setTimeout(() => expand(true), 230);
    });
    shell.addEventListener('pointerleave', () => {
        clearTimeout(hoverTimer);
        if (!pinned && !mobile.matches && !panel.querySelector(':focus-visible')) collapse();
    });
    title.addEventListener('click', () => {
        if (mobile.matches || pinned) {
            if (mobile.matches) dock.focus();
            collapse();
        } else {
            pinned = true;
            expand(true);
        }
    });
    dock.addEventListener('click', () => expand(!expanded));
    document.addEventListener('pointerdown', event => {
        if (expanded && !pinned && !shell.contains(event.target)) collapse();
    });
    shell.addEventListener('focusout', event => {
        if (expanded && !pinned && !shell.contains(event.relatedTarget) && !shell.matches(':hover')) collapse();
    });
    shell.addEventListener('keydown', event => {
        if (event.key !== 'Escape' || !expanded) return;
        (mobile.matches ? dock : title).focus();
        collapse();
    });
    mobile.addEventListener('change', collapse);

    function drawWave() {
        radio.readLevels(bars);
        frame = requestAnimationFrame(drawWave);
    }

    function syncWave() {
        cancelAnimationFrame(frame);
        const animate = !audio.paused && !muted() && !document.hidden && !reduced.matches &&
            (!mobile.matches || expanded);
        const live = animate && radio.analyser && radio.context.state === 'running';
        shell.classList.toggle('has-fallback-wave', animate && !live);
        if (live) drawWave();
        else bars.forEach(bar => bar.style.removeProperty('height'));
    }
    reduced.addEventListener('change', syncWave);
    document.addEventListener('visibilitychange', syncWave);

    function tune(value) {
        radio.frequency = Math.max(1180, Math.min(1370, value));
        frequency.textContent = (radio.frequency / 10).toFixed(1);
        shell.classList.toggle('is-detuned', radio.frequency !== STATION);
        if (!audio.paused) radio.activate();
        radio.mix();
    }
    tuner.addEventListener('wheel', event => {
        if (!event.deltaY || event.ctrlKey) return;
        event.preventDefault();
        tune(radio.frequency - Math.sign(event.deltaY));
    }, { passive: false });
    tuner.addEventListener('keydown', event => {
        const steps = { ArrowUp: 1, ArrowRight: 1, ArrowDown: -1, ArrowLeft: -1 };
        if (!Object.hasOwn(steps, event.key)) return;
        event.preventDefault();
        tune(radio.frequency + steps[event.key]);
    });
    tuner.addEventListener('click', () => {
        tune(STATION);
        if (!reduced.matches) tuner.animate([
            { textShadow: '0 0 9px currentColor', color: '#fff' },
            { textShadow: '0 0 0 transparent' },
        ], { duration: 420, easing: 'ease-out' });
    });

    function updateLyric(now) {
        let line = '';
        for (const cue of LYRICS) {
            if (cue.time > now) break;
            line = cue.text;
        }
        if (line === currentLine) return;
        currentLine = line;
        clearTimeout(lyricTimer);
        const show = () => {
            lyrics.textContent = line;
            lyrics.classList.toggle('has-line', !!line);
        };
        if (lyrics.textContent && !reduced.matches && !audio.paused) {
            lyrics.classList.remove('has-line');
            lyricTimer = setTimeout(show, 500);
        } else {
            show();
        }
    }

    function updateTime() {
        const duration = Number.isFinite(audio.duration) ? audio.duration : 0;
        const now = audio.currentTime;
        const percent = duration ? 100 * now / duration : 0;
        seek.disabled = !duration;
        seek.max = duration || 1;
        seek.value = now;
        seek.style.setProperty('--fill', percent + '%');
        ring.setAttribute('stroke-dashoffset', 100 - percent);
        const stamp = clock(now) + ' / ' + clock(duration);
        if (time.textContent !== stamp) {
            time.textContent = stamp;
            seek.setAttribute('aria-valuetext', stamp);
        }
        updateLyric(now);
    }
    seek.addEventListener('input', () => {
        player.seek(seek.valueAsNumber);
        updateTime();
    });
    seek.addEventListener('keydown', event => {
        const steps = { ArrowRight: 5, ArrowUp: 5, ArrowLeft: -5, ArrowDown: -5 };
        if (!Object.hasOwn(steps, event.key)) return;
        event.preventDefault();
        player.seek(audio.currentTime + steps[event.key]);
        updateTime();
    });
    for (const event of ['loadedmetadata', 'durationchange', 'timeupdate', 'seeked', 'emptied']) {
        audio.addEventListener(event, updateTime);
    }

    function updateState(event) {
        // The slider shows the target, so fade frames need no HUD or FFT restart.
        if (event?.type === 'volumechange' && fadeTarget !== null &&
            shell.classList.contains('is-muted') === muted()) return;
        const target = fadeTarget ?? audio.volume;
        if (target > 0) savedVolume = target;
        volume.value = muted() ? 0 : target;
        const percent = Math.round(volume.valueAsNumber * 100) + '%';
        volume.style.setProperty('--fill', percent);
        volume.setAttribute('aria-valuetext', percent);
        shell.classList.toggle('is-playing', !audio.paused);
        shell.classList.toggle('is-muted', muted());
        localize();
        syncWave();
    }
    volume.addEventListener('input', () => {
        finishFade();
        player.volume(volume.valueAsNumber);
    });
    mute.addEventListener('click', () => {
        finishFade();
        if (muted()) player.volume(savedVolume);
        else audio.muted = true;
    });
    play.addEventListener('click', () => {
        if (audio.paused) {
            rememberPause(false);
            start();
        } else {
            rememberPause(true);
            player.pause();
            radio.mix();
        }
    });
    // A suspended context can recover on the next interaction.
    document.addEventListener('click', event => {
        if (event.isTrusted && !audio.paused) radio.activate();
    });
    for (const event of ['play', 'pause', 'ended', 'volumechange']) {
        audio.addEventListener(event, updateState);
    }
    collapse();
    updateTime();
    updateState();
    return { localize, start, wasPaused };
}
