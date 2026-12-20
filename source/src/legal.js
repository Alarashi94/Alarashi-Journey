// Legal & privacy texts, shown in Settings → Legal & Privacy and generated into PRIVACY.md / DISCLAIMER.md /
// ABOUT-PROJECT.md (scripts/legal-docs.mjs). German is the primary legal-facing language; English and Arabic follow.
// Each text describes what the app ACTUALLY does (audited 19 Dec 2026). Change the code → update these texts.
// Not a legal opinion. Owner-specific details live in OWNER below.

export const LEGAL_UPDATED = '2026-12-19';
export const OWNER = {
  name: 'Mohammad Eyad Alarashi',
  contact: 'https://github.com/Alarashi94',      // TODO(owner): an e-mail address is recommended for privacy requests
};
export const LINKS = {
  github: 'https://docs.github.com/en/site-policy/privacy-policies/github-general-privacy-statement',
  githubPages: 'https://docs.github.com/en/pages/getting-started-with-github-pages/what-is-github-pages',
  off: 'https://world.openfoodfacts.org',
  offLegal: 'https://world.openfoodfacts.org/terms-of-use',
  odbl: 'https://opendatacommons.org/licenses/odbl/1-0/',
  dbcl: 'https://opendatacommons.org/licenses/dbcl/1-0/',
  ccbysa: 'https://creativecommons.org/licenses/by-sa/3.0/',
  ghLicensing: 'https://docs.github.com/en/repositories/managing-your-repositorys-settings-and-features/customizing-your-repository/licensing-a-repository',
  ldi: 'https://www.ldi.nrw.de'
};

