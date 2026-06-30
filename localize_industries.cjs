const fs = require('fs');
const path = require('path');

const enPath = path.join(__dirname, 'src/messages/en.json');
const arPath = path.join(__dirname, 'src/messages/ar.json');

let en = JSON.parse(fs.readFileSync(enPath, 'utf8'));
let ar = JSON.parse(fs.readFileSync(arPath, 'utf8'));

const iEn = en.Industries;
const iAr = ar.Industries;

// Phase 1: Healthcare & Finance Regulatory Errors
if (iEn['healthcare-digital-marketing-muscat']) {
    iEn['healthcare-digital-marketing-muscat'].empoweringPatients.description = "Modern healthcare is about empowering patients. A secure patient portal where they can view lab results, request prescription refills, and communicate with their doctor gives them active control over their health journey. Integrating features like online appointment booking reduces phone call volume while strictly adhering to Oman's Personal Data Protection Law (PDPL).";
    
    iEn['healthcare-digital-marketing-muscat'].coreFeatures.f3.description = "A secure, PDPL-compliant system for patients to book and manage their appointments online.";
    iEn['healthcare-digital-marketing-muscat'].techSolutions.s4.title = "PDPL-Compliant Hosting";
    iEn['healthcare-digital-marketing-muscat'].techSolutions.s4.description = "Ensure your website and data are hosted in a secure, PDPL-compliant environment that meets Ministry of Health standards.";

    iAr['healthcare-digital-marketing-muscat'].empoweringPatients.description = "الرعاية الصحية الحديثة تدور حول تمكين المرضى. بوابة آمنة للمرضى حيث يمكنهم عرض نتائج المختبر، وطلب إعادة صرف الوصفات الطبية، والتواصل مع طبيبهم، مما يمنحهم تحكماً نشطاً في رحلتهم الصحية، مع الالتزام الصارم بقانون حماية البيانات الشخصية (PDPL) في عمان.";
    
    iAr['healthcare-digital-marketing-muscat'].coreFeatures.f3.description = "نظام آمن ومتوافق مع قانون حماية البيانات الشخصية (PDPL) للمرضى لحجز وإدارة مواعيدهم عبر الإنترنت.";
    iAr['healthcare-digital-marketing-muscat'].techSolutions.s4.title = "استضافة متوافقة مع PDPL";
    iAr['healthcare-digital-marketing-muscat'].techSolutions.s4.description = "ضمان استضافة موقعك وبياناتك في بيئة آمنة ومتوافقة مع PDPL وتلبي معايير وزارة الصحة.";
}

if (iEn['financial-services-digital-marketing-muscat']) {
    iEn['financial-services-digital-marketing-muscat'].security.description = "For financial institutions, demonstrating robust security is non-negotiable. A professional website with clear information on security measures, compliance with regulations like the Central Bank of Oman (CBO) directives and PCI-DSS, and a secure client login area is fundamental to building trust.";
    
    iAr['financial-services-digital-marketing-muscat'].security.description = "بالنسبة للمؤسسات المالية، فإن إظهار الأمن القوي أمر غير قابل للتفاوض. إن موقع الويب الاحترافي الذي يحتوي على معلومات واضحة حول التدابير الأمنية، والامتثال للوائح مثل توجيهات البنك المركزي العماني (CBO) ومعايير PCI-DSS، ومنطقة تسجيل الدخول الآمنة للعميل، أمر أساسي لبناء الثقة.";
}

// Phase 2: Manufacturing Sub-Sectors
if (iEn['manufacturing-digital-marketing-muscat']) {
    iEn['manufacturing-digital-marketing-muscat'].coreFeatures.f4.description = "Highlight the specific sectors you supply, such as petrochemicals, cement, plastics, food processing, or building materials.";
    
    iAr['manufacturing-digital-marketing-muscat'].coreFeatures.f4.description = "تسليط الضوء على القطاعات المحددة التي تورد إليها، مثل البتروكيماويات، الإسمنت، البلاستيك، معالجة الأغذية، أو مواد البناء.";
}

