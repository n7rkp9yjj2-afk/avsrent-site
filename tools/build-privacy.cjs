#!/usr/bin/env node
/* Generates the privacy policy (PL page + UA/RU/EN dictionaries) for BOTH sites.
 *
 *   node tools/build-privacy.cjs            (run from avsrent.pl/, expects ../avsserwis next to it)
 *
 * Fill in FIRMA below, run once, then deploy both sites. Text lives only here:
 * do not hand-edit the priv.* keys in i18n.js or the <section class="legal"> blocks.
 * Also writes the one-line company data into the footers (<!--firma-->…<!--/firma-->).
 */
'use strict';
const fs = require('fs');
const path = require('path');

/* ====== EDIT ME ====== */
const FIRMA = {
    name: 'Vitalii Kovalevskyi - a.v.s.rent',
    nip: '675-181-57-63',
    regon: '542130987',
    address: 'ul. Na Szaniec 6, 31-560 Kraków',
    email: 'a.v.s.serwis@gmail.com',
    phone: '+48 690 202 665',
    updated: { pl: '12.11.2026', uk: '12.11.2026', ru: '12.11.2026', en: '12 November 2026' }
};
/* ===================== */

const ROOT = path.resolve(__dirname, '..');
const SITES = {
    rent: { dir: ROOT, domain: 'avsrent.pl', brand: 'A.V.S. Rent & Service' },
    serwis: { dir: path.resolve(ROOT, '..', 'avsserwis'), domain: 'avsserwis.pl', brand: 'A.V.S. Serwis Rowerowy' }
};

const e = (s) => s.replace(/&/g, '&amp;');
const mail = `<a href="mailto:${FIRMA.email}">${FIRMA.email}</a>`;
const tel = `<a href="tel:${FIRMA.phone.replace(/\s/g, '')}">${FIRMA.phone}</a>`;

/* ---------- content: one function per language, returns {title,h1,intro,upd,sections:[[h,html]...]} ---------- */
const L = {};

