/* ==========================================================================
   build-langs.mjs — static UA / RU / EN versions of the Polish pages

   Pages: /index.html, /rower-dla-kuriera.html, /wynajem-na-godziny.html
   (add new ones to PAGES below).

   Run after EVERY change to one of those pages or to the dictionaries in /i18n.js:

       node tools/build-langs.mjs

   It reads each Polish page (the source of truth) and the UA/RU/EN
   dictionaries from /i18n.js, and writes /ua/<page>, /ru/<page>, /en/<page>
   with:
     - [data-i18n] innerHTML, [data-i18n-content] content, [data-i18n-ph]
       placeholder, [data-i18n-alt] alt and [data-i18n-aria] aria-label translated
     - <html lang>, og:locale, canonical and og:url for that language
     - site links ("/#...", "/rower-dla-kuriera", ...) pointing at the same
       language
     - the active item of the language switcher
     - FAQPage JSON-LD rebuilt from the page's translated <details> FAQ
   A key missing from a dictionary keeps the Polish text (and is reported).
   No dependencies; Node 18+. Deploy ua/ ru/ en/ together with the PL pages.
   ========================================================================== */
import { readFileSync, writeFileSync, mkdirSync } from 'node:fs';
import { dirname, join } from 'node:path';
import { fileURLToPath } from 'node:url';

const ROOT = join(dirname(fileURLToPath(import.meta.url)), '..');
const SITE = 'https://avsrent.pl';

// path = the page's URL on the site (without .html)
const PAGES = [
    { file: 'index.html', path: '/' },
    { file: 'rower-dla-kuriera.html', path: '/rower-dla-kuriera' },
    { file: 'wynajem-na-godziny.html', path: '/wynajem-na-godziny' },
];
const LINKED = PAGES.filter((p) => p.path !== '/').map((p) => p.path.slice(1));

const LANGS = {
    ua: { html: 'uk', locale: 'uk_UA' },
    ru: { html: 'ru', locale: 'ru_RU' },
    en: { html: 'en', locale: 'en_GB' },
};

// ---- dictionaries straight from i18n.js -----------------------------------
const i18nSrc = readFileSync(join(ROOT, 'i18n.js'), 'utf8');
const dictStart = i18nSrc.indexOf('var I18N = ');
const dictEnd = i18nSrc.indexOf('var LANG_HTML_ATTR');
if (dictStart < 0 || dictEnd < 0) throw new Error('i18n.js: dictionary not found');
const I18N = new Function('return (' +
    i18nSrc.slice(dictStart + 'var I18N = '.length, dictEnd).trim().replace(/;$/, '') + ');')();

const esc = (s) => s.replace(/&/g, '&amp;').replace(/"/g, '&quot;').replace(/</g, '&lt;');

// Replace the inner HTML of every element carrying data-i18n="key".
// Finds the matching close tag by counting nested tags of the same name.
function swapInner(html, dict, missing) {
    const open = /<([a-zA-Z][a-zA-Z0-9]*)\b[^>]*?\sdata-i18n="([^"]+)"[^>]*>/g;
    let out = '', pos = 0, m;
    while ((m = open.exec(html))) {
        const [tagOpen, tag, key] = m;
        const innerStart = m.index + tagOpen.length;
        const scan = new RegExp(`<(/?)${tag}\\b[^>]*>`, 'gi');
        scan.lastIndex = innerStart;
        let depth = 1, close;
        while ((close = scan.exec(html))) {
            if (close[1]) { if (--depth === 0) break; }
            else if (!close[0].endsWith('/>')) depth++;
        }
        if (!close) throw new Error(`unclosed <${tag} data-i18n="${key}">`);
        out += html.slice(pos, innerStart);
        if (dict[key] != null) out += dict[key];
        else { missing.add(key); out += html.slice(innerStart, close.index); }
        pos = close.index;
        open.lastIndex = close.index;
    }
    return out + html.slice(pos);
}

function swapAttr(html, dataAttr, attr, dict, missing) {
    const tagRe = new RegExp(`<[^>]*\\s${dataAttr}="([^"]+)"[^>]*>`, 'g');
    return html.replace(tagRe, (tag, key) => {
        if (dict[key] == null) { missing.add(key); return tag; }
        const attrRe = new RegExp(`(\\s${attr}=")[^"]*(")`, 's');
        if (!attrRe.test(tag)) throw new Error(`${dataAttr}="${key}" without ${attr}=`);
        return tag.replace(attrRe, (_, a, b) => a + esc(dict[key]) + b);
    });
}

