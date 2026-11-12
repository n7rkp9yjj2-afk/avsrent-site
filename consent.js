/* ==========================================================================
   A.V.S. — cookie consent (RODO) + Google Consent Mode v2 + Meta Pixel gate
   Shared by avsrent.pl and avsserwis.pl. Static, no build step.

   Page contract:
     - In <head>, BEFORE the GTM snippet: the inline Consent Mode default
       block (all *_storage = denied, wait_for_update 500) which also
       re-applies a stored "accept all" synchronously.
     - <script defer src="/consent.js?v=N" data-pixel="META_PIXEL_ID"></script>
       Meta Pixel is loaded ONLY after "Akceptuję wszystkie" (now or on a
       previous visit). There is no inline Pixel code on the pages anymore.
       Omit data-pixel when the page's GTM container already has a Meta Pixel
       tag gated on ad_storage (avsrent.pl) — otherwise PageView is sent twice.
     - <iframe data-consent-src="https://www.google.com/maps/embed?..."> —
       Google Maps loads after consent, or once via "Pokaż mapę".
     - "Ustawienia cookies" is appended to .footer-bottom / .v-footer-bottom;
       any [data-consent-open] element also reopens the banner.

   The banner carries its own PL/UA/RU/EN strings and follows <html lang>,
   which /i18n.js sets when the visitor switches language.
   Choice is stored in localStorage 'avs_consent' = {v:2, analytics, marketing, maps, ts}
   and expires after 12 months (v:1 {all} from the first version is still honoured).
   analytics -> analytics_storage; marketing -> ad_* storage + Meta Pixel; maps -> Google Maps.
   ========================================================================== */
