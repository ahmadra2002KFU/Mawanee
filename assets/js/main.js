/* ============================================================
   2nd Global Supply Chain Forum 2026 — Riyadh
   Vanilla JS: i18n, countdown, programme, speakers, partners,
   scroll behaviour, form, and the animated "global trade" globe.
   ============================================================ */
(function () {
  "use strict";

  /* ---------- helpers ---------- */
  const $ = (s, c = document) => c.querySelector(s);
  const $$ = (s, c = document) => Array.from(c.querySelectorAll(s));
  const AR_DIGITS = "٠١٢٣٤٥٦٧٨٩";
  const toArDigits = (v) => String(v).replace(/[0-9]/g, (d) => AR_DIGITS[+d]);
  const fmtNum = (v) => (state.lang === "ar" ? toArDigits(v) : String(v));

  const state = { lang: "ar" };

  /* =========================================================
     1. i18n dictionary  (ar = inline default, en = translation)
     ========================================================= */
  const I18N = {
    "a11y.skip": { ar: "تخطَّ إلى المحتوى", en: "Skip to content" },
    "brand.line1": { ar: "المنتدى العالمي لسلاسل التوريد", en: "Global Supply Chain Forum" },
    "brand.line2": { ar: "الرياض · ٢٠٢٦ · النسخة الثانية", en: "Riyadh · 2026 · 2nd Edition" },
    "brand.convene": {
      ar: "بتنظيم الهيئة العامة للموانئ (موانئ) بالشراكة مع أونكتاد للتجارة والتنمية",
      en: "Convened by the General Authority for Ports (Mawani) in partnership with UN Trade and Development (UNCTAD)"
    },

    "nav.about": { ar: "عن المنتدى", en: "About" },
    "nav.programme": { ar: "البرنامج", en: "Programme" },
    "nav.speakers": { ar: "المتحدثون", en: "Speakers" },
    "nav.council": { ar: "ديوان القادة", en: "Leaders' Council" },
    "nav.news": { ar: "الأخبار", en: "News" },
    "nav.partners": { ar: "الشركاء", en: "Partners" },
    "nav.venue": { ar: "المكان", en: "Venue" },
    "nav.register": { ar: "سجّل الآن", en: "Register" },

    "top.place": { ar: "الرياض، المملكة العربية السعودية", en: "Riyadh, Kingdom of Saudi Arabia" },
    "top.org": { ar: "تنظيم الهيئة العامة للموانئ بالشراكة مع أونكتاد", en: "Hosted by Mawani in partnership with UNCTAD" },

    "hero.eyebrow": { ar: "النسخة الثانية · بالشراكة مع أونكتاد", en: "2nd Edition · In partnership with UNCTAD" },
    "hero.title1": { ar: "نُشكّل سلاسل توريد", en: "Shaping resilient supply" },
    "hero.title2": { ar: "مرنة من أجل نموٍّ مستدام", en: "chains for sustainable growth" },
    "hero.sub": {
      ar: "يجتمع قادة العالم في الرياض لرسم مستقبل التجارة العالمية واللوجستيات — ثلاثة أيام من القرار والمعرفة والشراكات التي تصنع الأثر.",
      en: "World leaders convene in Riyadh to shape the future of global trade and logistics — three days of decisions, knowledge and partnerships that drive real impact."
    },
    "hero.dates": { ar: "٢٩ نوفمبر – ١ ديسمبر ٢٠٢٦", en: "29 November – 1 December 2026" },
    "hero.place": { ar: "الرياض · المملكة العربية السعودية", en: "Riyadh · Kingdom of Saudi Arabia" },
    "hero.cta1": { ar: "سجّل حضورك", en: "Register to attend" },
    "hero.cta2": { ar: "استكشف البرنامج", en: "Explore the programme" },

    "cd.days": { ar: "يوم", en: "Days" },
    "cd.hours": { ar: "ساعة", en: "Hours" },
    "cd.mins": { ar: "دقيقة", en: "Minutes" },
    "cd.secs": { ar: "ثانية", en: "Seconds" },

    "stat.speakers": { ar: "متحدث رفيع المستوى", en: "High-level speakers" },
    "stat.attendees": { ar: "مهتم مستهدف عالميًا", en: "Targeted global audience" },
    "stat.countries": { ar: "جهة وشركة مشاركة", en: "Participating entities" },
    "stat.days": { ar: "أيام من القمم والجلسات", en: "Days of summits & sessions" },

    "about.eyebrow": { ar: "عن المنتدى", en: "About the forum" },
    "about.title": { ar: "منصّة عالمية تنطلق من الرياض", en: "A global platform, launched from Riyadh" },
    "about.lede": {
      ar: "المنتدى العالمي لسلاسل التوريد هو ملتقى أونكتاد الأبرز لصناعة سياسات التجارة واللوجستيات. تستضيف المملكة نسخته الثانية عبر الهيئة العامة للموانئ، لتجمع صانعي القرار والخبراء والقطاع الخاص حول طاولة واحدة.",
      en: "The Global Supply Chain Forum is UNCTAD's flagship gathering for trade and logistics policy. The Kingdom hosts its second edition through the General Authority for Ports, bringing decision-makers, experts and the private sector to one table."
    },
    "about.body": {
      ar: "ينعقد المنتدى ضمن مستهدفات رؤية المملكة ٢٠٣٠ والاستراتيجية الوطنية للنقل والخدمات اللوجستية، ليضع الرياض في قلب الحوار العالمي حول مرونة سلاسل التوريد والاستدامة والاستثمار والتقنيات الناشئة.",
      en: "Held within the goals of Saudi Vision 2030 and the National Transport & Logistics Strategy, it places Riyadh at the centre of the global conversation on supply-chain resilience, sustainability, investment and emerging technology."
    },
    "about.point1": { ar: "حوار رفيع المستوى بين الحكومات والمنظمات الدولية والقطاع الخاص", en: "High-level dialogue across governments, international organisations and business" },
    "about.point2": { ar: "معرض مصاحب لأحدث تقنيات اللوجستيات وسلاسل الإمداد", en: "An exhibition of the latest logistics and supply-chain technology" },
    "about.point3": { ar: "فرص استثمارية ولقاءات ثنائية واتفاقيات تعاون نوعية", en: "Investment opportunities, bilateral meetings and quality partnerships" },
    "about.visionT": { ar: "الرؤية", en: "Vision" },
    "about.visionB": { ar: "أن تكون الرياض منصة الحوار العالمي حول مستقبل سلاسل التوريد المرنة والمستدامة.", en: "Riyadh as the global stage for the future of resilient, sustainable supply chains." },
    "about.missionT": { ar: "الرسالة", en: "Mission" },
    "about.missionB": { ar: "تمكين تعاونٍ عملي يحوّل تحديات التجارة العالمية إلى حلول وفرص قابلة للتنفيذ.", en: "Enable practical collaboration that turns global trade challenges into actionable solutions." },
    "about.v2030": { ar: "ضمن مستهدفات رؤية السعودية ٢٠٣٠", en: "Aligned with Saudi Vision 2030" },

    "themes.eyebrow": { ar: "محاور المنتدى", en: "Forum themes" },
    "themes.title": { ar: "خمسة محاور تصنع القرار", en: "Five themes that shape decisions" },
    "theme1.t": { ar: "مرونة سلاسل التوريد", en: "Supply-chain resilience" },
    "theme1.b": { ar: "بناء شبكات إمداد قادرة على الصمود أمام الصدمات الجيوسياسية والمناخية.", en: "Building supply networks that withstand geopolitical and climate shocks." },
    "theme2.t": { ar: "الاستدامة والحياد الكربوني", en: "Sustainability & decarbonisation" },
    "theme2.b": { ar: "تسريع التحول نحو لوجستيات منخفضة الانبعاثات وممرات تجارية خضراء.", en: "Accelerating low-emission logistics and green trade corridors." },
    "theme3.t": { ar: "الاستثمار والتمويل", en: "Investment & finance" },
    "theme3.b": { ar: "إتاحة فرص استثمارية ضخمة في البنية التحتية والموانئ والممرات اللوجستية.", en: "Unlocking major investment in infrastructure, ports and logistics corridors." },
    "theme4.t": { ar: "التقنيات الناشئة", en: "Emerging technology" },
    "theme4.b": { ar: "الذكاء الاصطناعي والأتمتة والتوأمة الرقمية في إدارة سلاسل الإمداد.", en: "AI, automation and digital twins across supply-chain operations." },
    "theme5.t": { ar: "ديوان القادة و«بيان الرياض»", en: "Leaders' Council & the Riyadh Declaration" },
    "theme5.b": { ar: "طاولة مغلقة لكبار القادة تُتوّج بمبادرات مشتركة تُعلن في بيان الرياض.", en: "A closed-door leaders' table culminating in shared initiatives announced in the Riyadh Declaration." },

    "prog.eyebrow": { ar: "البرنامج", en: "Programme" },
    "prog.title": { ar: "ثلاثة أيام · أجندة متكاملة", en: "Three days · one integrated agenda" },
    "prog.note": { ar: "نموذج توضيحي للأجندة — يخضع للتأكيد النهائي.", en: "Illustrative agenda — subject to final confirmation." },
    "prog.d1": { ar: "اليوم الأول", en: "Day 1" },
    "prog.d1d": { ar: "٢٩ نوفمبر", en: "29 Nov" },
    "prog.d2": { ar: "اليوم الثاني", en: "Day 2" },
    "prog.d2d": { ar: "٣٠ نوفمبر", en: "30 Nov" },
    "prog.d3": { ar: "اليوم الثالث", en: "Day 3" },
    "prog.d3d": { ar: "١ ديسمبر", en: "1 Dec" },
    "prog.search": { ar: "ابحث بالموضوع أو المتحدث…", en: "Search by topic or speaker…" },
    "prog.empty": { ar: "لا توجد جلسات مطابقة لبحثك.", en: "No sessions match your search." },

    "tag.keynote": { ar: "كلمة رئيسية", en: "Keynote" },
    "tag.panel": { ar: "جلسة حوارية", en: "Panel" },
    "tag.council": { ar: "ديوان القادة", en: "Council" },
    "tag.workshop": { ar: "ورشة عمل", en: "Workshop" },
    "tag.side": { ar: "جلسة جانبية", en: "Side session" },

    "spk.eyebrow": { ar: "المتحدثون", en: "Speakers" },
    "spk.title": { ar: "أصوات تقود القطاع عالميًا", en: "Voices leading the sector globally" },
    "spk.note": { ar: "صور وأسماء توضيحية — تُحدَّث عند اعتماد المتحدثين.", en: "Illustrative names & avatars — updated once speakers are confirmed." },

    "cl.eyebrow": { ar: "ديوان القادة", en: "Leaders' Council" },
    "cl.title": { ar: "حيث تُولد «بيان الرياض»", en: "Where the Riyadh Declaration is born" },
    "cl.lede": {
      ar: "طاولةٌ مغلقة تجمع وزراء وقادة من الحكومات والمنظمات الدولية وكبرى الشركات، لصياغة مبادرات مشتركة تُتوَّج ببيان الرياض — وثيقة عالمية لمستقبل سلاسل التوريد.",
      en: "A closed-door table of ministers and leaders from governments, international organisations and major corporations, drafting shared initiatives crowned by the Riyadh Declaration — a global document for the future of supply chains."
    },
    "cl.p1": { ar: "حوار سيادي رفيع المستوى", en: "Sovereign, high-level dialogue" },
    "cl.p2": { ar: "تصويت مباشر على المبادرات", en: "Live voting on initiatives" },
    "cl.p3": { ar: "مخرجات قابلة للتنفيذ عالميًا", en: "Globally actionable outcomes" },
    "cl.quote": { ar: "«شراكة عالمية من أجل سلاسل توريد أكثر مرونة وعدالة واستدامة.»", en: "“A global partnership for supply chains that are more resilient, fair and sustainable.”" },
    "cl.by": { ar: "— مسوّدة بيان الرياض (توضيحي)", en: "— Draft Riyadh Declaration (illustrative)" },

    "news.eyebrow": { ar: "آخر الأخبار", en: "Latest news" },
    "news.title": { ar: "مستجدّات المنتدى", en: "Forum updates" },
    "news.note": { ar: "عناوين توضيحية — يُحدَّث هذا القسم بأخبار المنتدى الرسمية.", en: "Illustrative headlines — this section is updated with the forum's official news." },
    "news.more": { ar: "اقرأ المزيد", en: "Read more" },
    "news.cat.announce": { ar: "إعلان", en: "Announcement" },
    "news.cat.programme": { ar: "البرنامج", en: "Programme" },
    "news.cat.partners": { ar: "الشراكات", en: "Partnerships" },

    "prt.eyebrow": { ar: "الشركاء والرعاة", en: "Partners & sponsors" },
    "prt.title": { ar: "بدعمٍ من قادة المنظومة", en: "Backed by the ecosystem's leaders" },
    "prt.note": { ar: "شعارات توضيحية لمواضع الرعاة — تُستبدل بالشعارات الرسمية.", en: "Placeholder sponsor slots — replaced with official logos." },
    "prt.host": { ar: "الجهة المنظِّمة", en: "Hosted by" },
    "prt.mawani": { ar: "الهيئة العامة للموانئ", en: "General Authority for Ports" },
    "prt.mawaniEn": { ar: "موانئ", en: "Mawani" },
    "prt.unctad": { ar: "أونكتاد", en: "UNCTAD" },
    "prt.strategic": { ar: "شركاء استراتيجيون", en: "Strategic partners" },
    "prt.cta": { ar: "هل ترغب بأن تكون شريكًا أو راعيًا؟", en: "Interested in becoming a partner or sponsor?" },
    "prt.ctaBtn": { ar: "تواصل مع فريق الشراكات", en: "Contact the partnerships team" },

    "ven.eyebrow": { ar: "المكان", en: "Venue" },
    "ven.title": { ar: "الرياض · عاصمة تصنع المستقبل", en: "Riyadh · a capital building the future" },
    "ven.lede": {
      ar: "في قلب المملكة العربية السعودية، تجمع الرياض بين البنية التحتية عالمية الطراز وشبكة ربطٍ تصل ثلاث قارات — الوجهة الطبيعية لحوار التجارة العالمية.",
      en: "At the heart of Saudi Arabia, Riyadh combines world-class infrastructure with connectivity across three continents — the natural home for the global trade conversation."
    },
    "ven.f1n": { ar: "+٣٠", en: "30+" },
    "ven.f1l": { ar: "وجهة طيران مباشرة", en: "Direct flight destinations" },
    "ven.f2n": { ar: "٣", en: "3" },
    "ven.f2l": { ar: "قارات على بُعد ساعات", en: "Continents within hours" },
    "ven.f3n": { ar: "24/7", en: "24/7" },
    "ven.f3l": { ar: "ضيافة واستقبال", en: "Hospitality & reception" },
    "ven.cta": { ar: "خطّط لزيارتك", en: "Plan your visit" },
    "ven.tag": { ar: "الرياض، السعودية", en: "Riyadh, Saudi Arabia" },

    "reg.eyebrow": { ar: "التسجيل", en: "Registration" },
    "reg.title": { ar: "احجز مقعدك في الحوار", en: "Reserve your seat at the table" },
    "reg.lede": {
      ar: "انضمّ إلى نخبة صُنّاع القرار في القطاع اللوجستي. سجّل اهتمامك الآن وسنوافيك بتفاصيل الحضور والبرنامج فور إتاحتها.",
      en: "Join the leading decision-makers in logistics. Register your interest and we'll share attendance and programme details as soon as they're available."
    },
    "reg.b1": { ar: "دخول الجلسات الرئيسية والمعرض", en: "Access to plenaries and the exhibition" },
    "reg.b2": { ar: "لقاءات أعمال ثنائية مجدولة", en: "Scheduled bilateral business meetings" },
    "reg.b3": { ar: "تطبيق المنتدى ومساعد ذكي", en: "Forum app and an AI assistant" },
    "reg.name": { ar: "الاسم الكامل", en: "Full name" },
    "reg.namePh": { ar: "مثال: محمد العتيبي", en: "e.g. Mohammed Al-Otaibi" },
    "reg.email": { ar: "البريد الإلكتروني", en: "Email address" },
    "reg.org": { ar: "الجهة / الشركة", en: "Organisation / company" },
    "reg.orgPh": { ar: "اسم الجهة", en: "Organisation name" },
    "reg.type": { ar: "صفة الحضور", en: "Attending as" },
    "reg.t1": { ar: "ضيف / مشارك", en: "Delegate / attendee" },
    "reg.t2": { ar: "متحدث", en: "Speaker" },
    "reg.t3": { ar: "شريك / راعٍ", en: "Partner / sponsor" },
    "reg.t4": { ar: "إعلامي", en: "Media" },
    "reg.submit": { ar: "أرسل طلب التسجيل", en: "Submit registration" },
    "reg.fine": { ar: "نموذج توضيحي ضمن العرض التقديمي — لا تُرسل البيانات إلى أي خادم.", en: "Demo form within the proposal — no data is sent to any server." },
    "reg.errName": { ar: "الرجاء إدخال الاسم.", en: "Please enter your name." },
    "reg.errEmail": { ar: "الرجاء إدخال بريد إلكتروني صحيح.", en: "Please enter a valid email." },
    "reg.ok": { ar: "تم استلام طلبك — شكرًا لاهتمامك! (نموذج توضيحي)", en: "Request received — thank you! (demo form)" },

    "foot.tag": { ar: "الرياض · ٢٩ نوفمبر – ١ ديسمبر ٢٠٢٦", en: "Riyadh · 29 Nov – 1 Dec 2026" },
    "foot.org": { ar: "تنظيم: الهيئة العامة للموانئ (موانئ) بالشراكة مع أونكتاد", en: "Organised by the General Authority for Ports (Mawani) with UNCTAD" },
    "foot.credit": { ar: "نموذج عرض تقديمي — مُعدّ بواسطة فريق مفيد", en: "Proposal demonstration — prepared by the Mufeed team" }
  };

  /* =========================================================
     2. Dynamic content (agenda / speakers / partners)
     ========================================================= */
  const AGENDA = {
    1: [
      { time: "08:30", tag: "side", t: { ar: "التسجيل واستقبال الضيوف", en: "Registration & guest reception" }, d: { ar: "استقبال الوفود وكبار الشخصيات", en: "Welcoming delegations and VIPs" } },
      { time: "10:00", tag: "keynote", t: { ar: "حفل الافتتاح والكلمة الرئيسية", en: "Opening ceremony & keynote" }, d: { ar: "انطلاق المنتدى ورؤية المملكة اللوجستية", en: "Forum launch & the Kingdom's logistics vision" } },
      { time: "11:30", tag: "panel", t: { ar: "مستقبل سلاسل التوريد العالمية", en: "The future of global supply chains" }, d: { ar: "حوار رفيع المستوى بين الحكومات والقطاع الخاص", en: "High-level dialogue: governments & private sector" } },
      { time: "14:00", tag: "workshop", t: { ar: "ورشة: مرونة الممرات اللوجستية", en: "Workshop: resilient trade corridors" }, d: { ar: "أدوات عملية لقياس وإدارة المخاطر", en: "Practical tools to measure and manage risk" } },
      { time: "16:30", tag: "council", t: { ar: "افتتاح ديوان القادة", en: "Leaders' Council opening" }, d: { ar: "طاولة مغلقة لكبار القادة", en: "Closed-door table for senior leaders" } }
    ],
    2: [
      { time: "09:00", tag: "keynote", t: { ar: "الاستدامة والحياد الكربوني", en: "Sustainability & decarbonisation" }, d: { ar: "كلمة رئيسية حول الممرات الخضراء", en: "Keynote on green trade corridors" } },
      { time: "10:30", tag: "panel", t: { ar: "الاستثمار في البنية التحتية اللوجستية", en: "Investing in logistics infrastructure" }, d: { ar: "فرص استثمارية في الموانئ والممرات", en: "Investment opportunities in ports & corridors" } },
      { time: "12:30", tag: "side", t: { ar: "لقاءات أعمال ثنائية", en: "Bilateral business meetings" }, d: { ar: "اجتماعات مجدولة بين الشركات", en: "Scheduled meetings between companies" } },
      { time: "14:30", tag: "panel", t: { ar: "الذكاء الاصطناعي في سلاسل الإمداد", en: "AI across supply chains" }, d: { ar: "الأتمتة والتوأمة الرقمية والتنبؤ", en: "Automation, digital twins & forecasting" } },
      { time: "17:00", tag: "side", t: { ar: "حفل العشاء الثقافي", en: "Cultural gala dinner" }, d: { ar: "تجربة سعودية فاخرة للضيوف", en: "A premium Saudi experience for guests" } }
    ],
    3: [
      { time: "09:30", tag: "panel", t: { ar: "التقنيات الناشئة وريادة الأعمال", en: "Emerging tech & entrepreneurship" }, d: { ar: "جائزة الابتكار في القطاع اللوجستي", en: "Innovation award in the logistics sector" } },
      { time: "11:00", tag: "council", t: { ar: "جلسة ختام ديوان القادة", en: "Leaders' Council closing session" }, d: { ar: "التصويت على المبادرات المشتركة", en: "Voting on shared initiatives" } },
      { time: "13:00", tag: "keynote", t: { ar: "الإعلان عن «بيان الرياض»", en: "Announcing the Riyadh Declaration" }, d: { ar: "المخرج الرئيسي للمنتدى", en: "The forum's flagship outcome" } },
      { time: "15:00", tag: "side", t: { ar: "جولات في المعرض المصاحب", en: "Guided tours of the exhibition" }, d: { ar: "أحدث حلول اللوجستيات وسلاسل الإمداد", en: "The latest logistics & supply-chain solutions" } },
      { time: "16:30", tag: "keynote", t: { ar: "الكلمة الختامية وتكريم الشركاء", en: "Closing remarks & partner honours" }, d: { ar: "ختام أعمال النسخة الثانية", en: "Wrapping up the second edition" } }
    ]
  };

  const SPEAKERS = [
    { ini: "AS", hue: 1, n: { ar: "أ. عبدالله السالم", en: "Abdullah Al-Salem" }, r: { ar: "أمين عام منظمة لوجستية دولية", en: "Secretary-General, Logistics Org." }, e: { ar: "السياسات التجارية العالمية", en: "Global trade policy" } },
    { ini: "MC", hue: 2, n: { ar: "د. ماريا تشين", en: "Dr. Maria Chen" }, r: { ar: "رئيسة أبحاث سلاسل التوريد", en: "Head of Supply-Chain Research" }, e: { ar: "المرونة وإدارة المخاطر", en: "Resilience & risk" } },
    { ini: "RK", hue: 3, n: { ar: "م. راكيش كومار", en: "Eng. Rakesh Kumar" }, r: { ar: "الرئيس التنفيذي لشركة شحن", en: "CEO, Shipping Group" }, e: { ar: "النقل البحري والموانئ", en: "Maritime & ports" } },
    { ini: "SF", hue: 4, n: { ar: "أ. سارة فهد", en: "Sara Fahad" }, r: { ar: "مديرة الاستدامة", en: "Director of Sustainability" }, e: { ar: "الحياد الكربوني", en: "Decarbonisation" } },
    { ini: "JM", hue: 2, n: { ar: "جان مولر", en: "Jan Müller" }, r: { ar: "مستثمر بنية تحتية", en: "Infrastructure Investor" }, e: { ar: "تمويل الممرات اللوجستية", en: "Corridor finance" } },
    { ini: "LO", hue: 1, n: { ar: "د. ليلى عثمان", en: "Dr. Laila Othman" }, r: { ar: "خبيرة ذكاء اصطناعي", en: "AI & Automation Expert" }, e: { ar: "التوأمة الرقمية", en: "Digital twins" } },
    { ini: "TN", hue: 3, n: { ar: "تاكاشي ناكامورا", en: "Takashi Nakamura" }, r: { ar: "رئيس ابتكار لوجستي", en: "Head of Logistics Innovation" }, e: { ar: "الأتمتة الذكية", en: "Smart automation" } },
    { ini: "HA", hue: 4, n: { ar: "أ. هند العمري", en: "Hind Al-Amri" }, r: { ar: "قيادية في القطاع الحكومي", en: "Government Sector Leader" }, e: { ar: "تمكين التجارة", en: "Trade enablement" } }
  ];

  const PARTNER_COUNT = 8;

  const NEWS = [
    {
      cat: "announce", date: { ar: "١٥ يونيو ٢٠٢٦", en: "15 June 2026" },
      t: { ar: "الرياض تستضيف النسخة الثانية من المنتدى العالمي لسلاسل التوريد", en: "Riyadh to host the second Global Supply Chain Forum" },
      d: { ar: "تعلن الهيئة العامة للموانئ عن انعقاد المنتدى في الرياض خلال نوفمبر ٢٠٢٦ بالشراكة مع أونكتاد.", en: "Mawani announces the forum will convene in Riyadh in November 2026, in partnership with UNCTAD." }
    },
    {
      cat: "programme", date: { ar: "٢ يونيو ٢٠٢٦", en: "2 June 2026" },
      t: { ar: "الكشف عن محاور المنتدى وملامح أجندة الأيام الثلاثة", en: "Forum themes and the three-day agenda take shape" },
      d: { ar: "خمسة محاور رئيسية تشمل المرونة والاستدامة والاستثمار والتقنيات الناشئة وديوان القادة.", en: "Five core themes span resilience, sustainability, investment, emerging tech and the Leaders' Council." }
    },
    {
      cat: "partners", date: { ar: "٢٠ مايو ٢٠٢٦", en: "20 May 2026" },
      t: { ar: "فتح باب الشراكات والرعاية أمام مؤسسات القطاعين", en: "Partnership and sponsorship opportunities now open" },
      d: { ar: "دعوة الجهات الحكومية والشركات العالمية للانضمام إلى منظومة شركاء المنتدى.", en: "Governments and global companies are invited to join the forum's partner ecosystem." }
    }
  ];

  /* =========================================================
     3. Apply language
     ========================================================= */
  function t(key) {
    const e = I18N[key];
    return e ? e[state.lang] : key;
  }

  function applyI18n() {
    $$("[data-i18n]").forEach((el) => {
      const k = el.getAttribute("data-i18n");
      if (I18N[k]) el.textContent = I18N[k][state.lang];
    });
    $$("[data-i18n-attr]").forEach((el) => {
      el.getAttribute("data-i18n-attr").split(";").forEach((pair) => {
        const [attr, key] = pair.split(":");
        if (I18N[key]) el.setAttribute(attr, I18N[key][state.lang]);
      });
    });
  }

  function setLang(lang, persist = true) {
    state.lang = lang;
    const html = document.documentElement;
    html.setAttribute("lang", lang);
    html.setAttribute("dir", lang === "ar" ? "rtl" : "ltr");
    const label = $("#langToggleLabel");
    if (label) label.textContent = lang === "ar" ? "English" : "العربية";
    applyI18n();
    renderAgenda(currentDay);
    renderSpeakers();
    renderNews();
    updateCountdown();
    if (persist) { try { localStorage.setItem("gscf-lang", lang); } catch (e) {} }
    // restart globe so labels/sizing recompute
    if (globe) globe.resize();
  }

  /* =========================================================
     4. Countdown
     ========================================================= */
  const TARGET = new Date("2026-11-29T09:00:00+03:00").getTime();
  function updateCountdown() {
    const now = Date.now();
    let diff = Math.max(0, TARGET - now);
    const d = Math.floor(diff / 86400000); diff -= d * 86400000;
    const h = Math.floor(diff / 3600000); diff -= h * 3600000;
    const m = Math.floor(diff / 60000); diff -= m * 60000;
    const s = Math.floor(diff / 1000);
    const set = (id, v) => { const el = $(id); if (el) el.textContent = fmtNum(String(v).padStart(2, "0")); };
    set("#cdDays", d); set("#cdHours", h); set("#cdMins", m); set("#cdSecs", s);
  }

  /* =========================================================
     5. Render agenda / speakers / partners
     ========================================================= */
  let currentDay = 1;
  function renderAgenda(day, filter = "") {
    currentDay = day;
    const wrap = $("#agenda");
    if (!wrap) return;
    const q = filter.trim().toLowerCase();
    const items = (AGENDA[day] || []).filter((it) => {
      if (!q) return true;
      return (it.t.ar + it.t.en + it.d.ar + it.d.en).toLowerCase().includes(q);
    });
    if (!items.length) {
      wrap.innerHTML = `<div class="ag-empty">${t("prog.empty")}</div>`;
      return;
    }
    wrap.innerHTML = items.map((it) => `
      <div class="agenda-item">
        <span class="ag-time">${it.time}</span>
        <div class="ag-main">
          <h4>${it.t[state.lang]}</h4>
          <p>${it.d[state.lang]}</p>
        </div>
        <span class="ag-tag ${it.tag}">${t("tag." + it.tag)}</span>
      </div>`).join("");
  }

  function renderSpeakers() {
    const grid = $("#speakersGrid");
    if (!grid) return;
    grid.innerHTML = SPEAKERS.map((s, i) => `
      <article class="speaker">
        <div class="sp-top">
          <span class="sp-mono" aria-hidden="true">${s.ini}</span>
          <span class="sp-idx">${String(i + 1).padStart(2, "0")}</span>
        </div>
        <h4 class="sp-name">${s.n[state.lang]}</h4>
        <p class="sp-role">${s.r[state.lang]}</p>
        <span class="sp-exp">${s.e[state.lang]}</span>
      </article>`).join("");
  }

  function renderNews() {
    const grid = $("#newsGrid");
    if (!grid) return;
    grid.innerHTML = NEWS.map((n) => `
      <article class="news-card">
        <div class="news-meta">
          <span class="news-cat">${t("news.cat." + n.cat)}</span>
          <span>${n.date[state.lang]}</span>
        </div>
        <h3>${n.t[state.lang]}</h3>
        <p>${n.d[state.lang]}</p>
        <span class="news-more">${t("news.more")}
          <svg viewBox="0 0 24 24" aria-hidden="true"><path d="M5 12h14M13 6l6 6-6 6"/></svg>
        </span>
      </article>`).join("");
  }

  function renderPartners() {
    const grid = $("#partnerGrid");
    if (!grid) return;
    let html = "";
    const marks = ["◆", "●", "▲", "■", "⬢", "★", "◐", "✦"];
    for (let i = 0; i < PARTNER_COUNT; i++) {
      html += `<div class="partner-logo" aria-hidden="true">
        <span style="display:inline-flex;align-items:center;gap:.5rem;opacity:.85">
          <span style="color:var(--cyan);font-size:1.2rem">${marks[i % marks.length]}</span>
          <span style="letter-spacing:.18em;font-size:.78rem">PARTNER</span>
        </span>
      </div>`;
    }
    grid.innerHTML = html;
  }

  /* =========================================================
     6. UI behaviours
     ========================================================= */
  function initHeader() {
    const header = $("#siteHeader");
    const onScroll = () => header.classList.toggle("scrolled", window.scrollY > 24);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });

    // mobile menu
    const mt = $("#menuToggle"), mn = $("#mobileNav");
    mt.addEventListener("click", () => {
      const open = mt.getAttribute("aria-expanded") === "true";
      mt.setAttribute("aria-expanded", String(!open));
      mn.hidden = open;
    });
    $$("#mobileNav a").forEach((a) => a.addEventListener("click", () => {
      mt.setAttribute("aria-expanded", "false"); mn.hidden = true;
    }));
  }

  function initScrollSpy() {
    const links = $$(".main-nav a");
    const map = {};
    links.forEach((l) => { map[l.getAttribute("href").slice(1)] = l; });
    const sections = Object.keys(map).map((id) => document.getElementById(id)).filter(Boolean);
    const obs = new IntersectionObserver((entries) => {
      entries.forEach((en) => {
        if (en.isIntersecting) {
          links.forEach((l) => l.classList.remove("active"));
          const l = map[en.target.id];
          if (l) l.classList.add("active");
        }
      });
    }, { rootMargin: "-45% 0px -50% 0px" });
    sections.forEach((s) => obs.observe(s));
  }

  function initReveal() {
    const els = $$(".reveal");
    if (!("IntersectionObserver" in window)) { els.forEach((e) => e.classList.add("in")); return; }
    const obs = new IntersectionObserver((entries, o) => {
      entries.forEach((en) => { if (en.isIntersecting) { en.target.classList.add("in"); o.unobserve(en.target); } });
    }, { threshold: 0.12 });
    els.forEach((e) => obs.observe(e));
  }

  function initStats() {
    const stats = $$(".stat");
    const run = (el) => {
      const target = +el.dataset.count, suffix = el.dataset.suffix || "";
      const numEl = $(".stat-num", el);
      const u = (sfx) => (sfx ? `<span class="u">${sfx}</span>` : "");
      const dur = 1400, t0 = performance.now();
      const reduce = matchMedia("(prefers-reduced-motion: reduce)").matches;
      if (reduce) { numEl.innerHTML = fmtNum(target) + u(suffix); return; }
      const step = (now) => {
        const p = Math.min(1, (now - t0) / dur);
        const eased = 1 - Math.pow(1 - p, 3);
        numEl.innerHTML = fmtNum(Math.round(target * eased)) + (p > 0.15 ? u(suffix) : "");
        if (p < 1) requestAnimationFrame(step);
      };
      requestAnimationFrame(step);
    };
    const obs = new IntersectionObserver((entries, o) => {
      entries.forEach((en) => { if (en.isIntersecting) { run(en.target); o.unobserve(en.target); } });
    }, { threshold: 0.5 });
    stats.forEach((s) => obs.observe(s));
  }

  function initProgramme() {
    $$(".tab").forEach((tab) => {
      tab.addEventListener("click", () => {
        $$(".tab").forEach((x) => { x.classList.remove("is-active"); x.setAttribute("aria-selected", "false"); });
        tab.classList.add("is-active"); tab.setAttribute("aria-selected", "true");
        renderAgenda(+tab.dataset.day, $("#progSearch").value);
      });
    });
    const search = $("#progSearch");
    let t0;
    search.addEventListener("input", () => {
      clearTimeout(t0);
      t0 = setTimeout(() => renderAgenda(currentDay, search.value), 120);
    });
  }

  function initForm() {
    const form = $("#registerForm");
    const status = $("#formStatus");
    form.addEventListener("submit", (e) => {
      e.preventDefault();
      const name = $("#rf-name"), email = $("#rf-email");
      status.className = "form-status"; status.textContent = "";
      name.classList.remove("invalid"); email.classList.remove("invalid");
      if (!name.value.trim()) { name.classList.add("invalid"); name.focus(); status.classList.add("err"); status.textContent = t("reg.errName"); return; }
      if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email.value)) { email.classList.add("invalid"); email.focus(); status.classList.add("err"); status.textContent = t("reg.errEmail"); return; }
      status.classList.add("ok"); status.textContent = t("reg.ok");
      form.reset();
    });
  }

  function initAiFab() {
    const fab = $("#aiFab");
    if (fab) fab.addEventListener("click", () => {
      const target = document.getElementById("register");
      if (target) target.scrollIntoView({ behavior: "smooth", block: "start" });
    });
  }

  /* =========================================================
     7. Signature: animated "global trade" globe (canvas)
     ========================================================= */
  function createGlobe() {
    const canvas = $("#globeCanvas");
    if (!canvas) return null;
    const ctx = canvas.getContext("2d");
    const reduce = matchMedia("(prefers-reduced-motion: reduce)").matches;
    let W = 0, H = 0, DPR = 1, cx = 0, cy = 0, R = 0;
    let a = 0; const tilt = -0.40;
    let raf = null, running = false, t0 = performance.now();

    const D2R = Math.PI / 180;
    const RIYADH = { lat: 24.7 * D2R, lon: 46.7 * D2R };
    const PORTS = [
      { lat: 51.9, lon: 4.4 },   // Rotterdam
      { lat: 31.2, lon: 121.5 }, // Shanghai
      { lat: 1.35, lon: 103.8 }, // Singapore
      { lat: 33.7, lon: -118.2 },// Los Angeles
      { lat: -23.9, lon: -46.3 },// Santos
      { lat: -29.8, lon: 31.0 }, // Durban
      { lat: 25.2, lon: 55.3 },  // Dubai
      { lat: 53.5, lon: 9.9 },   // Hamburg
      { lat: 40.7, lon: -74.0 }, // New York
      { lat: 35.6, lon: 139.7 }, // Tokyo
      { lat: 21.5, lon: 39.2 },  // Jeddah
      { lat: -33.9, lon: 18.4 }  // Cape Town
    ].map((p) => ({ lat: p.lat * D2R, lon: p.lon * D2R }));

    function worldVec(lat, lon) {
      return { x: Math.cos(lat) * Math.sin(lon), y: Math.sin(lat), z: Math.cos(lat) * Math.cos(lon) };
    }
    function transform(v) {
      // rotate around Y by a
      const x1 = v.x * Math.cos(a) + v.z * Math.sin(a);
      const z1 = -v.x * Math.sin(a) + v.z * Math.cos(a);
      const y1 = v.y;
      // tilt around X
      const y2 = y1 * Math.cos(tilt) - z1 * Math.sin(tilt);
      const z2 = y1 * Math.sin(tilt) + z1 * Math.cos(tilt);
      return { x: x1, y: y2, z: z2 };
    }
    const sx = (v) => cx + v.x * R;
    const sy = (v) => cy - v.y * R;

    function slerp(v0, v1, t) {
      let dot = v0.x * v1.x + v0.y * v1.y + v0.z * v1.z;
      dot = Math.max(-1, Math.min(1, dot));
      const om = Math.acos(dot);
      if (om < 1e-4) return v0;
      const s0 = Math.sin((1 - t) * om) / Math.sin(om);
      const s1 = Math.sin(t * om) / Math.sin(om);
      return { x: s0 * v0.x + s1 * v1.x, y: s0 * v0.y + s1 * v1.y, z: s0 * v0.z + s1 * v1.z };
    }

    function resize() {
      const rect = canvas.getBoundingClientRect();
      W = rect.width; H = rect.height;
      DPR = Math.min(2, window.devicePixelRatio || 1);
      canvas.width = Math.round(W * DPR);
      canvas.height = Math.round(H * DPR);
      ctx.setTransform(DPR, 0, 0, DPR, 0, 0);
      const rtl = document.documentElement.getAttribute("dir") === "rtl";
      if (W < 900) { cx = W * 0.5; cy = H * 0.46; R = Math.min(W, H) * 0.42; }
      else { cx = rtl ? W * 0.34 : W * 0.70; cy = H * 0.52; R = Math.min(W * 0.42, H * 0.46); }
      if (reduce) draw(0);
    }

    // precompute grid dots
    const grid = [];
    for (let lat = -80; lat <= 80; lat += 8)
      for (let lon = -180; lon < 180; lon += 8)
        grid.push(worldVec(lat * D2R, lon * D2R));

    const riyVec = worldVec(RIYADH.lat, RIYADH.lon);
    const portVecs = PORTS.map((p) => worldVec(p.lat, p.lon));
    const arcOffsets = PORTS.map((_, i) => i / PORTS.length);

    // ambient particles
    const particles = [];
    for (let i = 0; i < 20; i++) particles.push({
      x: Math.random(), y: Math.random(), s: Math.random() * 1.2 + 0.3, sp: Math.random() * 0.00005 + 0.00002
    });

    function draw(time) {
      ctx.clearRect(0, 0, W, H);

      // ambient particles — faint, sparse
      ctx.save();
      for (const p of particles) {
        const px = (p.x + time * p.sp) % 1;
        ctx.beginPath();
        ctx.arc(px * W, p.y * H, p.s, 0, Math.PI * 2);
        ctx.fillStyle = "rgba(166,198,222," + (0.05 + p.s * 0.03) + ")";
        ctx.fill();
      }
      ctx.restore();

      // thin sphere outline — engraved edge
      if (R > 1) {
        ctx.beginPath();
        ctx.arc(cx, cy, R, 0, Math.PI * 2);
        ctx.strokeStyle = "rgba(166,198,222,0.14)";
        ctx.lineWidth = 1;
        ctx.stroke();
      }

      // grid dots — fine, restrained
      for (const v0 of grid) {
        const v = transform(v0);
        if (v.z <= 0.02) continue;
        const alpha = 0.07 + v.z * 0.26;
        const size = Math.max(0.1, 0.35 + v.z * 1.0);
        ctx.beginPath();
        ctx.arc(sx(v), sy(v), size, 0, Math.PI * 2);
        ctx.fillStyle = "rgba(166,198,222," + alpha.toFixed(3) + ")";
        ctx.fill();
      }

      // arcs port -> Riyadh
      const SEG = 48;
      for (let pi = 0; pi < portVecs.length; pi++) {
        const v0 = portVecs[pi], v1 = riyVec;
        let prev = null;
        ctx.beginPath();
        let visibleMax = 0;
        for (let s = 0; s <= SEG; s++) {
          const t = s / SEG;
          const sl = slerp(v0, v1, t);
          const alt = 1 + 0.22 * Math.sin(Math.PI * t);
          const wv = transform({ x: sl.x * alt, y: sl.y * alt, z: sl.z * alt });
          const X = sx(wv), Y = sy(wv);
          if (wv.z > 0) visibleMax = Math.max(visibleMax, wv.z);
          if (prev && (prev.z > -0.05 || wv.z > -0.05)) ctx.lineTo(X, Y);
          else ctx.moveTo(X, Y);
          prev = wv;
        }
        ctx.strokeStyle = "rgba(166,198,222," + (0.06 + visibleMax * 0.20).toFixed(3) + ")";
        ctx.lineWidth = 0.8;
        ctx.stroke();

        // travelling pulse — small, crisp, no glow
        if (!reduce) {
          const frac = (time * 0.00009 + arcOffsets[pi]) % 1;
          const sl = slerp(v0, v1, frac);
          const alt = 1 + 0.22 * Math.sin(Math.PI * frac);
          const wv = transform({ x: sl.x * alt, y: sl.y * alt, z: sl.z * alt });
          if (wv.z > 0) {
            ctx.beginPath();
            ctx.arc(sx(wv), sy(wv), 1.6, 0, Math.PI * 2);
            ctx.fillStyle = "rgba(198,162,76," + (0.5 + wv.z * 0.45).toFixed(3) + ")";
            ctx.fill();
          }
        }
      }

      // port nodes — fine open marks
      for (const pv of portVecs) {
        const v = transform(pv);
        if (v.z <= 0) continue;
        ctx.beginPath();
        ctx.arc(sx(v), sy(v), Math.max(0.1, 1.4 + v.z * 0.8), 0, Math.PI * 2);
        ctx.fillStyle = "rgba(166,198,222," + (0.28 + v.z * 0.4).toFixed(3) + ")";
        ctx.fill();
      }

      // Riyadh hub + radar
      const rv = transform(riyVec);
      if (rv.z > 0) {
        const RX = sx(rv), RY = sy(rv);
        if (!reduce) {
          for (let k = 0; k < 2; k++) {
            const prog = ((time * 0.00035) + k / 2) % 1;
            ctx.beginPath();
            ctx.arc(RX, RY, Math.max(0.1, prog * 40), 0, Math.PI * 2);
            ctx.strokeStyle = "rgba(198,162,76," + (0.4 * (1 - prog)).toFixed(3) + ")";
            ctx.lineWidth = 1;
            ctx.stroke();
          }
        }
        // thin ring + solid core, no shadow bloom
        ctx.beginPath();
        ctx.arc(RX, RY, 6, 0, Math.PI * 2);
        ctx.strokeStyle = "rgba(198,162,76,0.7)";
        ctx.lineWidth = 1;
        ctx.stroke();
        ctx.beginPath();
        ctx.arc(RX, RY, 3, 0, Math.PI * 2);
        ctx.fillStyle = "#C6A24C";
        ctx.fill();
      }
    }

    function loop(now) {
      if (!running) return;
      a += 0.0013;
      draw(now - t0);
      raf = requestAnimationFrame(loop);
    }
    function start() { if (reduce || running) { if (reduce) draw(0); return; } running = true; t0 = performance.now() - 0; raf = requestAnimationFrame(loop); }
    function stop() { running = false; if (raf) cancelAnimationFrame(raf); }

    resize();
    window.addEventListener("resize", debounce(resize, 150));
    document.addEventListener("visibilitychange", () => { document.hidden ? stop() : start(); });
    // pause when hero off-screen
    const hero = $("#hero");
    if (hero && "IntersectionObserver" in window) {
      new IntersectionObserver((ents) => {
        ents.forEach((e) => e.isIntersecting ? start() : stop());
      }, { threshold: 0.02 }).observe(hero);
    } else start();

    return { resize, start, stop };
  }

  function debounce(fn, ms) { let t; return function () { clearTimeout(t); t = setTimeout(() => fn.apply(this, arguments), ms); }; }

  /* =========================================================
     8. Init
     ========================================================= */
  let globe = null;
  function init() {
    // restore language
    let saved = "ar";
    try { saved = localStorage.getItem("gscf-lang") || "ar"; } catch (e) {}
    state.lang = saved;

    renderPartners();
    setLang(saved, false);

    $("#langToggle").addEventListener("click", () => setLang(state.lang === "ar" ? "en" : "ar"));

    initHeader();
    initScrollSpy();
    initReveal();
    initStats();
    initProgramme();
    initForm();
    initAiFab();

    updateCountdown();
    setInterval(updateCountdown, 1000);

    globe = createGlobe();
  }

  if (document.readyState === "loading") document.addEventListener("DOMContentLoaded", init);
  else init();
})();
