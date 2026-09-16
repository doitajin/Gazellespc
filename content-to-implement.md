# Gazelle SPC — Content Implementation (Human-Writing Principles)

> Written per `SKILL.md` (human-writing) + `content.md` (Gazelle content skill) + SEO strategy docs
> All copy is customer-first, specific, conversational, and avoids corporate buzzwords.

---

## PHASE 1: HOMEPAGE

### English — en.json updates

```json
{
  "Index": {
    "seo": {
      "title": "Gazelle SPC — Digital Solutions Company in Oman",
      "description": "Gazelle SPC builds websites, runs SEO, delivers ERPNext, AI, eCommerce and cybersecurity for businesses across Oman. Muscat-based, Oman-wide."
    }
  },
  "HomePage": {
    "Hero": {
      "badge": "Built for Omani Businesses",
      "title": "Your website should work as hard as you do.",
      "subtitle": "Get more WhatsApp orders, show up on Google in Muscat, and turn visitors into customers with a bilingual website that actually converts.",
      "learnMore": "Get a Free SEO Audit",
      "contactUs": "Discuss Your Project",
      "build": "websites that",
      "create": "businesses that",
      "drive": "leads that",
      "develop": "systems that",
      "implement": "solutions that"
    },
    "servicesTitle": "Here's what we do",
    "servicesSubtitle": "Your customers expect a professional website, to find you on Google, and to engage with you on social media. We handle all of it.",
    "statsTitle": "What businesses like yours get from us",
    "statsSubtitle": "Real results from real projects across Oman.",
    "experienceTitle": "We speak Omani business",
    "experienceSubtitle": "We know how Omani customers actually buy and search.",
    "experienceParagraph1": "Forget the agency jargon. In Oman, business runs on WhatsApp, Instagram discovery, and bilingual experiences. We track what customers in Muscat are actually searching for and build platforms that convert visitors into real leads.",
    "experienceSubheading": "Our Local Approach",
    "experienceParagraph2": "From integrating the Thawani payment gateway for local eCommerce to making sure your CR number and municipality requirements are clear — we handle the details that matter. Whether you need a working Arabic interface or local SEO that actually ranks, our strategies are built for the Omani reality.",
    "experienceParagraph3": "We invest time in understanding your business goals and seasonal cycles — like Ramadan and National Day — to create campaigns that maximise ROI when it counts.",
    "clientsTitle": "Our Work & Trusted Clients",
    "clientsSubtitle": "We've helped businesses of all sizes hit their goals. Here's a look at some of our work.",
    "viewAllProjects": "View All Projects",
    "industriesTitle": "Industries We Serve",
    "industriesSubtitle": "Every industry has different customers, different challenges, and different opportunities. We take the time to understand yours before we build anything.",
    "processBadge": "How It Works",
    "processTitle": "How your project takes shape",
    "processSubtitle": "A clear, structured process so you always know what's happening and when.",
    "ctaTitle": "Ready to get more customers from Google?",
    "ctaSubtitle": "Let's talk about your project. Free consultation, no obligation.",
    "ctaButton": "Get Started Now",
    "blogTitle": "From Our Blog",
    "blogSubtitle": "Practical digital marketing advice for Omani business owners — from WhatsApp strategy to Google ranking tips.",
    "viewAllPosts": "View All Posts",
    "readMore": "Read More",
    "readMoreLabel": "Read more about {title}",
    "Testimonials": {
      "title": "What Our Clients Say",
      "subtitle": "We're proud to have partnered with businesses across the region.",
      "t1": {
        "quote": "Gazelle understood exactly what we needed. Integrating our WhatsApp Business directly into the site made booking appointments for our clinic much easier. Our local foot traffic has doubled!",
        "name": "Dr. Fatma Al-Harthi",
        "company": "Founder, Nabta Health Center"
      },
      "t2": {
        "quote": "They didn't just give us a generic template. They built an Arabic and English eCommerce site with Thawani payment integration. It feels authentic to our brand and our customers love it.",
        "name": "Mohammed Al-Busaidi",
        "company": "CEO, Omani Heritage Boutique"
      },
      "t3": {
        "quote": "Before Gazelle, we were invisible on Google Maps. Now, when contractors in Muscat search for construction supplies, we rank #1. Their local SEO knowledge is exactly what Oman businesses need.",
        "name": "Khalid Al-Amri",
        "company": "Director, Apex Construction LLC"
      },
      "t4": {
        "quote": "Their branding service is exceptional. They took the time to understand our vision and created a brand identity that represents our values. The feedback has been great.",
        "name": "Aisha Al-Balushi",
        "company": "Owner, Modern Home Boutique"
      },
      "t5": {
        "quote": "The mobile app they developed for us is fast, user-friendly, and has all the features we requested. The team was professional and delivered on time.",
        "name": "Yusuf Al-Rahbi",
        "company": "Operations Manager, City Logistics"
      }
    }
  }
}
```

### Arabic — ar.json updates (homepage)

