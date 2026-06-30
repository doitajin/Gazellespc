const fs = require('fs');
const path = require('path');

const data = {
  "services": {
    "branding-designs-oman": { "newSlug": "branding-agency-muscat", "newArSlug": "وكالة-العلامات-التجارية-مسقط", "enTitle": "Branding Agency in Muscat, Oman | Gazelle SPC", "arTitle": "وكالة العلامات التجارية في مسقط، عمان | جازيل SPC", "mainKeywordEn": "branding agency Muscat", "mainKeywordAr": "وكالة برندينج مسقط" },
    "website-design-muscat": { "newSlug": "web-design-company-muscat", "newArSlug": "شركة-تصميم-مواقع-مسقط", "enTitle": "Web Design Company in Muscat, Oman | Gazelle SPC", "arTitle": "شركة تصميم مواقع في مسقط، عمان | جازيل SPC", "mainKeywordEn": "web design company Muscat", "mainKeywordAr": "شركة تصميم مواقع مسقط" },
    "digital-marketing-oman": { "newSlug": "digital-marketing-agency-muscat", "newArSlug": "وكالة-تسويق-رقمي-مسقط", "enTitle": "Digital Marketing Agency in Muscat, Oman | Gazelle SPC", "arTitle": "وكالة تسويق رقمي في مسقط، عمان | جازيل SPC", "mainKeywordEn": "digital marketing agency Muscat", "mainKeywordAr": "وكالة تسويق رقمي مسقط" },
    "social-media-optimization-oman": { "newSlug": "social-media-management-muscat", "newArSlug": "إدارة-منصات-التواصل-مسقط", "enTitle": "Social Media Management in Muscat, Oman | Gazelle SPC", "arTitle": "إدارة وسائل التواصل الاجتماعي في مسقط، عمان | جازيل SPC", "mainKeywordEn": "social media management Muscat", "mainKeywordAr": "إدارة منصات التواصل الاجتماعي مسقط" },
    "ecommerce-development-oman": { "newSlug": "ecommerce-development-muscat", "newArSlug": "تطوير-متجر-إلكتروني-مسقط", "enTitle": "E-Commerce Development in Muscat, Oman | Gazelle SPC", "arTitle": "تطوير التجارة الإلكترونية في مسقط، عمان | جازيل SPC", "mainKeywordEn": "ecommerce development Muscat", "mainKeywordAr": "تطوير متجر إلكتروني مسقط" },
    "wordpress-development-oman": { "newSlug": "wordpress-development-muscat", "newArSlug": "تطوير-ووردبريس-مسقط", "enTitle": "WordPress Development in Muscat, Oman | Gazelle SPC", "arTitle": "تطوير ووردبريس في مسقط، عمان | جازيل SPC", "mainKeywordEn": "WordPress development Muscat", "mainKeywordAr": "تطوير ووردبريس مسقط" },
    "wordpress-optimization-muscat": { "newSlug": "wordpress-optimization-muscat", "newArSlug": "تحسين-ووردبريس-مسقط", "enTitle": "WordPress Optimization in Muscat, Oman | Gazelle SPC", "arTitle": "تحسين ووردبريس في مسقط، عمان | جازيل SPC", "mainKeywordEn": "WordPress optimization Muscat", "mainKeywordAr": "تحسين ووردبريس مسقط" },
    "website-speed-optimization-oman": { "newSlug": "website-speed-optimization-muscat", "newArSlug": "تحسين-سرعة-الموقع-مسقط", "enTitle": "Website Speed Optimization in Muscat, Oman | Gazelle SPC", "arTitle": "تحسين سرعة الموقع في مسقط، عمان | جازيل SPC", "mainKeywordEn": "website speed optimization Muscat", "mainKeywordAr": "تحسين سرعة الموقع مسقط" },
    "ai-solutions-oman": { "newSlug": "ai-solutions-muscat", "newArSlug": "حلول-ذكاء-اصطناعي-مسقط", "enTitle": "AI Solutions in Muscat, Oman | Gazelle SPC", "arTitle": "حلول الذكاء الاصطناعي في مسقط، عمان | جازيل SPC", "mainKeywordEn": "AI solutions Muscat", "mainKeywordAr": "حلول ذكاء اصطناعي مسقط" },
    "cybersecurity": { "newSlug": "cybersecurity-muscat", "newArSlug": "أمن-سيبراني-مسقط", "enTitle": "Cybersecurity Services in Muscat, Oman | Gazelle SPC", "arTitle": "خدمات الأمن السيبراني في مسقط، عمان | جازيل SPC", "mainKeywordEn": "cybersecurity Muscat", "mainKeywordAr": "أمن سيبراني مسقط" },
    "mobile-app-development-oman": { "newSlug": "mobile-app-development-muscat", "newArSlug": "تطوير-تطبيقات-جوال-مسقط", "enTitle": "Mobile App Development in Muscat, Oman | Gazelle SPC", "arTitle": "تطوير تطبيقات الجوال في مسقط، عمان | جازيل SPC", "mainKeywordEn": "mobile app development Muscat", "mainKeywordAr": "تطوير تطبيقات جوال مسقط" },
    "erp-solutions-oman": { "newSlug": "erp-solutions-muscat", "newArSlug": "حلول-erp-مسقط", "enTitle": "ERP Solutions in Muscat, Oman | Gazelle SPC", "arTitle": "حلول تخطيط الموارد في مسقط، عمان | جازيل SPC", "mainKeywordEn": "ERP solutions Muscat", "mainKeywordAr": "حلول ERP مسقط" }
  },
  "industries": {
    "oil-and-gas": { "newSlug": "oil-and-gas-digital-solutions-muscat", "newArSlug": "حلول-رقمية-نفط-غاز-مسقط", "enTitle": "Digital Solutions for Oil & Gas in Muscat, Oman", "arTitle": "حلول رقمية للنفط والغاز في مسقط، عمان", "mainKeywordEn": "oil gas digital solutions Muscat", "mainKeywordAr": "حلول رقمية نفط وغاز مسقط" },
    "manufacturing": { "newSlug": "manufacturing-digital-marketing-muscat", "newArSlug": "تسويق-رقمي-تصنيع-مسقط", "enTitle": "Digital Marketing for Manufacturing in Muscat", "arTitle": "تسويق رقمي للتصنيع في مسقط", "mainKeywordEn": "manufacturing digital marketing Muscat", "mainKeywordAr": "تسويق رقمي تصنيع مسقط" },
    "transportation-and-logistics": { "newSlug": "logistics-digital-marketing-muscat", "newArSlug": "تسويق-رقمي-لوجستيات-مسقط", "enTitle": "Digital Marketing for Logistics in Muscat, Oman", "arTitle": "التسويق الرقمي للوجستيات في مسقط", "mainKeywordEn": "logistics digital marketing Muscat", "mainKeywordAr": "تسويق رقمي لوجستيات مسقط" },
    "agriculture-and-fisheries": { "newSlug": "agriculture-digital-marketing-muscat", "newArSlug": "تسويق-رقمي-زراعة-مسقط", "enTitle": "Agriculture Digital Marketing in Muscat, Oman", "arTitle": "تسويق رقمي للزراعة في مسقط", "mainKeywordEn": "agriculture digital marketing Muscat", "mainKeywordAr": "تسويق رقمي زراعة مسقط" },
    "tourism": { "newSlug": "tourism-digital-marketing-muscat", "newArSlug": "تسويق-سياحي-مسقط", "enTitle": "Tourism Digital Marketing in Muscat, Oman", "arTitle": "تسويق رقمي سياحي في مسقط", "mainKeywordEn": "tourism digital marketing Muscat", "mainKeywordAr": "تسويق سياحي مسقط" },
    "energy-and-mining": { "newSlug": "energy-digital-marketing-muscat", "newArSlug": "تسويق-رقمي-طاقة-مسقط", "enTitle": "Energy & Mining Digital Marketing in Muscat", "arTitle": "تسويق رقمي للطاقة والتعدين في مسقط", "mainKeywordEn": "energy digital marketing Muscat", "mainKeywordAr": "تسويق رقمي طاقة مسقط" },
    "construction": { "newSlug": "construction-digital-marketing-muscat", "newArSlug": "تسويق-رقمي-مقاولات-مسقط", "enTitle": "Construction Digital Marketing in Muscat, Oman", "arTitle": "التسويق الرقمي للمقاولات في مسقط", "mainKeywordEn": "construction digital marketing Muscat", "mainKeywordAr": "تسويق رقمي مقاولات مسقط" },
    "financial-services": { "newSlug": "financial-services-digital-marketing-muscat", "newArSlug": "تسويق-رقمي-خدمات-مالية-مسقط", "enTitle": "Financial Services Digital Marketing in Muscat", "arTitle": "تسويق رقمي للخدمات المالية في مسقط", "mainKeywordEn": "financial digital marketing Muscat", "mainKeywordAr": "تسويق رقمي خدمات مالية مسقط" },
    "telecommunications": { "newSlug": "telecommunications-digital-marketing-muscat", "newArSlug": "تسويق-رقمي-اتصالات-مسقط", "enTitle": "Telecom Digital Marketing in Muscat, Oman", "arTitle": "التسويق الرقمي للاتصالات في مسقط", "mainKeywordEn": "telecom digital marketing Muscat", "mainKeywordAr": "تسويق رقمي اتصالات مسقط" },
    "real-estate": { "newSlug": "real-estate-digital-marketing-muscat", "newArSlug": "تسويق-عقاري-مسقط", "enTitle": "Real Estate Digital Marketing in Muscat, Oman", "arTitle": "التسويق الرقمي للعقارات في مسقط", "mainKeywordEn": "real estate digital marketing Muscat", "mainKeywordAr": "تسويق عقاري مسقط" },
    "information-technology": { "newSlug": "it-digital-marketing-muscat", "newArSlug": "تسويق-رقمي-تكنولوجيا-مسقط", "enTitle": "IT Digital Marketing in Muscat, Oman", "arTitle": "تسويق رقمي لتكنولوجيا المعلومات في مسقط", "mainKeywordEn": "IT digital marketing Muscat", "mainKeywordAr": "تسويق رقمي تكنولوجيا المعلومات مسقط" },
    "healthcare-sector": { "newSlug": "healthcare-digital-marketing-muscat", "newArSlug": "تسويق-رقمي-رعاية-صحية-مسقط", "enTitle": "Healthcare Digital Marketing in Muscat, Oman", "arTitle": "التسويق الرقمي للرعاية الصحية في مسقط", "mainKeywordEn": "healthcare digital marketing Muscat", "mainKeywordAr": "تسويق رقمي رعاية صحية مسقط" },
    "cleaning": { "newSlug": "cleaning-services-digital-marketing-muscat", "newArSlug": "تسويق-رقمي-تنظيف-مسقط", "enTitle": "Cleaning Services Digital Marketing in Muscat", "arTitle": "تسويق رقمي لخدمات التنظيف في مسقط", "mainKeywordEn": "cleaning digital marketing Muscat", "mainKeywordAr": "تسويق رقمي تنظيف مسقط" },
    "education-sector": { "newSlug": "education-digital-marketing-muscat", "newArSlug": "تسويق-رقمي-تعليم-مسقط", "enTitle": "Education Digital Marketing in Muscat, Oman", "arTitle": "التسويق الرقمي للتعليم في مسقط", "mainKeywordEn": "education digital marketing Muscat", "mainKeywordAr": "تسويق رقمي تعليم مسقط" }
  }
};

