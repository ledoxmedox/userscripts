// ==UserScript==
// @name         Force Enable Right Click, Selection and Copy
// @namespace    http://tampermonkey.net/
// @version      0.1
// @description  try to take over the world!
// @author       You
// @match        https://kusonime.com/*
// @match        https://www.uta-net.com/*
// @icon         https://www.google.com/s2/favicons?sz=64&domain=kusonime.com
// @grant        none
// @downloadURL  https://github.com/ledoxmedox/userscripts/raw/refs/heads/main/forcerightclick.user.js
// @updateURL    https://github.com/ledoxmedox/userscripts/raw/refs/heads/main/forcerightclick.user.js
// @run-at       document-start
// ==/UserScript==

(function() {
    'use strict';

    // 1. ALLOW ALL MOUSE AND CLIPSBOARD EVENTS
    const eventsToAllow = [
        'contextmenu', 'copy', 'cut', 'paste', 'selectstart',
        'mousedown', 'mouseup', 'beforecopy', 'beforecut', 'beforepaste', 'dragstart'
    ];

    const killEvent = (e) => {
        e.stopPropagation(); // Stops the website from "hearing" the event
        return true;
    };

    eventsToAllow.forEach(eventType => {
        // Use 'true' for the capture phase to get ahead of the website's own scripts
        document.addEventListener(eventType, killEvent, true);
    });

    // 2. BYPASS ALL KEYBOARD SHORTCUTS (Ctrl+C, Ctrl+V, Ctrl+A, Ctrl+P, etc.)
    document.addEventListener('keydown', (e) => {
        // If Ctrl (Windows/Linux) or Cmd (Mac) is held down
        if (e.ctrlKey || e.metaKey) {
            e.stopPropagation(); // The website never sees the shortcut, so it can't block it
        }
    }, true);

    document.addEventListener('keyup', (e) => {
        if (e.ctrlKey || e.metaKey) {
            e.stopPropagation();
        }
    }, true);

    // 3. FORCE CSS SELECTION (The "Unstick" logic)
    const style = document.createElement('style');
    style.innerHTML = `
        * {
            -webkit-user-select: text !important;
            -moz-user-select: text !important;
            -ms-user-select: text !important;
            user-select: text !important;
            -webkit-touch-callout: default !important;
        }
    `;

    // Ensure CSS is injected even if the page tries to block it
    const injectCSS = () => {
        if (document.head) {
            document.head.appendChild(style);
        } else {
            setTimeout(injectCSS, 10);
        }
    };
    injectCSS();

    // 4. CLEANUP INLINE BLOCKERS
    const clearAttributes = () => {
        const tags = [document, document.body, document.documentElement];
        const attrs = ['oncontextmenu', 'oncopy', 'oncut', 'onpaste', 'onselectstart', 'onkeydown', 'onmousedown'];

        tags.forEach(tag => {
            if (tag) {
                attrs.forEach(attr => tag.removeAttribute ? tag.removeAttribute(attr) : tag[attr] = null);
            }
        });
    };

    window.addEventListener('load', clearAttributes);
    setInterval(clearAttributes, 2000); // Repeat every 2 seconds for dynamic sites
})();