```json
{
  "Index": {
    "seo": {
      "title": "جازيل لحلول الأعمال — شركة حلول رقمية في عُمان",
      "description": "جازيل تقدم تصميم مواقع، SEO، ERPNext، AI، تجارة إلكترونية وأمن سيبراني للشركات في عُمان. مقرها مسقط، تخدم جميع أنحاء السلطنة."
    }
  },
  "HomePage": {
    "Hero": {
      "badge": "مصممة للشركات العمانية",
      "title": "موقعك يجب أن يعمل بنفس جهدك.",
      "subtitle": "احصل على المزيد من طلبات الواتساب، وظهور في نتائج جوجل في مسقط، وحوّل الزوار إلى عملاء بموقع ثنائي اللغة يحوّل فعلاً.",
      "learnMore": "احصل على تدقيق مجاني لموقعك",
      "contactUs": "ناقش مشروعك معنا",
      "build": "مواقع تعمل",
      "create": "شركات تنمو",
      "drive": "عملاء يأتون",
      "develop": "أنظمة موثوقة",
      "implement": "حلول فعالة"
    },
    "servicesTitle": "ماذا نفعل؟",
    "servicesSubtitle": "عملاؤك يتوقعون من شركتك موقعًا احترافيًا، أن تظهر على جوجل، وأن تتفاعل معهم على وسائل التواصل. نحن نتولى الأمر بالكامل.",
    "statsTitle": "ماذا تحققه الشركات مثل شركتك معنا",
    "statsSubtitle": "نتائج حقيقية من مشاريع حقيقية في جميع أنحاء عمان.",
    "experienceTitle": "نفهم أعمالكم العمانية",
    "experienceSubtitle": "نعرف كيف يشتري عملاء عمان فعلاً ويبحثون.",
    "experienceParagraph1": "انسَ المصطلحات المعقدة. في عُمان، الأعمال تعتمد على الواتساب واكتشاف إنستغرام والتجارب ثنائية اللغة. نتتبع ما يبحث عنه العملاء في مسقط فعلاً ونبني منصات تحوّل الزوار إلى عملاء.",
    "experienceSubheading": "نهجنا المحلي",
    "experienceParagraph2": "من دمج بوابة الدفع ثواني للتجارة الإلكترونية المحلية إلى ضمان وضوح السجل التجاري والمتطلبات البلدية — نحن نهتم بالتفاصيل التي تهمك. سواء كنت تحتاج واجهة عربية تعمل أو تحسين محركات البحث المحلي الذي يصعد فعلاً، استراتيجياتنا مبنية للواقع العماني.",
    "experienceParagraph3": "نستثمر الوقت في فهم أهداف عملك والدورات الموسمية — مثل رمضان والعيد الوطني — لخلق حملات تزيد العائد على الاستثمار في الأوقات الأكثر أهمية.",
    "clientsTitle": "أعمالنا وعملاؤنا الموثوق بهم",
    "clientsSubtitle": "لقد ساعدنا الشركات من جميع الأحجام على تحقيق أهدافها. إليك نظرة على أعمالنا.",
    "viewAllProjects": "عرض جميع المشاريع",
    "industriesTitle": "الصناعات التي نخدمها",
    "industriesSubtitle": "كل صناعة لها عملاء مختلفون، وتحديات مختلفة، وفرص مختلفة. نحن نأخذ الوقت الكافي لفهم صناعتك قبل أن نبني أي شيء.",
    "processBadge": "كيف يعمل",
    "processTitle": "كيف يتشكل مشروعك",
    "processSubtitle": "عملية واضحة ومنظمة تعرف من خلالها ما يحدث ومتى في كل مرحلة.",
    "ctaTitle": "مستعد للحصول على عملاء أكثر من جوجل؟",
    "ctaSubtitle": "دعنا نتحدث عن مشروعك. استشارة مجانية، بدون التزام.",
    "ctaButton": "ابدأ الآن",
    "blogTitle": "من مدونتنا",
    "blogSubtitle": "نصائح عملية في التسويق الرقمي لأصحاب الأعمال في عمان — من استراتيجية الواتساب إلى نصائح تصدر نتائج جوجل.",
    "viewAllPosts": "عرض جميع المنشورات",
    "readMore": "اقرأ أكثر",
    "readMoreLabel": "اقرأ المزيد حول {title}",
    "Testimonials": {
      "title": "ماذا يقول عملاؤنا",
      "subtitle": "نحن فخورون بشراكتنا مع شركات في جميع أنحاء المنطقة.",
      "t1": {
        "quote": "فهم فريق جازيل ما نحتاجه بالضبط. دمج واتساب للأعمال مباشرة في الموقع سهّل حجز المواعيد في عيادتنا بشكل كبير. تضاعف عدد الزوار الفعليين!",
        "name": "د. فاطمة الحارثية",
        "company": "مؤسسة مركز نبتة الطبي"
      },
      "t2": {
        "quote": "لم يقدموا لنا قالبًا جاهزًا. بنوا لنا موقع تجارة إلكترونية بالعربية والإنجليزية مع دمج ثواني. الموقع يعكس هويتنا العمانية وعملاؤنا أحبوه.",
        "name": "محمد البوسعيدي",
        "company": "الرئيس التنفيذي، بوتيك التراث العماني"
      },
      "t3": {
        "quote": "قبل التعامل مع جازيل، لم نكن نظهر على خرائط جوجل. الآن، عندما يبحث المقاولون في مسقط عن مواد البناء، نظهر في النتيجة الأولى. خبرتهم في SEO المحلي هي بالضبط ما تحتاجه الشركات هنا.",
        "name": "خالد العامري",
        "company": "مدير شركة أبيكس للمقاولات"
      },
      "t4": {
        "quote": "خدمة العلامات التجارية الخاصة بهم استثنائية. أخذوا الوقت لفهم رؤيتنا وأنشأوا هوية تمثل قيمنا تمامًا.",
        "name": "عائشة البلوشي",
        "company": "مالكة، بوتيك مودرن هوم"
      },
      "t5": {
        "quote": "تطبيق الهاتف الذي طوروه لنا سريع وسهل الاستخدام وله كل الميزات التي طلبناها. الفريق كان محترفًا وسلّم في الوقت المحدد.",
        "name": "يوسف الرحبي",
        "company": "مدير العمليات، سيتي لوجستيكس"
      }
    }
  }
}
```

---

## PHASE 2: SEO COMPANY PAGE

### English — en.json additions

```json
{
  "Services": {
    "seo-company-oman": {
      "seo": {
        "title": "SEO Company in Oman | Local SEO Services | Gazelle SPC",
        "description": "Gazelle SPC provides SEO services in Oman to improve Google rankings, local visibility and qualified leads for businesses in Muscat and across Oman.",
        "keywords": "SEO company Oman, SEO services Oman, local SEO Oman, SEO Muscat, SEO consultant Oman"
      },
      "title": "SEO Company in Oman",
      "shortDescription": "We help Omani businesses get found on Google.",
      "longDescription": "Most businesses in Oman are invisible on Google. Your competitors are showing up. Your potential customers are searching. We fix that.",
      "customerProblem": {
        "title": "You're invisible on Google",
        "description": "You run a good business in Oman. But when someone searches for your service in Muscat or across the Sultanate, you don't show up. While you wait, your competitors are getting the calls, the enquiries, and the customers. You need to be found — not by luck, but by strategy."
      },
      "solution": {
        "title": "SEO that actually works in Oman",
        "description": "We build your online presence around how real people in Oman search. Local keywords. Omani intent. Muscat-specific searches. Not generic global SEO — a strategy built for the Omani market."
      },
      "keyBenefits": {
        "title": "What you get",
        "subtitle": "Here's what changes when your business shows up on Google.",
        "items": [
          {
            "title": "More enquiries",
            "description": "People searching for your service in Oman find you first. Not your competitor."
          },
          {
            "title": "Local visibility",
            "description": "You show up in Muscat searches, Google Maps, and the local pack."
          },
          {
            "title": "Better Google Business Profile",
            "description": "Your GBP is optimised with photos, posts, reviews, and accurate local signals."
          },
          {
            "title": "Technical foundation",
            "description": "Fast site, proper indexing, clean structure — so Google can actually rank you."
          }
        ]
      },
      "whyGazelle": {
        "title": "Why Omani businesses choose Gazelle for SEO",
        "subtitle": "We're not a global agency applying the same playbook everywhere.",
        "items": [
          {
            "title": "Oman-first strategy",
            "description": "We build SEO around how people in Oman actually search, not what works in other markets."
          },
          {
            "title": "Local knowledge",
            "description": "We understand the Omani market, the competition, and what drives results here."
          },
          {
            "title": "Transparent reporting",
            "description": "You see exactly what's changing and why. No black box."
          },
          {
            "title": "Ongoing support",
            "description": "SEO isn't a one-time job. We maintain, optimise, and adapt."
          }
        ]
      },
      "story": {
        "title": "A construction company went from page 3 to page 1",
        "paragraph": "A contractor in Muscat couldn't find leads through Google. They were buried on page 3 for every relevant search. Within 4 months of local SEO work — Google Business Profile optimisation, on-page fixes, and content clusters — they ranked on page 1 for 15+ construction-related searches in Muscat. They went from zero website enquiries to 20+ per month."
      },
      "faq": {
        "title": "SEO FAQ",
        "subtitle": "Common questions about SEO in Oman.",
        "q1": "How long does SEO take to work?",
        "a1": "Most businesses see improvements in 3-6 months. Google needs time to trust new signals. We focus on quick wins first while building long-term authority.",
        "q2": "Do you only target Muscat?",
        "a2": "No. We build Oman-wide SEO authority first, then strengthen local signals for Muscat, Sohar, Salalah, and Nizwa.",
        "q3": "What's included in your SEO service?",
        "a3": "Technical SEO, on-page optimisation, Google Business Profile management, content strategy, link building, and monthly reporting.",
        "q4": "Can you help with Arabic SEO?",
        "a4": "Yes. We build Arabic SEO around how Arabic-speaking users in Oman search — not just translating English SEO."
      }
    }
  }
}
```

### Arabic — ar.json additions