L.pl = (s) => {
    const rent = s === 'rent';
    return {
        title: `Polityka prywatności | ${SITES[s].brand}`,
        h1: 'Polityka prywatności',
        intro: `Ta polityka wyjaśnia, jak przetwarzamy dane osobowe osób korzystających ze strony ${SITES[s].domain} i kontaktujących się z nami w sprawie ${rent ? 'wynajmu rowerów' : 'serwisu rowerów i części DUOTTS'}.`,
        upd: `Ostatnia aktualizacja: ${FIRMA.updated.pl}`,
        sections: [
            ['Administrator danych',
                `<p>Administratorem Twoich danych osobowych jest <strong>${FIRMA.name}</strong>, ${FIRMA.address}, NIP ${FIRMA.nip}, REGON ${FIRMA.regon}, prowadzący działalność pod marką A.V.S. Rent &amp; Service / A.V.S. Serwis Rowerowy.</p><p>Kontakt w sprawach danych osobowych: ${mail}, tel. ${tel}. Nie powoływaliśmy inspektora ochrony danych.</p>`],
            ['Jakie dane, w jakim celu i jak długo',
                '<ul>' +
                `<li><strong>Zapytania${rent ? ' i rezerwacje' : ''}</strong> (${rent ? 'formularze „Oddzwonimy” i „Rezerwacja”, ' : ''}telefon, WhatsApp, e-mail). Dane: imię (opcjonalnie), numer telefonu${rent ? ', wybrany wariant i termin' : ''}, treść wiadomości. Cel: odpowiedź na zapytanie${rent ? ', przygotowanie oferty i potwierdzenie rezerwacji' : ' i umówienie wizyty'}. Podstawa: art. 6 ust. 1 lit. b RODO (działania przed zawarciem umowy na Twoje żądanie) oraz lit. f (nasz uzasadniony interes: obsługa zapytań). Okres: do 12 miesięcy od ostatniego kontaktu.</li>` +
                (rent
                    ? '<li><strong>Umowa najmu</strong>. Dane: imię i nazwisko, adres, dane dokumentu tożsamości i numer PESEL (lub inny numer identyfikacyjny), telefon, e-mail, informacje o przebiegu najmu i płatnościach. Cel: zawarcie i wykonanie umowy, weryfikacja tożsamości najemcy, zabezpieczenie roszczeń (np. z tytułu uszkodzenia lub niezwrócenia roweru), rozliczenia. Podstawa: art. 6 ust. 1 lit. b, c (obowiązki podatkowe i księgowe) i f (dochodzenie i obrona roszczeń) RODO. Okres: czas trwania umowy, a potem do upływu terminu przedawnienia roszczeń; dokumenty księgowe – 5 lat od końca roku podatkowego. Dane identyfikacyjne przechowujemy w postaci zaszyfrowanej.</li>'
                    : '<li><strong>Zlecenia serwisowe i sprzedaż części</strong>. Dane: imię i nazwisko, telefon, opis usterki, a na Twoje żądanie – dane do faktury (np. nazwa firmy, NIP, adres). Cel: wykonanie usługi lub sprzedaży, rozliczenia, reklamacje i gwarancja. Podstawa: art. 6 ust. 1 lit. b, c (obowiązki podatkowe i księgowe) i f (dochodzenie i obrona roszczeń) RODO. Okres: czas realizacji zlecenia, a potem do upływu terminu przedawnienia roszczeń; dokumenty księgowe – 5 lat od końca roku podatkowego.</li>') +
                '<li><strong>Statystyka i reklama</strong> – opisane w części „Pliki cookies”.</li></ul>' +
                '<p>Podanie danych jest dobrowolne, ale bez nich nie możemy odpowiedzieć na zapytanie ani zawrzeć umowy. Nie podejmujemy decyzji w sposób zautomatyzowany.</p>'],
            ['Odbiorcy danych',
                '<p>Dane mogą otrzymywać podmioty, którym powierzamy ich przetwarzanie, oraz inni odbiorcy:</p><ul>' +
                `<li>dostawcy hostingu strony: ${rent ? 'OVH SAS (Francja)' : 'Cloudflare, Inc. (USA)'};</li>` +
                (rent ? '<li>Web3Forms – usługa dostarczająca do nas wiadomości z formularzy;</li>' : '') +
                '<li>dostawcy hostingu i kopii zapasowych naszych systemów (serwery w UE);</li>' +
                '<li>Meta Platforms Ireland Ltd. (WhatsApp) – gdy piszesz do nas przez WhatsApp; Google Ireland Ltd. i Meta Platforms Ireland Ltd. – narzędzia statystyczne i reklamowe, wyłącznie za Twoją zgodą;</li>' +
                '<li>w razie potrzeby: biuro rachunkowe, doradcy prawni, a także organy publiczne, gdy wymagają tego przepisy.</li></ul>'],
            ['Przekazywanie danych poza EOG',
                `<p>Część dostawców (Google, Meta, Cloudflare${rent ? ', Web3Forms' : ''}) może przetwarzać dane w USA. Opieramy się wtedy na decyzji Komisji Europejskiej o odpowiednim stopniu ochrony (Data Privacy Framework) albo na standardowych klauzulach umownych. Kopię zabezpieczeń możesz uzyskać, pisząc na ${FIRMA.email}.</p>`],
            ['Pliki cookies i podobne technologie',
                '<p>Do działania strony wystarczą dane niezbędne (zapamiętanie wybranego języka i Twojego wyboru w sprawie cookies) – nie wymagają zgody. Pozostałe narzędzia uruchamiamy tylko za zgodą, którą możesz wyrazić osobno dla każdej kategorii (art. 6 ust. 1 lit. a RODO i art. 173 Prawa telekomunikacyjnego):</p>' +
                '<ul><li><strong>Statystyka</strong> – Google Tag Manager i Google Analytics: liczba odwiedzin i sposób korzystania ze strony.</li>' +
                '<li><strong>Marketing</strong> – Google Ads i Meta Pixel (Facebook, Instagram): pomiar skuteczności reklam i wyświetlanie reklam osobom, które odwiedziły stronę.</li>' +
                '<li><strong>Mapa Google</strong> – interaktywna mapa z naszą lokalizacją; Google może zapisywać własne pliki cookies.</li></ul>' +
                '<p>Bez zgody Meta Pixel i mapa nie są ładowane, a narzędzia Google działają w trybie ograniczonym (Consent Mode), bez zapisywania plików cookies. Czcionki strony serwujemy z własnego serwera. Zgoda obowiązuje 12 miesięcy; możesz ją zmienić lub wycofać w każdej chwili przyciskiem „Ustawienia cookies” w stopce strony oraz usuwając cookies w przeglądarce. Wycofanie zgody nie wpływa na zgodność z prawem przetwarzania sprzed jej wycofania.</p>'],
            ['Twoje prawa',
                '<p>Masz prawo dostępu do danych, ich sprostowania, usunięcia, ograniczenia przetwarzania, przenoszenia oraz sprzeciwu wobec przetwarzania opartego na naszym uzasadnionym interesie (art. 15–21 RODO). Jeśli przetwarzamy dane na podstawie zgody, możesz ją wycofać w każdej chwili. Masz też prawo wnieść skargę do Prezesa Urzędu Ochrony Danych Osobowych (ul. Stawki 2, 00-193 Warszawa). Aby skorzystać z praw, napisz na ' + mail + '.</p>'],
            ['Zmiany polityki',
                '<p>Politykę aktualizujemy, gdy zmienia się sposób przetwarzania danych lub przepisy. Aktualna wersja jest zawsze na tej stronie.</p>']
        ]
    };
};

