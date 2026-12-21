export default function menu(page: HTMLElement, signal: AbortSignal) {
    const toggle = page.querySelector<HTMLButtonElement>('#toggle-menu');
    const links = page.querySelector<HTMLElement>('#main-menu');
    if (!toggle || !links) return;

    const setOpen = (open: boolean) => {
        toggle.setAttribute('aria-expanded', String(open));
        links.classList.toggle('show', open);
    };
    toggle.addEventListener('click', () => setOpen(!links.classList.contains('show')));
    document.addEventListener('click', event => {
        if (!toggle.contains(event.target as Node)) setOpen(false);
    }, { signal });
    document.addEventListener('keydown', event => {
        if (event.key === 'Escape' && links.classList.contains('show')) {
            setOpen(false);
            toggle.focus();
        }
    }, { signal });
    matchMedia('(min-width:768px)').addEventListener('change', () => setOpen(false), { signal });
}
