const fs = require('fs');
const path = require('path');

const enPath = path.join(__dirname, 'src/messages/en.json');
const arPath = path.join(__dirname, 'src/messages/ar.json');

let en = JSON.parse(fs.readFileSync(enPath, 'utf8'));
let ar = JSON.parse(fs.readFileSync(arPath, 'utf8'));

const updates = {
  "branding-agency-muscat": {
    "en": {
      "short": "Recognize, Resonate, Grow. Strategic branding solutions.",
      "long": "We build powerful brand identities that captivate audiences and inspire loyalty. From strategic positioning to visual identity, we craft brands that stand out in the competitive Omani market."
    },
    "ar": {
      "short": "تميز، تواصل، انمو. حلول بناء علامة تجارية استراتيجية.",
      "long": "نبني هويات علامات تجارية قوية تأسر الجماهير وتلهم الولاء. من التموضع الاستراتيجي إلى الهوية البصرية، نصنع علامات تجارية تبرز في السوق العماني التنافسي."
    }
  },
  "web-design-company-muscat": {
    "en": {
      "short": "Crafting Websites that Inspire. User-centric design for digital success.",
      "long": "We engineer intuitive, high-performance websites that deliver flawless user experiences. Our digital platforms are built to engage, influence, and drive scalable growth for your business."
    },
    "ar": {
      "short": "صياغة مواقع تلهم. تصميم يركز على المستخدم للنجاح الرقمي.",
      "long": "نهندس مواقع إلكترونية بديهية وعالية الأداء تقدم تجارب مستخدم خالية من العيوب. منصاتنا الرقمية مبنية للتفاعل والتأثير ودفع نمو قابل للتطوير لعملك."
    }
  },
  "digital-marketing-agency-muscat": {
    "en": {
      "short": "Creative. Data-Driven. Digital. Performance marketing that delivers.",
      "long": "Leveraging data-driven insights and creative excellence, we build digital marketing campaigns that work. We focus on measurable results, lead generation, and maximizing your ROI."
    },
    "ar": {
      "short": "إبداعي. مبني على البيانات. رقمي. تسويق أداء يحقق النتائج.",
      "long": "بالاستفادة من الرؤى القائمة على البيانات والتميز الإبداعي، نبني حملات تسويق رقمية ناجحة. نحن نركز على النتائج الملموسة، وتوليد العملاء المحتملين، وتعظيم عائد الاستثمار الخاص بك."
    }
  },
  "social-media-management-muscat": {
    "en": {
      "short": "Engage, Influence, and Grow. Dynamic social media strategies.",
      "long": "We transform your social media presence into a powerful community. Through targeted campaigns and engaging content, we build brand loyalty and amplify your voice across all platforms."
    },
    "ar": {
      "short": "تفاعل، أثر، وانمو. استراتيجيات تواصل اجتماعي ديناميكية.",
      "long": "نحول حضورك على وسائل التواصل الاجتماعي إلى مجتمع قوي. من خلال الحملات المستهدفة والمحتوى الجذاب، نبني ولاء العلامة التجارية ونضخم صوتك عبر جميع المنصات."
    }
  },
  "ecommerce-development-muscat": {
    "en": {
      "short": "Seamless Shopping Experiences. Scalable e-commerce solutions.",
      "long": "We develop robust e-commerce platforms designed for conversion. Our solutions provide seamless shopping experiences, secure transactions, and scalable architecture to grow your online sales."
    },
    "ar": {
      "short": "تجارب تسوق سلسة. حلول تجارة إلكترونية قابلة للتطوير.",
      "long": "نطور منصات تجارة إلكترونية قوية مصممة للتحويل. توفر حلولنا تجارب تسوق سلسة ومعاملات آمنة وبنية قابلة للتطوير لتنمية مبيعاتك عبر الإنترنت."
    }
  },
  "wordpress-development-muscat": {
    "en": {
      "short": "Custom WordPress Solutions. Flexible, secure, and scalable.",
      "long": "We harness the power of WordPress to create custom, scalable, and secure websites. Our development focuses on speed, user experience, and easy content management."
    },
    "ar": {
      "short": "حلول ووردبريس مخصصة. مرنة، آمنة، وقابلة للتطوير.",
      "long": "نسخر قوة ووردبريس لإنشاء مواقع ويب مخصصة وقابلة للتطوير وآمنة. يركز تطويرنا على السرعة وتجربة المستخدم وإدارة المحتوى بسهولة."
    }
  },
  "wordpress-optimization-muscat": {
    "en": {
      "short": "Lightning-Fast Performance. Optimize your WordPress site.",
      "long": "We optimize your WordPress website for peak performance. From code minification to server caching, we ensure your site loads instantly, improving both user experience and SEO rankings."
    },
    "ar": {
      "short": "أداء فائق السرعة. تحسين موقع ووردبريس الخاص بك.",
      "long": "نحسن موقع ووردبريس الخاص بك لأقصى أداء. من تصغير الكود إلى التخزين المؤقت للخادم، نضمن تحميل موقعك على الفور، مما يحسن تجربة المستخدم وتصنيفات محركات البحث."
    }
  },
  "website-speed-optimization-muscat": {
    "en": {
      "short": "Rankings, Leads, Revenue. Speed optimization for digital growth.",
      "long": "Slow websites lose customers. We implement cutting-edge performance optimizations to ensure your digital platform operates at lightning speed, drastically reducing bounce rates and boosting conversions."
    },
    "ar": {
      "short": "تصنيفات، عملاء، إيرادات. تحسين السرعة للنمو الرقمي.",
      "long": "المواقع البطيئة تفقد العملاء. نحن ننفذ تحسينات أداء متطورة لضمان عمل منصتك الرقمية بسرعة البرق، مما يقلل بشكل كبير من معدلات الارتداد ويعزز التحويلات."
    }
  },
  "ai-solutions-muscat": {
    "en": {
      "short": "Intelligent Automation. AI solutions that drive innovation.",
      "long": "Embrace the future with our AI-driven solutions. We implement intelligent automation and machine learning algorithms to streamline your operations, enhance decision-making, and unlock new growth opportunities."
    },
    "ar": {
      "short": "أتمتة ذكية. حلول ذكاء اصطناعي تدفع الابتكار.",
      "long": "احتضن المستقبل مع حلولنا القائمة على الذكاء الاصطناعي. نحن ننفذ الأتمتة الذكية وخوارزميات التعلم الآلي لتبسيط عملياتك، وتعزيز اتخاذ القرار، وفتح فرص نمو جديدة."
    }
  },
  "cybersecurity-muscat": {
    "en": {
      "short": "100% Data Confidentiality. Robust cybersecurity for your business.",
      "long": "We protect your digital assets with enterprise-grade cybersecurity solutions. Our proactive defense strategies ensure 100% data confidentiality, shielding your business from evolving digital threats."
    },
    "ar": {
      "short": "سرية تامة للبيانات 100%. أمن سيبراني قوي لعملك.",
      "long": "نحمي أصولك الرقمية بحلول أمن سيبراني على مستوى المؤسسات. تضمن استراتيجيات الدفاع الاستباقية لدينا سرية تامة للبيانات بنسبة 100٪، مما يحمي عملك من التهديدات الرقمية المتطورة."
    }
  },
  "mobile-app-development-muscat": {
    "en": {
      "short": "Smart, Scalable, Seamless Apps. Engaging mobile experiences.",
      "long": "We engineer intuitive mobile applications that deliver flawless user experiences. Our smart, scalable apps are designed to engage your audience and provide seamless functionality on both iOS and Android."
    },
    "ar": {
      "short": "تطبيقات ذكية، قابلة للتطوير، وسلسة. تجارب هواتف محمولة جذابة.",
      "long": "نهندس تطبيقات هواتف محمولة بديهية تقدم تجارب مستخدم خالية من العيوب. تم تصميم تطبيقاتنا الذكية والقابلة للتطوير لإشراك جمهورك وتوفير وظائف سلسة على كل من iOS و Android."
    }
  },
  "erp-solutions-muscat": {
    "en": {
      "short": "Streamlined Operations. Scalable ERP systems for enterprise growth.",
      "long": "We implement robust ERP solutions that unify your business processes. Our scalable systems provide real-time insights, optimize resource management, and drive operational efficiency across your entire enterprise."
    },
    "ar": {
      "short": "عمليات مبسطة. أنظمة ERP قابلة للتطوير لنمو المؤسسات.",
      "long": "ننفذ حلول ERP قوية توحد عمليات عملك. توفر أنظمتنا القابلة للتطوير رؤى في الوقت الفعلي، وتحسن إدارة الموارد، وتدفع الكفاءة التشغيلية عبر مؤسستك بأكملها."
    }
  }
};

for (const [slug, data] of Object.entries(updates)) {
  if (en.Services[slug]) {
    en.Services[slug].shortDescription = data.en.short;
    en.Services[slug].longDescription = data.en.long;
  }
  if (ar.Services[slug]) {
    ar.Services[slug].shortDescription = data.ar.short;
    ar.Services[slug].longDescription = data.ar.long;
  }
}

fs.writeFileSync(enPath, JSON.stringify(en, null, 2));
fs.writeFileSync(arPath, JSON.stringify(ar, null, 2));

console.log("Services content updated.");