L.uk = (s) => {
    const rent = s === 'rent';
    return {
        title: `Політика конфіденційності | ${SITES[s].brand}`,
        h1: 'Політика конфіденційності',
        intro: `Ця політика пояснює, як ми обробляємо персональні дані осіб, які користуються сайтом ${SITES[s].domain} і звертаються до нас щодо ${rent ? 'оренди велосипедів' : 'сервісу велосипедів і запчастин DUOTTS'}.`,
        upd: `Остання редакція: ${FIRMA.updated.uk}`,
        sections: [
            ['Розпорядник даних',
                `<p>Розпорядником ваших персональних даних є <strong>${FIRMA.name}</strong>, ${FIRMA.address}, NIP ${FIRMA.nip}, REGON ${FIRMA.regon}, що веде діяльність під брендом A.V.S. Rent &amp; Service / A.V.S. Serwis Rowerowy.</p><p>Контакт з питань персональних даних: ${mail}, тел. ${tel}. Інспектора із захисту даних ми не призначали.</p>`],
            ['Які дані, з якою метою і як довго',
                '<ul>' +
                `<li><strong>Запити${rent ? ' і бронювання' : ''}</strong> (${rent ? 'форми «Передзвонимо» та «Бронювання», ' : ''}телефон, WhatsApp, e-mail). Дані: ім’я (необов’язково), номер телефону${rent ? ', вибраний варіант і термін' : ''}, зміст повідомлення. Мета: відповідь на запит${rent ? ', підготовка пропозиції та підтвердження бронювання' : ' і запис на візит'}. Підстава: ст. 6 ч. 1 п. b GDPR (дії перед укладенням договору на ваш запит) та п. f (наш законний інтерес: обробка запитів). Строк: до 12 місяців від останнього контакту.</li>` +
                (rent
                    ? '<li><strong>Договір оренди</strong>. Дані: ім’я та прізвище, адреса, дані документа, що посвідчує особу, і номер PESEL (або інший ідентифікаційний номер), телефон, e-mail, відомості про перебіг оренди та платежі. Мета: укладення й виконання договору, перевірка особи орендаря, забезпечення вимог (наприклад, за пошкодження або неповернення велосипеда), розрахунки. Підстава: ст. 6 ч. 1 п. b, c (податкові та бухгалтерські обов’язки) і f (захист і пред’явлення вимог) GDPR. Строк: на час дії договору, далі до спливу строку давності вимог; бухгалтерські документи – 5 років від кінця податкового року. Ідентифікаційні дані зберігаємо в зашифрованому вигляді.</li>'
                    : '<li><strong>Замовлення на ремонт і продаж запчастин</strong>. Дані: ім’я та прізвище, телефон, опис несправності, а на ваш запит – дані для рахунку-фактури (назва компанії, NIP, адреса). Мета: виконання послуги чи продажу, розрахунки, рекламації та гарантія. Підстава: ст. 6 ч. 1 п. b, c (податкові та бухгалтерські обов’язки) і f (захист і пред’явлення вимог) GDPR. Строк: на час виконання замовлення, далі до спливу строку давності вимог; бухгалтерські документи – 5 років від кінця податкового року.</li>') +
                '<li><strong>Статистика та реклама</strong> – описано в розділі «Файли cookies».</li></ul>' +
                '<p>Надання даних добровільне, але без них ми не можемо відповісти на запит або укласти договір. Ми не ухвалюємо рішень в автоматизованому режимі.</p>'],
            ['Отримувачі даних',
                '<p>Дані можуть отримувати суб’єкти, яким ми доручаємо їх обробку, та інші отримувачі:</p><ul>' +
                `<li>постачальники хостингу сайту: ${rent ? 'OVH SAS (Франція)' : 'Cloudflare, Inc. (США)'};</li>` +
                (rent ? '<li>Web3Forms – сервіс, що доставляє нам повідомлення з форм;</li>' : '') +
                '<li>постачальники хостингу та резервних копій наших систем (сервери в ЄС);</li>' +
                '<li>Meta Platforms Ireland Ltd. (WhatsApp) – коли ви пишете нам у WhatsApp; Google Ireland Ltd. і Meta Platforms Ireland Ltd. – статистичні та рекламні інструменти, лише за вашою згодою;</li>' +
                '<li>за потреби: бухгалтерська контора, юридичні консультанти, а також державні органи, якщо цього вимагає закон.</li></ul>'],
            ['Передача даних за межі ЄЕЗ',
                `<p>Частина постачальників (Google, Meta, Cloudflare${rent ? ', Web3Forms' : ''}) може обробляти дані в США. У такому разі ми спираємося на рішення Європейської комісії про належний рівень захисту (Data Privacy Framework) або на стандартні договірні положення. Копію гарантій можна отримати, написавши на ${FIRMA.email}.</p>`],
            ['Файли cookies та подібні технології',
                '<p>Для роботи сайту достатньо необхідних даних (запам’ятовування обраної мови та вашого вибору щодо cookies) – вони не потребують згоди. Інші інструменти ми вмикаємо лише за згодою, яку можна надати окремо для кожної категорії (ст. 6 ч. 1 п. a GDPR та ст. 173 Телекомунікаційного закону Польщі):</p>' +
                '<ul><li><strong>Статистика</strong> – Google Tag Manager і Google Analytics: кількість відвідувань і спосіб користування сайтом.</li>' +
                '<li><strong>Маркетинг</strong> – Google Ads і Meta Pixel (Facebook, Instagram): вимірювання ефективності реклами та показ реклами тим, хто відвідав сайт.</li>' +
                '<li><strong>Карта Google</strong> – інтерактивна карта з нашою адресою; Google може зберігати власні cookies.</li></ul>' +
                '<p>Без згоди Meta Pixel і карта не завантажуються, а інструменти Google працюють в обмеженому режимі (Consent Mode) без запису cookies. Шрифти сайту віддаємо з власного сервера. Згода діє 12 місяців; її можна змінити чи відкликати будь-коли кнопкою «Налаштування cookies» внизу сторінки та видаливши cookies у браузері. Відкликання згоди не впливає на законність обробки до її відкликання.</p>'],
            ['Ваші права',
                '<p>Ви маєте право на доступ до даних, їх виправлення, видалення, обмеження обробки, перенесення та на заперечення проти обробки, що ґрунтується на нашому законному інтересі (ст. 15–21 GDPR). Якщо ми обробляємо дані на підставі згоди, ви можете відкликати її будь-коли. Також ви маєте право подати скаргу до Голови Управління із захисту персональних даних Польщі (UODO, ul. Stawki 2, 00-193 Warszawa). Щоб скористатися правами, напишіть на ' + mail + '.</p>'],
            ['Зміни політики',
                '<p>Ми оновлюємо політику, коли змінюється спосіб обробки даних або законодавство. Актуальна редакція завжди на цій сторінці.</p>']
        ]
    };
};