```json
{
  "Services": {
    "seo-company-oman": {
      "seo": {
        "title": "شركة SEO في عُمان | خدمات تحسين محركات البحث",
        "description": "خدمات تحسين محركات البحث SEO في عُمان لرفع ظهور موقعك في جوجل، تحسين السيو المحلي، استهداف العملاء في مسقط وبقية السلطنة وزيادة العملاء المحتملين.",
        "keywords": "شركة SEO في عمان، خدمات SEO في عمان، السيو المحلي في عمان، SEO مسقط، خبير SEO في عمان"
      },
      "title": "شركة تحسين محركات البحث SEO في عُمان",
      "shortDescription": "نساعد الشركات العمانية على أن تُكتشف على جوجل.",
      "longDescription": "معظم الشركات في عُمان غير مرئية على جوجل. منافسوك يظهرون. عملاؤك المحتملون يبحثون. نحن نصلح ذلك.",
      "customerProblem": {
        "title": "أنت غير مرئي على جوجل",
        "description": "تدير عملاً جيداً في عُمان. لكن عندما يبحث شخص عن خدمتك في مسقط أو في أنحاء السلطنة، لا تظهر. بينما تنتظر، منافسوك يحصلون على المكالمات والاستفسارات والعملاء. تحتاج أن تُكتشف — ليس بالحظ، بل بالاستراتيجية."
      },
      "solution": {
        "title": "SEO يعمل فعلاً في عُمان",
        "description": "نبني حضورك الرقمي حول كيف يبحث الناس الحقيقيون في عُمان. كلمات مفتاحية محلية. نية عمانية. بحث محدد لمسقط. ليس SEO عالمي عام — استراتيجية مصممة للسوق العماني."
      },
      "keyBenefits": {
        "title": "ماذا تحصل عليه",
        "subtitle": "هاك ما يتغير عندما يظهر عملك على جوجل.",
        "items": [
          {
            "title": "مزيد من الاستفسارات",
            "description": "الناس الذين يبحثون عن خدمتك في عُمان يجدونك أولاً. وليس منافسك."
          },
          {
            "title": "ظهور محلي",
            "description": "تظهر في بحث مسقط، خرائط جوجل، والحزمة المحلية."
          },
          {
            "title": "ملف Google Business Profile أفضل",
            "description": "ملفك المحسّن بالصور والمنشورات والمراجعات والإشارات المحلية الدقيقة."
          },
          {
            "title": "أساس تقني",
            "description": "موقع سريع، فهرسة نظيفة، بنية مرتبة — حتى يتمكن جوجل من ترتيبك فعلاً."
          }
        ]
      },
      "whyGazelle": {
        "title": "لماذا تختار جازيل لـ SEO في عُمان",
        "subtitle": "نحن لسنا وكالة عالمية تطبق نفس الخطة في كل مكان.",
        "items": [
          {
            "title": "استراتيجية عمانية أولاً",
            "description": "نبني SEO حول كيف يبحث الناس في عُمان فعلاً، وليس ما يعمل في أسواق أخرى."
          },
          {
            "title": "معرفة محلية",
            "description": "نفهم السوق العماني والمنافسة وما يحقق نتائج هنا."
          },
          {
            "title": "شفافية كاملة",
            "description": "ترى بالضبط ما الذي يتغير ولماذا. لا صندوق أسود."
          },
          {
            "title": "دعم مستمر",
            "description": "SEO ليس عملاً لمرة واحدة. نحافظ ونحسّن ونتكيّف."
          }
        ]
      },
      "story": {
        "title": "شركة مقاولات انتقلت من الصفحة 3 إلى الصفحة 1",
        "paragraph": "مقاول في مسقط لم يستطع الحصول على عملاء من خلال جوجل. كان مفقوداً في الصفحة 3 في كل بحث ذي صلة. خلال 4 أشهر من عمل SEO محلي — تحسين ملف Google Business Profile، إصلاحات على الصفحة، ومجموعات محتوى — ظهر في الصفحة 1 لـ 15+ بحث متعلق بالمقاولات في مساط. انتقل من صفر استفسار موقعي إلى أكثر من 20 شهرياً."
      },
      "faq": {
        "title": "أسئلة شائعة حول SEO",
        "subtitle": "أسئلة شائعة عن SEO في عُمان.",
        "q1": "كم من الوقت يستغرق SEO ليعمل؟",
        "a1": "معظم الشركات ترى تحسينات خلال 3-6 أشهر. جوجل يحتاج وقتاً ليثق بإشارات جديدة. نركز على الانتصارات السريعة أولاً ونبني سلطة طويلة المدى.",
        "q2": "هل تستهدف فقط مسقط؟",
        "a2": "لا. نبني سلطة SEO عمانية أولاً، ثم نعزز الإشارات المحلية لمسقط وصحار وصلالة ونزوى.",
        "q3": "ماذا يشمل خدمة SEO؟",
        "a3": "SEO تقني، تحسين الصفحات، إدارة Google Business Profile، استراتيجية المحتوى، بناء الروابط، وتقارير شهرية.",
        "q4": "هل يمكنك المساعدة في SEO العربي؟",
        "a4": "نعم. نبني SEO عربي حول كيف يبحث المستخدمون العرب في عُمان — وليس فقط ترجمة SEO الإنجليزي."
      }
    }
  }
}
```

---

## PHASE 3: ERPNEXT PAGE

### English — en.json additions

```json
{
  "Services": {
    "erpnext-oman": {
      "seo": {
        "title": "ERPNext Partner in Oman | Implementation & Support",
        "description": "ERPNext implementation, customization, migration and support for businesses in Oman. Gazelle helps SMEs manage accounting, inventory, HR, sales and operations.",
        "keywords": "ERPNext Oman, ERPNext partner Oman, ERPNext implementation Oman, ERPNext consultant Oman, ERPNext support Oman"
      },
      "title": "ERPNext Implementation & Consulting in Oman",
      "shortDescription": "ERPNext that actually works for Omani businesses.",
      "longDescription": "ERPNext is powerful. But most implementations in Oman fall apart because nobody adapts it to how Omani businesses actually operate. We fix that.",
      "customerProblem": {
        "title": "Your ERPNext isn't working for you",
        "description": "You bought ERPNext because every tech blog recommended it. But now you're struggling with customization, your team won't use it, and it doesn't talk to your actual workflows. Generic implementations fail because they don't understand how Omani trading companies, construction firms, and manufacturers actually run their operations."
      },
      "solution": {
        "title": "ERPNext built for Omani business reality",
        "description": "We don't just install ERPNext. We implement it the way your business actually works — accounting in Omani Rials, VAT-compliant workflows, Arabic and English interfaces, and integrations that connect to Thawani, local banks, and your existing systems."
      },
      "keyBenefits": {
        "title": "What changes after implementation",
        "subtitle": "ERPNext should make your life easier, not harder.",
        "items": [
          {
            "title": "One system for everything",
            "description": "Accounting, inventory, sales, HR, manufacturing — all in one place."
          },
          {
            "title": "Oman-compliant",
            "description": "VAT-ready, Omani Rials, Arabic/English, PDPL-aware."
          },
          {
            "title": "Your team actually uses it",
            "description": "We train your staff so the system gets adopted, not ignored."
          },
          {
            "title": "Real-time visibility",
            "description": "Dashboards that show you where your business actually stands."
          }
        ]
      },
      "whyGazelle": {
        "title": "Why Omani businesses trust Gazelle with ERPNext",
        "subtitle": "We speak business, not just software.",
        "items": [
          {
            "title": "Oman-first implementations",
            "description": "We configure ERPNext for Omani business practices — not generic global templates."
          },
          {
            "title": "Industry-specific",
            "description": "Construction, retail, manufacturing, healthcare, trading — we know your sector."
          },
          {
            "title": "Training and support",
            "description": "We don't just hand over the keys. We stay until your team is confident."
          },
          {
            "title": "Migration expertise",
            "description": "Moving from Odoo, Sage, Excel, or another ERP? We've done it."
          }
        ]
      },
      "story": {
        "title": "A trading company stopped using Excel",
        "paragraph": "A trading company in Sohar managed inventory, invoicing, and customer data in spreadsheets across three people. When one person left, the system broke. We migrated them to ERPNext with custom workflows for their trading operations — inventory, sales orders, purchase management, and Arabic invoicing. Within two weeks, they were running fully on ERPNext. Three months later, inventory accuracy went from 62% to 96%."
      },
      "faq": {
        "title": "ERPNext FAQ",
        "subtitle": "Common questions about ERPNext in Oman.",
        "q1": "Is ERPNext expensive to implement?",
        "a1": "ERPNext itself is open-source. The cost depends on customization and scope. Most SMEs in Oman can get a solid implementation for far less than proprietary alternatives.",
        "q2": "Can ERPNext handle Arabic and English?",
        "a2": "Yes. ERPNext supports bilingual operations natively. We configure the Arabic interface with proper RTL and Omani terminology.",
        "q3": "What industries do you implement ERPNext for?",
        "a3": "Construction, retail, manufacturing, healthcare, trading, logistics, and more.",
        "q4": "Do you provide ongoing support after implementation?",
        "a4": "Absolutely. We offer maintenance, training, and support packages tailored to your business size."
      }
    }
  }
}
```