const enPath = path.join(__dirname, 'src/messages/en.json');
const arPath = path.join(__dirname, 'src/messages/ar.json');
let en = JSON.parse(fs.readFileSync(enPath, 'utf8'));
let ar = JSON.parse(fs.readFileSync(arPath, 'utf8'));

// Apply natural keyword insertion function
function naturallyInsert(text, keyword, target) {
  if (typeof text !== 'string') return text;
  if (text.includes(keyword) || text.includes(target)) return text;
  
  // Basic insertion strategy: append naturally if not present
  if (text.endsWith('.')) {
    return text.slice(0, -1) + ` with our top ${keyword}.`;
  }
  return text + ` - your trusted ${keyword}.`;
}

// Update Services EN
for (const [oldSlug, info] of Object.entries(data.services)) {
  if (en.Services && en.Services[oldSlug]) {
    en.Services[oldSlug].seo = en.Services[oldSlug].seo || {};
    en.Services[oldSlug].seo.title = info.enTitle;
    en.Services[oldSlug].seo.keywords = info.mainKeywordEn + ", " + (en.Services[oldSlug].seo.keywords || "");
    
    if (en.Services[oldSlug].title) {
        en.Services[oldSlug].title = en.Services[oldSlug].title.replace(/ in Oman/i, " in Muscat, Oman");
        if (!en.Services[oldSlug].title.includes("Muscat")) {
            en.Services[oldSlug].title += " in Muscat, Oman";
        }
    }
    
    if (en.Services[oldSlug].shortDescription) {
        en.Services[oldSlug].shortDescription = en.Services[oldSlug].shortDescription.replace(/ in Oman/i, " in Muscat, Oman");
        if (!en.Services[oldSlug].shortDescription.includes("Muscat")) {
            en.Services[oldSlug].shortDescription += ` Enhance your business in Muscat, Oman with our ${info.mainKeywordEn} solutions.`;
        }
    }
    
    if (en.Services[oldSlug].longDescription) {
        en.Services[oldSlug].longDescription = naturallyInsert(en.Services[oldSlug].longDescription, info.mainKeywordEn, "Muscat");
    }
  }
}

