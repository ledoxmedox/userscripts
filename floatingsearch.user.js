// ==UserScript==
// @name         Floating Search Button
// @version      0.2
// @description  buh
// @author       ledoxmedox
// @match        *://*.imdb.com/*
// @match        *://*.myanimelist.net/*
// @match        *://*.nyaa.si/*
// @icon         https://www.google.com/s2/favicons?sz=64&domain=bing.com
// @grant        GM_addStyle
// @grant        GM_openInTab
// @downloadURL  https://github.com/ledoxmedox/floatingsearch/raw/refs/heads/main/floatingsearch.user.js
// @updateURL    https://github.com/ledoxmedox/floatingsearch/raw/refs/heads/main/floatingsearch.user.js
// ==/UserScript==

(function() {
    'use strict';

    GM_addStyle(`
        #floatingButtonContainer {
            position: fixed;
            bottom: 20px;
            right: 20px;
            z-index: 1000;
        }

        .floatingSearchButton {
            background-color: #181818;
            border: 1px solid silver;
            color: white;
            cursor: pointer;
            display: block;
            font-family: Arial, Helvetica, sans-serif;
            font-size: 13px;
            height: 30px;
            margin-top: 0px;
            width: 120px;
        }

        .floatingSearchButton:hover {
            background-color: #121212;
        }
    `);

    const container = document.createElement('div');
    container.id = 'floatingButtonContainer';
    document.body.appendChild(container);

    const buttonsConfigMap = {
        'www.imdb.com': [
            { id: 'floatingSearchButton1', text: 'YTS', searchUrl: 'https://yts.mx/browse-movies/' },
            { id: 'floatingSearchButton2', text: '1337X', searchUrl: 'https://1377x.to/search/' },
            { id: 'floatingSearchButton3', text: 'YouTube', searchUrl: 'https://www.youtube.com/results?search_query=' },
        ],
        'myanimelist.net': [
            { id: 'floatingSearchButton1', text: 'Kusonime', searchUrl: 'https://kusonime.com/?s=' },
            { id: 'floatingSearchButton2', text: 'Nyaa', searchUrl: 'https://nyaa.si/?f=0&c=0_0&q=' },
            { id: 'floatingSearchButton3', text: 'MangaDex', searchUrl: 'https://mangadex.org/search?q=' },
            { id: 'floatingSearchButton4', text: 'AnimeThemes', searchUrl: 'https://animethemes.moe/search?q=' },
            { id: 'floatingSearchButton5', text: 'YouTube', searchUrl: 'https://www.youtube.com/results?search_query=' },
            { id: 'floatingSearchButton6', text: 'Manga Indo', searchUrl: 'https://www.google.com/search?q=' },
            { id: 'floatingSearchButton7', text: 'AnimeKAI', searchUrl: 'https://anikai.to/browser?keyword=' },
            { id: 'floatingSearchButton8', text: 'Bstation', searchUrl: 'https://www.bilibili.tv/id/search-result?q=' },
            { id: 'floatingSearchButton9', text: 'Moenime', searchUrl: 'https://moenime.com/search/' }, //
            { id: 'floatingSearchButton10', text: 'Comix.li', searchUrl: 'https://comix.li/browse?q=' },
        ],
        'nyaa.si': [
            { id: 'floatingSearchButton1', text: 'Bstation', searchUrl: 'https://www.bilibili.tv/id/search-result?q=' },
            { id: 'floatingSearchButton2', text: 'MyAnimeList', searchUrl: 'https://myanimelist.net/search/all?q=' },
        ]
    };

    const hostname = window.location.hostname;
    const buttonsConfig = buttonsConfigMap[hostname] || [];

    buttonsConfig.sort((a, b) => a.text.localeCompare(b.text));

    function createButton(config) {
        const button = document.createElement('button');
        button.id = config.id;
        button.textContent = config.text;
        button.className = 'floatingSearchButton';
        container.appendChild(button);
        button.addEventListener('mousedown', function() {
            event.preventDefault();
            const selectedText = window.getSelection().toString().trim();
            if (event.button === 0) {
                if (selectedText) {
                    let searchUrl = config.searchUrl + encodeURIComponent(selectedText);
                    if (config.text === '1337X') { searchUrl += '/1/'; }
                    if (config.text === 'Manga Indo') { searchUrl += ' manga indo'; }
                    GM_openInTab(searchUrl, { active: true });
                }
            }
            else if (event.button === 1) {
                if (selectedText) {
                    let searchUrl = config.searchUrl + encodeURIComponent(selectedText);
                    if (config.text === '1337X') { searchUrl += '/1/'; }
                    if (config.text === 'Manga Indo') { searchUrl += ' manga indo'; }
                    GM_openInTab(searchUrl, { active: false });
                }
            }
        });
    };
    buttonsConfig.forEach(config => createButton(config));
})();