(function () {
    'use strict';

    var KEY = 'avs_consent';
    var script = document.currentScript;
    var PIXEL_ID = script && script.getAttribute('data-pixel');

    var T = {
        pl: {
            title: 'Pliki cookies',
            text: 'Używamy plików cookies do statystyk i reklam (Google, Meta Pixel) oraz do wyświetlania mapy Google. Te narzędzia uruchamiamy tylko za Twoją zgodą. Wybór możesz zmienić w każdej chwili w stopce strony („Ustawienia cookies”).',
            policy: 'Polityka prywatności',
            all: 'Akceptuję wszystkie',
            necessary: 'Tylko niezbędne',
            settings: 'Ustawienia cookies',
            mapText: 'Mapa Google jest wyłączona do czasu zgody na pliki cookies.',
            mapShow: 'Pokaż mapę',
            mapOpen: 'Otwórz w Google Maps',
            custom: 'Dostosuj',
            save: 'Zapisz wybór',
            nec: 'Niezbędne (język, zapamiętanie wyboru) – zawsze włączone',
            stat: 'Statystyka (Google Analytics)',
            mkt: 'Marketing (Google Ads, Meta Pixel)',
            mapLabel: 'Mapa Google'
        },
        uk: {
            title: 'Файли cookies',
            text: 'Ми використовуємо cookies для статистики й реклами (Google, Meta Pixel) і для показу карти Google. Ці інструменти запускаємо лише з вашої згоди. Змінити вибір можна будь-коли внизу сторінки («Налаштування cookies»).',
            policy: 'Політика конфіденційності',
            all: 'Прийняти всі',
            necessary: 'Лише необхідні',
            settings: 'Налаштування cookies',
            mapText: 'Карту Google вимкнено до згоди на cookies.',
            mapShow: 'Показати карту',
            mapOpen: 'Відкрити в Google Maps',
            custom: 'Налаштувати',
            save: 'Зберегти вибір',
            nec: 'Необхідні (мова, збереження вибору) – завжди увімкнені',
            stat: 'Статистика (Google Analytics)',
            mkt: 'Маркетинг (Google Ads, Meta Pixel)',
            mapLabel: 'Карта Google'
        },
        ru: {
            title: 'Файлы cookies',
            text: 'Мы используем cookies для статистики и рекламы (Google, Meta Pixel) и для показа карты Google. Эти инструменты запускаются только с вашего согласия. Изменить выбор можно в любой момент внизу страницы («Настройки cookies»).',
            policy: 'Политика конфиденциальности',
            all: 'Принять все',
            necessary: 'Только необходимые',
            settings: 'Настройки cookies',
            mapText: 'Карта Google отключена до согласия на cookies.',
            mapShow: 'Показать карту',
            mapOpen: 'Открыть в Google Maps',
            custom: 'Настроить',
            save: 'Сохранить выбор',
            nec: 'Необходимые (язык, сохранение выбора) – всегда включены',
            stat: 'Статистика (Google Analytics)',
            mkt: 'Маркетинг (Google Ads, Meta Pixel)',
            mapLabel: 'Карта Google'
        },
        en: {
            title: 'Cookies',
            text: 'We use cookies for statistics and advertising (Google, Meta Pixel) and to display Google Maps. These tools only run with your consent. You can change your choice at any time via “Cookie settings” at the bottom of the page.',
            policy: 'Privacy policy',
            all: 'Accept all',
            necessary: 'Necessary only',
            settings: 'Cookie settings',
            mapText: 'Google Maps is disabled until you accept cookies.',
            mapShow: 'Show map',
            mapOpen: 'Open in Google Maps',
            custom: 'Customize',
            save: 'Save choice',
            nec: 'Necessary (language, remembering your choice) – always on',
            stat: 'Statistics (Google Analytics)',
            mkt: 'Marketing (Google Ads, Meta Pixel)',
            mapLabel: 'Google Maps'
        }
    };

    function lang() {
        var l = (document.documentElement.getAttribute('lang') || 'pl').slice(0, 2);
        return T[l] ? l : 'pl';
    }
    function t(k) { return T[lang()][k]; }

    var MAX_AGE = 365 * 24 * 3600 * 1000;   // ask again after 12 months
    function read() {
        try {
            var c = JSON.parse(localStorage.getItem(KEY));
            if (!c || (c.v !== 1 && c.v !== 2)) return null;
            var ts = Date.parse(c.ts);
            if (!ts || Date.now() - ts > MAX_AGE) return null;
            if (c.v === 1) return { analytics: !!c.all, marketing: !!c.all, maps: !!c.all, ts: c.ts };
            return { analytics: !!c.analytics, marketing: !!c.marketing, maps: !!c.maps, ts: c.ts };
        } catch (e) { return null; }
    }
    function write(c) {
        try { localStorage.setItem(KEY, JSON.stringify({ v: 2, analytics: !!c.analytics, marketing: !!c.marketing, maps: !!c.maps, ts: new Date().toISOString() })); }
        catch (e) {}
    }

    window.dataLayer = window.dataLayer || [];
    function gtag() { window.dataLayer.push(arguments); }

    /* ---- Meta Pixel (only after consent) ---- */
    var pixelLoaded = false;
    function loadPixel() {
        if (pixelLoaded || !PIXEL_ID) return;
        pixelLoaded = true;
        /* eslint-disable */
        !function(f,b,e,v,n,t,s)
        {if(f.fbq)return;n=f.fbq=function(){n.callMethod?
        n.callMethod.apply(n,arguments):n.queue.push(arguments)};
        if(!f._fbq)f._fbq=n;n.push=n;n.loaded=!0;n.version='2.0';
        n.queue=[];t=b.createElement(e);t.async=!0;
        t.src=v;s=b.getElementsByTagName(e)[0];
        s.parentNode.insertBefore(t,s)}(window, document,'script',
        'https://connect.facebook.net/en_US/fbevents.js');
        /* eslint-enable */
        window.fbq('init', PIXEL_ID);
        window.fbq('track', 'PageView');
    }

    function clearTrackingCookies() {
        var host = location.hostname.replace(/^www\./, '');
        document.cookie.split(';').forEach(function (c) {
            var name = c.split('=')[0].trim();
            if (/^(_ga|_gid|_gat|_gcl_|_fbp|_fbc)/.test(name)) {
                ['', '; domain=' + host, '; domain=.' + host].forEach(function (d) {
                    document.cookie = name + '=; expires=Thu, 01 Jan 1970 00:00:00 GMT; path=/' + d;
                });
            }
        });
    }

    /* ---- Google Maps iframes ---- */
    var maps = [];
    function loadMap(m) {
        if (m.loaded) return;
        m.loaded = true;
        m.frame.src = m.src;
        m.frame.style.display = '';
        if (m.ph.parentNode) m.ph.parentNode.removeChild(m.ph);
    }
    function initMaps(granted) {
        [].forEach.call(document.querySelectorAll('iframe[data-consent-src]'), function (frame) {
            var m = { frame: frame, src: frame.getAttribute('data-consent-src'), loaded: false };
            m.ph = document.createElement('div');
            m.ph.className = 'avs-map-ph';
            m.ph.innerHTML = '<p></p><div><button type="button"></button> <a target="_blank" rel="noopener"></a></div>';
            m.ph.querySelector('a').href = frame.getAttribute('data-map-link') || 'https://www.google.com/maps/search/?api=1&query=Na+Szaniec+6,+Krak%C3%B3w';
            m.ph.querySelector('button').addEventListener('click', function () { loadMap(m); });
            maps.push(m);
            if (granted) { loadMap(m); return; }
            frame.style.display = 'none';
            frame.parentNode.insertBefore(m.ph, frame);
        });
    }

    /* ---- Banner ---- */
    var banner, lastFocus;

    function buildBanner() {
        banner = document.createElement('div');
        banner.className = 'avs-consent';
        banner.setAttribute('role', 'dialog');
        banner.setAttribute('aria-live', 'polite');
        banner.setAttribute('aria-labelledby', 'avs-consent-title');
        banner.hidden = true;
        banner.innerHTML =
            '<p class="avs-consent-title" id="avs-consent-title"></p>' +
            '<p class="avs-consent-text"><span data-k="text"></span> <a href="/polityka-prywatnosci" data-k="policy"></a></p>' +
            '<div class="avs-consent-panel" hidden>' +
                '<label><input type="checkbox" checked disabled> <span data-k="nec"></span></label>' +
                '<label><input type="checkbox" data-opt="analytics"> <span data-k="stat"></span></label>' +
                '<label><input type="checkbox" data-opt="marketing"> <span data-k="mkt"></span></label>' +
                '<label><input type="checkbox" data-opt="maps"> <span data-k="mapLabel"></span></label>' +
                '<button type="button" class="avs-consent-btn" data-choice="save" data-k="save"></button>' +
            '</div>' +
            '<div class="avs-consent-btns">' +
                '<button type="button" class="avs-consent-btn" data-choice="all" data-k="all"></button>' +
                '<button type="button" class="avs-consent-btn" data-choice="necessary" data-k="necessary"></button>' +
                '<button type="button" class="avs-consent-btn avs-consent-ghost" data-choice="custom" data-k="custom" aria-expanded="false"></button>' +
            '</div>';
        banner.querySelector('.avs-consent-title').setAttribute('data-k', 'title');
        [].forEach.call(banner.querySelectorAll('[data-choice]'), function (b) {
            b.addEventListener('click', function () {
                var k = b.getAttribute('data-choice');
                if (k === 'all') choose({ analytics: true, marketing: true, maps: true });
                else if (k === 'necessary') choose({ analytics: false, marketing: false, maps: false });
                else if (k === 'custom') togglePanel();
                else if (k === 'save') {
                    var o = {};
                    [].forEach.call(banner.querySelectorAll('[data-opt]'), function (i) { o[i.getAttribute('data-opt')] = i.checked; });
                    choose(o);
                }
            });
        });
        document.body.appendChild(banner);
    }

    function translate() {
        if (banner) {
            [].forEach.call(banner.querySelectorAll('[data-k]'), function (el) { el.textContent = t(el.getAttribute('data-k')); });
        }
        [].forEach.call(document.querySelectorAll('.avs-consent-link'), function (el) { el.textContent = t('settings'); });
        maps.forEach(function (m) {
            if (m.loaded) return;
            m.ph.querySelector('p').textContent = t('mapText');
            m.ph.querySelector('button').textContent = t('mapShow');
            m.ph.querySelector('a').textContent = t('mapOpen');
        });
    }

    function togglePanel(show) {
        var p = banner.querySelector('.avs-consent-panel');
        var btn = banner.querySelector('[data-choice="custom"]');
        var want = typeof show === 'boolean' ? show : p.hidden;
        p.hidden = !want;
        btn.setAttribute('aria-expanded', want ? 'true' : 'false');
    }
    function syncPanel() {
        var c = read() || { analytics: false, marketing: false, maps: false };
        [].forEach.call(banner.querySelectorAll('[data-opt]'), function (i) { i.checked = !!c[i.getAttribute('data-opt')]; });
    }

    function open() {
        lastFocus = document.activeElement;
        syncPanel();
        togglePanel(false);
        banner.hidden = false;
        document.body.classList.add('avs-consent-open');
        var first = banner.querySelector('[data-choice="all"]');
        if (lastFocus && lastFocus.hasAttribute && lastFocus.hasAttribute('data-consent-open')) first.focus();
    }
    function close() {
        banner.hidden = true;
        document.body.classList.remove('avs-consent-open');
        if (lastFocus && lastFocus.hasAttribute && lastFocus.hasAttribute('data-consent-open')) lastFocus.focus();
    }

    function choose(c) {
        var prev = read();
        write(c);
        var a = c.analytics ? 'granted' : 'denied', m = c.marketing ? 'granted' : 'denied';
        gtag('consent', 'update', {
            analytics_storage: a, ad_storage: m, ad_user_data: m, ad_personalization: m
        });
        window.dataLayer.push({ event: 'consent_update', consent_analytics: !!c.analytics, consent_marketing: !!c.marketing, consent_maps: !!c.maps });
        if (c.marketing) loadPixel();
        else if (window.fbq) window.fbq('consent', 'revoke');
        if (c.maps) maps.forEach(loadMap);
        var revoked = prev && ((prev.analytics && !c.analytics) || (prev.marketing && !c.marketing) || (prev.maps && !c.maps));
        if (!c.analytics || !c.marketing) clearTrackingCookies();
        close();
        // Tags/maps that already ran keep running until the next page load.
        if (revoked) location.reload();
    }

    function addFooterLinks() {
        [].forEach.call(document.querySelectorAll('.footer-bottom, .v-footer-bottom'), function (fb) {
            if (fb.querySelector('.avs-consent-link')) return;
            var sep = fb.classList.contains('footer-bottom') ? document.createTextNode(' · ') : null;
            var btn = document.createElement('button');
            btn.type = 'button';
            btn.className = 'avs-consent-link';
            btn.setAttribute('data-consent-open', '');
            if (sep) fb.appendChild(sep);
            fb.appendChild(btn);
        });
        document.addEventListener('click', function (e) {
            var el = e.target.closest && e.target.closest('[data-consent-open]');
            if (el) { e.preventDefault(); lastFocus = el; open(); }
        });
    }

    function injectCss() {
        var css =
'.avs-consent{position:fixed;left:16px;right:16px;bottom:16px;z-index:10001;max-width:560px;margin:0 auto;' +
'background:#FFFDF8;color:#14161A;border:1px solid #E2D9C4;border-radius:20px;padding:18px 20px;' +
'box-shadow:0 18px 50px rgba(20,22,26,.22);font-size:14.5px;line-height:1.5;text-align:left}' +
'.avs-consent[hidden]{display:none}' +
'.avs-consent p{margin:0 0 10px;color:inherit}' +
'.avs-consent-title{font-weight:700;font-size:16px}' +
'.avs-consent-text a{color:inherit;text-decoration:underline}' +
'.avs-consent-btns{display:flex;gap:10px;flex-wrap:wrap;margin-top:14px}' +
'.avs-consent-btn{flex:1 1 180px;min-height:46px;padding:10px 16px;border-radius:12px;border:2px solid #14161A;' +
'background:#14161A;color:#fff;font:inherit;font-weight:600;cursor:pointer}' +
'.avs-consent-btn:hover{background:#2a2d33}' +
'.avs-consent-ghost{background:transparent;color:#14161A}' +
'.avs-consent-ghost:hover{background:#EBE3D0}' +
'.avs-consent-panel{display:flex;flex-direction:column;gap:8px;margin:12px 0 4px}' +
'.avs-consent-panel[hidden]{display:none}' +
'.avs-consent-panel label{display:flex;gap:8px;align-items:flex-start;cursor:pointer}' +
'.avs-consent-panel input{margin-top:3px;width:18px;height:18px;flex:none;accent-color:#14161A}' +
'.avs-consent-panel .avs-consent-btn{margin-top:6px;flex:none}' +
'.avs-consent-btn:focus-visible,.avs-consent-link:focus-visible,.avs-map-ph button:focus-visible{outline:3px solid #F2A900;outline-offset:2px}' +
'body.avs-consent-open .phone-fixed,body.avs-consent-open .whatsapp-fixed{visibility:hidden}' +
'.avs-consent-link{background:none;border:0;padding:0;margin:0;font:inherit;color:inherit;text-decoration:underline;cursor:pointer}' +
'.v-footer-bottom .avs-consent-link{opacity:.8}' +
'.avs-map-ph{display:flex;flex-direction:column;align-items:center;justify-content:center;gap:12px;min-height:280px;' +
'padding:24px;border-radius:16px;background:#EBE3D0;color:#14161A;text-align:center}' +
'.avs-map-ph p{margin:0}' +
'.avs-map-ph button{min-height:44px;padding:10px 18px;border-radius:12px;border:0;background:#14161A;color:#fff;font:inherit;font-weight:600;cursor:pointer}' +
'.avs-map-ph a{color:#14161A;text-decoration:underline;margin-left:12px}' +
'@media (max-width:480px){.avs-consent{left:10px;right:10px;bottom:10px;padding:16px}.avs-consent-btn{flex-basis:100%}}';
        var s = document.createElement('style');
        s.textContent = css;
        document.head.appendChild(s);
    }

    function init() {
        var c = read();
        var granted = !!(c && c.maps);
        injectCss();
        buildBanner();
        initMaps(granted);
        addFooterLinks();
        translate();
        if (c && c.marketing) loadPixel();
        if (!c) open();

        // /i18n.js flips <html lang> on language switch — follow it.
        if (window.MutationObserver) {
            new MutationObserver(translate).observe(document.documentElement, { attributes: true, attributeFilter: ['lang'] });
        }
    }

    if (document.readyState !== 'loading') init();
    else document.addEventListener('DOMContentLoaded', init);
})();