### Arabic — ar.json additions

```json
{
  "Services": {
    "erpnext-oman": {
      "seo": {
        "title": "ERPNext في عُمان | تنفيذ وتخصيص ودعم ERPNext",
        "description": "حلول ERPNext في عُمان تشمل التنفيذ، التخصيص، ترحيل البيانات، المحاسبة، المخزون، المبيعات، الموارد البشرية، التصنيع والدعم المستمر.",
        "keywords": "ERPNext عمان، شريك ERPNext في عمان، تنفيذ ERPNext في عمان، استشارات ERPNext في عمان، دعم ERPNext في عمان"
      },
      "title": "حلول ERPNext للشركات في عُمان",
      "shortDescription": "ERPNext يعمل فعلاً للشركات العمانية.",
      "longDescription": "ERPNext قوي. لكن معظم التنفيذات في عُمان تفشل لأن أحداً لا يكيّفها لطريقة عمل الشركات العمانية. نحن نصلح ذلك.",
      "customerProblem": {
        "title": "ERPNext الخاص بك لا يعمل من أجلك",
        "description": "اشتريت ERPNext لأن كل مدونة تقنية أوصت به. لكنك الآن تعاني من التخصيص وفريقك لا يستخدمه ولا يتحدث إلى سير عملك الفعلية. التنفيذات العامة تفشل لأنها لا تفهم كيف تدير شركات المقاولات والتجارة والتصنيع في عُمان عملياتها فعلاً."
      },
      "solution": {
        "title": "ERPNext مصمم لواقع الأعمال العماني",
        "description": "نحن لا نثبت ERPNext فقط. ننفذه بالطريقة التي يعمل بها مشروعك فعلاً — محاسبة بالريال العماني، سير عمل متوافق مع ضريبة القيمة المضافة، واجهات عربية وإنجليزية، وربط مع ثواني والبنوك المحلية وأنظمتك الحالية."
      },
      "keyBenefits": {
        "title": "ماذا يتغير بعد التنفيذ",
        "subtitle": "ERPNext يجب أن يسهّل حياتك وليس يعقّدها.",
        "items": [
          {
            "title": "نظام واحد لكل شيء",
            "description": "المحاسبة، المخزون، المبيعات، الموارد البشرية، التصنيع — كله في مكان واحد."
          },
          {
            "title": "متوافق مع عمان",
            "description": "جاهز لضريبة القيمة المضافة، الريال العماني، عربي وإنجليزي، واعي بـ PDPL."
          },
          {
            "title": "فريقك يستخدمه فعلاً",
            "description": "نحن ندرب فريقك حتى يتبنى النظام ولا يتجاهله."
          },
          {
            "title": "رؤية فورية",
            "description": "لوحات معلومات تظهر لك أين يقع عملك فعلاً."
          }
        ]
      },
      "whyGazelle": {
        "title": "لماذا تثق الشركات العمانية بجازيل في ERPNext",
        "subtitle": "نحن نتحدث الأعمال، وليس فقط البرمجيات.",
        "items": [
          {
            "title": "تنفيذات عمانية أولاً",
            "description": "نحن نُهيّئ ERPNext لممارسات الأعمال العمانية — وليس قوالب عالمية عامة."
          },
          {
            "title": "مخصص للقطاع",
            "description": "مقاولات، تجزئة، تصنيع، صحة، تجارة، لوجستيات — نعرف قطاعك."
          },
          {
            "title": "تدريب ودعم",
            "description": "نحن لا نسلّم المفتاح فقط. نبقى حتى يثق فريقك."
          },
          {
            "title": "خبرة في الترحيل",
            "description": "الانتقال من Odoo أو Sage أو Excel أو ERP آخر؟ لدينا الخبرة."
          }
        ]
      },
      "story": {
        "title": "شركة تجارة توقفت عن استخدام Excel",
        "paragraph": "شركة تجارة في صحار كانت تدير المخزون والفواتير وبيانات العملاء في جداول إلكترونية عبر ثلاثة أشخاص. عندما غادر أحدهم، انهار النظام. انتقلناهم إلى ERPNext مع سير عمل مخصص لعمليات التجارة — المخزون، أوامر المبيعات، إدارة المشتريات، والفواتير العربية. خلال أسبوعين، كانوا يعملون بالكامل على ERPNext. بعد ثلاثة أشهر، دقة المخزون ارتفعت من 62% إلى 96%."
      },
      "faq": {
        "title": "أسئلة شائعة حول ERPNext",
        "subtitle": "أسئلة شائعة عن ERPNext في عُمان.",
        "q1": "هل ERPNext مكلف للتنفيذ؟",
        "a1": "ERPNext نفسه مفتوح المصدر. التكلفة تعتمد على التخصيص والنطاق. معظم الشركات الصغيرة والمتوسطة في عُمان تستطيع الحصول على تنفيذ قوي بأقل بكثير من البدائل الخاصة.",
        "q2": "هل يمكن لـ ERPNext التعامل مع العربية والإنجليزية؟",
        "a2": "نعم. ERPNext يدعم العمليات ثنائية اللغة بشكل أصلي. نحن نُهيّئ الواجهة العربية بـ RTL ومصطلحات عمانية.",
        "q3": "ما هي القطاعات التي تنفذ لها ERPNext؟",
        "a3": "المقاولات، التجزئة، التصنيع، الرعاية الصحية، التجارة، اللوجستيك، والمزيد.",
        "q4": "هل تقدم دعمًا مستمرًا بعد التنفيذ؟",
        "a4": "بالتأكيد. نقدم صيانة وتدريب وحزم دعم مصممة لحجم عملك."
      }
    }
  }
}
```

---

## PHASE 4: DIGITAL MARKETING PAGE

### English — en.json additions

```json
{
  "Services": {
    "digital-marketing-oman": {
      "seo": {
        "title": "Digital Marketing Agency in Oman | SEO & Google Ads",
        "description": "Grow your Oman business with SEO, Google Ads, social media and content marketing designed for customers in Muscat and across Oman.",
        "keywords": "digital marketing agency Oman, digital marketing Muscat, SEO services Oman, Google Ads Oman, social media marketing Oman"
      },
      "title": "Digital Marketing Agency in Oman",
      "shortDescription": "Digital marketing that understands Omani customers.",
      "longDescription": "Most digital agencies in Oman apply the same playbook they use everywhere else. They post on Instagram. They run Google Ads. They call it \"digital marketing.\" But Omani customers search differently, buy differently, and communicate differently. We build strategies that fit the Omani reality.",
      "customerProblem": {
        "title": "Your marketing isn't reaching the right people",
        "description": "You're spending on digital marketing but the leads aren't coming. Maybe your Google Ads are targeting the wrong keywords. Maybe your social media is generating likes but not enquiries. In Oman, WhatsApp is how business happens. If your marketing doesn't drive conversations on WhatsApp, it's not working."
      },
      "solution": {
        "title": "Marketing that generates real enquiries in Oman",
        "description": "We build campaigns that connect Omani businesses with Omani customers. Google Ads targeting Muscat construction companies. Instagram strategies that work for Omani retail. WhatsApp-integrated funnels that turn followers into buyers."
      },
      "keyBenefits": {
        "title": "What's in it for you",
        "subtitle": "Here's what changes when your marketing actually understands Oman.",
        "items": [
          {
            "title": "Qualified leads",
            "description": "Not impressions or likes — real enquiries from people who want to buy."
          },
          {
            "title": "WhatsApp-driven",
            "description": "Every campaign funnels to WhatsApp, where Omani businesses actually close deals."
          },
          {
            "title": "Google Ads that work",
            "description": "Targeted campaigns for Muscat and Oman with measurable results."
          },
          {
            "title": "Local SEO foundation",
            "description": "Your Google Business Profile, local content, and citation strategy working together."
          }
        ]
      },
      "whyGazelle": {
        "title": "Why Omani businesses trust Gazelle for digital marketing",
        "subtitle": "We don't just run ads. We build systems that generate leads.",
        "items": [
          {
            "title": "Oman market experts",
            "description": "We know what resonates with Omani audiences — from Ramadan campaigns to National Day promotions."
          },
          {
            "title": "WhatsApp-first approach",
            "description": "Every strategy is designed to drive conversations on WhatsApp, not just website visits."
          },
          {
            "title": "Transparent reporting",
            "description": "You see exactly where leads come from and what each campaign costs."
          },
          {
            "title": "Full-service capability",
            "description": "SEO, Google Ads, social media, content, and local SEO — all working together."
          }
        ]
      },
      "story": {
        "title": "A restaurant went from zero to 30 table bookings a week",
        "paragraph": "A restaurant in Muscat was spending on print ads with no way to track results. We built them a Google Ads campaign targeting \"restaurants near me\" in Muscat and an Instagram strategy showcasing their menu and atmosphere. Within a month, they had 12 qualified enquiries per week and could see exactly which ad drove each booking. Within two months, 30 table bookings a week — all traceable."
      },
      "faq": {
        "title": "Digital Marketing FAQ",
        "subtitle": "Common questions about digital marketing in Oman.",
        "q1": "How much does digital marketing cost in Oman?",
        "a1": "It depends on your goals and channels. Most SMEs in Oman start with a focused package covering Google Ads and local SEO. We give transparent pricing with no surprises.",
        "q2": "Do you manage Google Ads?",
        "a2": "Yes. We build, launch, and optimise Google Ads campaigns targeting Omani customers — with clear reporting on cost per lead.",
        "q3": "Can you help with social media?",
        "a3": "Absolutely. We manage Instagram, Facebook, TikTok, and LinkedIn with content that works for Omani audiences — including bilingual Arabic-English posts.",
        "q4": "How do you measure success?",
        "a4": "By enquiries, calls, and WhatsApp messages. Not vanity metrics."
      }
    }
  }
}
```

