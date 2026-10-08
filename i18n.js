/* ==========================================================================
   A.V.S. Rent & Service — translations (PL / UA / RU / EN)

   Loaded on every page with `defer`. PL is the source of truth and lives in
   the HTML; the dictionaries below carry UA, RU and EN (a missing key falls
   back to PL).

   Two kinds of pages:
     - Home page: one static file per language (/, /ua/, /ru/, /en/), built by
       `node tools/build-langs.mjs` from /index.html + these dictionaries.
       #nav-lang holds <a data-lang> links; nothing is swapped at runtime.
     - Privacy policy and 404: #nav-lang holds <button data-lang>; texts are
       swapped here (innerHTML of [data-i18n], placeholder of [data-i18n-ph],
       content of [data-i18n-content]) and site links "/#..." point to the
       chosen language's home page.

   Build-only markup: [data-i18n-alt] (img alt) is translated by the build.

   window.avsT(key) returns the string for the page's language (<html lang>),
   or null for PL / unknown keys — inline scripts keep their PL literal.
   The chosen language is remembered in localStorage 'avs_lang'.
   ========================================================================== */
(function () {
    'use strict';

    var I18N = {
        ua: {
            /* ---- shared: navigation ---- */
            'nav.start': 'Головна',
            'nav.wypozyczalnia': 'Прокат',
            'nav.long': ' Довгострокова оренда',
            'nav.short': ' Короткострокова оренда',
            'nav.galeria': 'Галерея',
            'nav.kontakt': 'Контакти',

            /* ---- shared: buttons, contact, footer ---- */
            'btn.call': '<svg class="ico" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07 19.5 19.5 0 0 1-6-6 19.79 19.79 0 0 1-3.07-8.67A2 2 0 0 1 4.11 2h3a2 2 0 0 1 2 1.72c.127.96.361 1.903.7 2.81a2 2 0 0 1-.45 2.11L8.09 9.91a16 16 0 0 0 6 6l1.27-1.27a2 2 0 0 1 2.11-.45c.907.339 1.85.573 2.81.7A2 2 0 0 1 22 16.92z"/></svg> Подзвонити',
            'rating.badge': '★★★★★ Відгуки клієнтів у Google',
            'contact.hours': `<svg class="ico" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><circle cx="12" cy="12" r="10"/><polyline points="12 6 12 12 16 14"/></svg> Години роботи:
<br>
П'ятниця – середа: 11:00 – 19:00
<br>
Четвер — вихідний`,
            'loc.address': 'Краків, вул. Na Szaniec 6',
            'map.title': 'Як нас знайти',
            'foot.social': 'Ми в мережі',
            'foot.privacy': 'Політика конфіденційності',
            'form.namePh': `Ім'я (необов'язково)`,

            /* ---- shared: reviews ---- */
            'rev.title': "Відгуки клієнтів сервісу A.V.S.",
            'rev.author': 'Клієнт A.V.S.',
            'rev.q1': 'Класні фахівці + блискавичне обслуговування. Спочатку казали про 4 дні, а вже наступного дня зателефонували, що все готово. Дуже рекомендую!',
            'rev.q2': `Віддав велосипед на сервіс перед сезоном. Дуже задоволений сервісом і професійним підходом. До того ж хлопці дають реальні терміни й дотримуються їх. Рекомендую `,
            'rev.q3': 'Чудова веломайстерня! Обслуговування дуже професійне, ремонт зроблено швидко й якісно. Ціни справді чесні та конкурентні. Однозначно рекомендую.',
            'rev.googleBtn': '★ Усі відгуки в Google',
            /* ---- wypozyczalnia ---- */
            'rent.m.title': 'Прокат електровелосипедів у Кракові | -50% на перший тиждень | A.V.S. Rent & Service',
            'rent.m.keywords': "прокат велосипедів Краків, прокат електровелосипедів Краків, оренда велосипедів Краків, оренда електровелосипеда Краків, електровелосипед в оренду Краків, велосипед для кур'єра Краків",
            'rent.m.ogTitle': "Прокат електровелосипедів у Кракові | -50% на перший тиждень",
            'rent.m.ogDesc': "Прокат електровелосипедів у Кракові. Перший тиждень оренди на 50% дешевше при бронюванні від 2 тижнів.",
            'rent.m.ogAlt': "Електровелосипеди в оренду на березі Вісли в Кракові",
            'alt.hero': "Прокат електровелосипедів A.V.S. Rent & Service — два електровелосипеди біля води в Кракові",
            'alt.meski': "Чоловічий електровелосипед LESS.BIKE для короткострокової оренди",
            'alt.damski': "Жіночий електровелосипед LESS.BIKE для короткострокової оренди",
            'alt.gal1': "Прокат електровелосипедів у Кракові",
            'alt.gal2': "Електровелосипед з батареєю в оренду, Краків",
            'bk.weeks': "На тижні",
            'bk.hours': "Погодинно",
            'bk.from': "З якої дати",
            'bk.btn': "Забронювати через WhatsApp",
            'bk.preview': "Повідомлення:",
            'bk.fw': "1-й тиждень {x} zł при оренді від 2 тижнів",
            'bk.msgWeeks': "Добрий день! Хочу орендувати велосипед на тижні ({opt}).",
            'bk.msgHours': "Добрий день! Хочу орендувати велосипед погодинно ({opt}).",
            'bk.dateWeeks': "З {d}.",
            'bk.dateHours': "Дата: {d}.",
            'bk.msgGeneral': "Добрий день! Пишу з сайту avsrent.pl щодо оренди велосипеда.",
            'nav.faq': "Умови і FAQ",
            'rent.stripHours': "Пн–Ср, Пт–Нд 11:00–19:00",
            'rent.modelSpecs': "до 25 км/год · зарядний пристрій у комплекті",
            'faq.title': "Умови оренди та FAQ",
            'faq.intro': "Найважливіше перед орендою. Маєте інше питання? Зателефонуйте або напишіть у WhatsApp.",
            'faq.q1': "Яка застава?",
            'faq.a1': "Застава — <strong>200 zł</strong>, однакова незалежно від терміну оренди та конфігурації батарей. Повертаємо її, коли ви здаєте велосипед.",
            'faq.q2': "Які документи потрібні?",
            'faq.a2': "Достатньо документа, що посвідчує особу. Під час отримання велосипеда підписуємо договір оренди.",
            'faq.q3': "Скільки км я проїду на одному заряді?",
            'faq.q4': "Де заряджати батарею і скільки це триває?",
            'faq.a4': "Зарядний пристрій видаємо разом із велосипедом, тож батарею можна заряджати вдома. Повна зарядка однієї батареї триває близько 6 годин.",
            'faq.q5': "Що робити, якщо велосипед зламається?",
            'faq.a5': "Сервіс — з нашого боку, у нас власна веломайстерня. Зателефонуйте або напишіть, а якщо ремонт триватиме довше, отримаєте підмінний велосипед.",
            'faq.q6': "Чи підходить велосипед для роботи кур’єром?",
            'faq.a6': "Так — підходить для роботи в Glovo, Wolt, Uber Eats та інших застосунках. Тримач для телефона видаємо разом із велосипедом, а з двома батареями запас ходу — до 180 км.",
            'faq.q7': "Чи можна продовжити оренду?",
            'faq.a7': "Так — просто зателефонуйте або напишіть нам (телефон, WhatsApp).",
            'faq.q8': "Як можна оплатити?",
            'faq.a8': "BLIK, карткою, готівкою або переказом.",
            'rev.intro': "Прокат веде команда веломайстерні A.V.S. — велосипеди з прокату ми обслуговуємо й ремонтуємо самі.",
            'faq.a3': "<p>Залежить від конфігурації батарей:</p><table class=\"v-faq-table\"><tr><th>1 батарея</th><td>до 70 км</td></tr><tr><th>2 батареї 15+15 Ah</th><td>до 100 км</td></tr><tr><th>2 батареї 15+25 Ah</th><td>до 120 км</td></tr><tr><th>2 батареї 20+25 Ah</th><td>до 150 км</td></tr><tr><th>2 батареї 20+35 Ah</th><td>до 180 км</td></tr></table><p>Це максимальні значення — реальний запас ходу залежить від ваги, режиму підтримки, рельєфу та погоди.</p>",
            'rent.range1': "запас ходу до 70 км",
            'rent.range2': "запас ходу до 100 км",
            'rent.range3': "запас ходу до 120 км",
            'rent.range4': "запас ходу до 150 км",
            'rent.range5': "запас ходу до 180 км",
            'rent.chipNum': 'від 100 zł',
            'rent.chipSub': '/ тиждень',
            'rent.m.desc': "Прокат електровелосипедів у Кракові — A.V.S. Rent & Service. Довгострокова оренда (перший тиждень -50% при бронюванні від 2 тижнів) та короткострокова (2 години — 80 zł).",
            'rent.stKicker': ' Короткострокова оренда · Новинка',
            'rent.stTitle': 'Велосипеди на години',
            'rent.stIntro': 'Оренда від 2 годин, без бронювання на тиждень. Два нові електровелосипеди (чоловічий і жіночий) — ідеально на кілька годин або цілий день оглядин Кракова.',
            'rent.stCard1': 'Електровелосипед чоловічий',
            'rent.stCard2': 'Електровелосипед жіночий',
            'rent.tariff1': "2 години (мінімум)",
            'rent.tariff3': '24 години',
            'rent.stMin': "Кожна наступна година: 40 zł",
            'rent.h1': 'Прокат електровелосипедів<br>Краків',
            'rent.heroP': 'Два варіанти оренди: <strong>довгострокова</strong> (від тижня) та <strong>короткострокова</strong> (від 2 годин) — обирайте, що підходить вашим планам.',
            'rent.sw1Sub': 'від тижня · -50% при бронюванні від 2 тиж.',
            'rent.sw2Sub': "погодинно · 2 год — 80 zł",
            'rent.promoStrip': ' Довгострокова оренда: забронюйте велосипед мінімум на 2 тижні — і перший тиждень коштує <strong>на 50% дешевше</strong>! Акція діє для довгострокової оренди при бронюванні телефоном або через WhatsApp.',
            'rent.cbTitle': 'Залиште номер — ми передзвонимо',
            'rent.cbP': `Немає часу телефонувати? Залиште свій номер — ми зв'яжемося з вами й допоможемо обрати велосипед.`,
            'rent.cbPhonePh': 'Ваш номер телефону',
            'rent.cbConsent': 'Погоджуюся на обробку моїх персональних даних для зворотного контакту згідно з <a href="/polityka-prywatnosci" target="_blank">політикою конфіденційності</a>.',
            'rent.cbSubmit': 'Замовити дзвінок',
            'rent.jsSending': 'Надсилання...',
            'rent.jsOk': 'Дякуємо! Ми передзвонимо якнайшвидше.',
            'rent.jsErr': 'Щось пішло не так. Спробуйте ще раз або зателефонуйте: +48 690 202 665.',
            'rent.hiwTitle': 'Як працює оренда?',
            'rent.hiw1': 'Оберіть модель велосипеда та термін оренди.',
            'rent.hiw2': `Зв'яжіться з нами телефоном або через WhatsApp.`,
            'rent.hiw3': 'Заберіть справний, чистий велосипед на вул. Na Szaniec 6 у Кракові.',
            'rent.cenKicker': ' Довгострокова оренда',
            'rent.cenTitle': 'Наші велосипеди та ціни',
            'rent.cenIntro': 'Оренда від тижня. Ми пропонуємо одну перевірену модель електровелосипеда в різних конфігураціях батареї — оберіть потрібний запас ходу.',
            'rent.bat1': '1 батарея',
            'rent.bat2': '2 батареї 15+15 Аг',
            'rent.bat3': '2 батареї 15+25 Аг',
            'rent.bat4': '2 батареї 20+25 Аг',
            'rent.bat5': '2 батареї 20+35 Аг',
            'rent.perWeek': 'за тиждень оренди',
            'rent.fw1': 'Перший тиждень: <strong>100 zł</strong> (замість 200 zł)*',
            'rent.fw2': 'Перший тиждень: <strong>110 zł</strong> (замість 220 zł)*',
            'rent.fw3': 'Перший тиждень: <strong>125 zł</strong> (замість 250 zł)*',
            'rent.fw4': 'Перший тиждень: <strong>135 zł</strong> (замість 270 zł)*',
            'rent.fw5': 'Перший тиждень: <strong>150 zł</strong> (замість 300 zł)*',
            'rent.cenNote': "* Акція -50% на перший тиждень діє при бронюванні мінімум на 2 тижні. Запас ходу — максимальне значення, залежить від ваги, режиму підтримки та погоди. Ціни орієнтовні — точну наявність та умови оренди підтверджуємо телефоном або через WhatsApp.",
            'rent.galTitle': 'Наші велосипеди',
            'rent.bookTitle': 'Забронюйте велосипед вже сьогодні',
            'rent.bookP': "Довгострокова оренда: <strong>-50% на перший тиждень</strong> при бронюванні від 2 тижнів! Короткострокова оренда: <strong>2 години — 80 zł</strong>, кожна наступна година 40 zł. Зателефонуйте або напишіть — допоможемо обрати варіант.",
            'rent.callout': ' Потрібен також сервіс велосипеда? Ми виконуємо ремонт, огляди та обслуговування велосипедів — і звичайних, і електричних. <a href="/#uslugi" class="inline-link">Наші сервісні послуги →</a>',

            /* ---- polityka-prywatnosci ---- */
            'priv.m.title': 'Політика конфіденційності | A.V.S. Rent & Service',
            'priv.h1': 'Політика конфіденційності',
            'priv.intro': 'Ця політика конфіденційності визначає правила обробки персональних даних користувачів сайту avsrent.pl, яким керує A.V.S. Rent &amp; Service із місцезнаходженням у Кракові, вул. Na Szaniec 6.',
            'priv.h2a': 'Розпорядник даних',
            'priv.pa': 'Розпорядником персональних даних є A.V.S. Rent &amp; Service, вул. Na Szaniec 6, Краків. Контакт: <a href="mailto:a.v.s.serwis@gmail.com">a.v.s.serwis@gmail.com</a>, тел. <a href="tel:+48690202665">+48 690 202 665</a>.',
            'priv.h2b': 'Які дані ми збираємо',
            'priv.pb': 'Через контактну форму «Залиште номер — ми передзвонимо» ми збираємо ім’я (необов’язково) та номер телефону. Ці дані використовуються виключно для зворотного контакту щодо запиту про оренду або сервіс велосипеда.',
            'priv.h2c': 'Мета та підстава обробки',
            'priv.pc': 'Дані обробляються з метою надання відповіді на запит та підготовки пропозиції оренди чи сервісу велосипеда на підставі ст. 6 п. 1 літ. a і b GDPR (згода та дії перед укладенням договору на вимогу суб’єкта даних).',
            'priv.h2d': 'Строк зберігання даних',
            'priv.pd': 'Дані зберігаються протягом строку, необхідного для обробки запиту, але не довше 12 місяців від останнього контакту, якщо довший строк не випливає з чинного законодавства.',
            'priv.h2e': 'Права користувача',
            'priv.pe': 'Суб’єкт даних має право на доступ до даних, їх виправлення, видалення, обмеження обробки, перенесення даних та заперечення проти обробки, а також право подати скаргу до наглядового органу із захисту персональних даних. Згоду на обробку даних можна відкликати в будь-який момент, звернувшись до розпорядника за наведеними вище контактами.',
            'priv.h2f': 'Одержувачі даних',
            'priv.pf': 'Дані, надіслані через контактну форму, обробляються за допомогою сервісу Web3Forms, який діє як обробник даних для доставки повідомлення розпоряднику.',
            'priv.h2g': 'Файли cookie',
            'priv.pg': "<p>Сайт використовує файли cookie та подібні технології (пам’ять браузера).</p><ul><li><strong>Необхідні</strong> – запам’ятовують вибрану мову сайту та ваше рішення щодо cookie. Згода не потрібна.</li><li><strong>Статистичні</strong> – Google Tag Manager і Google Analytics: кількість відвідувань і те, як користуються сайтом.</li><li><strong>Маркетингові</strong> – Google Ads і Meta Pixel (Facebook, Instagram): вимірювання ефективності реклами та показ реклами людям, які відвідали сайт.</li><li><strong>Карта Google</strong> – інтерактивна карта з нашою адресою; Google може при цьому зберігати власні файли cookie.</li></ul><p>Статистичні, маркетингові інструменти та карта працюють лише за вашою згодою (ст. 6 п. 1 літ. a GDPR), наданою кнопкою «Прийняти всі» в банері. Без згоди Meta Pixel і карта не завантажуються, а інструменти Google працюють в обмеженому режимі (Consent Mode) без збереження cookie. Постачальники: Google Ireland Ltd. і Meta Platforms Ireland Ltd.; дані можуть передаватися до США на підставі Data Privacy Framework або стандартних договірних положень.</p><p>Змінити або відкликати згоду можна будь-коли за посиланням «Налаштування cookies» внизу сторінки, а також видаливши cookie в налаштуваннях браузера. Відкликання згоди не впливає на законність обробки, здійсненої до цього.</p>",

            /* ---- 404 ---- */
            'e404.m.title': 'Сторінку не знайдено (404) | A.V.S. Rent & Service',
            'e404.p': 'Ой, цієї сторінки не існує або її було переміщено.',
            'e404.btn1': 'На головну сторінку',
            'e404.btn2': 'Прокат велосипедів',
            'e404.h2': 'Потрібна допомога?',
            'e404.p2': 'Зателефонуйте або напишіть нам — залюбки допоможемо.',

        },

        ru: {
            /* ---- shared: navigation ---- */
            'nav.start': 'Главная',
            'nav.wypozyczalnia': 'Прокат',
            'nav.long': ' Долгосрочная аренда',
            'nav.short': ' Краткосрочная аренда',
            'nav.galeria': 'Галерея',
            'nav.kontakt': 'Контакты',

            /* ---- shared: buttons, contact, footer ---- */
            'btn.call': '<svg class="ico" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07 19.5 19.5 0 0 1-6-6 19.79 19.79 0 0 1-3.07-8.67A2 2 0 0 1 4.11 2h3a2 2 0 0 1 2 1.72c.127.96.361 1.903.7 2.81a2 2 0 0 1-.45 2.11L8.09 9.91a16 16 0 0 0 6 6l1.27-1.27a2 2 0 0 1 2.11-.45c.907.339 1.85.573 2.81.7A2 2 0 0 1 22 16.92z"/></svg> Позвонить',
            'rating.badge': '★★★★★ Отзывы клиентов в Google',
            'contact.hours': `<svg class="ico" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><circle cx="12" cy="12" r="10"/><polyline points="12 6 12 12 16 14"/></svg> Часы работы:
<br>
Пятница – среда: 11:00 – 19:00
<br>
Четверг — выходной`,
            'loc.address': 'Краков, ул. Na Szaniec 6',
            'map.title': 'Как нас найти',
            'foot.social': 'Мы в сети',
            'foot.privacy': 'Политика конфиденциальности',
            'form.namePh': 'Имя (необязательно)',

            /* ---- shared: reviews ---- */
            'rev.title': "Отзывы клиентов сервиса A.V.S.",
            'rev.author': 'Клиент A.V.S.',
            'rev.q1': 'Классные специалисты + молниеносное обслуживание. Сначала говорили о 4 днях, а уже на следующий день позвонили, что всё готово. Очень рекомендую!',
            'rev.q2': `Отдал велосипед на сервис перед сезоном. Очень доволен сервисом и профессиональным подходом. К тому же ребята дают реальные сроки и соблюдают их. Рекомендую `,
            'rev.q3': 'Отличная веломастерская! Обслуживание очень профессиональное, ремонт сделан быстро и качественно. Цены действительно честные и конкурентные. Однозначно рекомендую.',
            'rev.googleBtn': '★ Все отзывы в Google',
            /* ---- wypozyczalnia ---- */
            'rent.m.title': 'Прокат электровелосипедов в Кракове | -50% на первую неделю | A.V.S. Rent & Service',
            'rent.m.ogTitle': "Прокат электровелосипедов в Кракове | -50% на первую неделю",
            'rent.m.ogDesc': "Прокат электровелосипедов в Кракове. Первая неделя аренды на 50% дешевле при брони от 2 недель.",
            'rent.m.ogAlt': "Электровелосипеды в аренду на берегу Вислы в Кракове",
            'alt.hero': "Прокат электровелосипедов A.V.S. Rent & Service — два электровелосипеда у воды в Кракове",
            'alt.meski': "Мужской электровелосипед LESS.BIKE для краткосрочной аренды",
            'alt.damski': "Женский электровелосипед LESS.BIKE для краткосрочной аренды",
            'alt.gal1': "Прокат электровелосипедов в Кракове",
            'alt.gal2': "Электровелосипед с батареей в аренду, Краков",
            'bk.weeks': "На недели",
            'bk.hours': "На часы",
            'bk.from': "С какой даты",
            'bk.btn': "Забронировать через WhatsApp",
            'bk.preview': "Сообщение:",
            'bk.fw': "1-я неделя {x} zł при аренде от 2 недель",
            'bk.msgWeeks': "Здравствуйте! Хочу арендовать велосипед на недели ({opt}).",
            'bk.msgHours': "Здравствуйте! Хочу арендовать велосипед на часы ({opt}).",
            'bk.dateWeeks': "С {d}.",
            'bk.dateHours': "Дата: {d}.",
            'bk.msgGeneral': "Здравствуйте! Пишу с сайта avsrent.pl по поводу аренды велосипеда.",
            'nav.faq': "Условия и FAQ",
            'rent.stripHours': "Пн–Ср, Пт–Вс 11:00–19:00",
            'rent.modelSpecs': "до 25 км/ч · зарядное устройство в комплекте",
            'faq.title': "Условия аренды и FAQ",
            'faq.intro': "Самое важное перед арендой. Есть другой вопрос? Позвоните или напишите в WhatsApp.",
            'faq.q1': "Какой залог?",
            'faq.a1': "Залог — <strong>200 zł</strong>, одинаковый независимо от срока аренды и конфигурации батарей. Возвращаем его при возврате велосипеда.",
            'faq.q2': "Какие нужны документы?",
            'faq.a2': "Достаточно документа, удостоверяющего личность. При получении велосипеда подписываем договор аренды.",
            'faq.q3': "Сколько км я проеду на одном заряде?",
            'faq.q4': "Где заряжать батарею и сколько это занимает?",
            'faq.a4': "Зарядное устройство выдаём вместе с велосипедом, так что батарею можно заряжать дома. Полная зарядка одной батареи занимает около 6 часов.",
            'faq.q5': "Что делать, если велосипед сломается?",
            'faq.a5': "Сервис — с нашей стороны, у нас своя веломастерская. Позвоните или напишите, а если ремонт займёт больше времени, выдадим подменный велосипед.",
            'faq.q6': "Подходит ли велосипед для работы курьером?",
            'faq.a6': "Да — подходит для работы в Glovo, Wolt, Uber Eats и других приложениях. Держатель для телефона выдаём вместе с велосипедом, а с двумя батареями запас хода — до 180 км.",
            'faq.q7': "Можно ли продлить аренду?",
            'faq.a7': "Да — просто позвоните или напишите нам (телефон, WhatsApp).",
            'faq.q8': "Как можно оплатить?",
            'faq.a8': "BLIK, картой, наличными или переводом.",
            'rev.intro': "Прокат ведёт команда веломастерской A.V.S. — велосипеды из проката мы обслуживаем и ремонтируем сами.",
            'faq.a3': "<p>Зависит от конфигурации батарей:</p><table class=\"v-faq-table\"><tr><th>1 батарея</th><td>до 70 км</td></tr><tr><th>2 батареи 15+15 Ah</th><td>до 100 км</td></tr><tr><th>2 батареи 15+25 Ah</th><td>до 120 км</td></tr><tr><th>2 батареи 20+25 Ah</th><td>до 150 км</td></tr><tr><th>2 батареи 20+35 Ah</th><td>до 180 км</td></tr></table><p>Это максимальные значения — реальный запас хода зависит от веса, режима поддержки, рельефа и погоды.</p>",
            'rent.range1': "запас хода до 70 км",
            'rent.range2': "запас хода до 100 км",
            'rent.range3': "запас хода до 120 км",
            'rent.range4': "запас хода до 150 км",
            'rent.range5': "запас хода до 180 км",
            'rent.chipNum': 'от 100 zł',
            'rent.chipSub': '/ неделя',
            'rent.m.desc': "Прокат электровелосипедов в Кракове — A.V.S. Rent & Service. Долгосрочная аренда (первая неделя -50% при брони от 2 недель) и краткосрочная (2 часа — 80 zł).",
            'rent.m.keywords': 'аренда электровелосипеда, прокат электровелосипедов, электровелосипед напрокат, электровелосипед в аренду, аренда электровелосипеда краков, аренда велосипеда, прокат велосипеда, велосипед в аренду, велосипед напрокат, долгосрочная аренда велосипедов, долгосрочный прокат велосипедов, прокат велосипеда на месяц, прокат и ремонт велосипедов, пункт проката велосипедов, электробайк аренда, электровелосипед прокат, аренда велосипеда для курьера, аренда велосипеда на месяц, аренда велосипеда на неделю, аренда электровелосипеда для доставки, аренда электровелосипеда для курьеров, аренда электровелосипеда на месяц, аренда электровелосипеда на неделю, взять в аренду электровелосипед, электровелосипед для курьера, электровелосипед курьер, электровелосипеды для курьеров, лучший электровелосипед для курьера, электрический велосипед для курьера, велосипед для доставки еды, доставка еды на велосипеде, электровелосипед для глово, электровелосипед для вольт, электровелосипед для болт фуд',
            'rent.stKicker': ' Краткосрочная аренда · Новинка',
            'rent.stTitle': 'Велосипеды на часы',
            'rent.stIntro': 'Аренда от 2 часов, без брони на неделю. Два новых электровелосипеда (мужской и женский) — идеально на несколько часов или целый день осмотра Кракова.',
            'rent.stCard1': 'Электровелосипед мужской',
            'rent.stCard2': 'Электровелосипед женский',
            'rent.tariff1': "2 часа (минимум)",
            'rent.tariff3': '24 часа',
            'rent.stMin': "Каждый следующий час: 40 zł",
            'rent.h1': 'Прокат электровелосипедов<br>Краков',
            'rent.heroP': 'Два варианта аренды: <strong>долгосрочная</strong> (от недели) и <strong>краткосрочная</strong> (от 2 часов) — выбирайте, что подходит вашим планам.',
            'rent.sw1Sub': 'от недели · -50% при брони от 2 нед.',
            'rent.sw2Sub': "на часы · 2 ч — 80 zł",
            'rent.promoStrip': ' Долгосрочная аренда: забронируйте велосипед минимум на 2 недели — и первая неделя стоит <strong>на 50% дешевле</strong>! Акция действует для долгосрочной аренды при брони по телефону или через WhatsApp.',
            'rent.cbTitle': 'Оставьте номер — мы перезвоним',
            'rent.cbP': 'Нет времени звонить? Оставьте свой номер — мы свяжемся с вами и поможем выбрать велосипед.',
            'rent.cbPhonePh': 'Ваш номер телефона',
            'rent.cbConsent': 'Согласен на обработку моих персональных данных для обратной связи согласно <a href="/polityka-prywatnosci" target="_blank">политике конфиденциальности</a>.',
            'rent.cbSubmit': 'Заказать звонок',
            'rent.jsSending': 'Отправка...',
            'rent.jsOk': 'Спасибо! Мы перезвоним как можно скорее.',
            'rent.jsErr': 'Что-то пошло не так. Попробуйте ещё раз или позвоните: +48 690 202 665.',
            'rent.hiwTitle': 'Как работает аренда?',
            'rent.hiw1': 'Выберите модель велосипеда и срок аренды.',
            'rent.hiw2': 'Свяжитесь с нами по телефону или через WhatsApp.',
            'rent.hiw3': 'Заберите исправный, чистый велосипед на ул. Na Szaniec 6 в Кракове.',
            'rent.cenKicker': ' Долгосрочная аренда',
            'rent.cenTitle': 'Наши велосипеды и цены',
            'rent.cenIntro': 'Аренда от недели. Мы предлагаем одну проверенную модель электровелосипеда в разных конфигурациях батареи — выберите нужный запас хода.',
            'rent.bat1': '1 батарея',
            'rent.bat2': '2 батареи 15+15 Ач',
            'rent.bat3': '2 батареи 15+25 Ач',
            'rent.bat4': '2 батареи 20+25 Ач',
            'rent.bat5': '2 батареи 20+35 Ач',
            'rent.perWeek': 'за неделю аренды',
            'rent.fw1': 'Первая неделя: <strong>100 zł</strong> (вместо 200 zł)*',
            'rent.fw2': 'Первая неделя: <strong>110 zł</strong> (вместо 220 zł)*',
            'rent.fw3': 'Первая неделя: <strong>125 zł</strong> (вместо 250 zł)*',
            'rent.fw4': 'Первая неделя: <strong>135 zł</strong> (вместо 270 zł)*',
            'rent.fw5': 'Первая неделя: <strong>150 zł</strong> (вместо 300 zł)*',
            'rent.cenNote': "* Акция -50% на первую неделю действует при брони минимум на 2 недели. Запас хода — максимальное значение, зависит от веса, режима поддержки и погоды. Цены ориентировочные — точное наличие и условия аренды подтверждаем по телефону или через WhatsApp.",
            'rent.galTitle': 'Наши велосипеды',
            'rent.bookTitle': 'Забронируйте велосипед уже сегодня',
            'rent.bookP': "Долгосрочная аренда: <strong>-50% на первую неделю</strong> при брони от 2 недель! Краткосрочная аренда: <strong>2 часа — 80 zł</strong>, каждый следующий час 40 zł. Позвоните или напишите — поможем выбрать вариант.",
            'rent.callout': ' Нужен также сервис велосипеда? Мы выполняем ремонт, осмотры и обслуживание велосипедов — и обычных, и электрических. <a href="/#uslugi" class="inline-link">Наши сервисные услуги →</a>',

            /* ---- polityka-prywatnosci ---- */
            'priv.m.title': 'Политика конфиденциальности | A.V.S. Rent & Service',
            'priv.h1': 'Политика конфиденциальности',
            'priv.intro': 'Настоящая политика конфиденциальности определяет правила обработки персональных данных пользователей сайта avsrent.pl, управляемого A.V.S. Rent &amp; Service с местонахождением в Кракове, ул. Na Szaniec 6.',
            'priv.h2a': 'Оператор данных',
            'priv.pa': 'Оператором персональных данных является A.V.S. Rent &amp; Service, ул. Na Szaniec 6, Краков. Контакт: <a href="mailto:a.v.s.serwis@gmail.com">a.v.s.serwis@gmail.com</a>, тел. <a href="tel:+48690202665">+48 690 202 665</a>.',
            'priv.h2b': 'Какие данные мы собираем',
            'priv.pb': 'Через контактную форму «Оставьте номер — мы перезвоним» мы собираем имя (необязательно) и номер телефона. Эти данные используются исключительно для обратной связи по запросу об аренде или сервисе велосипеда.',
            'priv.h2c': 'Цель и основание обработки',
            'priv.pc': 'Данные обрабатываются с целью ответа на запрос и подготовки предложения аренды или сервиса велосипеда на основании ст. 6 п. 1 подп. a и b GDPR (согласие и действия перед заключением договора по требованию субъекта данных).',
            'priv.h2d': 'Срок хранения данных',
            'priv.pd': 'Данные хранятся в течение срока, необходимого для обработки запроса, но не более 12 месяцев с последнего контакта, если более длительный срок не вытекает из действующего законодательства.',
            'priv.h2e': 'Права пользователя',
            'priv.pe': 'Субъект данных имеет право на доступ к данным, их исправление, удаление, ограничение обработки, перенос данных и возражение против обработки, а также право подать жалобу в надзорный орган по защите персональных данных. Согласие на обработку данных можно отозвать в любой момент, обратившись к оператору по указанным выше контактам.',
            'priv.h2f': 'Получатели данных',
            'priv.pf': 'Данные, отправленные через контактную форму, обрабатываются с помощью сервиса Web3Forms, который действует как обработчик данных для доставки сообщения оператору.',
            'priv.h2g': 'Файлы cookie',
            'priv.pg': "<p>Сайт использует файлы cookie и похожие технологии (память браузера).</p><ul><li><strong>Необходимые</strong> – запоминают выбранный язык сайта и ваше решение по cookie. Согласие не требуется.</li><li><strong>Статистические</strong> – Google Tag Manager и Google Analytics: количество посещений и то, как используется сайт.</li><li><strong>Маркетинговые</strong> – Google Ads и Meta Pixel (Facebook, Instagram): измерение эффективности рекламы и показ рекламы людям, которые посетили сайт.</li><li><strong>Карта Google</strong> – интерактивная карта с нашим адресом; Google может при этом сохранять собственные файлы cookie.</li></ul><p>Статистические, маркетинговые инструменты и карта работают только с вашего согласия (ст. 6 п. 1 лит. a GDPR), данного кнопкой «Принять все» в баннере. Без согласия Meta Pixel и карта не загружаются, а инструменты Google работают в ограниченном режиме (Consent Mode) без сохранения cookie. Поставщики: Google Ireland Ltd. и Meta Platforms Ireland Ltd.; данные могут передаваться в США на основании Data Privacy Framework или стандартных договорных положений.</p><p>Изменить или отозвать согласие можно в любой момент по ссылке «Настройки cookies» внизу страницы, а также удалив cookie в настройках браузера. Отзыв согласия не влияет на законность обработки, выполненной до него.</p>",

            /* ---- 404 ---- */
            'e404.m.title': 'Страница не найдена (404) | A.V.S. Rent & Service',
            'e404.p': 'Упс, этой страницы не существует или она была перемещена.',
            'e404.btn1': 'На главную страницу',
            'e404.btn2': 'Прокат велосипедов',
            'e404.h2': 'Нужна помощь?',
            'e404.p2': 'Позвоните или напишите нам — с радостью поможем.',

        },

        en: {
            /* ---- shared: navigation ---- */
            'nav.start': 'Home',
            'nav.wypozyczalnia': 'Bike rental',
            'nav.long': ' Long-term rental',
            'nav.short': ' Short-term rental',
            'nav.galeria': 'Gallery',
            'nav.kontakt': 'Contact',

            /* ---- shared: buttons, contact, footer ---- */
            'btn.call': '<svg class="ico" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07 19.5 19.5 0 0 1-6-6 19.79 19.79 0 0 1-3.07-8.67A2 2 0 0 1 4.11 2h3a2 2 0 0 1 2 1.72c.127.96.361 1.903.7 2.81a2 2 0 0 1-.45 2.11L8.09 9.91a16 16 0 0 0 6 6l1.27-1.27a2 2 0 0 1 2.11-.45c.907.339 1.85.573 2.81.7A2 2 0 0 1 22 16.92z"/></svg> Call us',
            'rating.badge': '★★★★★ Customer reviews on Google',
            'contact.hours': `<svg class="ico" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><circle cx="12" cy="12" r="10"/><polyline points="12 6 12 12 16 14"/></svg> Opening hours:
<br>
Friday – Wednesday: 11:00 – 19:00
<br>
Thursday: closed`,
            'loc.address': 'Kraków, ul. Na Szaniec 6',
            'map.title': 'Find us',
            'foot.social': 'Follow us',
            'foot.privacy': 'Privacy policy',
            'form.namePh': 'Name (optional)',

            /* ---- shared: reviews ---- */
            'rev.title': "Reviews from A.V.S. service customers",
            'rev.author': 'A.V.S. customer',
            'rev.q1': 'Great pros + express service. I was initially told 4 days, but the next day I got a call saying everything was ready. Highly recommend!',
            'rev.q2': 'I brought my bike in for a pre-season service. I’m really happy with the service and the professional approach. What’s more, the guys give realistic timeframes and stick to them. Recommended ',
            'rev.q3': 'Excellent bike workshop! Very professional service, the repair was done quickly and thoroughly. Prices are genuinely fair and competitive. Definitely recommend.',
            'rev.googleBtn': '★ See all Google reviews',
            /* ---- wypozyczalnia ---- */
            'rent.m.title': 'Electric Bike Rental Kraków | -50% on the first week | A.V.S. Rent & Service',
            'rent.m.ogTitle': "Electric Bike Rental Kraków | -50% on the first week",
            'rent.m.ogDesc': "Electric bike rental in Kraków. The first week is 50% off when you book 2 weeks or more.",
            'rent.m.ogAlt': "Electric bikes for rent by the Vistula river in Kraków",
            'alt.hero': "A.V.S. Rent & Service electric bike rental — two e-bikes by the water in Kraków",
            'alt.meski': "Men’s LESS.BIKE e-bike for short-term rental",
            'alt.damski': "Women’s LESS.BIKE e-bike for short-term rental",
            'alt.gal1': "Electric bike rental in Kraków",
            'alt.gal2': "Electric bike with battery for rent, Kraków",
            'bk.weeks': "By the week",
            'bk.hours': "By the hour",
            'bk.from': "Start date",
            'bk.btn': "Book via WhatsApp",
            'bk.preview': "Message:",
            'bk.fw': "1st week {x} zł when renting 2+ weeks",
            'bk.msgWeeks': "Hello! I’d like to rent a bike by the week ({opt}).",
            'bk.msgHours': "Hello! I’d like to rent a bike by the hour ({opt}).",
            'bk.dateWeeks': "From {d}.",
            'bk.dateHours': "Date: {d}.",
            'bk.msgGeneral': "Hello! I’m writing from avsrent.pl about renting a bike.",
            'nav.faq': "Terms & FAQ",
            'rent.stripHours': "Mon–Wed, Fri–Sun 11:00–19:00",
            'rent.modelSpecs': "up to 25 km/h · charger included",
            'faq.title': "Rental terms & FAQ",
            'faq.intro': "The essentials before you rent. Another question? Call us or message us on WhatsApp.",
            'faq.q1': "Is there a deposit?",
            'faq.a1': "Yes, <strong>200 zł</strong> — the same regardless of the rental period or battery configuration. It is returned when you bring the bike back.",
            'faq.q2': "What documents do I need?",
            'faq.a2': "Just an identity document. We sign a rental agreement when you pick up the bike.",
            'faq.q3': "How far can I ride on one charge?",
            'faq.q4': "Where do I charge the battery and how long does it take?",
            'faq.a4': "The charger comes with the bike, so you can charge the battery at home. A full charge of one battery takes about 6 hours.",
            'faq.q5': "What if the bike breaks down?",
            'faq.a5': "Servicing is on us — we have our own bike workshop. Call or message us, and if the repair takes longer, you get a replacement bike.",
            'faq.q6': "Is the bike suitable for courier work?",
            'faq.a6': "Yes — it works well for Glovo, Wolt, Uber Eats and other apps. A phone holder comes with the bike, and with two batteries the range is up to 180 km.",
            'faq.q7': "Can I extend the rental?",
            'faq.a7': "Yes — just call or message us (phone, WhatsApp).",
            'faq.q8': "How can I pay?",
            'faq.a8': "BLIK, card, cash or bank transfer.",
            'rev.intro': "The rental is run by the A.V.S. bike service team — we maintain and repair our rental bikes ourselves.",
            'faq.a3': "<p>It depends on the battery configuration:</p><table class=\"v-faq-table\"><tr><th>1 battery</th><td>up to 70 km</td></tr><tr><th>2 batteries 15+15 Ah</th><td>up to 100 km</td></tr><tr><th>2 batteries 15+25 Ah</th><td>up to 120 km</td></tr><tr><th>2 batteries 20+25 Ah</th><td>up to 150 km</td></tr><tr><th>2 batteries 20+35 Ah</th><td>up to 180 km</td></tr></table><p>These are maximum values — real range depends on weight, assist level, terrain and weather.</p>",
            'rent.range1': "range up to 70 km",
            'rent.range2': "range up to 100 km",
            'rent.range3': "range up to 120 km",
            'rent.range4': "range up to 150 km",
            'rent.range5': "range up to 180 km",
            'rent.chipNum': 'from 100 zł',
            'rent.chipSub': '/ week',
            'rent.m.desc': "Electric bike rental in Kraków — A.V.S. Rent & Service. Long-term rental (first week -50% when booking 2 weeks or more) and short-term (2 hours — 80 zł).",
            'rent.m.keywords': 'electric bike rental krakow, electric bike rental, e bike rental, electric bicycle rental, rent a ebike, e bike for rent, rental e bike, electric cycle rent, electric bike to rent, rent bike electric, e bike rental near me, delivery e bike rental, rent electric cycle, electric rental bikes, bike rental electric, rent an ebike near me, electric cycle for rent, ebikes for rent, electric cycle on rent, rent e bike monthly, electric bikes to rent near me, long term electric bike rental, long term e bike rental, rent electric bike for uber, ebike for delivery, e bike rental for couriers, delivery bike rental, electric bike for uber eats, weekly e bike rental, rent electric bike for delivery, best ebike for delivery, e bike rental for food delivery, ebike monthly rental, best ebike for food delivery, electric bike for food delivery, electric cycle for delivery, rent bike for delivery, best electric bike for uber eats, bike rental for uber eats, ebikes for delivery, bike rental for delivery, electric bicycle for delivery, electric bike uber eats, electric bike for ubereats, e bike rental delivery, delivery bike for rent, ebikes for food delivery, electric bike long term rental, best electric delivery bikes, delivery bike to rent, delivery rental bikes, rent a bike for ubereats, electric bike for delivery purpose, electric bike for goods delivery, electric bike for glovo',
            'rent.stKicker': ' Short-term rental · New',
            'rent.stTitle': 'Bikes by the hour',
            'rent.stIntro': 'Rental from 2 hours, no weekly booking required. Two new electric bikes (men’s and women’s) — perfect for a few hours or a full day of sightseeing in Kraków.',
            'rent.stCard1': 'Men’s electric bike',
            'rent.stCard2': 'Women’s electric bike',
            'rent.tariff1': "2 hours (minimum)",
            'rent.tariff3': '24 hours',
            'rent.stMin': "Each additional hour: 40 zł",
            'rent.h1': 'Electric bike rental<br>Kraków',
            'rent.heroP': 'Two rental options: <strong>long-term</strong> (from a week) and <strong>short-term</strong> (from 2 hours) — choose what fits your plans.',
            'rent.sw1Sub': 'from a week · -50% when booking 2+ weeks',
            'rent.sw2Sub': "hourly · 2 h — 80 zł",
            'rent.promoStrip': ' Long-term rental: book a bike for at least 2 weeks and the first week costs <strong>50% less</strong>! The promotion applies to long-term rental and to bookings made by phone or WhatsApp.',
            'rent.cbTitle': 'Leave your number — we’ll call you back',
            'rent.cbP': 'No time to call? Leave your phone number and we’ll get in touch and help you choose a bike.',
            'rent.cbPhonePh': 'Your phone number',
            'rent.cbConsent': 'I consent to the processing of my personal data for the purpose of a callback, in accordance with the <a href="/polityka-prywatnosci" target="_blank">privacy policy</a>.',
            'rent.cbSubmit': 'Request a callback',
            'rent.jsSending': 'Sending...',
            'rent.jsOk': 'Thank you! We’ll call you back as soon as possible.',
            'rent.jsErr': 'Something went wrong. Please try again or call: +48 690 202 665.',
            'rent.hiwTitle': 'How does the rental work?',
            'rent.hiw1': 'Choose a bike model and rental period.',
            'rent.hiw2': 'Get in touch with us by phone or WhatsApp.',
            'rent.hiw3': 'Pick up a clean, fully working bike at ul. Na Szaniec 6 in Kraków.',
            'rent.cenKicker': ' Long-term rental',
            'rent.cenTitle': 'Our bikes and prices',
            'rent.cenIntro': 'Rental from a week. We rent out one proven electric bike model, available in various battery configurations — pick the range that suits you.',
            'rent.bat1': '1 battery',
            'rent.bat2': '2 batteries 15+15 Ah',
            'rent.bat3': '2 batteries 15+25 Ah',
            'rent.bat4': '2 batteries 20+25 Ah',
            'rent.bat5': '2 batteries 20+35 Ah',
            'rent.perWeek': 'per week of rental',
            'rent.fw1': 'First week: <strong>100 zł</strong> (instead of 200 zł)*',
            'rent.fw2': 'First week: <strong>110 zł</strong> (instead of 220 zł)*',
            'rent.fw3': 'First week: <strong>125 zł</strong> (instead of 250 zł)*',
            'rent.fw4': 'First week: <strong>135 zł</strong> (instead of 270 zł)*',
            'rent.fw5': 'First week: <strong>150 zł</strong> (instead of 300 zł)*',
            'rent.cenNote': "* The -50% first-week promotion applies to bookings of at least 2 weeks. Range is a maximum value and depends on rider weight, assist level and weather. Prices are approximate — exact availability and rental terms are confirmed by phone or WhatsApp.",
            'rent.galTitle': 'Our bikes',
            'rent.bookTitle': 'Book a bike today',
            'rent.bookP': "Long-term rental: <strong>-50% on the first week</strong> when booking 2+ weeks! Short-term rental: <strong>2 hours — 80 zł</strong>, each additional hour 40 zł. Call or message us and we’ll help you pick the right option.",
            'rent.callout': ' Need a bike service too? We handle repairs, inspections and maintenance for bikes — both regular and electric. <a href="/#uslugi" class="inline-link">See our service options →</a>',

            /* ---- polityka-prywatnosci ---- */
            'priv.m.title': 'Privacy policy | A.V.S. Rent & Service',
            'priv.h1': 'Privacy policy',
            'priv.intro': 'This privacy policy sets out the rules for processing the personal data of users of the avsrent.pl website, operated by A.V.S. Rent &amp; Service, based in Kraków, ul. Na Szaniec 6.',
            'priv.h2a': 'Data controller',
            'priv.pa': 'The controller of personal data is A.V.S. Rent &amp; Service, ul. Na Szaniec 6, Kraków. Contact: <a href="mailto:a.v.s.serwis@gmail.com">a.v.s.serwis@gmail.com</a>, tel. <a href="tel:+48690202665">+48 690 202 665</a>.',
            'priv.h2b': 'What data we collect',
            'priv.pb': 'Through the "Leave your number — we’ll call you back" contact form we collect a name (optional) and a phone number. This data is used solely for a callback related to a rental or bike service enquiry.',
            'priv.h2c': 'Purpose and legal basis of processing',
            'priv.pc': 'Data is processed in order to respond to an enquiry and prepare a rental or bike service offer, on the basis of Art. 6(1)(a) and (b) GDPR (consent and steps taken prior to entering into a contract at the request of the data subject).',
            'priv.h2d': 'Data retention period',
            'priv.pd': 'Data is stored for the period necessary to handle the enquiry, no longer than 12 months from the last contact, unless a longer period is required by applicable law.',
            'priv.h2e': 'Your rights',
            'priv.pe': 'The data subject has the right to access their data, rectify it, erase it, restrict processing, transfer the data and object to processing, as well as the right to lodge a complaint with the supervisory authority for personal data protection. Consent to data processing may be withdrawn at any time by contacting the controller using the details above.',
            'priv.h2f': 'Data recipients',
            'priv.pf': 'Data submitted via the contact form is handled through the Web3Forms service, which acts as a data processor to deliver the message to the controller.',
            'priv.h2g': 'Cookies',
            'priv.pg': "<p>This website uses cookies and similar technologies (browser storage).</p><ul><li><strong>Necessary</strong> – remember the selected language and your cookie choice. No consent required.</li><li><strong>Statistics</strong> – Google Tag Manager and Google Analytics: number of visits and how the site is used.</li><li><strong>Marketing</strong> – Google Ads and Meta Pixel (Facebook, Instagram): measuring ad performance and showing ads to people who visited the site.</li><li><strong>Google Maps</strong> – an interactive map with our location; Google may set its own cookies.</li></ul><p>Statistics and marketing tools and the map run only with your consent (Art. 6(1)(a) GDPR), given with the “Accept all” button in the banner. Without consent, Meta Pixel and the map are not loaded, and Google tools run in a limited mode (Consent Mode) without storing cookies. Providers: Google Ireland Ltd. and Meta Platforms Ireland Ltd.; data may be transferred to the USA under the Data Privacy Framework or standard contractual clauses.</p><p>You can change or withdraw your consent at any time via “Cookie settings” at the bottom of the page, or by deleting cookies in your browser settings. Withdrawing consent does not affect the lawfulness of processing carried out before it.</p>",

            /* ---- 404 ---- */
            'e404.m.title': 'Page not found (404) | A.V.S. Rent & Service',
            'e404.p': 'Oops, this page doesn’t exist or has been moved.',
            'e404.btn1': 'Back to the home page',
            'e404.btn2': 'Bike rental',
            'e404.h2': 'Need help?',
            'e404.p2': 'Call or message us — we’ll be glad to help.',

        }
    };

    var LANG_HTML_ATTR = { pl: 'pl', ua: 'uk', ru: 'ru', en: 'en' };
    var FROM_HTML = { pl: 'pl', uk: 'ua', ru: 'ru', en: 'en' };
    var HOME = { pl: '/', ua: '/ua/', ru: '/ru/', en: '/en/' };

    function storedLang() {
        try { return localStorage.getItem('avs_lang') || 'pl'; } catch (e) { return 'pl'; }
    }
    function storeLang(l) {
        try { localStorage.setItem('avs_lang', l); } catch (e) {}
    }
    function currentLang() {
        return FROM_HTML[(document.documentElement.getAttribute('lang') || 'pl').slice(0, 2)] || 'pl';
    }

    // Exposed for inline page scripts that build strings in JS.
    // Returns the localized string for the page language, or null (caller keeps its PL literal).
    window.avsT = function (key) {
        var lang = currentLang();
        if (lang !== 'pl' && I18N[lang] && I18N[lang][key] != null) return I18N[lang][key];
        return null;
    };

    function ready(fn) {
        if (document.readyState !== 'loading') fn();
        else document.addEventListener('DOMContentLoaded', fn);
    }

    ready(function () {
        // Static per-language home pages: the HTML is already translated.
        var langLinks = [].slice.call(document.querySelectorAll('#nav-lang a[data-lang]'));
        if (langLinks.length) {
            storeLang(currentLang());
            langLinks.forEach(function (a) {
                a.addEventListener('click', function () { storeLang(a.getAttribute('data-lang')); });
            });
            return;
        }

        var htmlEl = document.documentElement;
        var textEls = [].slice.call(document.querySelectorAll('[data-i18n]'));
        var phEls = [].slice.call(document.querySelectorAll('[data-i18n-ph]'));
        var contentEls = [].slice.call(document.querySelectorAll('[data-i18n-content]'));
        var homeLinks = [].slice.call(document.querySelectorAll('a[href^="/#"], a[href="/"]'));
        var langButtons = [].slice.call(document.querySelectorAll('#nav-lang button'));

        // Capture the PL source of truth straight from the DOM.
        var plText = {}, plPh = {}, plContent = {};
        textEls.forEach(function (el) { plText[el.getAttribute('data-i18n')] = el.innerHTML; });
        phEls.forEach(function (el) { plPh[el.getAttribute('data-i18n-ph')] = el.getAttribute('placeholder') || ''; });
        contentEls.forEach(function (el) { plContent[el.getAttribute('data-i18n-content')] = el.getAttribute('content') || ''; });
        homeLinks.forEach(function (a) { a.setAttribute('data-href-pl', a.getAttribute('href')); });

        function pick(dict, plMap, key) {
            if (dict && dict[key] != null) return dict[key];
            return plMap[key];
        }

        function apply(lang) {
            if (lang !== 'pl' && !I18N[lang]) lang = 'pl';
            var dict = lang === 'pl' ? null : I18N[lang];

            textEls.forEach(function (el) {
                var v = pick(dict, plText, el.getAttribute('data-i18n'));
                if (v != null) el.innerHTML = v;
            });
            phEls.forEach(function (el) {
                var v = pick(dict, plPh, el.getAttribute('data-i18n-ph'));
                if (v != null) el.setAttribute('placeholder', v);
            });
            contentEls.forEach(function (el) {
                var v = pick(dict, plContent, el.getAttribute('data-i18n-content'));
                if (v != null) el.setAttribute('content', v);
            });
            homeLinks.forEach(function (a) {
                a.setAttribute('href', HOME[lang] + a.getAttribute('data-href-pl').slice(1));
            });

            htmlEl.setAttribute('lang', LANG_HTML_ATTR[lang] || 'pl');
            langButtons.forEach(function (b) {
                b.classList.toggle('active', b.getAttribute('data-lang') === lang);
            });
            storeLang(lang);
        }

        langButtons.forEach(function (b) {
            b.addEventListener('click', function () { apply(b.getAttribute('data-lang')); });
        });

        var saved = storedLang();
        if (saved !== 'pl' && I18N[saved]) apply(saved);
    });
})();
