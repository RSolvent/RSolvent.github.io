import { mountRadio } from './radio-hud.js';

(() => {
    'use strict';

    const shell = document.getElementById('site-music');
    if (shell?.querySelector('#music-player audio')) return;
    let radio;

    if (shell && window.APlayer) {
        const tracks = JSON.parse(document.getElementById('music-playlist').textContent);
        const player = new window.APlayer({
            container: document.getElementById('music-player'),
            audio: tracks,
            loop: 'none',
            listFolded: true,
            preload: 'auto',
            storageName: 'portfolio-music',
            theme: '#427ba2',
            volume: 0.5,
        });
        const audio = player.audio;
        player.container.append(audio);

        // Mark the player paused before APlayer resets the track at the end.
        audio.addEventListener('ended', () => {
            if (player.list.index === tracks.length - 1) player.pause();
        }, { capture: true });

        radio = mountRadio(shell, player);
        shell.hidden = false;

        const autoplayRetry = new AbortController();
        const finishAutoplay = () => autoplayRetry.abort();
        audio.addEventListener('play', finishAutoplay, { once: true });
        audio.addEventListener('error', finishAutoplay, { once: true });

        function startMusic() {
            audio.play().catch(error => {
                if (error.name !== 'NotAllowedError' || autoplayRetry.signal.aborted) return;

                // A restricted browser can start playback on the first real gesture.
                const options = { capture: true, signal: autoplayRetry.signal };
                document.addEventListener('pointerdown', retryAfterInteraction, options);
                document.addEventListener('pointerup', retryAfterInteraction, options);
                document.addEventListener('click', retryAfterInteraction, options);
                document.addEventListener('keydown', retryAfterInteraction, options);
            });
        }

        function retryAfterInteraction(event) {
            if (!event.isTrusted || !audio.paused || event.metaKey || event.ctrlKey ||
                event.altKey || event.shiftKey) return;
            if (event.type === 'pointerdown' && (event.pointerType !== 'mouse' || event.button !== 0)) return;
            if (event.type === 'pointerup' && (event.pointerType === 'mouse' || !event.isPrimary)) return;
            if (event.type === 'keydown' && (event.repeat || !['Enter', ' '].includes(event.key))) return;
            // HUD controls handle their own input, including a direct click on Play.
            if (event.target instanceof Node && shell.contains(event.target)) return;
            radio.activate();
            startMusic();
        }

        startMusic();
    }

    if (!window.Pjax || !document.getElementById('site-page')) return;

    const pageMetadata = [
        'meta[name="description"]', 'meta[name="keywords"]', 'meta[property^="og:"]',
        'meta[name^="twitter:"]', 'link[rel="canonical"]', 'link[rel="alternate"]',
    ].join(', ');

    const navigation = new window.Pjax({
        defaultTrigger: false,
        selectors: ['title', '#page-style', '#site-page'],
        switches: {
            '#page-style': (current, next) => {
                if (current.getAttribute('href') === next.getAttribute('href')) return;
                return new Promise(resolve => {
                    next.addEventListener('load', resolve, { once: true });
                    next.addEventListener('error', resolve, { once: true });
                    current.replaceWith(next);
                });
            },
            '#site-page': (current, next) => {
                const nextDocument = next.ownerDocument;
                document.documentElement.lang = nextDocument.documentElement.lang;
                document.documentElement.dir = nextDocument.documentElement.dir || 'ltr';
                document.body.className = nextDocument.body.className;
                document.head.querySelectorAll(pageMetadata).forEach(node => node.remove());
                document.head.append(...nextDocument.head.querySelectorAll(pageMetadata));
                current.dispatchEvent(new Event('site:leave'));
                current.replaceWith(next);
                radio?.localize();
            },
        },
        hooks: {
            response: response => {
                // Hugo includes a usable HTML 404 page with the same layout.
                if (!response.ok && response.status !== 404) throw new Error('Unable to load page');
            },
        },
    });
    const navigate = href => navigation.load(new URL(href, location.href).href).catch(() => {});
    window.SiteNavigation = { go: navigate };

    document.addEventListener('click', event => {
        if (event.defaultPrevented || event.button !== 0 || event.metaKey || event.ctrlKey ||
            event.shiftKey || event.altKey || !(event.target instanceof Element)) return;
        const link = event.target.closest('#site-page a[href]');
        if (!link || link.hasAttribute('download') || (link.target && link.target !== '_self')) return;

        const url = new URL(link.href, location.href);
        if (url.origin !== location.origin || !/^https?:$/.test(url.protocol)) return;
        if (url.hash && url.pathname === location.pathname && url.search === location.search) return;
        if (!/\/$|\.html?$/i.test(url.pathname) && /\.[^/]+$/.test(url.pathname)) return;

        event.preventDefault();
        if (url.href !== location.href) navigate(url.href);
    });

    document.addEventListener('submit', event => {
        const form = event.target;
        if (event.defaultPrevented || !(form instanceof HTMLFormElement) ||
            !form.matches('#site-page form.search-form') || form.method.toLowerCase() !== 'get') return;
        const target = new URL(form.action, location.href);
        if (target.origin !== location.origin) return;
        for (const [key, value] of new FormData(form)) {
            if (typeof value === 'string' && value.trim()) target.searchParams.set(key, value.trim());
        }
        event.preventDefault();
        if (target.href !== location.href) navigate(target.href);
    });
})();