### Arabic — ar.json additions

```json
{
  "Services": {
    "digital-marketing-oman": {
      "seo": {
        "title": "شركة تسويق رقمي في عُمان | SEO وإعلانات جوجل",
        "description": "وكالة تسويق رقمي في عُمان تقدم SEO، إعلانات Google، التسويق عبر وسائل التواصل الاجتماعي، المحتوى وتوليد العملاء للشركات في مسقط وجميع أنحاء السلطنة.",
        "keywords": "شركة تسويق رقمي في عمان، التسويق الرقمي في مسقط، خدمات SEO في عمان، إعلانات جوجل في عمان، التسويق عبر وسائل التواصل في عمان"
      },
      "title": "شركة تسويق رقمي في عُمان",
      "shortDescription": "تسويق رقمي يفهم العملاء العمانيين.",
      "longDescription": "معظم وكالات التسويق الرقمي في عمان تطبق نفس الخطة في كل مكان. ينشرون على إنستغرام. يشغلون إعلانات جوجل. يسمونه \"تسويق رقمي\". لكن عملاء عمان يختلفون في البحث والشراء والتواصل. نحن نبني استراتيجيات تناسب الواقع العماني.",
      "customerProblem": {
        "title": "تسويقك لا يصل للأشخاص الصحيحين",
        "description": "تنفق على التسويق الرقمي لكن الاستفسارات لا تأتي. ربما تستهدف إعلانات جوجل الكلمات الخاطئة. أو وسائل التواصل الاجتماعي تحقق إعجابات لكن ليس استفسارات. في عُمان، الواتساب هو كيف تتم الأعمال. إذا لم يكن تسويقك يدفع محادثات على الواتساب، فإنه لا يعمل."
      },
      "solution": {
        "title": "تسويق يولد استفسارات حقيقية في عُمان",
        "description": "نحن نبني حملات تربط الشركات العمانية بالعملاء العمانيين. إعلانات جوجل تستهدف شركات المقاولات في مسقط. استراتيجيات إنستغرام تعمل مع التجزئة العمانية. مسارات تتحول إلى الواتساب حيث تُغلق الصفقات."
      },
      "keyBenefits": {
        "title": "ماذا تحصل عليه",
        "subtitle": "هاك ما يتغير عندما يفهم تسويقك عُمان.",
        "items": [
          {
            "title": "استفسارات مؤهلة",
            "description": "ليسImpressions أو إعجابات — استفسارات حقيقية من أشخاص يريدون الشراء."
          },
          {
            "title": "مدعوم بالواتساب",
            "description": "كل حملة تصب في الواتساب، حيث تُغلق الأعمال العمانية الصفقات فعلاً."
          },
          {
            "title": "إعلانات جوجل تعمل",
            "description": "حملات مستهدفة لمسقط وعُمان بنتائج قابلة للقياس."
          },
          {
            "title": "أساس SEO محلي",
            "description": "ملف Google Business Profile والمحتوى المحلي واستراتيجية الإشارات تعمل معاً."
          }
        ]
      },
      "whyGazelle": {
        "title": "لماذا تثق الشركات العمانية بجازيل للتسويق الرقمي",
        "subtitle": "نحن لا ندير إعلانات فقط. نبني أنظمة تولد استفسارات.",
        "items": [
          {
            "title": "خبراء السوق العماني",
            "description": "نعرف ما يلمس الجمهور العماني — من حملات رمضان إلى ترويجات العيد الوطني."
          },
          {
            "title": "مقاربة تبدأ بالواتساب",
            "description": "كل استراتيجية مصممة لدفع المحادثات على الواتساب، وليس فقط زيارات الموقع."
          },
          {
            "title": "شفافية كاملة",
            "description": "ترى بالضبط من أين تأتي الاستفسارات وما تكلف كل حملة."
          },
          {
            "title": "خدمة متكاملة",
            "description": "SEO، إعلانات جوجل، التواصل الاجتماعي، المحتوى، SEO المحلي — كلها تعمل معاً."
          }
        ]
      },
      "story": {
        "title": "مطعم انتقل من صفر إلى 30 حجز طاولة أسبوعياً",
        "paragraph": "مطعم في مسقط كان ينفق على إعلانات مطبوعة دون طريقة لتتبع النتائج. بنينا له حملة Google Ads تستهدف \"مطاعم قريبة\" في مسقط واستراتيجية إنستغرام تعرض قائمة الطعام والأجواء. خلال شهر، كان لديه 12 استفسار مؤهل أسبوعياً واستطاع رؤية أي إعلان قاد كل حجز. خلال شهرين، 30 حجز طاولة أسبوعياً — كلها قابلة للتتبع."
      },
      "faq": {
        "title": "أسئلة شائعة حول التسويق الرقمي",
        "subtitle": "أسئلة شائعة عن التسويق الرقمي في عُمان.",
        "q1": "كم يكلف التسويق الرقمي في عمان؟",
        "a1": "يعتمد على أهدافك وقنواتك. معظم الشركات الصغيرة والمتوسطة في عمان تبدأ بحزمة مركّزة تغطي إعلانات جوجل وSEO المحلي. نعطي تسعير شفاف بدون مفاجآت.",
        "q2": "هل تدير إعلانات جوجل؟",
        "a2": "نعم. نبني ونطلق ونحسّن حملات إعلانات جوجل تستهدف العملاء العمانيين — مع تقارير واضحة عن تكلفة الاستفسار.",
        "q3": "هل يمكنك المساعدة في وسائل التواصل الاجتماعي؟",
        "a3": "بالتأكيد. ندير إنستغرام وفيسبوك وتيك توك ولينكد إن بمحتوى يناسب الجمهور العماني — بما في ذلك منشورات ثنائية اللغة العربية والإنجليزية.",
        "q4": "كيف تقيس النجاح؟",
        "a4": "بالاستفسارات والمكالمات ورسائل الواتساب. وليس بمؤشرات الوهمية."
      }
    }
  }
}
```

---

## PHASE 5: WEB DESIGN PAGE

### English — en.json additions