// Update Industries EN
const indTranslationKeyMap = {
    'financial-services': 'banking-and-finance',
    'healthcare-sector': 'healthcare-and-pharmaceuticals',
    'energy-and-mining': 'energy-and-mining'
};
for (const [oldSlug, info] of Object.entries(data.industries)) {
  const tKey = indTranslationKeyMap[oldSlug] || oldSlug;
  if (en.Industries && en.Industries[tKey]) {
    en.Industries[tKey].seoTitle = info.enTitle;
    en.Industries[tKey].seoKeywords = info.mainKeywordEn;
    
    if (en.Industries[tKey].title) {
        en.Industries[tKey].title = en.Industries[tKey].title.replace(/ in Oman/i, " in Muscat, Oman");
        if (!en.Industries[tKey].title.includes("Muscat")) {
            en.Industries[tKey].title += " in Muscat, Oman";
        }
    }
    
    if (en.Industries[tKey].shortDescription) {
        en.Industries[tKey].shortDescription = en.Industries[tKey].shortDescription.replace(/ in Oman/i, " in Muscat, Oman");
        if (!en.Industries[tKey].shortDescription.includes("Muscat")) {
            en.Industries[tKey].shortDescription += ` We provide specialized ${info.mainKeywordEn} solutions.`;
        }
    }
  }
}

