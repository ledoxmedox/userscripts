// ==UserScript==
// @name         Get rid of rounded borders on youtube
// @version      0.1
// @description  Get rid of rounded borders on youtube
// @author       ledoxmedox
// @match        *://www.youtube.com/*
// @run-at       document-start
// @grant        GM_addStyle
// @icon         https://www.google.com/s2/favicons?domain=youtube.com
// @downloadURL  https://github.com/ledoxmedox/userscripts/raw/refs/heads/main/noroundedbordersyoutube.user.js
// @updateURL    https://github.com/ledoxmedox/userscripts/raw/refs/heads/main/noroundedbordersyoutube.user.js
// ==/UserScript==

(function() {
    'use strict';
    GM_addStyle(`* { border-radius: 0px !important; }`);
})();