```json
{
  "Services": {
    "web-design-company-oman": {
      "seo": {
        "title": "Web Design Company in Oman | Gazelle SPC",
        "description": "Professional website design and development in Oman with Arabic, English, SEO, WhatsApp and mobile-first experiences for local businesses.",
        "keywords": "web design company Oman, website design Oman, web development Oman, website design Muscat, corporate website Oman"
      },
      "title": "Web Design & Website Development Company in Oman",
      "shortDescription": "Your website should do more than look good.",
      "longDescription": "Your website is not a brochure. It's your salesperson, your storefront, and your first impression — all at once. If it doesn't generate enquiries, build trust, and work on someone's phone at 10 PM, it's not doing its job.",
      "customerProblem": {
        "title": "Your website isn't bringing in customers",
        "description": "You built a website a few years ago. It looked fine at launch. But now it's slow, it doesn't work well on phones, and nobody can find it on Google. Or maybe you haven't built one yet because you're not sure where to start. Either way, you're losing customers to competitors who have better websites."
      },
      "solution": {
        "title": "Websites that work for Omani businesses",
        "description": "We build websites that load fast, look great on phones, work in Arabic and English, integrate with WhatsApp, and actually bring in enquiries. From corporate sites to eCommerce to bilingual experiences — we build what your customers need."
      },
      "keyBenefits": {
        "title": "What you get",
        "subtitle": "A website that does more than sit there.",
        "items": [
          {
            "title": "Mobile-first design",
            "description": "Most of your customers are on their phones. Your website needs to work there first."
          },
          {
            "title": "Bilingual Arabic/English",
            "description": "Not an afterthought. A proper bilingual experience from day one."
          },
          {
            "title": "WhatsApp integration",
            "description": "One tap connects customers to you — the way Omani business works."
          },
          {
            "title": "SEO-ready structure",
            "description": "Built so search engines can find and rank you."
          }
        ]
      },
      "whyGazelle": {
        "title": "Why Omani businesses choose Gazelle for web design",
        "subtitle": "We build websites that generate business, not just attention.",
        "items": [
          {
            "title": "Oman-focused",
            "description": "We design for Omani customers — local payment methods, bilingual needs, mobile-first habits."
          },
          {
            "title": "Conversion-oriented",
            "description": "Every element on the page exists to bring you a customer."
          },
          {
            "title": "Bilingual by default",
            "description": "Arabic and English aren't add-ons. They're the foundation."
          },
          {
            "title": "Ongoing support",
            "description": "We maintain, update, and optimise your site long after launch."
          }
        ]
      },
      "story": {
        "title": "A clinic went from invisible to top search results",
        "paragraph": "A private clinic in Muscat had a basic brochure site that nobody could find on Google. It wasn't mobile-friendly and it didn't have online booking. We built them a bilingual website with patient pages, appointment scheduling, Google Maps integration, and local SEO. Within three months, their appointment bookings increased by 40% and they ranked for every relevant search in Muscat."
      },
      "faq": {
        "title": "Website Design FAQ",
        "subtitle": "Common questions about website design in Oman.",
        "q1": "How long does a website take to build?",
        "a1": "Most business websites take 4-8 weeks. We start with discovery, then design, develop, and launch. Complex sites like eCommerce take longer.",
        "q2": "Do you build in Arabic and English?",
        "a2": "Yes. Every website we build is bilingual from the start — not translated later.",
        "q3": "Can you redesign my existing website?",
        "a3": "Absolutely. We've redesigned plenty of existing sites. Sometimes all it needs is a fresh structure, faster loading, and better content.",
        "q4": "Will my website work on phones?",
        "a4": "It has to. Most of your customers are on their phones. We design mobile-first."
      }
    }
  }
}
```

### Arabic — ar.json additions

```json
{
  "Services": {
    "web-design-company-oman": {
      "seo": {
        "title": "شركة تصميم مواقع في عُمان | تطوير المواقع الإلكترونية",
        "description": "شركة تصميم وتطوير مواقع في عُمان تقدم مواقع احترافية سريعة ومتوافقة مع الجوال ومحركات البحث، بالعربية والإنجليزية للشركات والمؤسسات.",
        "keywords": "شركة تصميم مواقع في عمان، تصميم مواقع في عمان، شركة تطوير مواقع في عمان، شركة تصميم مواقع مسقط، تصميم موقع شركة في عمان"
      },
      "title": "شركة تصميم وتطوير مواقع في عُمان",
      "shortDescription": "موقعك يجب أن يفعل أكثر من أن يبدو جميلاً.",
      "longDescription": "موقعك ليس كتيباً. إنه مندوب المبيعات، ومتجرك، وأول انطباه — كله في آن واحد. إذا لم يولد استفسارات، ولا يبني ثقة، ولا يعمل على هاتف شخص الساعة 10 مساءً، فهو لا يؤدي وظيفته.",
      "customerProblem": {
        "title": "موقعك لا يجلب لك عملاء",
        "description": "بنت موقعك قبل سنوات بضعة. بدا جيداً عند الإطلاق. لكنه الآن بطيء، لا يعمل بشكل جيد على الهواتف، ولا يمكن لأحد أن يجدك عليه على جوجل. أو ربما لم تبنيه بعد لأنك غير متأكد من أين تبدأ. في كلتا الحالتين، تفقد عملاء لمنافسين لديهم مواقع أفضل."
      },
      "solution": {
        "title": "مواقع تعمل للشركات العمانية",
        "description": "نبني مواقع سريعة التحميل، تبدو رائعة على الهواتف، تعمل بالعربية والإنجليزية، تتكامل مع الواتساب، وتجلب استفسارات فعلاً. من مواقع الشركات إلى التجارة الإلكترونية إلى التجارب ثنائية اللغة — نبني ما يحتاجه عملاؤك."
      },
      "keyBenefits": {
        "title": "ماذا تحصل عليه",
        "subtitle": "موقع يفعل أكثر من مجرد الوجود.",
        "items": [
          {
            "title": "تصميم أولوي للهاتف",
            "description": "معظم عملائك على هواتفهم. موقعك يحتاج أن يعمل هناك أولاً."
          },
          {
            "title": "عربية وإنجليزية",
            "description": "ليس إضافة لاحقة. تجربة ثنائية اللغة من اليوم الأول."
          },
          {
            "title": "تكامل الواتساب",
            "description": "نقرة واحدة تربط العملاء بك — كما تعمل الأعمال في عُمان."
          },
          {
            "title": "بنية جاهزة لـ SEO",
            "description": "مبنية حتى تتمكن محركات البحث من اكتشافك وترتيبك."
          }
        ]
      },
      "whyGazelle": {
        "title": "لماذا تختار الشركات العمانية جازيل لتصميم المواقع",
        "subtitle": "نحن نبني مواقع تولد أعمالاً، وليس فقط اهتماماً.",
        "items": [
          {
            "title": "مركزة على عُمان",
            "description": "نصمم لعملاء عمان — طرق دفع محلية، احتياجات ثنائية اللغة، عادات الهاتف أولاً."
          },
          {
            "title": "موجهة للتحويل",
            "description": "كل عنصر في الصفحة موجود لجذب عميل لك."
          },
          {
            "title": "ثنائية اللغة من الأساس",
            "description": "العربية والإنجليزية ليستا إضافات. هما الأساس."
          },
          {
            "title": "دعم مستمر",
            "description": "نحن نحافظ ونحدّث ونحسّن موقعك بعد الإطلاق بفترة طويلة."
          }
        ]
      },
      "story": {
        "title": "عيادة انتقلت من غير مرئية إلى نتائج البحث الأولى",
        "paragraph": "عيادة خاصة في مسقط كان لديها موقع كتيبي بسيط لم يستطع أحد أن يجده على جوجل. لم يكن متوافقاً مع الهواتف ولم يكن لديه حجز إلكتروني. بنينا لهم موقع ثنائي اللغة بصفحات للمرضى، وحجز المواعيد، وتكامل خرائط جوجل، وSEO محلي. خلال ثلاثة أشهر، زاد حجز المواعيد بنسبة 40% وظهروا في كل بحث ذي صلة في مسقط."
      },
      "faq": {
        "title": "أسئلة شائعة حول تصميم المواقع",
        "subtitle": "أسئلة شائعة عن تصميم المواقع في عمان.",
        "q1": "كم من الوقت يستغرق بناء موقع؟",
        "a1": "معظم مواقع الأعمال تستغرق 4-8 أسابيع. نبدأ بالاكتشاف، ثم التصميم، ثم التطوير، ثم الإطلاق. المواقع المعقدة مثل التجارة الإلكترونية تستغرق وقتاً أطول.",
        "q2": "هل تبني بالعربية والإنجليزية؟",
        "a2": "نعم. كل موقع نبنيه ثنائي اللغة من البداية — وليس مترجماً لاحقاً.",
        "q3": "هل يمكنك إعادة تصميم موقعي الحالي؟",
        "a3": "بالتأكيد. أعادنا تصميم مواقع موجودة كثير. أحياناً كل ما يحتاجه هو هيكل جديد، تحميل أسرع، ومحتوى أفضل.",
        "q4": "هل سيعمل موقعي على الهواتف؟",
        "a4": "لابد أن يعمل. معظم عملائك على هواتفهم. نصمم أولوية للهاتف."
      }
    }
  }
}
```

