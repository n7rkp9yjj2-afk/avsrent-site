/* ==========================================================================
   A.V.S. Rent & Service — page behaviour shared by the home page and the
   landing pages (all languages). Loaded with `defer` after /i18n.js.

   - gallery lightbox (.gallery-grid .v-gallery-item buttons, keyboard accessible)
   - dataLayer events: phone_click, whatsapp_click, callback_form_submit,
     whatsapp_booking
   - "Zostaw numer - oddzwonimy" form (web3forms)
   - WhatsApp booking card #v-book: options and prices are read from the
     price lists on the same page — [data-book="weeks"] .v-row and
     [data-book="hours"] li — so the card never disagrees with them. A mode
     whose list is missing is not offered; data-default picks the start mode.
   - every plain wa.me link gets a general prefilled message in the page language
   ========================================================================== */
document.addEventListener('DOMContentLoaded', function () {
    // Gallery: each photo is a <button> (keyboard: Tab + Enter); focus moves to
    // the close button while the lightbox is open and back to the photo after.
    const galleryItems = document.querySelectorAll('.gallery-grid .v-gallery-item');
    const lightbox = document.getElementById('lightbox');
    const lightboxImg = document.getElementById('lightbox-img');
    const closeBtn = document.getElementById('lightbox-close');
    let opener = null;

    if (lightbox) {
        galleryItems.forEach(function (item) {
            item.addEventListener('click', function () {
                const img = item.querySelector('img');
                opener = item;
                lightboxImg.src = img.currentSrc || img.src;
                lightboxImg.alt = img.alt;
                lightbox.classList.add('active');
                closeBtn.focus();
            });
        });

        function closeLightbox() {
            if (!lightbox.classList.contains('active')) return;
            lightbox.classList.remove('active');
            lightboxImg.src = '';
            if (opener) opener.focus();
        }

        closeBtn.addEventListener('click', closeLightbox);

        lightbox.addEventListener('click', function (e) {
            if (e.target === lightbox) {
                closeLightbox();
            }
        });

        document.addEventListener('keydown', function (e) {
            if (!lightbox.classList.contains('active')) return;
            if (e.key === 'Escape') closeLightbox();
            // the close button is the only control inside: keep focus there
            if (e.key === 'Tab') { e.preventDefault(); closeBtn.focus(); }
        });
    }

    window.dataLayer = window.dataLayer || [];

    document.querySelectorAll('a[href^="tel:"]').forEach(function (link) {
        link.addEventListener('click', function () {
            window.dataLayer.push({ event: 'phone_click', link_id: link.id || null });
        });
    });

    document.querySelectorAll('a[href*="wa.me"]').forEach(function (link) {
        link.addEventListener('click', function () {
            window.dataLayer.push({ event: 'whatsapp_click', link_id: link.id || null });
        });
    });

    const callbackForm = document.getElementById('callback-form');
    const callbackStatus = document.getElementById('callback-status');
    const callbackBtn = document.getElementById('callback-submit-btn');

    if (callbackForm) {
        callbackForm.addEventListener('submit', function (e) {
            e.preventDefault();

            var t = window.avsT || function () { return null; };
            var PL_SUBMIT = 'Poproś o oddzwonienie';
            var PL_ERR = 'Coś poszło nie tak. Spróbuj ponownie lub zadzwoń: +48 690 202 665.';

            const phone = document.getElementById('callback-phone').value.trim();
            if (!phone) {
                return;
            }

            callbackBtn.disabled = true;
            callbackBtn.textContent = t('rent.jsSending') || 'Wysyłanie...';
            callbackStatus.textContent = '';
            callbackStatus.className = 'callback-note';

            const formData = new FormData(callbackForm);

            fetch('https://api.web3forms.com/submit', {
                method: 'POST',
                headers: { 'Accept': 'application/json' },
                body: formData
            })
            .then(function (response) { return response.json(); })
            .then(function (data) {
                if (data.success) {
                    window.dataLayer.push({ event: 'callback_form_submit' });
                    callbackForm.reset();
                    callbackForm.style.display = 'none';
                    callbackStatus.textContent = t('rent.jsOk') || 'Dziękujemy! Oddzwonimy najszybciej jak to możliwe.';
                    callbackStatus.className = 'callback-note callback-success';
                } else {
                    callbackStatus.textContent = t('rent.jsErr') || PL_ERR;
                    callbackStatus.className = 'callback-note callback-error';
                    callbackBtn.disabled = false;
                    callbackBtn.textContent = t('rent.cbSubmit') || PL_SUBMIT;
                }
            })
            .catch(function () {
                callbackStatus.textContent = t('rent.jsErr') || PL_ERR;
                callbackStatus.className = 'callback-note callback-error';
                callbackBtn.disabled = false;
                callbackBtn.textContent = t('rent.cbSubmit') || PL_SUBMIT;
            });
        });
    }

    // ---- WhatsApp booking card ----
    var T = function (k, pl) { return (window.avsT && window.avsT(k)) || pl; };
    var PLS = {
        'bk.fw': '1. tydzień {x} zł przy wynajmie od 2 tyg.',
        'bk.msgWeeks': 'Dzień dobry! Chcę wynająć rower na tygodnie ({opt}).',
        'bk.msgHours': 'Dzień dobry! Chcę wynająć rower na godziny ({opt}).',
        'bk.dateWeeks': 'Od {d}.',
        'bk.dateHours': 'Dzień: {d}.',
        'bk.msgGeneral': 'Dzień dobry! Piszę ze strony avsrent.pl w sprawie wynajmu roweru.'
    };
    function tt(k) { return T(k, PLS[k]); }
    var WA = 'https://wa.me/48690202665?text=';

    function setGeneralWaLinks() {
        document.querySelectorAll('a[href*="wa.me/48690202665"]').forEach(function (a) {
            if (a.id === 'booking-whatsapp') return;
            a.href = WA + encodeURIComponent(tt('bk.msgGeneral'));
        });
    }

    var render = null;
    var book = document.getElementById('v-book');
    var weeksList = document.querySelector('[data-book="weeks"]');
    var hoursList = document.querySelector('[data-book="hours"]');
    if (book && (weeksList || hoursList)) {
        var modes = [weeksList && 'weeks', hoursList && 'hours'].filter(Boolean);
        var start = book.getAttribute('data-default');
        var state = { mode: modes.indexOf(start) >= 0 ? start : modes[0], idx: 0 };
        var optsBox = document.getElementById('v-book-opts');
        var dateIn = document.getElementById('v-book-date');
        var waBtn = document.getElementById('booking-whatsapp');
        var d = new Date();
        dateIn.min = d.getFullYear() + '-' + String(d.getMonth() + 1).padStart(2, '0') + '-' + String(d.getDate()).padStart(2, '0');
        if (modes.length < 2) book.querySelector('.v-book-modes').hidden = true;

        function num(el) { return parseInt((el.textContent || '').replace(/[^0-9]/g, ''), 10) || 0; }
        function options(mode) {
            if (mode === 'weeks') {
                return [].map.call(weeksList.querySelectorAll('.v-row'), function (r) {
                    return { label: r.querySelector('h3').textContent.trim(), price: num(r.querySelector('.v-row-price').firstChild) };
                });
            }
            return [].map.call(hoursList.querySelectorAll('li'), function (li) {
                // "2 godziny (minimum)" -> "2 godziny": the note under the price already says it
                return { label: li.querySelector('span').textContent.replace(/\s*\([^)]*\)\s*$/, '').trim(), price: num(li.querySelector('strong')) };
            });
        }
        function fmtDate(v) { var p = v.split('-'); return p.length === 3 ? p[2] + '.' + p[1] + '.' + p[0] : ''; }
        function message(opt) {
            var m = tt(state.mode === 'weeks' ? 'bk.msgWeeks' : 'bk.msgHours').replace('{opt}', opt.label);
            if (dateIn.value) m += ' ' + tt(state.mode === 'weeks' ? 'bk.dateWeeks' : 'bk.dateHours').replace('{d}', fmtDate(dateIn.value));
            return m + ' (avsrent.pl)';
        }
        render = function () {
            var list = options(state.mode);
            if (state.idx >= list.length) state.idx = 0;
            optsBox.innerHTML = '';
            list.forEach(function (o, i) {
                var b = document.createElement('button');
                b.type = 'button';
                b.className = 'v-book-opt';
                b.setAttribute('aria-pressed', i === state.idx ? 'true' : 'false');
                b.innerHTML = '<span></span> <b></b>';
                // pills stay short ("15+15 Ah"); the message keeps the full name
                var cap = o.label.match(/\d+\+\d+ ?(Ah|Аг|Ач)/);
                b.firstChild.textContent = cap ? cap[0] : o.label;
                b.lastChild.textContent = o.price + ' zł';
                b.addEventListener('click', function () { state.idx = i; render(); });
                optsBox.appendChild(b);
            });
            book.querySelectorAll('.v-book-mode').forEach(function (b) {
                b.setAttribute('aria-pressed', b.getAttribute('data-mode') === state.mode ? 'true' : 'false');
            });
            var opt = list[state.idx];
            document.getElementById('v-book-amount').textContent = opt.price + ' zł';
            document.getElementById('v-book-unit').textContent = state.mode === 'weeks' ? T('rent.chipSub', '/ tydzień') : '';
            var note = '';
            if (state.mode === 'weeks') note = tt('bk.fw').replace('{x}', Math.round(opt.price / 2));
            else if (state.idx === 0) note = (hoursList.parentNode.querySelector('.v-tariff-note') || {}).textContent || '';
            document.getElementById('v-book-note').textContent = note.trim();
            var msg = message(opt);
            document.getElementById('v-book-msg').textContent = msg;
            waBtn.href = WA + encodeURIComponent(msg);
        };

        book.querySelectorAll('.v-book-mode').forEach(function (b) {
            b.addEventListener('click', function () { state.mode = b.getAttribute('data-mode'); state.idx = 0; render(); });
        });
        dateIn.addEventListener('input', render);
        waBtn.addEventListener('click', function () {
            var opt = options(state.mode)[state.idx];
            window.dataLayer.push({ event: 'whatsapp_booking', mode: state.mode, option: opt.label, price: opt.price, date: dateIn.value || null });
        });

        book.hidden = false;
        var plain = document.getElementById('hero-actions');
        if (plain) plain.hidden = true;
        render();
    }
    setGeneralWaLinks();
    // /i18n.js flips <html lang> on the privacy/404 pages — follow it.
    new MutationObserver(function () { if (render) render(); setGeneralWaLinks(); })
        .observe(document.documentElement, { attributes: true, attributeFilter: ['lang'] });
});
