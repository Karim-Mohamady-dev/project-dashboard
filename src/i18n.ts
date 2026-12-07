// Generated from locales/en/common.json and locales/ar/common.json. Do not edit by hand.
export const en = {
  "nav": {
    "links": [
      "Delivery",
      "Capacity",
      "Pricing"
    ],
    "cta": "See a live project",
    "menu": "Menu",
    "close": "Close",
    "skip": "Skip to content",
    "lang": "Switch to Arabic"
  },
  "hero": {
    "eyebrow": "Delivery tracking",
    "title": "The project dashboard your client can read.",
    "subtitle": "Kestrel turns a messy backlog into a dated plan, flags the milestone that will slip three weeks before it does, and gives the client a link instead of a Friday email.",
    "cta": "Plan a project",
    "secondary": "Open a sample",
    "note": "Imports from Jira, Linear, Asana and a spreadsheet.",
    "panel": {
      "title": "Atlas rollout · 6 weeks left",
      "chartTitle": "Burndown against plan",
      "colName": "Milestone",
      "colOwner": "Lead",
      "colStatus": "Status",
      "colValue": "Date",
      "kpis": [
        {
          "label": "On track",
          "value": "9",
          "delta": "+2"
        },
        {
          "label": "At risk",
          "value": "2",
          "delta": "-1"
        },
        {
          "label": "Slip",
          "value": "11 days",
          "delta": "-6"
        },
        {
          "label": "Utilisation",
          "value": "84%",
          "delta": "+3"
        }
      ],
      "bars": [
        92,
        84,
        78,
        66,
        58,
        44,
        30
      ],
      "rows": [
        {
          "name": "Data migration",
          "owner": "Rana",
          "status": "On track",
          "tone": "good",
          "value": "12 Dec"
        },
        {
          "name": "SSO cutover",
          "owner": "Bassel",
          "status": "At risk",
          "tone": "warn",
          "value": "18 Dec"
        },
        {
          "name": "UAT — finance",
          "owner": "Rana",
          "status": "Slip",
          "tone": "bad",
          "value": "04 Jan"
        },
        {
          "name": "Training",
          "owner": "Hala",
          "status": "On track",
          "tone": "good",
          "value": "09 Jan"
        }
      ]
    }
  },
  "kpis": {
    "items": [
      {
        "value": "3 wks",
        "label": "Early warning",
        "delta": "before a slip"
      },
      {
        "value": "1 link",
        "label": "For the client",
        "delta": "no login needed"
      },
      {
        "value": "40%",
        "label": "Fewer status calls",
        "delta": "first quarter"
      },
      {
        "value": "12 min",
        "label": "To first plan",
        "delta": "from Jira"
      }
    ]
  },
  "tabs": {
    "eyebrow": "How it works",
    "title": "Plan, watch, explain",
    "items": [
      {
        "label": "Plan",
        "title": "A dated plan, not a pile",
        "body": "Kestrel reads your tickets, groups them by milestone and dates them against the team's real capacity, including holidays.",
        "bullets": [
          "Capacity from your calendar",
          "Dependencies respected",
          "Drag to re-plan"
        ]
      },
      {
        "label": "Watch",
        "title": "The slip, three weeks early",
        "body": "Velocity, blocked work and unplanned interrupts are tracked daily. When a milestone stops being reachable, Kestrel says so and shows which two things to cut.",
        "bullets": [
          "Daily re-forecast",
          "Cut options ranked",
          "Slack and email alerts"
        ]
      },
      {
        "label": "Explain",
        "title": "A client link that answers itself",
        "body": "One read-only page with milestones, dates and what changed since last week. No seats, no login, no Friday email.",
        "bullets": [
          "Read-only client view",
          "Change log per week",
          "Arabic and English"
        ]
      }
    ]
  },
  "features": {
    "eyebrow": "For the delivery lead",
    "title": "Built by people who ran projects",
    "intro": "The parts of project management that survive contact with a client.",
    "items": [
      {
        "title": "One plan, not two truths",
        "body": "The plan the team works from is the plan the client sees. No parallel spreadsheet in a different colour."
      },
      {
        "title": "Interrupts count",
        "body": "Unplanned work is logged as a category, so capacity conversations stop being about opinion."
      },
      {
        "title": "Dependencies you can see",
        "body": "A milestone that waits on another is drawn as waiting, so nobody promises a date that depends on an unfinished migration."
      },
      {
        "title": "Arabic project plans",
        "body": "Milestones, notes and client pages in Arabic, right to left, with the same dates."
      }
    ]
  },
  "story": {
    "eyebrow": "Why we built it",
    "title": "Two weeks of a project went into reporting it",
    "body": "A delivery lead we worked with spent every Thursday rebuilding the same status deck from four tools. Kestrel started as a script that generated that deck from Jira, then grew a plan the client could open on a Monday without asking anyone.",
    "bullets": [
      "Piloted on three enterprise rollouts",
      "Plans rebuilt daily from source tools",
      "No double entry"
    ],
    "photoAlt": "A delivery team reviewing a plan on a wall",
    "caption": "Rollout review, New Cairo"
  },
  "integrations": {
    "title": "Reads from what the team uses",
    "items": [
      "Jira",
      "Linear",
      "Asana",
      "GitHub",
      "Google Calendar",
      "Slack",
      "Notion",
      "Excel"
    ]
  },
  "proof": {
    "quote": "The client stopped asking for status calls because the link answered the question. That alone gave the team back a day a week.",
    "attribution": "Rana Halim",
    "role": "Delivery director, systems integrator"
  },
  "plans": {
    "eyebrow": "Pricing",
    "title": "Per active project",
    "intro": "Client links are free and unlimited. You pay for projects you are delivering.",
    "badge": "First project free",
    "items": [
      {
        "name": "One",
        "price": "$29",
        "period": "/ project / month",
        "blurb": "A single rollout",
        "features": [
          "Unlimited client links",
          "Daily re-forecast",
          "Slack alerts",
          "Export to PDF"
        ],
        "cta": "Start free",
        "featured": false
      },
      {
        "name": "Studio",
        "price": "$99",
        "period": "/ month",
        "blurb": "Up to 8 projects",
        "features": [
          "Portfolio view",
          "Capacity across teams",
          "Change log",
          "Arabic plans",
          "Priority support"
        ],
        "cta": "Plan a project",
        "featured": true
      },
      {
        "name": "Enterprise",
        "price": "Talk to us",
        "period": "",
        "blurb": "Regulated rollouts",
        "features": [
          "SSO and SCIM",
          "Self-hosted option",
          "Audit trail",
          "Named engineer"
        ],
        "cta": "Talk to us",
        "featured": false
      }
    ]
  },
  "faq": {
    "eyebrow": "Questions",
    "title": "Asked by delivery leads",
    "items": [
      {
        "q": "Does it write back into Jira?",
        "a": "Only if you ask it to. Dates can sync one way or both, and every sync is logged."
      },
      {
        "q": "What if our estimates are bad?",
        "a": "Most are. Kestrel re-forecasts from actual throughput after two weeks and stops trusting the original estimate."
      },
      {
        "q": "Can clients see internal tickets?",
        "a": "No. The client link shows milestones you publish, not the tickets behind them."
      }
    ]
  },
  "cta": {
    "eyebrow": "Next",
    "title": "Bring one project and its real dates",
    "body": "Import a live project and we will re-forecast it against your team's actual capacity, then show you the milestone that is already late.",
    "bullets": [
      "30 minutes",
      "Your project, not a demo",
      "Keep the plan either way"
    ],
    "note": "Read-only access is enough."
  },
  "form": {
    "name": "Name",
    "email": "Work email",
    "message": "Tool and project size",
    "namePlaceholder": "Karim Mohamady",
    "emailPlaceholder": "you@studio.com",
    "messagePlaceholder": "Jira, 14 people, 3 rollouts",
    "submit": "Plan a project",
    "success": "Received. We will reply with a time and a read-only link.",
    "error": "Check the name and email, then send again."
  },
  "footer": {
    "blurb": "Kestrel turns a backlog into a dated plan, warns about a slip three weeks early and gives the client a link instead of a status deck.",
    "columns": [
      {
        "title": "Product",
        "links": [
          "Delivery plan",
          "Capacity",
          "Client links",
          "Integrations"
        ]
      },
      {
        "title": "Company",
        "links": [
          "About",
          "Customers",
          "Security",
          "Status"
        ]
      },
      {
        "title": "Contact",
        "links": [
          "See a live project",
          "Support",
          "LinkedIn"
        ]
      }
    ],
    "copyright": "© 2026 Kestrel, Cairo",
    "top": "Back to top",
    "privacy": "Privacy",
    "terms": "Terms",
    "cookieText": "Two values in your browser: the language you picked and this notice. No tracking, no adverts.",
    "cookieAccept": "Accept",
    "cookieDecline": "Decline",
    "legalClose": "Close",
    "privacyBody": "This page keeps the language you chose and whether you dismissed this notice in localStorage. Nothing is sent to a server.\n\nNo analytics or advertising scripts run here. The form on this page is a demonstration: it validates what you type and then discards it on reload.\n\nPhotography is licensed under the Unsplash licence and stored with the site.",
    "termsBody": "This site is a design demonstration. Nothing here sells anything, takes payment or ships a product, and prices, specifications, staff and stock are illustrative.\n\nThe design and copy are a portfolio sample; commercial reuse should be agreed with the repository owner."
  },
  "meta": {
    "title": "KESTREL — The project dashboard your client can read.",
    "description": "Kestrel turns a messy backlog into a dated plan, flags the milestone that will slip three weeks before it does, and gives the client a link instead of a Friday email."
  }
}