const textOf = (h) => h.replace(/<\/(td|th|tr|p)>/g, ' ').replace(/<[^>]+>/g, ' ')
    .replace(/&amp;/g, '&').replace(/\s+/g, ' ').replace(/\s+([.,;:])/g, '$1').trim();

function faqJsonLd(html) {
    const qa = [];
    const re = /<details class="v-faq-item">\s*<summary[^>]*>([\s\S]*?)<\/summary>\s*<div class="v-faq-a"[^>]*>([\s\S]*?)<\/div>\s*<\/details>/g;
    let m;
    while ((m = re.exec(html))) {
        qa.push({ '@type': 'Question', name: textOf(m[1]), acceptedAnswer: { '@type': 'Answer', text: textOf(m[2]) } });
    }
    return JSON.stringify({ '@context': 'https://schema.org', '@type': 'FAQPage', mainEntity: qa }, null, 2);
}

function must(html, re, what, file) {
    if (!re.test(html)) throw new Error(`${file}: ${what} not found`);
    return html;
}

for (const page of PAGES) {
const source = readFileSync(join(ROOT, page.file), 'utf8');
const plUrl = SITE + page.path;
for (const [lang, cfg] of Object.entries(LANGS)) {
    const dict = I18N[lang];
    const missing = new Set();
    const url = `${SITE}/${lang}${page.path === '/' ? '/' : page.path}`;
    let h = source;

    h = h.replace('<!DOCTYPE html>', `<!DOCTYPE html>\n<!-- GENERATED by tools/build-langs.mjs from /${page.file} — do not edit by hand -->`);
    h = must(h, /<html lang="pl">/, '<html lang="pl">', page.file).replace('<html lang="pl">', `<html lang="${cfg.html}">`);

    h = swapInner(h, dict, missing);
    h = swapAttr(h, 'data-i18n-content', 'content', dict, missing);
    h = swapAttr(h, 'data-i18n-ph', 'placeholder', dict, missing);
    h = swapAttr(h, 'data-i18n-alt', 'alt', dict, missing);
    h = swapAttr(h, 'data-i18n-aria', 'aria-label', dict, missing);
    h = swapAttr(h, 'data-i18n-title', 'title', dict, missing);

    const canon = `<link rel="canonical" href="${plUrl}">`;
    const ogUrl = `<meta property="og:url" content="${plUrl}">`;
    if (!h.includes(canon)) throw new Error(`${page.file}: ${canon} not found`);
    if (!h.includes(ogUrl)) throw new Error(`${page.file}: ${ogUrl} not found`);
    h = h.replace(canon, `<link rel="canonical" href="${url}">`).replace(ogUrl, `<meta property="og:url" content="${url}">`);
    h = must(h, /<meta property="og:locale" content="pl_PL">/, 'og:locale', page.file)
        .replace('<meta property="og:locale" content="pl_PL">',
            `<meta property="og:locale" content="${cfg.locale}">\n<meta property="og:locale:alternate" content="pl_PL">`);

    // site links -> same language (the language switcher keeps its own hrefs)
    const sw = /(<div class="nav-lang" id="nav-lang">)([\s\S]*?)(<\/div>)/;
    const swBlock = h.match(sw)[0];
    h = h.replace(sw, '@@NAVLANG@@');
    h = h.replace(/href="\/(#[^"]*)?"/g, (_, hash) => `href="/${lang}/${hash || ''}"`);
    h = h.replace(new RegExp(`href="/(${LINKED.join('|')})(#[^"]*)?"`, 'g'), (_, p, hash) => `href="/${lang}/${p}${hash || ''}"`);
    h = h.replace('@@NAVLANG@@', swBlock.replace(/ class="active" aria-current="page"/g, '')
        .replace(new RegExp(`(data-lang="${lang}")`), '$1 class="active" aria-current="page"'));

    // FAQPage JSON-LD in this language
    h = h.replace(/<script type="application\/ld\+json">\s*\{\s*"@context": "https:\/\/schema\.org",\s*"@type": "FAQPage"[\s\S]*?<\/script>/,
        `<script type="application/ld+json">\n${faqJsonLd(h)}\n</script>`);

    mkdirSync(join(ROOT, lang), { recursive: true });
    writeFileSync(join(ROOT, lang, page.file), h);
    console.log(`${lang}/${page.file}  ${Buffer.byteLength(h)} B` +
        (missing.size ? `  — PL kept for: ${[...missing].join(', ')}` : ''));
}
}