// A page = { title, sections: [{ h, p: [paragraphs] }] }. Paragraph strings may contain [text](url) links.
export const PAGES = {
  about: {
    de: { title: 'Über dieses Projekt', sections: [
      { h: 'Ein Hobbyprojekt', p: [
        'Diese Anwendung ist ein unabhängiges, nicht kommerzielles Hobbyprojekt für den persönlichen und familiären Gebrauch. Es werden keine Einnahmen durch Werbung, Abonnements oder Zahlungen erzielt. Es besteht keine Verbindung zu kommerziellen Ernährungs-Apps, Lebensmittelherstellern, Supermärkten oder medizinischen Einrichtungen. Für Inhalte und Komponenten Dritter gelten die jeweiligen Rechte und Lizenzbedingungen.',
        'Alarashi Journey hieß bis Version 0.7.0 „NutriQuest“. Die Webadresse ist unverändert geblieben, damit bestehende Installationen und Daten weiter funktionieren.'
      ] },
      { h: 'Urheberrecht', p: [
        '© 2026 Mohammad Eyad Alarashi. Alle Rechte vorbehalten. Programmcode, Texte (z. B. Ernährungsakademie) und Illustrationen dieses Projekts sind urheberrechtlich geschützt. Sie dürfen die App für den persönlichen Gebrauch nutzen; eine Weitergabe, Veröffentlichung oder Bearbeitung der eigenen Inhalte ist ohne Zustimmung nicht gestattet. Die von GitHub vorgesehenen Möglichkeiten, öffentliche Repositorys anzusehen und zu forken, bleiben unberührt ([GitHub: Lizenzierung](' + LINKS.ghLicensing + ')). Komponenten, Schriften und Daten Dritter unterliegen ihren eigenen Lizenzen (siehe „Lizenzen & Quellen“).'
      ] }
    ] },
    en: { title: 'About this project', sections: [
      { h: 'A hobby project', p: [
        'This application is an independent, non-commercial hobby project developed for personal and family use. It does not generate revenue through advertising, subscriptions or payments. It is not affiliated with any commercial nutrition tracking service, food manufacturer, supermarket or medical institution. Third-party resources remain subject to their respective rights and licence terms.',
        'Alarashi Journey was called “NutriQuest” up to version 0.7.0. The web address has not changed, so existing installations and data keep working.'
      ] },
      { h: 'Copyright', p: [
        '© 2026 Mohammad Eyad Alarashi. All rights reserved. The code, texts (for example the Nutrition Academy) and illustrations of this project are protected by copyright. You may use the app for personal purposes; sharing, republishing or adapting the project’s own material requires permission. The viewing and forking that GitHub permits for public repositories is unaffected ([GitHub: licensing a repository](' + LINKS.ghLicensing + ')). Third-party components, fonts and data remain subject to their own licences (see “Licences & Credits”).'
      ] }
    ] },
    ar: { title: 'عن هذا المشروع', sections: [
      { h: 'مشروع هواية', p: [
        'هذا التطبيق مشروع شخصي مستقل، طُوّر كهواية للاستخدام الفردي والعائلي، دون إعلانات أو اشتراكات أو مدفوعات. ولا يتبع لأي خدمة تجارية لتتبّع التغذية أو جهة طبية أو شركة أغذية أو متجر. وتظلّ حقوق المواد والمكوّنات التابعة للغير خاضعة لشروطها وتراخيصها الخاصة.',
        'كان اسم «آل رشي» حتى الإصدار 0.7.0 هو «NutriQuest». ولم يتغيّر عنوان الموقع، كي تبقى التثبيتات الحالية والبيانات تعمل كما هي.'
      ] },
      { h: 'حقوق النشر', p: [
        '© 2026 Mohammad Eyad Alarashi. جميع الحقوق محفوظة. الكود البرمجي والنصوص (مثل «زاد المعرفة») والرسوم الخاصة بهذا المشروع محمية بحقوق النشر. يمكنك استخدام التطبيق لأغراضك الشخصية، أما مشاركة المحتوى الخاص بالمشروع أو إعادة نشره أو تعديله فتتطلّب الإذن. ولا يمسّ ذلك ما تتيحه GitHub من عرض المستودعات العامة ونسخها داخل المنصة ([GitHub: ترخيص المستودعات](' + LINKS.ghLicensing + ')). وتبقى مكوّنات الغير وخطوطهم وبياناتهم خاضعة لتراخيصها (انظر «التراخيص والمصادر»).'
      ] }
    ] }
  },

  privacy: {
    de: { title: 'Datenschutzerklärung', sections: [
      { h: 'Verantwortlich', p: [
        `${OWNER.name} (privates Hobbyprojekt). Kontakt: [${OWNER.contact.replace('https://', '')}](${OWNER.contact}).`
      ] },
      { h: 'Ihre Einträge bleiben auf Ihrem Gerät', p: [
        'Die App hat kein Konto, keinen eigenen Server, keine Werbung, keine Analyse- oder Tracking-Werkzeuge und setzt keine Cookies. Lebensmittel, Tagebuch, Pläne, Gewicht, Fotos und Einstellungen werden ausschließlich im Browser Ihres Geräts gespeichert (IndexedDB). Der Betreiber erhält diese Daten nicht und kann sie nicht einsehen. Jedes Gerät bzw. Browserprofil hat eigene Daten; Personen, die dasselbe Browserprofil nutzen, sehen dieselben Daten.',
        'Außerdem speichert die App die installierte Versionsnummer (localStorage, um nach einem Update einmalig darauf hinzuweisen) und ihre Programmdateien im Cache des Service Workers, damit sie offline funktioniert. Diese Speicherungen sind nach unserer Einschätzung für den von Ihnen gewünschten Dienst unbedingt erforderlich (§ 25 Abs. 2 Nr. 2 TDDDG).'
      ] },
      { h: 'Hosting durch GitHub Pages', p: [
        'Die App wird über GitHub Pages ausgeliefert (GitHub, Inc., USA). Beim Aufruf protokolliert GitHub laut eigener Angabe die IP-Adresse der Besucher zu Sicherheitszwecken. Rechtsgrundlage für die Nutzung dieses Hostings ist unser berechtigtes Interesse an einer sicheren, kostenlosen Bereitstellung (Art. 6 Abs. 1 lit. f DSGVO). Einzelheiten, auch zu Datenübermittlungen in die USA: [Datenschutzerklärung von GitHub](' + LINKS.github + ').'
      ] },
      { h: 'Open Food Facts (nur wenn Sie es nutzen)', p: [
        'Wenn Sie einen Barcode nachschlagen oder online nach einem Produkt suchen, sendet Ihr Browser den Barcode bzw. Suchbegriff an Open Food Facts (gemeinnütziger Verein, Frankreich). Dabei werden wie bei jedem Webaufruf Ihre IP-Adresse und Browserangaben übertragen. Produktbilder von Open Food Facts werden beim Anzeigen direkt von deren Servern geladen. Ohne Ihre Aktion findet keine Anfrage statt. Siehe [Nutzungsbedingungen von Open Food Facts](' + LINKS.offLegal + ').'
      ] },
      { h: 'Externe Links', p: [
        'Die Schaltfläche „Im Web suchen“ öffnet eine Google-Suche nach dem Barcode, die Quellenlinks der Ernährungsakademie öffnen die jeweiligen Websites. Das geschieht nur, wenn Sie darauf tippen; dann gelten die Datenschutzbestimmungen dieser Anbieter.'
      ] },
      { h: 'Kamera und Fotos', p: [
        'Die Kamera wird nur nach Ihrer Erlaubnis genutzt: zum Lesen von Barcodes (Erkennung im Browser auf Ihrem Gerät) und für Produktfotos. Fotos werden auf dem Gerät verkleinert und dort gespeichert; die App lädt sie nirgendwohin hoch.'
      ] },
      { h: 'Sicherungen', p: [
        'Eine Sicherung ist eine Datei mit Ihren Einträgen (auch Gewicht und Fotos). Sie entscheiden, wo Sie sie speichern oder teilen (z. B. in einem Cloud-Speicher); dort gelten die Bedingungen des jeweiligen Anbieters. Bitte bewahren Sie Sicherungsdateien geschützt auf. Beim Wiederherstellen werden die vorhandenen Daten auf diesem Gerät ersetzt.'
      ] },
      { h: 'Speicherdauer und Löschung', p: [
        'Ihre Daten bleiben auf dem Gerät, bis Sie sie in der App löschen, die Websitedaten im Browser löschen oder die App deinstallieren. Das Löschen der Websitedaten entfernt alles unwiderruflich – erstellen Sie vorher eine Sicherung.'
      ] },
      { h: 'Ihre Rechte', p: [
        'Sie haben nach der DSGVO insbesondere das Recht auf Auskunft, Berichtigung, Löschung, Einschränkung der Verarbeitung und Widerspruch sowie das Recht, sich bei einer Datenschutz-Aufsichtsbehörde zu beschweren, z. B. bei der [Landesbeauftragten für Datenschutz und Informationsfreiheit NRW](' + LINKS.ldi + '). Da der Betreiber keine App-Daten erhält, betreffen Anfragen in der Praxis vor allem die Protokolle von GitHub bzw. Open Food Facts; wenden Sie sich dafür auch an diese Anbieter.'
      ] },
      { h: 'Stand', p: ['19. Dezember 2026 (Version 0.7.1).'] }
    ] },
    en: { title: 'Privacy notice', sections: [
      { h: 'Who is responsible', p: [
        `${OWNER.name} (private hobby project). Contact: [${OWNER.contact.replace('https://', '')}](${OWNER.contact}). The German version is the primary one.`
      ] },
      { h: 'Your entries stay on your device', p: [
        'The app has no account, no server of its own, no advertising, no analytics or tracking tools and sets no cookies. Foods, diary, plans, weight, photos and settings are stored only in your device’s browser (IndexedDB). The operator does not receive and cannot see this data. Each device or browser profile has its own data; people using the same browser profile see the same data.',
        'The app also stores the installed version number (localStorage, to tell you once after an update) and its program files in the service-worker cache so it works offline. In our assessment this storage is strictly necessary for the service you asked for (§ 25(2) no. 2 TDDDG).'
      ] },
      { h: 'Hosting by GitHub Pages', p: [
        'The app is served by GitHub Pages (GitHub, Inc., USA). According to GitHub, visitors’ IP addresses are logged for security purposes. The legal basis for using this hosting is our legitimate interest in secure, free provision (Art. 6(1)(f) GDPR). Details, including transfers to the USA: [GitHub privacy statement](' + LINKS.github + ').'
      ] },
      { h: 'Open Food Facts (only when you use it)', p: [
        'When you look up a barcode or search for a product online, your browser sends the barcode or search term to Open Food Facts (a non-profit association in France), together with your IP address and browser details as with any web request. Product images from Open Food Facts load directly from their servers when shown. Nothing is sent without your action. See the [Open Food Facts terms of use](' + LINKS.offLegal + ').'
      ] },
      { h: 'External links', p: [
        'The “Search the web” button opens a Google search for the barcode; Academy source links open the respective websites. This happens only when you tap them, and those providers’ privacy terms apply.'
      ] },
      { h: 'Camera and photos', p: [
        'The camera is used only with your permission: to read barcodes (detected in the browser on your device) and for product photos. Photos are resized and stored on the device; the app does not upload them anywhere.'
      ] },
      { h: 'Backups', p: [
        'A backup is a file containing your entries (including weight and photos). You decide where to save or share it (for example a cloud drive), and that provider’s terms apply there. Please keep backup files protected. Restoring a backup replaces the data on this device.'
      ] },
      { h: 'Retention and deletion', p: [
        'Your data stays on the device until you delete it in the app, clear the site data in your browser or uninstall the app. Clearing site data removes everything permanently — make a backup first.'
      ] },
      { h: 'Your rights', p: [
        'Under the GDPR you have in particular the right of access, rectification, erasure, restriction and objection, and the right to complain to a data-protection authority, for example the [North Rhine-Westphalia commissioner (LDI NRW)](' + LINKS.ldi + '). As the operator receives no app data, requests in practice concern the logs of GitHub or Open Food Facts; please also contact those providers.'
      ] },
      { h: 'Last updated', p: ['19 December 2026 (version 0.7.1).'] }
    ] },
    ar: { title: 'بيان الخصوصية', sections: [
      { h: 'المسؤول', p: [
        `${OWNER.name} (مشروع هواية شخصي). للتواصل: [${OWNER.contact.replace('https://', '')}](${OWNER.contact}). والنسخة الألمانية هي النسخة المرجعية.`
      ] },
      { h: 'بياناتك تبقى على جهازك', p: [
        'لا يحتاج التطبيق إلى حساب، وليس له خادم خاص، ولا يحتوي على إعلانات أو أدوات تحليل أو تتبّع، ولا يستخدم ملفات تعريف الارتباط. تُحفظ الأطعمة والسجلّ والخطط والوزن والصور والإعدادات في متصفح جهازك فقط (IndexedDB)، ولا يتلقّاها المشغّل ولا يستطيع الاطلاع عليها. لكل جهاز أو ملف تعريف في المتصفح بياناته الخاصة، ومن يستخدمون ملف التعريف نفسه يرون البيانات نفسها.',
        'ويحفظ التطبيق أيضًا رقم الإصدار المثبّت (في localStorage، لينبّهك مرة واحدة بعد التحديث) وملفاته البرمجية في ذاكرة Service Worker ليعمل دون اتصال. ونرى أن هذا الحفظ ضروري للخدمة التي تطلبها (الفقرة 2 البند 2 من المادة 25 من قانون TDDDG الألماني).'
      ] },
      { h: 'الاستضافة عبر GitHub Pages', p: [
        'يُقدَّم التطبيق عبر GitHub Pages (شركة GitHub في الولايات المتحدة). وبحسب GitHub تُسجَّل عناوين IP للزوار لأغراض أمنية. والأساس القانوني لاستخدام هذه الاستضافة مصلحتنا المشروعة في تقديم آمن ومجاني (المادة 6 الفقرة 1 البند f من اللائحة العامة لحماية البيانات). التفاصيل، ومنها نقل البيانات إلى الولايات المتحدة: [بيان الخصوصية لدى GitHub](' + LINKS.github + ').'
      ] },
      { h: 'Open Food Facts (عند استخدامه فقط)', p: [
        'عندما تبحث عن باركود أو عن منتج عبر الإنترنت، يرسل متصفحك الباركود أو كلمة البحث إلى Open Food Facts (جمعية غير ربحية في فرنسا)، ومعه عنوان IP وبيانات المتصفح كما في أي طلب على الإنترنت. وتُحمَّل صور المنتجات من خوادمهم مباشرة عند عرضها. ولا يُرسَل شيء دون إجراء منك. انظر [شروط استخدام Open Food Facts](' + LINKS.offLegal + ').'
      ] },
      { h: 'روابط خارجية', p: [
        'يفتح زر «البحث في الويب» بحثًا في Google عن الباركود، وتفتح روابط المصادر في «زاد المعرفة» المواقع المعنية. ولا يحدث ذلك إلا عند النقر، وتسري حينها سياسات الخصوصية لدى تلك الجهات.'
      ] },
      { h: 'الكاميرا والصور', p: [
        'لا تُستخدم الكاميرا إلا بإذنك: لقراءة الباركود (يُتعرَّف عليه داخل المتصفح على جهازك) ولتصوير المنتجات. تُصغَّر الصور وتُحفظ على الجهاز، ولا يرفعها التطبيق إلى أي مكان.'
      ] },
      { h: 'النسخ الاحتياطية', p: [
        'النسخة الاحتياطية ملف يحتوي على بياناتك (ومنها الوزن والصور). أنت من يقرّر أين تحفظه أو تشاركه (مثل التخزين السحابي)، وتسري هناك شروط الجهة المعنية. يُرجى حفظ ملفات النسخ الاحتياطية بأمان. واستعادة النسخة تستبدل البيانات الموجودة على هذا الجهاز.'
      ] },
      { h: 'مدة الحفظ والحذف', p: [
        'تبقى بياناتك على الجهاز حتى تحذفها في التطبيق أو تمسح بيانات الموقع في المتصفح أو تُلغي تثبيت التطبيق. ومسح بيانات الموقع يحذف كل شيء نهائيًا، فاحفظ نسخة احتياطية قبل ذلك.'
      ] },
      { h: 'حقوقك', p: [
        'تمنحك اللائحة العامة لحماية البيانات خصوصًا حق الاطلاع والتصحيح والحذف وتقييد المعالجة والاعتراض، وحق تقديم شكوى إلى جهة رقابية على حماية البيانات، مثل [مفوّضة حماية البيانات في ولاية شمال الراين وستفاليا (LDI NRW)](' + LINKS.ldi + '). وبما أن المشغّل لا يتلقّى بيانات التطبيق، فإن الطلبات تتعلّق عمليًا بسجلات GitHub أو Open Food Facts، فتواصل معهم أيضًا.'
      ] },
      { h: 'آخر تحديث', p: ['19 كانون الأول 2026 (الإصدار 0.7.1).'] }
    ] }
  },

  disclaimer: {
    de: { title: 'Bildungshinweise', sections: [{ h: 'Allgemeine Ernährungsbildung', p: [
      'Diese unabhängige Hobby-Anwendung dient der allgemeinen Ernährungsbildung und persönlichen Dokumentation. Sie ersetzt keine medizinische Beratung, Diagnose, Behandlung oder individuelle Ernährungstherapie. Lebensmitteldaten und Berechnungen sind Schätzwerte. Selbst festgelegte Ziele sind nicht für jede Person geeignet. Bei individuellen medizinischen oder ernährungsbezogenen Fragen wenden Sie sich bitte an entsprechend qualifizierte Fachpersonen.',
      'Die Kapitel der Ernährungsakademie wurden mit ihren Quellen abgeglichen; eine Prüfung durch Ernährungsfachkräfte oder Ärztinnen und Ärzte hat nicht stattgefunden. Die genannten Organisationen haben die Inhalte nicht geprüft oder empfohlen.'
    ] }] },
    en: { title: 'Educational disclaimer', sections: [{ h: 'General nutrition education', p: [
      'This independent hobby application provides general nutrition education and personal tracking tools. It does not provide medical advice, diagnosis, treatment or individualized dietary prescriptions. Food data and calculations are estimates, and user-entered targets may not be suitable for everyone. For individual medical or nutritional needs, seek advice from appropriately qualified professionals.',
      'The Academy chapters were checked against their sources; they have not been reviewed by a dietitian or physician, and the organisations cited have not reviewed or endorsed them.'
    ] }] },
    ar: { title: 'إيضاح بشأن المحتوى التثقيفي', sections: [{ h: 'معرفة غذائية عامة', p: [
      'يهدف هذا التطبيق الشخصي المستقل إلى تنمية المعرفة الغذائية وتيسير تسجيل الغذاء اليومي. وهو لا يقدّم تشخيصًا أو علاجًا أو مشورة طبية أو وصفات غذائية فردية. وتظلّ بيانات الأغذية والحسابات تقديرية، وقد لا تناسب الأهداف المحددة ذاتيًا جميع الأشخاص. وللاحتياجات الطبية أو الغذائية الخاصة، يُرجى الرجوع إلى المختصّين المؤهلين.',
      'رُوجعت فصول «زاد المعرفة» مقابل مصادرها، ولم يراجعها اختصاصي تغذية أو طبيب، ولم تراجعها الجهات المذكورة أو تعتمدها.'
    ] }] }
  },

  credits: {
    de: { title: 'Lizenzen & Quellen', sections: [
      { h: 'Dieses Projekt', p: ['© 2026 Mohammad Eyad Alarashi. Alle Rechte vorbehalten. Die App-Symbole und alle Illustrationen wurden für dieses Projekt als Code erstellt.'] },
      { h: 'Software und Schriften', p: [
        'Preact (MIT), idb (ISC), Workbox (MIT, im Service Worker) sowie Hilfscode von Vite (MIT). Schriften: Inter und El Messiri (SIL Open Font License 1.1), lokal ausgeliefert. Vollständige Lizenztexte: [Hinweise zu Drittanbietern](./THIRD_PARTY_NOTICES.txt).'
      ] },
      { h: 'Open Food Facts', p: [
        'Nachgeschlagene Produktdaten stammen von den Mitwirkenden von [Open Food Facts](' + LINKS.off + '). Die Datenbank steht unter der [Open Database License](' + LINKS.odbl + '), einzelne Inhalte unter der [Database Contents License](' + LINKS.dbcl + '), Produktfotos unter [CC BY-SA](' + LINKS.ccbysa + '). Keine Verbindung zu oder Empfehlung durch Open Food Facts, Hersteller oder Händler. Wer Produktdaten aus einer Sicherung öffentlich weitergibt, muss diese Lizenzen beachten.'
      ] }
    ] },
    en: { title: 'Licences & Credits', sections: [
      { h: 'This project', p: ['© 2026 Mohammad Eyad Alarashi. All rights reserved. The app icons and all illustrations were created as code for this project.'] },
      { h: 'Software and fonts', p: [
        'Preact (MIT), idb (ISC), Workbox (MIT, in the service worker) and helper code from Vite (MIT). Fonts: Inter and El Messiri (SIL Open Font License 1.1), served locally. Full licence texts: [Third-party notices](./THIRD_PARTY_NOTICES.txt).'
      ] },
      { h: 'Open Food Facts', p: [
        'Looked-up product data comes from [Open Food Facts](' + LINKS.off + ') contributors. The database is available under the [Open Database License](' + LINKS.odbl + '), individual contents under the [Database Contents License](' + LINKS.dbcl + '), and product photos under [CC BY-SA](' + LINKS.ccbysa + '). No affiliation with or endorsement by Open Food Facts, manufacturers or retailers. If you share product data from a backup publicly, these licences apply.'
      ] }
    ] },
    ar: { title: 'التراخيص والمصادر', sections: [
      { h: 'هذا المشروع', p: ['© 2026 Mohammad Eyad Alarashi. جميع الحقوق محفوظة. وقد صُمّمت أيقونات التطبيق وجميع الرسوم كأكواد خاصة بهذا المشروع.'] },
      { h: 'البرمجيات والخطوط', p: [
        'Preact (MIT) وidb (ISC) وWorkbox (MIT، في Service Worker) وأكواد مساعدة من Vite (MIT). الخطوط: Inter وEl Messiri (ترخيص SIL Open Font License 1.1)، وتُقدَّم محليًا. النصوص الكاملة للتراخيص: [إشعارات الأطراف الأخرى](./THIRD_PARTY_NOTICES.txt).'
      ] },
      { h: 'Open Food Facts', p: [
        'تأتي بيانات المنتجات التي تبحث عنها من المساهمين في [Open Food Facts](' + LINKS.off + '). وتخضع قاعدة البيانات لترخيص [Open Database License](' + LINKS.odbl + ')، ومحتوياتها الفردية لترخيص [Database Contents License](' + LINKS.dbcl + ')، وصور المنتجات لترخيص [CC BY-SA](' + LINKS.ccbysa + '). ولا يرتبط التطبيق بـ Open Food Facts أو بالمصنّعين أو المتاجر، ولا يحظى بتوصية منهم. ومن ينشر بيانات منتجات من نسخة احتياطية علنًا فعليه الالتزام بهذه التراخيص.'
      ] }
    ] }
  }
};

/** Render one page as Markdown (used for the repository files). */
export function toMarkdown(key, langs = ['de', 'en', 'ar']) {
  return langs.map(l => {
    const pg = PAGES[key][l];
    const dir = l === 'ar' ? '<div dir="rtl">\n\n' : '';
    return dir + `## ${pg.title}\n\n` + pg.sections.map(s => `### ${s.h}\n\n` + s.p.join('\n\n')).join('\n\n') + (dir ? '\n\n</div>' : '');
  }).join('\n\n---\n\n');
}
export const LEGAL_ITEMS = ['about', 'privacy', 'credits', 'disclaimer'];