L.ru = (s) => {
    const rent = s === 'rent';
    return {
        title: `Политика конфиденциальности | ${SITES[s].brand}`,
        h1: 'Политика конфиденциальности',
        intro: `Эта политика объясняет, как мы обрабатываем персональные данные лиц, которые пользуются сайтом ${SITES[s].domain} и обращаются к нам по вопросам ${rent ? 'аренды велосипедов' : 'сервиса велосипедов и запчастей DUOTTS'}.`,
        upd: `Последняя редакция: ${FIRMA.updated.ru}`,
        sections: [
            ['Оператор данных',
                `<p>Оператором ваших персональных данных является <strong>${FIRMA.name}</strong>, ${FIRMA.address}, NIP ${FIRMA.nip}, REGON ${FIRMA.regon}, ведущий деятельность под брендом A.V.S. Rent &amp; Service / A.V.S. Serwis Rowerowy.</p><p>Контакт по вопросам персональных данных: ${mail}, тел. ${tel}. Инспектора по защите данных мы не назначали.</p>`],
            ['Какие данные, с какой целью и как долго',
                '<ul>' +
                `<li><strong>Запросы${rent ? ' и бронирования' : ''}</strong> (${rent ? 'формы «Перезвоним» и «Бронирование», ' : ''}телефон, WhatsApp, e-mail). Данные: имя (необязательно), номер телефона${rent ? ', выбранный вариант и срок' : ''}, текст сообщения. Цель: ответ на запрос${rent ? ', подготовка предложения и подтверждение бронирования' : ' и запись на визит'}. Основание: ст. 6 п. 1 подп. b GDPR (действия до заключения договора по вашему запросу) и подп. f (наш законный интерес: обработка запросов). Срок: до 12 месяцев с последнего контакта.</li>` +
                (rent
                    ? '<li><strong>Договор аренды</strong>. Данные: имя и фамилия, адрес, данные документа, удостоверяющего личность, и номер PESEL (или иной идентификационный номер), телефон, e-mail, сведения о ходе аренды и платежах. Цель: заключение и исполнение договора, проверка личности арендатора, обеспечение требований (например, за повреждение или невозврат велосипеда), расчёты. Основание: ст. 6 п. 1 подп. b, c (налоговые и бухгалтерские обязанности) и f (защита и предъявление требований) GDPR. Срок: на время действия договора, затем до истечения срока давности требований; бухгалтерские документы – 5 лет с конца налогового года. Идентификационные данные хранятся в зашифрованном виде.</li>'
                    : '<li><strong>Заказы на ремонт и продажа запчастей</strong>. Данные: имя и фамилия, телефон, описание неисправности, а по вашему запросу – данные для счёта-фактуры (название компании, NIP, адрес). Цель: выполнение услуги или продажи, расчёты, рекламации и гарантия. Основание: ст. 6 п. 1 подп. b, c (налоговые и бухгалтерские обязанности) и f (защита и предъявление требований) GDPR. Срок: на время выполнения заказа, затем до истечения срока давности требований; бухгалтерские документы – 5 лет с конца налогового года.</li>') +
                '<li><strong>Статистика и реклама</strong> – описаны в разделе «Файлы cookie».</li></ul>' +
                '<p>Предоставление данных добровольно, но без них мы не можем ответить на запрос или заключить договор. Мы не принимаем решений в автоматизированном режиме.</p>'],
            ['Получатели данных',
                '<p>Данные могут получать лица, которым мы поручаем их обработку, и другие получатели:</p><ul>' +
                `<li>поставщики хостинга сайта: ${rent ? 'OVH SAS (Франция)' : 'Cloudflare, Inc. (США)'};</li>` +
                (rent ? '<li>Web3Forms – сервис, доставляющий нам сообщения из форм;</li>' : '') +
                '<li>поставщики хостинга и резервных копий наших систем (серверы в ЕС);</li>' +
                '<li>Meta Platforms Ireland Ltd. (WhatsApp) – когда вы пишете нам в WhatsApp; Google Ireland Ltd. и Meta Platforms Ireland Ltd. – статистические и рекламные инструменты, только с вашего согласия;</li>' +
                '<li>при необходимости: бухгалтерская контора, юридические консультанты, а также государственные органы, если этого требует закон.</li></ul>'],
            ['Передача данных за пределы ЕЭП',
                `<p>Часть поставщиков (Google, Meta, Cloudflare${rent ? ', Web3Forms' : ''}) может обрабатывать данные в США. В таком случае мы опираемся на решение Европейской комиссии об адекватном уровне защиты (Data Privacy Framework) или на стандартные договорные условия. Копию гарантий можно получить, написав на ${FIRMA.email}.</p>`],
            ['Файлы cookie и похожие технологии',
                '<p>Для работы сайта достаточно необходимых данных (запоминание выбранного языка и вашего выбора по cookie) – они не требуют согласия. Остальные инструменты мы включаем только с согласия, которое можно дать отдельно по каждой категории (ст. 6 п. 1 подп. a GDPR и ст. 173 Телекоммуникационного закона Польши):</p>' +
                '<ul><li><strong>Статистика</strong> – Google Tag Manager и Google Analytics: число посещений и способ использования сайта.</li>' +
                '<li><strong>Маркетинг</strong> – Google Ads и Meta Pixel (Facebook, Instagram): измерение эффективности рекламы и показ рекламы посетителям сайта.</li>' +
                '<li><strong>Карта Google</strong> – интерактивная карта с нашим адресом; Google может сохранять собственные cookie.</li></ul>' +
                '<p>Без согласия Meta Pixel и карта не загружаются, а инструменты Google работают в ограниченном режиме (Consent Mode) без записи cookie. Шрифты сайта отдаются с нашего собственного сервера. Согласие действует 12 месяцев; его можно изменить или отозвать в любой момент кнопкой «Настройки cookies» внизу страницы и удалив cookie в браузере. Отзыв согласия не влияет на законность обработки до его отзыва.</p>'],
            ['Ваши права',
                '<p>Вы имеете право на доступ к данным, их исправление, удаление, ограничение обработки, перенос, а также на возражение против обработки, основанной на нашем законном интересе (ст. 15–21 GDPR). Если мы обрабатываем данные на основании согласия, вы можете отозвать его в любой момент. Вы также вправе подать жалобу Председателю Управления по защите персональных данных Польши (UODO, ul. Stawki 2, 00-193 Warszawa). Чтобы воспользоваться правами, напишите на ' + mail + '.</p>'],
            ['Изменения политики',
                '<p>Мы обновляем политику, когда меняется способ обработки данных или законодательство. Актуальная редакция всегда на этой странице.</p>']
        ]
    };
};