// Phase 4: Energy & Mining Overlap
if (iEn['energy-digital-marketing-muscat']) {
    iEn['energy-digital-marketing-muscat'].seoTitle = "Mining & Minerals Digital Marketing in Muscat | Gazelle SPC";
    iEn['energy-digital-marketing-muscat'].title = "Mining & Minerals";
    iEn['energy-digital-marketing-muscat'].shortDescription = "Digital solutions for Oman's mining, minerals, and resource extraction sectors.";
    iEn['energy-digital-marketing-muscat'].longDescription = "We provide specialized digital marketing and web development services for Oman's mining and minerals sector. From showcasing extraction capabilities to engaging with government and private stakeholders, we build your digital presence.";
    iEn['energy-digital-marketing-muscat'].coreFeatures = iEn['energy-digital-marketing-muscat'].coreFeatures || {};
    if (iEn['energy-digital-marketing-muscat'].coreFeatures.f1) {
        iEn['energy-digital-marketing-muscat'].coreFeatures.f1.description = "Corporate portals aligned with Ministry of Energy and Minerals guidelines, replacing generic global frameworks.";
    }
    
    iAr['energy-digital-marketing-muscat'].seoTitle = "التسويق الرقمي للتعدين والمعادن في مسقط | جازيل SPC";
    iAr['energy-digital-marketing-muscat'].title = "التعدين والمعادن";
    iAr['energy-digital-marketing-muscat'].shortDescription = "حلول رقمية لقطاعات التعدين والمعادن واستخراج الموارد في عُمان.";
    iAr['energy-digital-marketing-muscat'].longDescription = "نقدم خدمات متخصصة في التسويق الرقمي وتطوير الويب لقطاع التعدين والمعادن في عُمان. من عرض قدرات الاستخراج إلى التفاعل مع أصحاب المصلحة من الحكومة والقطاع الخاص، نبني حضورك الرقمي.";
    iAr['energy-digital-marketing-muscat'].coreFeatures = iAr['energy-digital-marketing-muscat'].coreFeatures || {};
    if (iAr['energy-digital-marketing-muscat'].coreFeatures.f1) {
        iAr['energy-digital-marketing-muscat'].coreFeatures.f1.description = "بوابات مؤسسية تتماشى مع إرشادات وزارة الطاقة والمعادن، تحل محل الأطر العالمية العامة.";
    }
}

// Phase 5: Option B (Merge Telecommunications into IT, delete Telecom)
if (iEn['it-digital-marketing-muscat']) {
    iEn['it-digital-marketing-muscat'].seoTitle = "IT & Telecommunications Digital Marketing in Muscat | Gazelle SPC";
    iEn['it-digital-marketing-muscat'].title = "IT & Telecommunications";
    iEn['it-digital-marketing-muscat'].shortDescription = "Marketing strategies for tech companies, IT service providers, and telecom infrastructure subcontractors in Oman.";
    iEn['it-digital-marketing-muscat'].longDescription = "We help IT and telecommunications businesses in Oman communicate their complex solutions clearly. Whether you are an IT service provider, a software company, or a telecom infrastructure subcontractor, we build digital strategies that generate B2B leads and build industry authority.";
    
    iAr['it-digital-marketing-muscat'].seoTitle = "التسويق الرقمي لتقنية المعلومات والاتصالات في مسقط | جازيل SPC";
    iAr['it-digital-marketing-muscat'].title = "تقنية المعلومات والاتصالات";
    iAr['it-digital-marketing-muscat'].shortDescription = "استراتيجيات تسويق لشركات التقنية ومزودي خدمات تقنية المعلومات والمقاولين من الباطن للبنية التحتية للاتصالات في عُمان.";
    iAr['it-digital-marketing-muscat'].longDescription = "نساعد شركات تقنية المعلومات والاتصالات في عُمان على إيصال حلولهم المعقدة بوضوح. سواء كنت مزود خدمات تقنية معلومات، أو شركة برمجيات، أو مقاولاً للبنية التحتية للاتصالات، فإننا نبني استراتيجيات رقمية تولد عملاء محتملين للشركات (B2B) وتبني موثوقية في القطاع.";
}