export type Dict = typeof en

const ar: Dict = {
  "nav": {
    "links": [
      "التسليم",
      "الطاقة",
      "الأسعار"
    ],
    "cta": "شاهد مشروعًا حيًا",
    "menu": "القائمة",
    "close": "إغلاق",
    "skip": "تجاوز إلى المحتوى",
    "lang": "التبديل إلى الإنجليزية"
  },
  "hero": {
    "eyebrow": "متابعة التسليم",
    "title": "لوحة المشروع التي يستطيع العميل قراءتها.",
    "subtitle": "كيسترل تحوّل قائمة عمل مبعثرة إلى خطة بتواريخ، وتنبّه عن المعلم الذي سيتأخر قبل ثلاثة أسابيع، وتُعطي العميل رابطًا بدل بريد الجمعة.",
    "cta": "خطط مشروعًا",
    "secondary": "افتح نموذجًا",
    "note": "يستورد من Jira وLinear وAsana وجدول بيانات.",
    "panel": {
      "title": "إطلاق أطلس · ٦ أسابيع متبقية",
      "chartTitle": "الاحتراق مقابل الخطة",
      "colName": "المعلم",
      "colOwner": "القائد",
      "colStatus": "الحالة",
      "colValue": "التاريخ",
      "kpis": [
        {
          "label": "في المسار",
          "value": "٩",
          "delta": "+٢"
        },
        {
          "label": "معرّض",
          "value": "٢",
          "delta": "-١"
        },
        {
          "label": "تأخير",
          "value": "١١ يومًا",
          "delta": "-٦"
        },
        {
          "label": "الاستغلال",
          "value": "٨٤٪",
          "delta": "+٣"
        }
      ],
      "bars": [
        92,
        84,
        78,
        66,
        58,
        44,
        30
      ],
      "rows": [
        {
          "name": "ترحيل البيانات",
          "owner": "رنا",
          "status": "في المسار",
          "tone": "good",
          "value": "١٢ ديسمبر"
        },
        {
          "name": "تحويل الدخول الموحد",
          "owner": "باسل",
          "status": "معرّض",
          "tone": "warn",
          "value": "١٨ ديسمبر"
        },
        {
          "name": "اختبار المالية",
          "owner": "رنا",
          "status": "تأخير",
          "tone": "bad",
          "value": "٤ يناير"
        },
        {
          "name": "التدريب",
          "owner": "هالة",
          "status": "في المسار",
          "tone": "good",
          "value": "٩ يناير"
        }
      ]
    }
  },
  "kpis": {
    "items": [
      {
        "value": "٣ أسابيع",
        "label": "إنذار مبكر",
        "delta": "قبل التأخير"
      },
      {
        "value": "رابط واحد",
        "label": "للعميل",
        "delta": "بلا تسجيل دخول"
      },
      {
        "value": "٤٠٪",
        "label": "مكالمات أقل",
        "delta": "أول ربع"
      },
      {
        "value": "١٢ دقيقة",
        "label": "لأول خطة",
        "delta": "من Jira"
      }
    ]
  },
  "tabs": {
    "eyebrow": "كيف يعمل",
    "title": "خطط، راقب، اشرح",
    "items": [
      {
        "label": "التخطيط",
        "title": "خطة بتواريخ، لا كومة",
        "body": "كيسترل يقرأ تذاكرك، ويجمعها بالمعالم، ويؤرخها على طاقة الفريق الحقيقية بما فيها الإجازات.",
        "bullets": [
          "الطاقة من تقويمك",
          "التبعيات محفوظة",
          "اسحب لإعادة التخطيط"
        ]
      },
      {
        "label": "المتابعة",
        "title": "التأخير قبل ثلاثة أسابيع",
        "body": "السرعة والعمل المعطّل والمقاطعات غير المخططة تُتابع يوميًا. حين يصبح المعلم غير قابل للوصول، يقول كيسترل ذلك ويعرض ما يمكن قطعه.",
        "bullets": [
          "توقع يومي",
          "خيارات القطع مرتبة",
          "تنبيهات سلاك وبريد"
        ]
      },
      {
        "label": "الشرح",
        "title": "رابط عميل يجيب نفسه",
        "body": "صفحة قراءة واحدة بالمعالم والتواريخ وما تغيّر هذا الأسبوع. بلا مقاعد وبلا دخول وبلا بريد جمعة.",
        "bullets": [
          "عرض عميل للقراءة فقط",
          "سجل تغيير أسبوعي",
          "عربي وإنجليزي"
        ]
      }
    ]
  },
  "features": {
    "eyebrow": "لقائد التسليم",
    "title": "بناها من أداروا مشاريع",
    "intro": "أجزاء إدارة المشروع التي تصمد أمام العميل.",
    "items": [
      {
        "title": "خطة واحدة لا حقيقتان",
        "body": "الخطة التي يعمل عليها الفريق هي التي يراها العميل. بلا ملف موازٍ بلون آخر."
      },
      {
        "title": "المقاطعات تُحسب",
        "body": "العمل غير المخطط يُسجل كفئة، فتتحول محادثة الطاقة من رأي إلى رقم."
      },
      {
        "title": "تبعيات مرئية",
        "body": "المعلم الذي ينتظر آخر يُرسم منتظرًا، فلا يوعد أحد بتاريخ يعتمد على ترحيل لم ينته."
      },
      {
        "title": "خطط مشاريع عربية",
        "body": "المعالم والملاحظات وصفحات العميل بالعربية من اليمين لليسار، بنفس التواريخ."
      }
    ]
  },
  "story": {
    "eyebrow": "لماذا بنيناه",
    "title": "أسبوعان من المشروع ذهبا في تقريره",
    "body": "قائد تسليم نعرفه كان يعيد بناء عرض الحالة نفسه كل خميس من أربع أدوات. بدأ كيسترل كسكربت يولّد ذلك العرض من Jira، ثم كبر إلى خطة يفتحها العميل الاثنين دون أن يسأل أحدًا.",
    "bullets": [
      "جُرّب على ثلاثة إطلاقات مؤسسية",
      "الخطط تُبنى يوميًا من الأدوات",
      "بلا إدخال مزدوج"
    ],
    "photoAlt": "فريق تسليم يراجع خطة على الحائط",
    "caption": "مراجعة الإطلاق، القاهرة الجديدة"
  },
  "integrations": {
    "title": "يقرأ مما يستخدمه الفريق",
    "items": [
      "Jira",
      "Linear",
      "Asana",
      "GitHub",
      "Google Calendar",
      "Slack",
      "Notion",
      "Excel"
    ]
  },
  "proof": {
    "quote": "العميل توقف عن طلب مكالمات الحالة لأن الرابط أجاب السؤال. هذا وحده أعاد للفريق يومًا في الأسبوع.",
    "attribution": "رنا حليم",
    "role": "مديرة تسليم، شركة تكامل أنظمة"
  },
  "plans": {
    "eyebrow": "الأسعار",
    "title": "لكل مشروع نشط",
    "intro": "روابط العميل مجانية وبلا حد. تدفع عن المشاريع التي تسلّمها.",
    "badge": "أول مشروع مجانًا",
    "items": [
      {
        "name": "واحد",
        "price": "٢٩ $",
        "period": "/ مشروع / شهر",
        "blurb": "إطلاق واحد",
        "features": [
          "روابط عميل بلا حد",
          "توقع يومي",
          "تنبيهات سلاك",
          "تصدير PDF"
        ],
        "cta": "ابدأ مجانًا",
        "featured": false
      },
      {
        "name": "الاستوديو",
        "price": "٩٩ $",
        "period": "/ شهر",
        "blurb": "حتى ٨ مشاريع",
        "features": [
          "عرض المحفظة",
          "طاقة بين الفرق",
          "سجل التغيير",
          "خطط عربية",
          "دعم أولوية"
        ],
        "cta": "خطط مشروعًا",
        "featured": true
      },
      {
        "name": "المؤسسات",
        "price": "تحدث معنا",
        "period": "",
        "blurb": "إطلاقات منظمة",
        "features": [
          "SSO وSCIM",
          "خيار استضافة داخلية",
          "سجل تدقيق",
          "مهندس مخصص"
        ],
        "cta": "تحدث معنا",
        "featured": false
      }
    ]
  },
  "faq": {
    "eyebrow": "أسئلة",
    "title": "ما يسأله قادة التسليم",
    "items": [
      {
        "q": "هل يكتب داخل Jira؟",
        "a": "فقط إن طلبت. التواريخ تتزامن باتجاه واحد أو باتجاهين، وكل مزامنة مسجلة."
      },
      {
        "q": "وإذا كانت تقديراتنا سيئة؟",
        "a": "معظمها كذلك. كيسترل يعيد التوقع من الإنتاجية الفعلية بعد أسبوعين ويتوقف عن الثقة بالتقدير الأصلي."
      },
      {
        "q": "هل يرى العميل التذاكر الداخلية؟",
        "a": "لا. رابط العميل يعرض المعالم التي تنشرها، لا التذاكر خلفها."
      }
    ]
  },
  "cta": {
    "eyebrow": "الخطوة التالية",
    "title": "أحضر مشروعًا وتواريخه الحقيقية",
    "body": "استورد مشروعًا حيًا، وسنعيد توقعه على طاقة فريقك الفعلية، ثم نعرض المعلم المتأخر بالفعل.",
    "bullets": [
      "٣٠ دقيقة",
      "مشروعك لا عرض تجريبي",
      "خُذ الخطة في كل الأحوال"
    ],
    "note": "وصول القراءة فقط يكفي."
  },
  "form": {
    "name": "الاسم",
    "email": "بريد العمل",
    "message": "الأداة وحجم المشروع",
    "namePlaceholder": "كريم محمدي",
    "emailPlaceholder": "you@studio.com",
    "messagePlaceholder": "Jira، ١٤ شخصًا، ٣ إطلاقات",
    "submit": "خطط مشروعًا",
    "success": "وصل. سنرد بموعد ورابط للقراءة فقط.",
    "error": "راجع الاسم والبريد ثم أرسل مرة أخرى."
  },
  "footer": {
    "blurb": "كيسترل يحوّل قائمة العمل إلى خطة بتواريخ، وينبّه عن التأخير قبل ثلاثة أسابيع، ويعطي العميل رابطًا بدل عرض حالة.",
    "columns": [
      {
        "title": "المنتج",
        "links": [
          "خطة التسليم",
          "الطاقة",
          "روابط العميل",
          "التكاملات"
        ]
      },
      {
        "title": "الشركة",
        "links": [
          "من نحن",
          "العملاء",
          "الأمان",
          "الحالة"
        ]
      },
      {
        "title": "التواصل",
        "links": [
          "شاهد مشروعًا",
          "الدعم",
          "لينكدإن"
        ]
      }
    ],
    "copyright": "© ٢٠٢٦ كيسترل، القاهرة",
    "top": "إلى الأعلى",
    "privacy": "الخصوصية",
    "terms": "الشروط",
    "cookieText": "قيمتان في متصفحك: اللغة التي اخترتها وهذه النافذة. لا تتبّع ولا إعلانات.",
    "cookieAccept": "موافق",
    "cookieDecline": "رفض",
    "legalClose": "إغلاق",
    "privacyBody": "تحفظ هذه الصفحة اللغة التي اخترتها وما إذا كنت قد أغلقت هذه النافذة في التخزين المحلي. لا شيء يُرسل إلى خادم.\n\nلا تعمل هنا سكربتات تحليلات أو إعلانات. النموذج في هذه الصفحة للعرض: يتحقق مما تكتبه ثم يُمحى عند إعادة التحميل.\n\nالصور مرخّصة وفق رخصة Unsplash ومحفوظة مع الموقع.",
    "termsBody": "هذا الموقع عرض تصميمي. لا شيء فيه يبيع منتجًا أو يستلم دفعة أو يشحن طلبًا، والأسعار والمواصفات والعاملون والمخزون للتوضيح.\n\nالتصميم والنصوص نموذج من أعمالنا، وإعادة استخدامها تجاريًا تُتفق مع مالك المستودع."
  },
  "meta": {
    "title": "KESTREL — لوحة المشروع التي يستطيع العميل قراءتها.",
    "description": "كيسترل تحوّل قائمة عمل مبعثرة إلى خطة بتواريخ، وتنبّه عن المعلم الذي سيتأخر قبل ثلاثة أسابيع، وتُعطي العميل رابطًا بدل بريد الجمعة."
  }
}

export type Lang = 'en' | 'ar'

export const dicts: Record<Lang, Dict> = { en, ar }

const LANG_KEY = 'project-dashboard-lang'

export function detectLang(): Lang {
  try {
    const saved = localStorage.getItem(LANG_KEY)
    if (saved === 'ar' || saved === 'en') return saved
  } catch {
    // storage unavailable, fall through
  }
  return 'en'
}

export function storeLang(lang: Lang) {
  try {
    localStorage.setItem(LANG_KEY, lang)
  } catch {
    // storage unavailable, ignore
  }
}
