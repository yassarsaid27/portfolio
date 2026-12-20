// Every string on the page, in English and in Arabic.
// The Arabic is formal Modern Standard Arabic, per Yasser's correction to the first draft.
// Certificate images live in public/certificates/ and are served as-is, so swapping in a real
// certificate is a file replacement, not a code change. An entry gets a "view certificate" button
// only when the entry is completed (`ongoing` unset) AND it has a `certificate` block, and a block is
// only added once the real image exists. An entry still running shows no button even if a certificate
// turns up, and an entry still waiting for its image carries no block and shows no button.
const certificateImage = (file) => `${import.meta.env.BASE_URL}certificates/${file}`;

export const content = {
  en: {
    meta: {
      title: "Yasser Said — Frontend Developer in Beni Suef, Egypt",
      description:
        "Yasser Said is a frontend developer in Beni Suef, Egypt. He builds fast, responsive interfaces with React and JavaScript.",
    },
    nav: {
      logoWord: "FRONT-END",
      topAria: "Back to top",
      work: "work",
      services: "Services",
      about: "about",
      education: "education",
      contact: "contact",
      accounts: "accounts",
      cta: "Let’s talk",
      menuAria: "Menu",
      menuLabel: "Site menu",
      themeLabel: "Theme",
      langLabel: "Language",
      switchLabel: "AR",
      switchAria: "Switch to Arabic",
      themeToLight: "Switch to light theme",
      themeToDark: "Switch to dark theme",
    },
    hero: {
      available: "Available for freelance projects",
      name: "Yasser Said",
      title: "Websites that",
      titleEm: "move business forward.",
      sub: "I’m Yasser Said, a React front-end developer helping businesses and individuals launch modern, responsive websites that look credible and convert attention into action.",
      viewWork: "View my work",
      startConversation: "Start a conversation",
      portraitAlt: "Yasser Said",
    },
    ticker: ["REACT", "RESPONSIVE DESIGN", "CLEAN CODE", "GOOD EXPERIENCES"],
    // The decorative code card in the hero. Syntax stays as syntax; only the strings inside change.
    code: {
      label: "YASSER / FRONT-END",
      file: "yasser.jsx",
      name: '"Yasser Said"',
      role: '"Front-end Dev"',
      detail: '"matters"',
    },
    skills: ["HTML5", "CSS3", "JavaScript (ES6+)", "React", "React Router", "Vite", "LocalStorage", "React Context", "Bootstrap 5", "Git & GitHub", "Responsive Design", "UI Implementation"],
    work: {
      eyebrow: "Selected work",
      title: "Work that earns",
      titleEm: "attention.",
      live: "Live site",
      code: "Code",
      openAria: "Open live site",
    },
    projects: [
      {
        type: "React / Front-end",
        description:
          "A storefront built entirely in React: browse, search, filter, save favourites and check out, with the cart kept in the browser. No backend.",
      },
      {
        type: "HTML / CSS / JavaScript",
        description:
          "A dashboard that answers one question fast: where is my money going? Income and expenses on one screen, broken down in charts, in light and dark.",
      },
      {
        type: "HTML / CSS / JavaScript",
        description:
          "A sneaker storefront: the visitor reaches the model and size they want in two steps and sees the cart and total before checking out.",
      },
    ],
    services: {
      eyebrow: "Services",
      title: "What I can",
      titleEm: "build for you.",
      items: [
        {
          title: "Landing page",
          body: "One page that explains your idea and moves the visitor to act. Right for a new product or a service that needs an introduction.",
        },
        {
          title: "Online store",
          body: "Product display, search, cart and product page, the base you can add payment to later.",
        },
        {
          title: "Dashboard",
          body: "One screen that gathers your numbers, sales, expenses or anything you track, in a form you can read in seconds.",
        },
      ],
    },
    about: {
      eyebrow: "Why clients choose me",
      title: "Clear thinking.",
      titleEm: "Clean execution.",
      p1: "I’m Yasser Said, a Computer Science student at Beni Suef University and a Front-End Developer focused on building modern, responsive websites with React.",
      p2: "I learn by shipping: the projects above are real sites you can open, from a storefront to a finance dashboard. Alongside my studies I work with student clubs and volunteer teams, where I handle PR, host events and keep schedules moving.",
    },
    education: {
      eyebrow: "Education & experience",
      title: "Building the",
      titleEm: "foundation.",
      labels: {
        education: "Education",
        training: "Training & programs",
        volunteering: "Volunteering",
      },
      certUi: {
        button: "View certificate",
        eyebrow: "Certificate",
        close: "Close certificate",
        openFull: "Open full size",
        error: "The certificate image could not be loaded.",
      },
      items: [
        {
          title: "Beni Suef University",
          degree: "Computer Science, Faculty of Science",
          date: "2025 — 2029",
        },
        {
          title: "Digital Egypt Pioneers Initiative",
          degree: "React Frontend Web Developer track",
          date: "Jul 2026 — Dec 2026",
        },
        {
          title: "GDG on Campus CIC",
          kicker: "Frontend track",
          degree:
            "React front-end track: weekly sessions, assignments and a Bootstrap project.",
          date: "Nov 2026 — Present",
          ongoing: true,
        },
        {
          title: "ITIDA / Creativa",
          kicker: "Web development",
          degree: "Web Development Program, 35 hours.",
          date: "Nov 2026",
          certificate: {
            image: certificateImage("creativa.jpg"),
            alt: "Certificate of achievement: Web Development Program, 35 hours, ITIDA / TIEC / Creativa",
          },
        },
        {
          title: "Life Makers Clubs — Beni Suef University",
          degree:
            "Volunteer work since April 2026: six months on the IT committee, then the PR committee.",
          date: "Apr 2026 — Present",
        },
      ],
    },
    contact: {
      eyebrow: "Ready to start?",
      title: "Let’s build",
      titleEm: "something useful.",
      p: "Tell me what you’re building. I’ll bring the front-end thinking, clear communication, and a polished result you can be proud to share.",
      button: "Start a project",
      label: "CONTACT",
      whatsapp: "WhatsApp me",
      whatsappText:
        "Hi Yasser, I saw your portfolio and would like to discuss a project.",
      githubAria: "Yasser Said on GitHub",
      linkedinAria: "Yasser Said on LinkedIn",
    },
    form: {
      eyebrow: "Project brief",
      title: "Tell me what you’re",
      titleEm: "working on.",
      name: "Your name",
      email: "Email address",
      need: "What do you need?",
      message: "Tell me about the project",
      phName: "Yasser Said",
      phEmail: "you@example.com",
      phMessage: "A few words about your idea, timeline, or goals...",
      choose: "Choose a service",
      options: ["React website", "Landing page", "Responsive redesign", "Something else"],
      submit: "Send project brief",
      sending: "Sending…",
      sent: "Message received",
      error: "Something went wrong and your message didn't send. Email me directly:",
    },
    footer: {
      copy: "© 2026 Yasser Said",
      built: "Built with React",
      place: "Beni Suef, Egypt",
    },
  },

  ar: {
    meta: {
      title: "ياسر سعيد — مطوّر واجهات أمامية في بني سويف، مصر",
      description:
        "ياسر سعيد مطوّر واجهات أمامية في بني سويف، مصر. يبني واجهات سريعة ومتجاوبة للويب.",
    },
    nav: {
      logoWord: "الواجهات الأمامية",
      topAria: "العودة إلى الأعلى",
      work: "أعمالي",
      services: "خدماتي",
      about: "عني",
      education: "التعليم",
      contact: "تواصل",
      accounts: "حساباتي",
      cta: "لنتحدث",
      menuAria: "القائمة",
      menuLabel: "قائمة الموقع",
      themeLabel: "الثيم",
      langLabel: "اللغة",
      switchLabel: "EN",
      switchAria: "التبديل إلى الإنجليزية",
      themeToLight: "التبديل إلى الوضع الفاتح",
      themeToDark: "التبديل إلى الوضع الداكن",
    },
    hero: {
      available: "متاح لمشاريع العمل الحر",
      name: "ياسر سعيد",
      title: "مواقع تدفع أعمالك",
      titleEm: "إلى الأمام.",
      sub: "أنا ياسر سعيد، مطوّر واجهات أمامية متخصص في React. أساعد الشركات والأفراد على إطلاق مواقع حديثة ومتجاوبة تمنح الثقة وتحوّل الانتباه إلى إجراء.",
      viewWork: "اطلب مشروعك",
      startConversation: "ابدأ الحديث",
      portraitAlt: "ياسر سعيد",
    },
    ticker: ["تصميم متجاوب", "كود نظيف", "تجربة المستخدم", "React"],
    // نفس بطاقة الكود: الصياغة البرمجية تبقى كما هي، وتُترجم النصوص التي بين علامتي التنصيص.
    code: {
      label: "ياسر / واجهات أمامية",
      file: "yasser.jsx",
      name: '"ياسر سعيد"',
      role: '"مطوّر واجهات أمامية"',
      detail: '"مهم"',
    },
    skills: ["HTML5", "CSS3", "JavaScript (ES6+)", "React", "React Router", "Vite", "LocalStorage", "React Context", "Bootstrap 5", "Git & GitHub", "تصميم متجاوب", "تنفيذ واجهات المستخدم"],
    work: {
      eyebrow: "أعمال مختارة",
      title: "أعمال تستحق",
      titleEm: "الانتباه.",
      live: "الموقع المباشر",
      code: "الكود",
      openAria: "افتح الموقع المباشر",
    },
    projects: [
      {
        type: "React / واجهات أمامية",
        description:
          "متجر مبني بالكامل بـ React: يتصفح الزائر ويبحث ويصفّي ويحفظ المفضلة ويكمل الشراء، مع سلة محفوظة في المتصفح. بلا خادم.",
      },
      {
        type: "HTML / CSS / JavaScript",
        description:
          "لوحة تجيب على سؤال واحد بسرعة: أين يذهب مالي؟ الإيرادات والمصروفات في شاشة واحدة، مقسّمة بالمخططات، بوضعين فاتح وغامق.",
      },
      {
        type: "HTML / CSS / JavaScript",
        description:
          "واجهة متجر أحذية: يصل الزائر إلى الموديل والمقاس الذي يريده في خطوتين، ويرى السلة والإجمالي قبل إتمام الشراء.",
      },
    ],
    services: {
      eyebrow: "الخدمات",
      title: "ما أستطيع",
      titleEm: "بناءه لك.",
      items: [
        {
          title: "صفحة هبوط",
          body: "صفحة واحدة تشرح فكرتك وتدفع الزائر إلى الطلب. مناسبة لمنتج جديد أو خدمة تحتاج إلى تعريف.",
        },
        {
          title: "متجر إلكتروني",
          body: "عرض المنتجات، والبحث، والسلة، وصفحة المنتج، وهو الأساس الذي يمكنك إضافة الدفع إليه لاحقًا.",
        },
        {
          title: "لوحة تحكم",
          body: "شاشة واحدة تجمع أرقامك: المبيعات، أو المصروفات، أو أي شيء تتابعه، بشكل يُقرأ في ثانية.",
        },
      ],
    },
    about: {
      eyebrow: "لماذا يختارني العملاء",
      title: "تفكير واضح.",
      titleEm: "تنفيذ متقن.",
      p1: "أنا ياسر سعيد، طالب في كلية العلوم بجامعة بني سويف، ومطوّر واجهات أمامية يعمل على بناء مواقع حديثة ومتجاوبة باستخدام React.",
      p2: "أتعلّم بالتنفيذ: المشاريع أعلاه مواقع حقيقية يمكنك فتحها، من واجهة متجر إلى لوحة تحكم مالية. وإلى جانب دراستي، أعمل مع أندية طلابية وفرق تطوعية، حيث أتولى العلاقات العامة وتنظيم الفعاليات ومتابعة الجداول.",
    },
    education: {
      eyebrow: "التعليم والخبرة",
      title: "أبني",
      titleEm: "الأساس.",
      labels: {
        education: "التعليم",
        training: "التدريب والبرامج",
        volunteering: "العمل التطوعي",
      },
      certUi: {
        button: "عرض الشهادة",
        eyebrow: "الشهادة",
        close: "إغلاق الشهادة",
        openFull: "فتح بالحجم الكامل",
        error: "تعذّر تحميل صورة الشهادة.",
      },
      items: [
        {
          title: "جامعة بني سويف",
          degree: "علوم الحاسب، كلية العلوم",
          date: "2025 — 2029",
        },
        {
          title: "مبادرة رواد مصر الرقمية",
          degree: "مسار مطوّر واجهات أمامية بـ React",
          date: "يوليو 2026 — ديسمبر 2026",
        },
        {
          title: "GDG on Campus CIC",
          kicker: "مسار الواجهات الأمامية",
          degree: "مسار الواجهات الأمامية بـ React: جلسات أسبوعية، ومهام، ومشروع تدريبي.",
          date: "نوفمبر 2026 — حتى الآن",
          ongoing: true,
        },
        {
          title: "ITIDA / Creativa",
          kicker: "تطوير الويب",
          degree: "برنامج تطوير الويب، 35 ساعة",
          date: "نوفمبر 2026",
          certificate: {
            image: certificateImage("creativa.jpg"),
            alt: "شهادة إتمام: برنامج تطوير الويب، 35 ساعة، ITIDA / TIEC / Creativa",
          },
        },
        {
          title: "أندية صناع الحياة — جامعة بني سويف",
          degree:
            "عمل تطوعي منذ أبريل 2026: ستة أشهر في اللجنة التقنية، ثم انتقلت إلى لجنة العلاقات العامة.",
          date: "أبريل 2026 — حتى الآن",
        },
      ],
    },
    contact: {
      eyebrow: "جاهز للبدء",
      title: "لنبنِ",
      titleEm: "شيئًا مفيدًا.",
      p: "أخبرني بما تبنيه. سأقدّم تفكير الواجهة الأمامية، وتواصلًا واضحًا، ونتيجة متقنة تفتخر بنشرها.",
      button: "ابدأ مشروعًا",
      label: "تواصل",
      whatsapp: "راسلني على واتساب",
      whatsappText: "مرحبًا ياسر، اطلعت على ملف أعمالك وأودّ مناقشة مشروع.",
      githubAria: "ياسر سعيد على جيت هب",
      linkedinAria: "ياسر سعيد على لينكد إن",
    },
    form: {
      eyebrow: "موجز المشروع",
      title: "أخبرني",
      titleEm: "بما تعمل عليه.",
      name: "الاسم",
      email: "البريد الإلكتروني",
      need: "ما الذي تحتاجه؟",
      message: "حدّثني عن المشروع",
      phName: "الاسم",
      phEmail: "you@example.com",
      phMessage: "بضع كلمات عن فكرتك، أو الجدول الزمني، أو الأهداف.",
      choose: "اختر الخدمة",
      options: ["موقع React", "صفحة هبوط", "إعادة تصميم متجاوبة", "شيء آخر"],
      submit: "أرسل موجز المشروع",
      sending: "جارٍ الإرسال…",
      sent: "تم استلام رسالتك",
      error: "حدث خطأ ولم تُرسل رسالتك. راسلني مباشرة على:",
    },
    footer: {
      copy: "© 2026 ياسر سعيد",
      built: "مبني بـ React",
      place: "بني سويف، مصر",
    },
  },
};