delete iEn['telecommunications-digital-marketing-muscat'];
delete iAr['telecommunications-digital-marketing-muscat'];


// Phase 3: Add Retail & F&B
iEn['retail-and-fb-digital-marketing-muscat'] = {
    "seoTitle": "Retail & F&B Digital Marketing in Muscat | Gazelle SPC",
    "seoDescription": "Digital marketing and web design for retail stores, boutiques, restaurants, and cafés in Muscat, Oman.",
    "title": "Retail & Food/Beverage",
    "shortDescription": "Drive foot traffic and online orders for your Omani retail store or restaurant.",
    "longDescription": "We transform how retail boutiques, restaurants, and cafés in Oman connect with their customers. From Instagram-driven sales to local SEO that drives foot traffic, and seamless e-commerce with Thawani integration, we build digital engines that grow your daily revenue.",
    "hero": {
        "title": "Turn Local Searches into Loyal Customers",
        "subtitle": "A strong digital presence means your shop or restaurant is the first choice when customers search for nearby options."
    },
    "keyBenefits": {
        "b1": {
            "title": "Drive Foot Traffic",
            "description": "Dominate Google Maps and local search to bring more customers to your physical location."
        },
        "b2": {
            "title": "Grow Online Orders",
            "description": "Seamless e-commerce and digital menus that convert browsers into buyers."
        },
        "b3": {
            "title": "Build Customer Loyalty",
            "description": "Engaging social media campaigns that keep your brand top-of-mind."
        },
        "b4": {
            "title": "Increase Direct Sales",
            "description": "Integrate WhatsApp ordering to capture direct inquiries instantly."
        },
        "b5": {
            "title": "Showcase Your Vibe",
            "description": "High-quality visual storytelling that communicates your unique atmosphere."
        },
        "b6": {
            "title": "Streamline Operations",
            "description": "POS integrations and automated booking systems for efficient management."
        }
    },
    "drivingSales": {
        "title": "Driving Daily Sales",
        "description": "In the fast-paced retail and F&B sectors, visibility is everything. We integrate WhatsApp Business ordering, optimize for local Google Maps searches, and run high-converting social media campaigns that turn scrollers into loyal customers."
    },
    "coreFeatures": {
        "title": "Core Features for Retail & F&B",
        "subtitle": "Essential digital tools to grow your local business.",
        "f1": {
            "title": "Local SEO & Maps",
            "description": "Ensure your shop or restaurant appears first when locals search for nearby options."
        },
        "f2": {
            "title": "E-Commerce & Menus",
            "description": "Seamless digital menus and online stores integrated with Thawani payment gateway."
        },
        "f3": {
            "title": "Social Media Campaigns",
            "description": "Engaging visual campaigns and influencer partnerships that drive brand awareness."
        },
        "f4": {
            "title": "WhatsApp Integration",
            "description": "Direct chat and ordering systems integrated seamlessly into your digital presence."
        },
        "f5": {
            "title": "Loyalty Programs",
            "description": "Digital rewards systems to keep your best customers coming back."
        },
        "f6": {
            "title": "Review Management",
            "description": "Automated tools to collect and highlight positive customer reviews on Google."
        }
    },
    "seoKeywords": "retail digital marketing Muscat, restaurant web design Oman"
};