L.en = (s) => {
    const rent = s === 'rent';
    return {
        title: `Privacy policy | ${SITES[s].brand}`,
        h1: 'Privacy policy',
        intro: `This policy explains how we process the personal data of people who use ${SITES[s].domain} and contact us about ${rent ? 'bike rental' : 'bike service and DUOTTS parts'}.`,
        upd: `Last updated: ${FIRMA.updated.en}`,
        sections: [
            ['Data controller',
                `<p>The controller of your personal data is <strong>${FIRMA.name}</strong>, ${FIRMA.address}, tax ID (NIP) ${FIRMA.nip}, REGON ${FIRMA.regon}, trading as A.V.S. Rent &amp; Service / A.V.S. Serwis Rowerowy.</p><p>Contact on personal data matters: ${mail}, tel. ${tel}. We have not appointed a data protection officer.</p>`],
            ['What data, why and for how long',
                '<ul>' +
                `<li><strong>Enquiries${rent ? ' and bookings' : ''}</strong> (${rent ? 'the “Call me back” and “Booking” forms, ' : ''}phone, WhatsApp, e-mail). Data: first name (optional), phone number${rent ? ', chosen option and date' : ''}, message content. Purpose: answering your enquiry${rent ? ', preparing an offer and confirming a booking' : ' and arranging a visit'}. Legal basis: Art. 6(1)(b) GDPR (steps at your request before entering into a contract) and (f) (our legitimate interest in handling enquiries). Retention: up to 12 months after the last contact.</li>` +
                (rent
                    ? '<li><strong>Rental agreement</strong>. Data: full name, address, ID document details and PESEL (or another ID number), phone, e-mail, details of the rental and payments. Purpose: concluding and performing the agreement, verifying the renter’s identity, securing claims (e.g. damage to or non-return of a bike), accounting. Legal basis: Art. 6(1)(b), (c) (tax and accounting obligations) and (f) (establishing and defending claims) GDPR. Retention: for the term of the agreement, then until claims become time-barred; accounting records – 5 years from the end of the tax year. Identification data is stored in encrypted form.</li>'
                    : '<li><strong>Service orders and parts sales</strong>. Data: full name, phone, description of the fault and, on request, invoice details (company name, tax ID, address). Purpose: performing the service or sale, accounting, complaints and warranty. Legal basis: Art. 6(1)(b), (c) (tax and accounting obligations) and (f) (establishing and defending claims) GDPR. Retention: for the duration of the order, then until claims become time-barred; accounting records – 5 years from the end of the tax year.</li>') +
                '<li><strong>Statistics and advertising</strong> – see “Cookies” below.</li></ul>' +
                '<p>Providing data is voluntary, but without it we cannot answer your enquiry or enter into an agreement. We do not make automated decisions.</p>'],
            ['Recipients of data',
                '<p>Your data may be received by processors acting on our behalf and by other recipients:</p><ul>' +
                `<li>website hosting providers: ${rent ? 'OVH SAS (France)' : 'Cloudflare, Inc. (USA)'};</li>` +
                (rent ? '<li>Web3Forms – the service that delivers form messages to us;</li>' : '') +
                '<li>hosting and backup providers of our systems (servers in the EU);</li>' +
                '<li>Meta Platforms Ireland Ltd. (WhatsApp) – when you message us on WhatsApp; Google Ireland Ltd. and Meta Platforms Ireland Ltd. – analytics and advertising tools, only with your consent;</li>' +
                '<li>where necessary: our accountants, legal advisers and public authorities if required by law.</li></ul>'],
            ['Transfers outside the EEA',
                `<p>Some providers (Google, Meta, Cloudflare${rent ? ', Web3Forms' : ''}) may process data in the USA. We then rely on the European Commission’s adequacy decision (Data Privacy Framework) or on standard contractual clauses. You can request a copy of the safeguards at ${FIRMA.email}.</p>`],
            ['Cookies and similar technologies',
                '<p>The site works with strictly necessary data only (remembering your chosen language and your cookie choice) – this needs no consent. Other tools run only with your consent, which you can give separately for each category (Art. 6(1)(a) GDPR and Art. 173 of the Polish Telecommunications Law):</p>' +
                '<ul><li><strong>Statistics</strong> – Google Tag Manager and Google Analytics: number of visits and how the site is used.</li>' +
                '<li><strong>Marketing</strong> – Google Ads and Meta Pixel (Facebook, Instagram): measuring ad performance and showing ads to people who visited the site.</li>' +
                '<li><strong>Google Maps</strong> – an interactive map of our location; Google may set its own cookies.</li></ul>' +
                '<p>Without consent Meta Pixel and the map are not loaded, and Google tools run in a restricted mode (Consent Mode) without storing cookies. The site’s fonts are served from our own server. Your choice is valid for 12 months; you can change or withdraw it at any time with the “Cookie settings” button in the page footer, and by deleting cookies in your browser. Withdrawing consent does not affect the lawfulness of processing before withdrawal.</p>'],
            ['Your rights',
                '<p>You have the right of access, rectification, erasure, restriction of processing, data portability and the right to object to processing based on our legitimate interest (Art. 15–21 GDPR). Where processing is based on consent you can withdraw it at any time. You may also lodge a complaint with the President of the Polish Personal Data Protection Office (UODO, ul. Stawki 2, 00-193 Warsaw). To exercise your rights, write to ' + mail + '.</p>'],
            ['Changes to this policy',
                '<p>We update this policy when our data processing or the law changes. The current version is always on this page.</p>']
        ]
    };
};

