/*!
*   Hugo Theme Stack
*
*   @author: Jimmy Cai
*   @website: https://jimmycai.com
*   @link: https://github.com/CaiJimmy/hugo-theme-stack
*/
import menu from './menu';
import createElement from './createElement';
import StackColorScheme from './colorScheme';
import { setupScrollspy } from './scrollspy';
import { setupSmoothAnchors } from './smoothAnchors';
import { setupPaginationJump } from './pagination';
import { setupCodeCopy } from './code-copy';

let Stack = {
    init: (page: HTMLElement) => {
        const controller = new AbortController();
        const { signal } = controller;
        page.addEventListener('site:leave', () => controller.abort(), { once: true });
        /**
         * Bind menu event
         */
        menu();

        const articleContent = document.querySelector('.article-content') as HTMLElement;
        if (articleContent) {
            setupSmoothAnchors();
            setupScrollspy(signal);
            setupCodeCopy();
        }

        setupPaginationJump();

        new StackColorScheme(document.getElementById('dark-mode-toggle')!, signal);
    }
}

const page = document.currentScript?.closest<HTMLElement>('#site-page');
const initialize = () => {
    if (page?.isConnected) Stack.init(page);
};

if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', initialize, { once: true });
} else {
    initialize();
}

declare global {
    interface Window {
        createElement: any;
        Stack: any;
        SiteNavigation?: { go(href: string): void };
    }
}

window.Stack = Stack;
window.createElement = createElement;
