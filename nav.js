/* ZKNOX shared navigation and footer — single source of truth for every page.
 *
 * Usage on any page (including the tool repos served from this origin):
 *     <nav data-zknox-nav></nav>
 *     <footer data-zknox-footer></footer>
 *     <script src="/nav.js" defer></script>
 *
 * All hrefs are root-relative so they resolve identically from the site root
 * and from a subdirectory. This means pages must be served over HTTP, not
 * opened as file://.
 *
 * This file also injects the mobile nav CSS, so the phone behaviour is defined
 * once here rather than duplicated into each repo's stylesheet.
 */
(function () {
    'use strict';

    var MOBILE = '(max-width: 900px)';

    var LINKS = [
        { label: 'Services', href: '/services.html' },
        {
            label: 'Demo', href: '/demo.html', items: [
                { label: 'ZKNOX hardware apps', href: '/sideloader.html' },
                { label: 'Rust Railgun wallet', href: 'https://railgun-hardware.netlify.app/', external: true },
                { label: 'PQ 4337 wallet', href: 'https://pq4337.netlify.app/', external: true },
                { label: 'ZKNOX bunker', href: '/bunker.html' }
            ]
        },
        { label: 'Blog', href: 'https://zknox.eth.limo/', external: true },
        { label: 'Media', href: '/media.html' },
        { label: 'Team', href: '/team.html' }
    ];

    var X_PATH = 'M18.244 2.25h3.308l-7.227 8.26 8.502 11.24H16.17l-5.214-6.817L4.99 21.75H1.68l7.73-8.835L1.254 2.25H8.08l4.713 6.231zm-1.161 17.52h1.833L7.084 4.126H5.117z';
    var GH_PATH = 'M12 0c-6.626 0-12 5.373-12 12 0 5.302 3.438 9.8 8.207 11.387.599.111.793-.261.793-.577v-2.234c-3.338.726-4.033-1.416-4.033-1.416-.546-1.387-1.333-1.756-1.333-1.756-1.089-.745.083-.729.083-.729 1.205.084 1.839 1.237 1.839 1.237 1.07 1.834 2.807 1.304 3.492.997.107-.775.418-1.305.762-1.604-2.665-.305-5.467-1.334-5.467-5.931 0-1.311.469-2.381 1.236-3.221-.124-.303-.535-1.524.117-3.176 0 0 1.008-.322 3.301 1.23.957-.266 1.983-.399 3.003-.404 1.02.005 2.047.138 3.006.404 2.291-1.552 3.297-1.23 3.297-1.23.653 1.653.242 2.874.118 3.176.77.84 1.235 1.911 1.235 3.221 0 4.609-2.807 5.624-5.479 5.921.43.372.823 1.102.823 2.222v3.293c0 .319.192.694.801.576 4.765-1.589 8.199-6.086 8.199-11.386 0-6.627-5.373-12-12-12z';

    /* Mobile nav CSS. Injected at the end of <head> so it lands after each
       page's own stylesheet and wins on equal specificity — this is what lets
       the website and both tool repos share one mobile behaviour. */
    var CSS = [
        /* Page must not scroll behind an open menu, or the swipe goes to the
           page instead of the menu. */
        'body.nav-open { overflow: hidden; }',
        '.nav-backdrop { display: none; }',
        '@media ' + MOBILE + ' {',
        /* Drawer: slides in from the right edge, over a dimmed page. It stays
           display:flex so the slide can animate; visibility keeps the closed
           drawer's links out of the tab order. */
        '  .nav-links {',
        '    display: flex;',
        '    position: fixed;',
        '    top: 70px; right: 0; bottom: 0;',
        '    width: min(320px, 85vw);',
        '    overflow-y: auto;',
        '    overscroll-behavior: contain;',
        '    -webkit-overflow-scrolling: touch;',
        '    background: #000;',
        '    flex-direction: column;',
        '    align-items: stretch;',
        '    gap: 0;',
        '    padding: 0.5rem 0 1.5rem;',
        '    border-left: 1px solid rgba(255, 255, 255, 0.1);',
        '    z-index: 2;',
        '    transform: translateX(100%);',
        '    visibility: hidden;',
        '    transition: transform 0.28s cubic-bezier(0.2, 0.8, 0.2, 1), visibility 0s linear 0.28s;',
        '  }',
        '  .nav-links.active {',
        '    transform: none;',
        '    visibility: visible;',
        '    transition: transform 0.28s cubic-bezier(0.2, 0.8, 0.2, 1);',
        '  }',
        '  .nav-backdrop {',
        '    display: block;',
        '    position: fixed;',
        '    top: 70px; left: 0; right: 0; bottom: 0;',
        '    background: rgba(0, 0, 0, 0.55);',
        '    z-index: 1;',
        '    opacity: 0;',
        '    visibility: hidden;',
        '    transition: opacity 0.28s ease, visibility 0s linear 0.28s;',
        '  }',
        '  .nav-links.active ~ .nav-backdrop {',
        '    opacity: 1;',
        '    visibility: visible;',
        '    transition: opacity 0.28s ease;',
        '  }',
        /* The three bars turn into a cross while the drawer is open. */
        '  .mobile-menu-btn span { transition: transform 0.25s ease, opacity 0.2s ease; }',
        '  .mobile-menu-btn[aria-expanded="true"] span:nth-child(1) { transform: translateY(7px) rotate(45deg); }',
        '  .mobile-menu-btn[aria-expanded="true"] span:nth-child(2) { opacity: 0; }',
        '  .mobile-menu-btn[aria-expanded="true"] span:nth-child(3) { transform: translateY(-7px) rotate(-45deg); }',
        '  .nav-link { width: 100%; padding: 0.85rem 1.25rem; border-radius: 0; }',
        '  .nav-link.active { box-shadow: inset 3px 0 0 #d08cf2; }',
        '  .nav-icon { width: 100%; justify-content: flex-start; padding: 0.85rem 1.25rem; }',
        /* Sections are short, so their children are always listed under the
           header, which links to the section page like any other entry. */
        '  .dropdown-menu {',
        '    display: block;',
        '    position: static;',
        '    opacity: 1; visibility: visible; transform: none;',
        '    background: transparent; border: none; box-shadow: none;',
        '    min-width: 0; padding: 0 0 0.5rem;',
        '  }',
        '  .nav-dropdown > .nav-link::after { display: none; }',
        '  .dropdown-item { padding: 0.6rem 1.25rem 0.6rem 2.25rem; }',
        '  .mobile-menu-btn { display: flex; }',
        '}',
        '@media (prefers-reduced-motion: reduce) {',
        '  .nav-links, .nav-backdrop, .mobile-menu-btn span { transition: none !important; }',
        '}'
    ].join('\n');

    function injectCss() {
        if (document.getElementById('zknox-nav-css')) return;
        var el = document.createElement('style');
        el.id = 'zknox-nav-css';
        el.textContent = CSS;
        document.head.appendChild(el);
    }

    /* Current page as a root-relative path, with /index.html normalised to /. */
    function currentPath() {
        var p = window.location.pathname;
        return p === '' || p === '/index.html' ? '/' : p;
    }

    function esc(s) {
        return String(s).replace(/&/g, '&amp;').replace(/</g, '&lt;')
            .replace(/>/g, '&gt;').replace(/"/g, '&quot;');
    }

    function iconLink(path, cls, href, title, text) {
        return '<a href="' + href + '" class="' + cls + '" target="_blank" rel="noopener"' +
            (title ? ' title="' + esc(title) + '"' + (text ? '' : ' aria-label="' + esc(title) + '"') : '') + '>' +
            '<svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d="' + path + '"/></svg>' +
            (text || '') + '</a>';
    }

    function render() {
        var here = currentPath();
        var html = '<div class="nav-container">' +
            '<a href="/" class="logo"><img src="/zknox-logo.png" alt="ZKNOX"></a>' +
            '<div class="nav-links">';

        LINKS.forEach(function (link) {
            /* A top-level entry is "active" when it is the current page, or when
               one of its dropdown children is. */
            var active = link.href === here ||
                (link.prefix && here.indexOf(link.prefix) === 0) ||
                (link.items || []).some(function (i) { return i.href.split('#')[0] === here; });
            var cls = 'nav-link' + (active ? ' active' : '');

            if (!link.items) {
                html += '<a href="' + link.href + '" class="' + cls + '"' +
                    (link.external ? ' target="_blank" rel="noopener noreferrer"' : '') + '>' + esc(link.label) + '</a>';
                return;
            }
            html += '<div class="nav-dropdown">' +
                '<a href="' + link.href + '" class="' + cls + '">' + esc(link.label) + '</a>' +
                '<div class="dropdown-menu">';
            link.items.forEach(function (item) {
                html += '<a href="' + item.href + '" class="dropdown-item"' +
                    (item.external ? ' target="_blank" rel="noopener noreferrer"' : '') + '>' + esc(item.label) + '</a>';
            });
            html += '</div></div>';
        });

        html += iconLink(X_PATH, 'nav-link nav-icon', 'https://x.com/zknoxHQ', 'ZKNOX on X') +
            iconLink(GH_PATH, 'nav-link nav-icon', 'https://github.com/ZKNoxHQ', 'ZKNOX on GitHub') +
            '</div>' +
            '<button class="mobile-menu-btn" aria-label="Menu" aria-expanded="false">' +
            '<span></span><span></span><span></span></button>' +
            '<div class="nav-backdrop" aria-hidden="true"></div>' +
            '</div>';
        return html;
    }

    /* Footer: the ZKNOX mark, the X and GitHub logos, and the copyright. */
    function renderFooter() {
        return '<div class="footer-container">' +
            '<a href="/" class="footer-mark" aria-label="ZKNOX home">' +
            '<img src="/zknox-mark.svg" alt="" width="38" height="38"></a>' +
            '<div class="footer-icons">' +
            iconLink(X_PATH, 'footer-icon', 'https://x.com/zknoxHQ', 'ZKNOX on X') +
            iconLink(GH_PATH, 'footer-icon', 'https://github.com/ZKNoxHQ', 'ZKNOX on GitHub') +
            '</div>' +
            '<p class="footer-copy">© ' + new Date().getFullYear() + ' ZKNOX. All rights reserved.</p>' +
            '</div>';
    }

    function mount() {
        injectCss();

        Array.prototype.forEach.call(document.querySelectorAll('footer[data-zknox-footer]'), function (host) {
            host.innerHTML = renderFooter();
        });

        Array.prototype.forEach.call(document.querySelectorAll('nav[data-zknox-nav]'), function (host) {
            host.innerHTML = render();

            var btn = host.querySelector('.mobile-menu-btn');
            var links = host.querySelector('.nav-links');
            function setOpen(open) {
                links.classList.toggle('active', open);
                btn.setAttribute('aria-expanded', open ? 'true' : 'false');
                document.body.classList.toggle('nav-open', open);
            }

            btn.addEventListener('click', function () {
                setOpen(!links.classList.contains('active'));
            });

            /* Tapping the dimmed page or pressing Escape closes the drawer. */
            host.querySelector('.nav-backdrop').addEventListener('click', function () {
                setOpen(false);
            });
            document.addEventListener('keydown', function (e) {
                if (e.key === 'Escape' && links.classList.contains('active')) {
                    setOpen(false);
                    btn.focus();
                }
            });

            links.addEventListener('click', function (e) {
                if (!e.target.closest('a')) return;
                /* Any navigation closes the menu, so #anchor targets are
                   not left hidden behind it. */
                setOpen(false);
            });

            /* Leaving mobile width must not strand the body in a locked state. */
            window.matchMedia(MOBILE).addEventListener('change', function (e) {
                if (!e.matches) setOpen(false);
            });
        });
    }

    if (document.readyState === 'loading') {
        document.addEventListener('DOMContentLoaded', mount);
    } else {
        mount();
    }
})();