/* ---------- writers ---------- */
// The page title uses priv.title: priv.h1, priv.h2, ... are the numbered section headings.
function plPageSection(c) {
    let h = '<section class="legal" id="polityka">\n\n';
    h += `<h1 data-i18n="priv.title">\n${c.h1}\n</h1>\n\n`;
    h += `<p data-i18n="priv.intro">\n${c.intro}\n</p>\n\n`;
    h += `<p><small data-i18n="priv.upd">${c.upd}</small></p>\n\n`;
    c.sections.forEach((s, i) => {
        h += `<h2 data-i18n="priv.h${i + 1}">\n${s[0]}\n</h2>\n\n`;
        h += `<div data-i18n="priv.b${i + 1}">\n${s[1]}\n</div>\n\n`;
    });
    return h + '</section>';
}

function dictLines(c, indent) {
    const q = (v) => JSON.stringify(v);
    const out = [`'priv.m.title': ${q(c.title)},`, `'priv.title': ${q(c.h1)},`, `'priv.intro': ${q(c.intro)},`, `'priv.upd': ${q(c.upd)},`];
    c.sections.forEach((s, i) => {
        out.push(`'priv.h${i + 1}': ${q(s[0])},`);
        out.push(`'priv.b${i + 1}': ${q(s[1])},`);
    });
    return out.map((l) => indent + l).join('\n');
}