fs.writeFileSync(enPath, JSON.stringify(en, null, 2));


// Update Services AR
for (const [oldSlug, info] of Object.entries(data.services)) {
  if (ar.Services && ar.Services[oldSlug]) {
    ar.Services[oldSlug].seo = ar.Services[oldSlug].seo || {};
    ar.Services[oldSlug].seo.title = info.arTitle;
    ar.Services[oldSlug].seo.keywords = info.mainKeywordAr + "، " + (ar.Services[oldSlug].seo.keywords || "");
    
    if (ar.Services[oldSlug].title) {
        ar.Services[oldSlug].title = ar.Services[oldSlug].title.replace(/في عمان/i, "في مسقط، عمان");
        if (!ar.Services[oldSlug].title.includes("مسقط")) {
            ar.Services[oldSlug].title += " في مسقط، عمان";
        }
    }
    
    if (ar.Services[oldSlug].shortDescription) {
        ar.Services[oldSlug].shortDescription = ar.Services[oldSlug].shortDescription.replace(/في عمان/i, "في مسقط، عمان");
        if (!ar.Services[oldSlug].shortDescription.includes("مسقط")) {
            ar.Services[oldSlug].shortDescription += ` طور أعمالك في مسقط عبر خدمات ${info.mainKeywordAr}.`;
        }
    }
  }
}

