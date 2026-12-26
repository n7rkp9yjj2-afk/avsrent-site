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
   - booking dialog: clicking a price row opens a prefilled booking form
     (web3forms; events booking_dialog_open / booking_form_submit)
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
    // ---- Booking dialog: click a price row (weekly list / hourly tariffs) ----
    // The chosen option is prefilled; the request goes to web3forms (same inbox
    // as "Oddzwonimy"), with WhatsApp as an alternative.
    var BF = {
        'bf.title': 'Rezerwacja roweru',
        'bf.name': 'Imię',
        'bf.phone': 'Telefon',
        'bf.date': 'Dzień',
        'bf.weeks': 'Na ile tygodni',
        'bf.w1': '1 tydzień', 'bf.w2': '2 tygodnie', 'bf.w3': '3 tygodnie', 'bf.w4': 'Miesiąc lub dłużej',
        'bf.time': 'Godzina odbioru',
        'bf.comment': 'Uwagi (opcjonalnie)',
        'bf.submit': 'Wyślij rezerwację',
        'bf.note': 'Rezerwację potwierdzimy telefonicznie lub przez WhatsApp.',
        'bf.ok': 'Dziękujemy! Rezerwacja wysłana – wkrótce zadzwonimy lub napiszemy.',
        'bf.wa': 'Wolisz WhatsApp? Napisz do nas →',
        'bf.hint': 'Zarezerwuj',
        'bf.month': 'Wynajem na miesiąc: -15% – dokładną cenę potwierdzimy.',
        'bk.from': 'Od kiedy',
        'gal.close': 'Zamknij',
        'rent.jsSending': 'Wysyłanie...',
        'rent.jsErr': 'Coś poszło nie tak. Spróbuj ponownie lub zadzwoń: +48 690 202 665.',
        'rent.cbConsent': 'Wysyłając formularz, przekazujesz dane tylko po to, byśmy mogli odpowiedzieć na Twoje zapytanie. Szczegóły i Twoje prawa: <a href="/polityka-prywatnosci" target="_blank">polityka prywatności</a>.'
    };
    function bt(k) { return T(k, BF[k]); }
    function num0(el) { return parseInt((el.textContent || '').replace(/[^0-9]/g, ''), 10) || 0; }
    var dlg = null, dlgOpener = null;

    function rowOption(el) {
        var mode = el.closest('[data-book="weeks"]') ? 'weeks' : 'hours';
        var opt = mode === 'weeks'
            ? { label: el.querySelector('h3').textContent.trim(), price: num0(el.querySelector('.v-row-price').firstChild) }
            : { label: el.querySelector('span').textContent.replace(/\s*\([^)]*\)\s*$/, '').trim(), price: num0(el.querySelector('strong')) };
        opt.mode = mode;
        return opt;
    }

    function closeDialog() {
        if (!dlg) return;
        dlg.remove();
        dlg = null;
        document.body.classList.remove('v-dlg-open');
        if (dlgOpener) dlgOpener.focus();
    }

    function openDialog(opt, opener) {
        closeDialog();
        dlgOpener = opener;
        var weeks = opt.mode === 'weeks';
        var priceLine = opt.price + ' zł' + (weeks ? ' ' + T('rent.chipSub', '/ tydzień') : '');
        var fw = weeks ? tt('bk.fw').replace('{x}', Math.round(opt.price / 2)) : '';
        var d = new Date();
        var today = d.getFullYear() + '-' + String(d.getMonth() + 1).padStart(2, '0') + '-' + String(d.getDate()).padStart(2, '0');
        dlg = document.createElement('div');
        dlg.className = 'v-dlg';
        dlg.innerHTML =
            '<div class="v-dlg-box" role="dialog" aria-modal="true" aria-labelledby="v-dlg-title">' +
              '<button type="button" class="v-dlg-close"></button>' +
              '<h2 id="v-dlg-title"></h2>' +
              '<div class="v-dlg-opt"><strong class="v-dlg-opt-name"></strong><span class="v-dlg-opt-price"></span><small class="v-dlg-opt-fw"></small></div>' +
              '<form class="v-dlg-form" novalidate>' +
                '<label><span data-f="name"></span><input type="text" name="name" autocomplete="name" required></label>' +
                '<label><span data-f="phone"></span><input type="tel" name="phone" autocomplete="tel" required></label>' +
                '<div class="v-dlg-row">' +
                  '<label><span data-f="date"></span><input type="date" name="date" min="' + today + '" required></label>' +
                  (weeks
                    ? '<label><span data-f="weeks"></span><select name="weeks"><option data-f="w1"></option><option data-f="w2" selected></option><option data-f="w3"></option><option data-f="w4"></option></select></label>'
                    : '<label><span data-f="time"></span><input type="time" name="time" min="11:00" max="19:00" step="900"></label>') +
                '</div>' +
                '<label><span data-f="comment"></span><textarea name="comment" rows="2"></textarea></label>' +
                '<p class="v-dlg-consent"><span data-f="consent"></span></p>' +
                '<input type="text" name="botcheck" class="v-dlg-bot" tabindex="-1" autocomplete="off" aria-hidden="true">' +
                '<button type="submit" class="v-btn v-dlg-submit"></button>' +
                '<p class="v-dlg-status" aria-live="polite"></p>' +
              '</form>' +
              '<p class="v-dlg-note"></p>' +
              '<a class="v-dlg-wa" target="_blank" rel="noopener"></a>' +
            '</div>';
        var box = dlg.firstChild;
        var labels = { name: 'bf.name', phone: 'bf.phone', date: weeks ? 'bk.from' : 'bf.date', weeks: 'bf.weeks', time: 'bf.time',
                       comment: 'bf.comment', w1: 'bf.w1', w2: 'bf.w2', w3: 'bf.w3', w4: 'bf.w4' };
        box.querySelectorAll('[data-f]').forEach(function (el) {
            var f = el.getAttribute('data-f');
            if (f === 'consent') el.innerHTML = bt('rent.cbConsent');
            else el.textContent = bt(labels[f]);
        });
        var closeB = box.querySelector('.v-dlg-close');
        closeB.setAttribute('aria-label', bt('gal.close'));
        closeB.textContent = '×';
        box.querySelector('h2').textContent = bt('bf.title');
        box.querySelector('.v-dlg-opt-name').textContent = opt.label;
        box.querySelector('.v-dlg-opt-price').textContent = priceLine;
        box.querySelector('.v-dlg-opt-fw').textContent = fw;
        box.querySelector('.v-dlg-submit').textContent = bt('bf.submit');
        box.querySelector('.v-dlg-note').textContent = bt('bf.note');
        var wa = box.querySelector('.v-dlg-wa');
        wa.textContent = bt('bf.wa');
        wa.href = WA + encodeURIComponent(tt(weeks ? 'bk.msgWeeks' : 'bk.msgHours').replace('{opt}', opt.label) + ' (avsrent.pl)');
        wa.addEventListener('click', function () { window.dataLayer.push({ event: 'whatsapp_click', link_id: 'booking-dialog' }); });

        var form = box.querySelector('form');
        var submit = box.querySelector('.v-dlg-submit');
        var status = box.querySelector('.v-dlg-status');
        if (weeks) {
            // "Miesiąc lub dłużej" -> say the -15% monthly discount applies
            var fwEl = box.querySelector('.v-dlg-opt-fw');
            form.elements.weeks.addEventListener('change', function () {
                fwEl.textContent = form.elements.weeks.selectedIndex === 3 ? bt('bf.month') : fw;
            });
        }
        form.addEventListener('submit', function (e) {
            e.preventDefault();
            if (!form.reportValidity()) return;
            if (form.botcheck.value) return;
            submit.disabled = true;
            submit.textContent = bt('rent.jsSending');
            status.textContent = '';
            status.className = 'v-dlg-status';
            var fd = new FormData();
            fd.append('access_key', 'ea3f9684-0b11-46a7-b80d-9ed19548748c');
            fd.append('subject', 'Rezerwacja: ' + opt.label + ' – ' + priceLine + ' (avsrent.pl)');
            fd.append('from_name', 'Rezerwacja avsrent.pl');
            fd.append('Imię', form.elements.name.value.trim());
            fd.append('Telefon', form.elements.phone.value.trim());
            fd.append('Wariant', opt.label + ' – ' + priceLine);
            fd.append(weeks ? 'Od kiedy' : 'Dzień', form.elements.date.value);
            if (weeks) fd.append('Ile tygodni', form.elements.weeks.options[form.elements.weeks.selectedIndex].text);
            else fd.append('Godzina odbioru', form.elements.time.value || '-');
            fd.append('Uwagi', form.elements.comment.value.trim() || '-');
            fd.append('Strona', location.pathname + ' (' + (document.documentElement.lang || 'pl') + ')');
            fetch('https://api.web3forms.com/submit', { method: 'POST', headers: { 'Accept': 'application/json' }, body: fd })
                .then(function (r) { return r.json(); })
                .then(function (data) {
                    if (!data.success) throw new Error('web3forms');
                    window.dataLayer.push({ event: 'booking_form_submit', mode: opt.mode, option: opt.label, price: opt.price, date: form.elements.date.value });
                    form.hidden = true;
                    box.querySelector('.v-dlg-note').hidden = true;
                    status.textContent = bt('bf.ok');
                    status.className = 'v-dlg-status v-dlg-ok';
                    box.insertBefore(status, box.querySelector('.v-dlg-wa'));
                    closeB.focus();
                })
                .catch(function () {
                    status.textContent = bt('rent.jsErr');
                    status.className = 'v-dlg-status v-dlg-err';
                    submit.disabled = false;
                    submit.textContent = bt('bf.submit');
                });
        });

        dlg.addEventListener('click', function (e) { if (e.target === dlg) closeDialog(); });
        closeB.addEventListener('click', closeDialog);
        dlg.addEventListener('keydown', function (e) {
            if (e.key === 'Escape') { closeDialog(); return; }
            if (e.key !== 'Tab') return;
            var f = [].filter.call(box.querySelectorAll('button, a[href], input:not(.v-dlg-bot), select, textarea'),
                function (el) { return el.offsetParent !== null; });
            var first = f[0], last = f[f.length - 1];
            if (e.shiftKey && document.activeElement === first) { e.preventDefault(); last.focus(); }
            else if (!e.shiftKey && document.activeElement === last) { e.preventDefault(); first.focus(); }
        });
        document.body.appendChild(dlg);
        document.body.classList.add('v-dlg-open');
        form.elements.name.focus();
        window.dataLayer.push({ event: 'booking_dialog_open', mode: opt.mode, option: opt.label, price: opt.price });
    }

    document.querySelectorAll('[data-book="weeks"] .v-row, [data-book="hours"] li').forEach(function (row) {
        row.classList.add('v-bookable');
        row.setAttribute('role', 'button');
        row.setAttribute('tabindex', '0');
        row.setAttribute('title', bt('bf.hint'));
        row.addEventListener('click', function () { openDialog(rowOption(row), row); });
        row.addEventListener('keydown', function (e) {
            if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); openDialog(rowOption(row), row); }
        });
    });

    setGeneralWaLinks();
    // /i18n.js flips <html lang> on the privacy/404 pages — follow it.
    new MutationObserver(function () { if (render) render(); setGeneralWaLinks(); })
        .observe(document.documentElement, { attributes: true, attributeFilter: ['lang'] });
});