function patchI18n(file, site) {
    let t = fs.readFileSync(file, 'utf8');
    const lines = t.split(/\r?\n/);
    const eol = /\r\n/.test(t) ? '\r\n' : '\n';
    const out = [];
    let lang = null, done = {};
    for (const ln of lines) {
        const m = /^        (ua|ru|en): \{\s*$/.exec(ln);
        if (m) lang = m[1];
        if (/^\s*'priv\.[^']+':/.test(ln)) {
            if (!done[lang]) {
                done[lang] = true;
                const key = { ua: 'uk', ru: 'ru', en: 'en' }[lang];
                out.push(dictLines(L[key](site), '            '));
            }
            continue;
        }
        out.push(ln);
    }
    if (Object.keys(done).length !== 3) throw new Error('i18n: expected priv blocks for ua/ru/en in ' + file + ', got ' + Object.keys(done));
    fs.writeFileSync(file, out.join(eol));
}

function patchPage(file, site) {
    let t = fs.readFileSync(file, 'utf8');
    const c = L.pl(site);
    const re = /<section class="legal" id="polityka">[\s\S]*?<\/section>/;
    if (!re.test(t)) throw new Error('no legal section in ' + file);
    t = t.replace(re, () => plPageSection(c));
    t = t.replace(/(<title data-i18n="priv\.m\.title">)[\s\S]*?(<\/title>)/, (m, a, b) => `${a}\n${c.title.replace(/&/g, '&amp;').replace('&amp;amp;', '&amp;')}\n${b}`);
    fs.writeFileSync(file, t);
}

