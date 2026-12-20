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
    const muted = () => audio.muted || audio.volume === 0;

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

    function updateState() {
        if (audio.volume > 0) savedVolume = audio.volume;
        volume.value = muted() ? 0 : audio.volume;
        const percent = Math.round(volume.valueAsNumber * 100) + '%';
        volume.style.setProperty('--fill', percent);
        volume.setAttribute('aria-valuetext', percent);
        shell.classList.toggle('is-playing', !audio.paused);
        shell.classList.toggle('is-muted', muted());
        localize();
        syncWave();
    }
    volume.addEventListener('input', () => player.volume(volume.valueAsNumber));
    mute.addEventListener('click', () => {
        if (muted()) player.volume(savedVolume);
        else audio.muted = true;
    });
    play.addEventListener('click', () => {
        if (audio.paused) {
            radio.activate();
            player.play();
        } else {
            player.pause();
            radio.mix();
        }
    });
    // Autoplay can already be audible before a Web Audio gesture is available.
    document.addEventListener('click', event => {
        if (event.isTrusted && !audio.paused) radio.activate();
    });
    for (const event of ['play', 'pause', 'ended', 'volumechange']) {
        audio.addEventListener(event, updateState);
    }
    collapse();
    updateTime();
    updateState();
    return { localize, activate: () => radio.activate() };
}
