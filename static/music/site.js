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

        // Only the first real page gesture may start the track. HUD controls own
        // their input so that pressing Play cannot immediately trigger Pause.
        if (!radio.wasPaused()) {
            const firstGesture = new AbortController();
            const options = { capture: true, signal: firstGesture.signal };
            const remove = () => firstGesture.abort();
            const start = event => {
                if (!event.isTrusted || event.ctrlKey || event.metaKey || event.altKey ||
                    event.repeat || shell.contains(event.target)) return;
                if (event.type === 'keydown' && ['Tab', 'Shift', 'Escape', 'Alt', 'Control', 'Meta'].includes(event.key)) return;
                if (audio.paused) radio.start();
            };
            document.addEventListener('click', start, options);
            document.addEventListener('keydown', start, options);
            audio.addEventListener('play', remove, { once: true });
            audio.addEventListener('error', remove, { once: true });
        }
    }

    if (!window.Pjax || !document.getElementById('site-page')) return;

    const pageMetadata = [
        'meta[name="description"]', 'meta[name="keywords"]', 'meta[property^="og:"]',
        'meta[property^="article:"]',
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