/* footer: company data line, idempotent */
function walkHtml(dir, acc) {
    for (const d of fs.readdirSync(dir, { withFileTypes: true })) {
        const p = path.join(dir, d.name);
        if (/\.deploy-backup|design-mockup|Claude outputs|\.git|node_modules|\.wrangler|tools|fonts|images/.test(p)) continue;
        if (d.isDirectory()) walkHtml(p, acc);
        else if (p.endsWith('.html')) acc.push(p);
    }
    return acc;
}
function patchFooter(file) {
    let t = fs.readFileSync(file, 'utf8');
    const line = `<!--firma--><span class="firma-dane">${FIRMA.name} · NIP ${FIRMA.nip} · REGON ${FIRMA.regon}</span><!--/firma-->`;
    if (t.includes('<!--firma-->')) { t = t.replace(/<!--firma-->[\s\S]*?<!--\/firma-->/, () => line); }
    else {
        const before = t;
        // rent: <div class="v-footer-bottom"> … ; serwis / old pages: <div class="footer-bottom">
        t = t.replace(/(<div class="(?:v-)?footer-bottom">)/, (m) => m + '\n    ' + line + '\n   ');
        if (t === before) return false;
    }
    fs.writeFileSync(file, t);
    return true;
}

for (const [site, cfg] of Object.entries(SITES)) {
    patchPage(path.join(cfg.dir, 'polityka-prywatnosci.html'), site);
    patchI18n(path.join(cfg.dir, 'i18n.js'), site);
    let n = 0;
    walkHtml(cfg.dir, []).forEach((f) => { if (patchFooter(f)) n++; });
    console.log(site + ': policy page + i18n.js rewritten, footer line in ' + n + ' pages');
}
const todo = Object.values(FIRMA).filter((v) => typeof v === 'string' && v.includes('[uzupełnić'));
if (todo.length) console.log('\nUWAGA: w FIRMA zostały pola „[uzupełnić…]” – nie wdrażaj stron, dopóki ich nie uzupełnisz.');