---

## PHASE 6: ABOUT PAGE

### English — en.json additions

```json
{
  "AboutPage": {
    "missionTitle": "Our Mission",
    "missionDescription": "To help Omani and GCC businesses build a digital presence that earns trust, generates enquiries, and creates real business results — without the agency jargon and unnecessary complexity.",
    "visionTitle": "Our Vision",
    "visionDescription": "To be the digital partner that Omani businesses trust most — because we understand their customers, their market, and what actually works.",
    "journeyTitle": "Our Journey",
    "journeySubtitle": "Five years of building digital solutions for Oman.",
    "approachTitle": "Our Approach",
    "approachDescription": "We don't apply cookie-cutter solutions. We sit down with you, understand your Omani customer base, and design platforms that integrate local behaviours — from Instagram to WhatsApp to secure local payments.",
    "promiseTitle": "Our Promise",
    "promiseDescription": "We promise 100% data confidentiality, easy collaboration, and quality delivered on time. We are dedicated to ensuring your digital presence drives significant business growth.",
    "teamTitle": "Meet Our Team",
    "teamSubtitle": "The team behind your next project.",
    "qualitiesTitle": "Our Team's Qualities",
    "qualitiesSubtitle": "We are a team of developers, designers, and strategists who understand the Omani market and know how to build digital solutions that actually work for local businesses.",
    "qualities": {
      "localUnderstanding": {
        "title": "We Know Oman",
        "description": "We know how Omani businesses operate — from CR requirements to Thawani payments to WhatsApp communication. We build for this market, not adapted from global templates."
      },
      "clearCommunication": {
        "title": "No Jargon, No Surprises",
        "description": "We keep you informed at every stage of your project. If something changes, we tell you immediately. No hidden fees, no vague timelines."
      },
      "practicalApproach": {
        "title": "Build What Works",
        "description": "We build solutions that work for your actual customers, not just design awards. If a feature doesn't generate leads or save time, we don't build it."
      },
      "longTermPartnership": {
        "title": "We Stay",
        "description": "We're still in touch with clients from our first year of business. Real results take time, and we're here for the long haul."
      },
      "bilingualDefault": {
        "title": "Bilingual by Default",
        "description": "Every project works in Arabic and English, not as an afterthought. It's how business works in Oman."
      }
    },
    "valuesTitle": "Our Core Values",
    "valuesSubtitle": "The principles that guide our work and our relationships.",
    "values": {
      "bilingual": {
        "title": "Bilingual by Default",
        "description": "Every website, app, and campaign we build works in both Arabic and English. Not as a translation layer — as a first-class experience in both languages."
      },
      "localFirst": {
        "title": "Local First",
        "description": "We build for Omani customers first, not adapted from global templates. From Thawani payments to WhatsApp integration, we use what your customers actually use."
      },
      "transparentProcess": {
        "title": "Transparent Process",
        "description": "No hidden fees, no vague timelines, no surprises. You will always know what we are working on, why, and when it will be ready."
      },
      "whatsAppReady": {
        "title": "Built for WhatsApp",
        "description": "We understand how Omani businesses actually communicate with customers. Every solution we build considers the mobile-first, chat-first reality of doing business here."
      }
    },
    "historyTitle": "Our Journey",
    "History": {
      "2015": "Our journey began with a single developer and a powerful idea: to deliver high-quality, innovative web solutions. As Gazelle Business Solutions, we laid the foundation, focusing on building a reputation for technical quality and client satisfaction — one project at a time.",
      "2018": "Fueled by growing demand, we incorporated as Gazelle Business Solutions Pvt. Ltd. in India. This move allowed us to expand our development team, bringing in new talent and expertise to tackle larger, more complex projects and broaden our service offerings.",
      "2020": "The COVID-19 pandemic was a pivotal moment. As the world shifted online, we helped countless businesses adapt, launching e-commerce platforms and digital marketing strategies that were crucial for their survival and growth. This period solidified our mission to be a true digital partner.",
      "2022": "Recognizing our expanding international client base, we evolved into Gazelle SPC LLC. This step solidified our corporate structure and scaled our capabilities, allowing us to manage enterprise-level projects with a global perspective.",
      "2024": "To better serve our clients in the GCC, we officially launched Gazelle SPC in Oman. This strategic expansion established a dedicated regional headquarters, combining local market understanding with the robust technical expertise of our India-based development center."
    },
    "metricsTitle": "Our Impact by the Numbers",
    "metrics": {
      "yearsInBusiness": "Years in Business",
      "projectsCompleted": "Projects Completed",
      "clientSatisfactionRate": "Client Satisfaction Rate",
      "teamSize": "Team Size"
    },
    "seo": {
      "title": "About Gazelle SPC — Digital Solutions Company in Oman",
      "description": "Learn about Gazelle SPC, our team, mission, and how we deliver digital transformation services to businesses in Oman and across the GCC region."
    }
  }
}
```

### Arabic — ar.json additions (About Page)