iAr['retail-and-fb-digital-marketing-muscat'] = {
    "seoTitle": "التسويق الرقمي للتجزئة والمطاعم في مسقط | جازيل SPC",
    "seoDescription": "التسويق الرقمي وتصميم مواقع الويب لمتاجر التجزئة والبوتيكات والمطاعم والمقاهي في مسقط، عُمان.",
    "title": "التجزئة والمطاعم والمقاهي",
    "shortDescription": "قم بزيادة الزيارات الفعلية والطلبات عبر الإنترنت لمتجرك أو مطعمك في عُمان.",
    "longDescription": "نقوم بتحويل طريقة تواصل متاجر التجزئة والمطاعم والمقاهي في عُمان مع عملائها. بدءًا من المبيعات المدفوعة عبر إنستغرام إلى تحسين محركات البحث المحلية الذي يزيد الزيارات الفعلية، والتجارة الإلكترونية السلسة مع تكامل ثواني، نبني محركات رقمية تنمي إيراداتك اليومية.",
    "hero": {
        "title": "تحويل عمليات البحث المحلية إلى عملاء مخلصين",
        "subtitle": "الحضور الرقمي القوي يعني أن متجرك أو مطعمك هو الخيار الأول عندما يبحث العملاء عن خيارات قريبة."
    },
    "keyBenefits": {
        "b1": {
            "title": "زيادة الزيارات الفعلية",
            "description": "تصدر خرائط جوجل والبحث المحلي لجلب المزيد من العملاء إلى موقعك الفعلي."
        },
        "b2": {
            "title": "نمو الطلبات عبر الإنترنت",
            "description": "تجارة إلكترونية سلسة وقوائم رقمية تحول المتصفحين إلى مشترين."
        },
        "b3": {
            "title": "بناء ولاء العملاء",
            "description": "حملات جذابة على وسائل التواصل الاجتماعي تبقي علامتك التجارية في الصدارة."
        },
        "b4": {
            "title": "زيادة المبيعات المباشرة",
            "description": "دمج طلبات واتساب لالتقاط الاستفسارات المباشرة على الفور."
        },
        "b5": {
            "title": "إبراز أجواء مكانك",
            "description": "سرد قصصي مرئي عالي الجودة ينقل الأجواء الفريدة لمكانك."
        },
        "b6": {
            "title": "تبسيط العمليات",
            "description": "تكامل مع أنظمة نقاط البيع (POS) وأنظمة الحجز الآلية لإدارة فعالة."
        }
    },
    "drivingSales": {
        "title": "زيادة المبيعات اليومية",
        "description": "في قطاعي التجزئة والمطاعم السريعين، الرؤية هي كل شيء. نحن ندمج طلبات واتساب للأعمال، ونُحسّن عمليات البحث المحلية على خرائط جوجل، وندير حملات على وسائل التواصل الاجتماعي عالية التحويل تحول المتصفحين إلى عملاء مخلصين."
    },
    "coreFeatures": {
        "title": "الميزات الأساسية للتجزئة والمطاعم",
        "subtitle": "أدوات رقمية أساسية لتنمية عملك المحلي.",
        "f1": {
            "title": "تحسين محركات البحث المحلية والخرائط",
            "description": "ضمان ظهور متجرك أو مطعمك أولاً عندما يبحث السكان المحليون عن الخيارات القريبة."
        },
        "f2": {
            "title": "التجارة الإلكترونية والقوائم",
            "description": "قوائم رقمية سلسة ومتاجر عبر الإنترنت مدمجة مع بوابة الدفع ثواني."
        },
        "f3": {
            "title": "حملات وسائل التواصل الاجتماعي",
            "description": "حملات مرئية جذابة وشراكات مع مؤثرين تزيد الوعي بالعلامة التجارية."
        },
        "f4": {
            "title": "دمج واتساب",
            "description": "أنظمة الدردشة والطلب المباشر مدمجة بسلاسة في حضورك الرقمي."
        },
        "f5": {
            "title": "برامج الولاء",
            "description": "أنظمة مكافآت رقمية للحفاظ على عودة أفضل عملائك."
        },
        "f6": {
            "title": "إدارة التقييمات",
            "description": "أدوات آلية لجمع وإبراز تقييمات العملاء الإيجابية على جوجل."
        }
    },
    "seoKeywords": "تسويق رقمي تجزئة مسقط, تصميم مواقع مطاعم عمان"
};

fs.writeFileSync(enPath, JSON.stringify(en, null, 2));
fs.writeFileSync(arPath, JSON.stringify(ar, null, 2));

console.log("Industries localized and updated.");
