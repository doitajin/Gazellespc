const fs = require('fs');
const path = require('path');

const enPath = path.join(__dirname, 'src/messages/en.json');
const arPath = path.join(__dirname, 'src/messages/ar.json');

let en = JSON.parse(fs.readFileSync(enPath, 'utf8'));
let ar = JSON.parse(fs.readFileSync(arPath, 'utf8'));

const updates = {
  "oil-and-gas-digital-solutions-muscat": {
    "en": {
      "short": "Driving digital transformation and operational efficiency in the energy sector.",
      "long": "We deliver cutting-edge digital solutions for the Oil and Gas industry. From process automation to advanced data analytics, we enhance operational visibility and drive sustainable efficiency."
    },
    "ar": {
      "short": "دفع التحول الرقمي والكفاءة التشغيلية في قطاع الطاقة.",
      "long": "نقدم حلولًا رقمية متطورة لصناعة النفط والغاز. من أتمتة العمليات إلى تحليلات البيانات المتقدمة، نعزز الرؤية التشغيلية وندفع الكفاءة المستدامة."
    }
  },
  "manufacturing-digital-marketing-muscat": {
    "en": {
      "short": "Empowering smart factories with Industry 4.0 digital solutions.",
      "long": "We help manufacturers embrace Industry 4.0. Our solutions streamline supply chains, integrate predictive maintenance, and automate quality control to significantly reduce downtime."
    },
    "ar": {
      "short": "تمكين المصانع الذكية بحلول الثورة الصناعية الرابعة الرقمية.",
      "long": "نساعد المصنعين على تبني الثورة الصناعية الرابعة. تعمل حلولنا على تبسيط سلاسل التوريد ودمج الصيانة التنبؤية وأتمتة مراقبة الجودة لتقليل وقت التوقف عن العمل بشكل كبير."
    }
  },
  "logistics-digital-marketing-muscat": {
    "en": {
      "short": "Optimizing global supply chains with real-time digital visibility.",
      "long": "We build custom technology solutions for the transportation and logistics sector. Our platforms optimize fleet management and enable real-time tracking, reducing costs and improving delivery efficiency."
    },
    "ar": {
      "short": "تحسين سلاسل التوريد العالمية برؤية رقمية في الوقت الفعلي.",
      "long": "نبني حلولًا تكنولوجية مخصصة لقطاع النقل واللوجستيات. تعمل منصاتنا على تحسين إدارة الأسطول وتمكين التتبع في الوقت الفعلي، مما يقلل التكاليف ويحسن كفاءة التسليم."
    }
  },
  "agriculture-digital-marketing-muscat": {
    "en": {
      "short": "Cultivating sustainable growth with intelligent AgriTech solutions.",
      "long": "We provide digital tools for the agriculture and fisheries sectors that optimize resource management, track yields accurately, and ensure supply chain transparency from farm to table."
    },
    "ar": {
      "short": "زراعة نمو مستدام من خلال حلول التكنولوجيا الزراعية الذكية.",
      "long": "نقدم أدوات رقمية لقطاعات الزراعة ومصايد الأسماك تعمل على تحسين إدارة الموارد وتتبع الغلات بدقة وضمان شفافية سلسلة التوريد من المزرعة إلى المائدة."
    }
  },
  "tourism-digital-marketing-muscat": {
    "en": {
      "short": "Enhancing global travel experiences through immersive digital platforms.",
      "long": "We develop comprehensive digital platforms for the tourism industry. From robust booking engines to immersive travel portals, we enhance guest experiences and streamline hospitality operations."
    },
    "ar": {
      "short": "تعزيز تجارب السفر العالمية من خلال منصات رقمية غامرة.",
      "long": "نطور منصات رقمية شاملة لصناعة السياحة. من محركات الحجز القوية إلى بوابات السفر الغامرة، نعزز تجارب الضيوف ونبسط عمليات الضيافة."
    }
  },
  "energy-digital-marketing-muscat": {
    "en": {
      "short": "Accelerating digital transformation for mining and mineral sectors.",
      "long": "We assist the mining and minerals industry with profound digital transformation. Our solutions focus on resource management, safety monitoring, and operational efficiency to maximize productivity."
    },
    "ar": {
      "short": "تسريع التحول الرقمي لقطاعات التعدين والمعادن.",
      "long": "نساعد صناعة التعدين والمعادن في تحول رقمي عميق. تركز حلولنا على إدارة الموارد ومراقبة السلامة والكفاءة التشغيلية لزيادة الإنتاجية إلى أقصى حد."
    }
  },
  "construction-digital-marketing-muscat": {
    "en": {
      "short": "Building the future with connected construction technology.",
      "long": "We empower construction firms with digital tools that enhance project management, streamline communication, and ensure precise resource allocation for large-scale developments."
    },
    "ar": {
      "short": "بناء المستقبل بتكنولوجيا البناء المتصلة.",
      "long": "نمكن شركات البناء من أدوات رقمية تعزز إدارة المشاريع، وتبسط الاتصالات، وتضمن التخصيص الدقيق للموارد للتطورات واسعة النطاق."
    }
  },
  "financial-services-digital-marketing-muscat": {
    "en": {
      "short": "Secure, scalable FinTech solutions for modern banking.",
      "long": "We deliver highly secure and scalable digital solutions for the financial sector. From banking portals to payment integrations, we ensure seamless and compliant financial experiences."
    },
    "ar": {
      "short": "حلول تقنية مالية آمنة وقابلة للتطوير للخدمات المصرفية الحديثة.",
      "long": "نقدم حلولًا رقمية آمنة للغاية وقابلة للتطوير للقطاع المالي. من البوابات المصرفية إلى تكامل المدفوعات، نضمن تجارب مالية سلسة ومتوافقة مع المعايير."
    }
  },
  "telecommunications-digital-marketing-muscat": {
    "en": {
      "short": "Connecting the world through robust digital telecom platforms.",
      "long": "We build dynamic digital platforms for the telecommunications industry, focusing on enhancing customer portals, streamlining billing systems, and improving overall user engagement."
    },
    "ar": {
      "short": "ربط العالم من خلال منصات اتصالات رقمية قوية.",
      "long": "نبني منصات رقمية ديناميكية لصناعة الاتصالات، مع التركيز على تحسين بوابات العملاء، وتبسيط أنظمة الفواتير، وتحسين تفاعل المستخدم بشكل عام."
    }
  },
  "real-estate-digital-marketing-muscat": {
    "en": {
      "short": "Elevating property showcases with immersive digital experiences.",
      "long": "We transform real estate marketing with high-performance property portals, virtual tours, and CRM integrations that accelerate sales and streamline property management."
    },
    "ar": {
      "short": "الارتقاء بعروض العقارات من خلال تجارب رقمية غامرة.",
      "long": "نحول التسويق العقاري من خلال بوابات عقارية عالية الأداء وجولات افتراضية وتكاملات إدارة علاقات العملاء (CRM) التي تسرع المبيعات وتبسط إدارة العقارات."
    }
  },
  "it-digital-marketing-muscat": {
    "en": {
      "short": "Driving B2B growth for technology and IT companies.",
      "long": "We provide specialized digital marketing and web development services for IT firms, helping them showcase their technical expertise and generate highly qualified B2B leads."
    },
    "ar": {
      "short": "دفع نمو الشركات (B2B) لشركات التكنولوجيا وتقنية المعلومات.",
      "long": "نقدم خدمات متخصصة في التسويق الرقمي وتطوير الويب لشركات تكنولوجيا المعلومات، مما يساعدها على إبراز خبرتها الفنية وتوليد عملاء محتملين مؤهلين للغاية."
    }
  },
  "healthcare-digital-marketing-muscat": {
    "en": {
      "short": "Advancing patient care through secure digital health solutions.",
      "long": "We develop secure, compliant digital platforms for the healthcare sector. Our solutions improve patient engagement, streamline appointment scheduling, and enhance telemedicine capabilities."
    },
    "ar": {
      "short": "النهوض برعاية المرضى من خلال حلول صحية رقمية آمنة.",
      "long": "نطور منصات رقمية آمنة ومتوافقة لقطاع الرعاية الصحية. تعمل حلولنا على تحسين تفاعل المرضى، وتبسيط جدولة المواعيد، وتعزيز قدرات التطبيب عن بعد."
    }
  },
  "cleaning-services-digital-marketing-muscat": {
    "en": {
      "short": "Streamlining bookings and operations for cleaning businesses.",
      "long": "We create intuitive digital platforms for cleaning services, enabling easy online bookings, automated scheduling, and enhanced visibility to attract more residential and commercial clients."
    },
    "ar": {
      "short": "تبسيط الحجوزات والعمليات لشركات التنظيف.",
      "long": "ننشئ منصات رقمية بديهية لخدمات التنظيف، مما يتيح الحجوزات السهلة عبر الإنترنت، والجدولة الآلية، والرؤية المحسنة لجذب المزيد من العملاء السكنيين والتجاريين."
    }
  },
  "education-digital-marketing-muscat": {
    "en": {
      "short": "Empowering digital learning environments for the future.",
      "long": "We build comprehensive digital solutions for the education sector, from robust e-learning portals to student management systems that facilitate engaging and accessible education."
    },
    "ar": {
      "short": "تمكين بيئات التعلم الرقمي للمستقبل.",
      "long": "نبني حلولًا رقمية شاملة لقطاع التعليم، من بوابات التعلم الإلكتروني القوية إلى أنظمة إدارة الطلاب التي تسهل التعليم الجذاب والمتاح للجميع."
    }
  }
};

for (const [slug, data] of Object.entries(updates)) {
  if (en.Industries[slug]) {
    en.Industries[slug].shortDescription = data.en.short;
    en.Industries[slug].longDescription = data.en.long;
  }
  if (ar.Industries[slug]) {
    ar.Industries[slug].shortDescription = data.ar.short;
    ar.Industries[slug].longDescription = data.ar.long;
  }
}

fs.writeFileSync(enPath, JSON.stringify(en, null, 2));
fs.writeFileSync(arPath, JSON.stringify(ar, null, 2));

console.log("Industries content updated.");