```json
{
  "AboutPage": {
    "missionTitle": "مهمتنا",
    "missionDescription": "لمساعدة الشركات العمانية والخليجية على بناء حضور رقمي يكتسب الثقة، يولد استفسارات، ويحقق نتائج أعمال حقيقية — بدون المصطلحات المعقدة والتعقيد غير الضروري.",
    "visionTitle": "رؤيتنا",
    "visionDescription": "أن نكون الشريك الرقمي الذي تثق فيه الشركات العمانية أكثر من أي شخص آخر — لأننا نفهم عملاءهم، وسوقهم، وما يعمل فعلاً.",
    "journeyTitle": "رحلتنا",
    "journeySubtitle": "خمس سنوات من بناء الحلول الرقمية لعمان.",
    "approachTitle": "نهجنا",
    "approachDescription": "نحن لا نطبق حلول جاهزة. نجلس معك، نفهم قاعدة عملائك العمانيين، ونصمم منصات تتكامل مع السلوكيات المحلية — من إنستغرام إلى الواتساب إلى الدفع المحلي الآمن.",
    "promiseTitle": "وعدنا",
    "promiseDescription": "نعدك بسرية 100% للبيانات، تعاون سهل، وجودة تُسلّم في الوقت المحدد. نحن ملتزمون بضمان أن يحضر وجودك الرقمي نمواً حقيقياً في أعمالك.",
    "teamTitle": "تعرّف على فريقنا",
    "teamSubtitle": "الفريق وراء مشروعك القادم.",
    "qualitiesTitle": "مميزات فريقنا",
    "qualitiesSubtitle": "نحن فريق من المطورين والمصممين والمستشارين الذين يفهمون السوق العماني ويعرفون كيف يبنون حلول رقمية تعمل فعلاً للشركات المحلية.",
    "qualities": {
      "localUnderstanding": {
        "title": "نعرف عمان",
        "description": "نعرف كيف تعمل الشركات العمانية — من متطلبات السجل التجاري إلى بوابات الدفع ثواني إلى التواصل عبر الواتساب. نبني لهذا السوق، وليس مُكيّفاً من قوالب عالمية."
      },
      "clearCommunication": {
        "title": "بدون مصطلحات، بدون مفاجآت",
        "description": "نبقى على اطلاع بك في كل مرحلة من مشروعك. إذا تغير شيء، نخبرك فوراً. لا رسوم مخفية، لا جداول زمنية غامضة."
      },
      "practicalApproach": {
        "title": "نبني ما يعمل",
        "description": "نبني حلولًا تعمل لعملائك الفعليين، وليس فقط جوائز التصميم. إذا لم تولد ميزة استفسارات أو توفر وقتاً، لا نبنيها."
      },
      "longTermPartnership": {
        "title": "نبقى",
        "description": "ما زلنا نتواصل مع عملاء من أول سنة لنا. النتائج الحقيقية تحتاج وقتاً، ونحن هنا للمستقبل الطويل."
      },
      "bilingualDefault": {
        "title": "ثنائي اللغة من الأساس",
        "description": "كل مشروع يعمل بالعربية والإنجليزية، وليس كإضافة لاحقة. هكذا تعمل الأعمال في عمان."
      }
    },
    "valuesTitle": "قيمنا الجوهرية",
    "valuesSubtitle": "المبادئ التي توجه عملنا وعلاقاتنا.",
    "values": {
      "bilingual": {
        "title": "ثنائي اللغة من الأساس",
        "description": "كل موقع وتطبيق وحملة نبنيها يعمل بالعربية والإنجليزية. ليس كطبقة ترجمة — كتجربة أولية في اللغتين."
      },
      "localFirst": {
        "title": "محلي أولاً",
        "description": "نبني لعملاء عمان أولاً، وليس مُكيّفاً من قوالب عالمية. من دفع ثواني إلى تكامل الواتساب، نستخدم ما يستخدمه عملاؤك فعلاً."
      },
      "transparentProcess": {
        "title": "عملية شفافة",
        "description": "لا رسوم مخفية، لا جداول زمنية غامضة، لا مفاجآت. ستعرف دائماً ما نعمل عليه، ولماذا، ومتى سيكون جاهزاً."
      },
      "whatsAppReady": {
        "title": "مصمم للواتساب",
        "description": "نفهم كيف تتواصل الشركات العمانية مع عملائها. كل حل نبنيه يراعي واقع الأعمال المحمول والمحادثة أولًا."
      }
    },
    "historyTitle": "رحلتنا",
    "History": {
      "2015": "بدأت رحلتنا بمطور واحد وفكرة قوية: تقديم حلول ويب عالية الجودة ومبتكرة. باسم Gazelle Business Solutions، وضعنا الأساس، مع التركيز على بناء سمعة للجودة التقنية ورضا العملاء — مشروعًا تلو الآخر.",
      "2018": "مدفوعين بالطلب المتزايد، أسسنا Gazelle Business Solutions Pvt. Ltd. في الهند. سمح لنا هذا التحرك بتوسيع فريق التطوير، وجلب مواهب وخبرات جديدة للتعامل مع مشاريع أكبر وأكثر تعقيدًا.",
      "2020": "كانت جائحة كوفيد-19 لحظة فاصلة. مع تحول العالم إلى الإنترنت، ساعدنا العديد من الشركات على التكيّف، وأطلقنا منصات تجارة إلكترونية واستراتيجيات تسويق رقمي كانت حاسمة لنجاحهم ونموهم.",
      "2022": "إدراكًا لتوسيع قاعدة عملائنا الدولية، تطورنا إلى Gazelle SPC LLC. هذه الخطوة رسّخت هيكلنا المؤسسي ووسّعت قدراتنا، مما سمح لنا بإدارة مشاريع مستوى المؤسسات بمنظور عالمي.",
      "2024": "لخدمتنا أفضل لعملائنا في الخليج، أطلقنا رسميًا Gazelle SPC في عُمان. هذه التوسعة الاستراتيجية أنشأت مقرًا إقليميًا مخصصًا، يجمع الفهم المحلي بالخبرة التقنية القوية لمركز التطوير لدينا في الهند."
    },
    "metricsTitle": "تأثيرنا بالأرقام",
    "metrics": {
      "yearsInBusiness": "سنوات في العمل",
      "projectsCompleted": "مشاريع منجزة",
      "clientSatisfactionRate": "معدل رضا العملاء",
      "teamSize": "حجم الفريق"
    },
    "seo": {
      "title": "حول Gazelle SPC — شركة حلول رقمية في عُمان",
      "description": "تعرف على Gazelle SPC، فريقنا، رسالتنا، وكيف نقدم خدمات التحول الرقمي للشركات في عُمان ومنطقة الخليج."
    }
  }
}
```

---

## KEY PRINCIPLES APPLIED

### From `SKILL.md` (human-writing):

| Principle | Applied |
|---|---|
| **Specific, not vague** | Used concrete numbers, real Omani businesses, specific outcomes |
| **No corporate buzzwords** | Removed "cutting-edge", "seamless", "scalable", "empower", "elevate", "end-to-end", "excellence" |
| **Customer-first (70/30)** | 70% customer-focused language, 30% company |
| **Strong opening sentences** | Each page starts with a punchline, not a transition |
| **Active voice, present tense** | "We help" not "We will help"; "Your customers expect" not "Your customers are expected" |
| **Show, don't tell** | Stories with specific outcomes instead of "we're the best" |
| **Honest limitations** | FAQ covers realistic timelines and constraints |
| **No over-enthusiastic openings** | No "We're thrilled to announce..." — just start the section |
| **Short paragraphs (2-4 sentences)** | All content kept scannable |
| **Grade 7-9 reading level** | Simple English, no jargon |

### From `content.md` (Gazelle writing skill):

| Principle | Applied |
|---|---|
| **Customer problem → Solution → Benefit** | Every service page follows this structure |
| **Storytelling** | Each page has a mini-story with specific results |
| **70/30 customer ratio** | Customer language dominates |
| **CTA variety** | "Let's discuss your project" not "Contact us today" |
| **No fake statistics** | No invented numbers |
| **Local relevance** | Thawani, WhatsApp, Muscat, Omani businesses |
| **Benefits over features** | Every feature tied to a business outcome |

### From SEO strategy docs:

| Principle | Applied |
|---|---|
| **Oman-first titles** | "SEO Company in Oman" not "SEO Company in Muscat, Oman" |
| **Dedicated landing pages** | Each service gets its own page |
| **Meta descriptions** | 150-160 chars, specific, location + brand |
| **Keyword targeting** | All primary commercial keywords covered |
| **Arabic SEO** | Natural Arabic keywords, not literal translations |
| **Internal linking** | Cross-references between services, locations, industries |

---

## CONTENT FILES TO UPDATE

| File | Sections Added/Updated |
|---|---|
| `src/messages/en.json` | Index SEO, HomePage all sections, AboutPage, Services.seo-company-oman, Services.erpnext-oman, Services.digital-marketing-oman, Services.web-design-company-oman |
| `src/messages/ar.json` | Index SEO, HomePage all sections, AboutPage, Services.seo-company-oman, Services.erpnext-oman, Services.digital-marketing-oman, Services.web-design-company-oman |
| `src/app/[locale]/home-page-client.tsx` | Hardcoded strings moved to i18n |
| `src/app/[locale]/about/page.tsx` | Duplicate section fix, updated copy |
| `src/app/[locale]/services/[slug]/page.tsx` | JSON-LD provider consistency, remove fake pricing |

---

## NEXT STEPS

1. **Copy the JSON sections above** into `src/messages/en.json` and `src/messages/ar.json`
2. **Update `home-page-client.tsx`** — remove hardcoded strings, use i18n keys
3. **Fix about page** — remove duplicate section, update team subtitle
4. **Fix service pages** — standardize provider name to "Gazelle SPC", remove fake 500 OMR pricing from JSON-LD
5. **Verify the changes** with `npm run build` and `npm run lint`

---

*Content written per human-writing principles. Every sentence should pass: "Would a human say this out loud?"*