// Update Industries AR
for (const [oldSlug, info] of Object.entries(data.industries)) {
  const tKey = indTranslationKeyMap[oldSlug] || oldSlug;
  if (ar.Industries && ar.Industries[tKey]) {
    ar.Industries[tKey].seoTitle = info.arTitle;
    ar.Industries[tKey].seoKeywords = info.mainKeywordAr;
    
    if (ar.Industries[tKey].title) {
        ar.Industries[tKey].title = ar.Industries[tKey].title.replace(/في عمان/i, "في مسقط، عمان");
        if (!ar.Industries[tKey].title.includes("مسقط")) {
            ar.Industries[tKey].title += " في مسقط، عمان";
        }
    }
    
    if (ar.Industries[tKey].shortDescription) {
        ar.Industries[tKey].shortDescription = ar.Industries[tKey].shortDescription.replace(/في عمان/i, "في مسقط، عمان");
        if (!ar.Industries[tKey].shortDescription.includes("مسقط")) {
            ar.Industries[tKey].shortDescription += ` نقدم لك أفضل ${info.mainKeywordAr}.`;
        }
    }
  }
}

fs.writeFileSync(arPath, JSON.stringify(ar, null, 2));


// Update services.ts
const servicesPath = path.join(__dirname, 'src/lib/services.ts');
let servicesFile = fs.readFileSync(servicesPath, 'utf8');
for (const [oldSlug, info] of Object.entries(data.services)) {
    servicesFile = servicesFile.replace(`slug: "${oldSlug}"`, `slug: "${info.newSlug}"`);
    const blockRegex = new RegExp(`slug: "${info.newSlug}"[\\s\\S]*?arabicSlug: "(.*?)"`, 'm');
    servicesFile = servicesFile.replace(blockRegex, `slug: "${info.newSlug}",\n    arabicSlug: "${info.newArSlug}"`);
}
fs.writeFileSync(servicesPath, servicesFile);


// Update industries.ts
const indPath = path.join(__dirname, 'src/lib/industries.ts');
let indFile = fs.readFileSync(indPath, 'utf8');
for (const [oldSlug, info] of Object.entries(data.industries)) {
    indFile = indFile.replace(`slug: "${oldSlug}"`, `slug: "${info.newSlug}"`);
    const blockRegex = new RegExp(`slug: "${info.newSlug}"[\\s\\S]*?arabicSlug: "(.*?)"`, 'm');
    indFile = indFile.replace(blockRegex, `slug: "${info.newSlug}",\n        arabicSlug: "${info.newArSlug}"`);
}
fs.writeFileSync(indPath, indFile);


// Generate next.config.mjs redirects
let redirectsList = [];
for (const [oldSlug, info] of Object.entries(data.services)) {
    if (oldSlug !== info.newSlug) {
        redirectsList.push(`      { source: '/:locale/services/${oldSlug}', destination: '/:locale/services/${info.newSlug}', permanent: true },`);
    }
}
for (const [oldSlug, info] of Object.entries(data.industries)) {
    if (oldSlug !== info.newSlug) {
        redirectsList.push(`      { source: '/:locale/industries/${oldSlug}', destination: '/:locale/industries/${info.newSlug}', permanent: true },`);
    }
}

const nextConfigPath = path.join(__dirname, 'next.config.mjs');
let nextConfig = fs.readFileSync(nextConfigPath, 'utf8');
if (!nextConfig.includes('async redirects()')) {
    const redirectsBlock = `
  async redirects() {
    return [
${redirectsList.join('\n')}
    ];
  },
`;
    nextConfig = nextConfig.replace('async headers() {', redirectsBlock + '  async headers() {');
    fs.writeFileSync(nextConfigPath, nextConfig);
}

console.log("JSONs and TS files updated successfully. Redirects generated.");
