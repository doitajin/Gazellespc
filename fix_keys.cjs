const fs = require('fs');
const path = require('path');

const data = {
  "services": {
    "branding-designs-oman": { "newSlug": "branding-agency-muscat", "newArSlug": "وكالة-العلامات-التجارية-مسقط" },
    "website-design-muscat": { "newSlug": "web-design-company-muscat", "newArSlug": "شركة-تصميم-مواقع-مسقط" },
    "digital-marketing-oman": { "newSlug": "digital-marketing-agency-muscat", "newArSlug": "وكالة-تسويق-رقمي-مسقط" },
    "social-media-optimization-oman": { "newSlug": "social-media-management-muscat", "newArSlug": "إدارة-منصات-التواصل-مسقط" },
    "ecommerce-development-oman": { "newSlug": "ecommerce-development-muscat", "newArSlug": "تطوير-متجر-إلكتروني-مسقط" },
    "wordpress-development-oman": { "newSlug": "wordpress-development-muscat", "newArSlug": "تطوير-ووردبريس-مسقط" },
    "wordpress-optimization-muscat": { "newSlug": "wordpress-optimization-muscat", "newArSlug": "تحسين-ووردبريس-مسقط" },
    "website-speed-optimization-oman": { "newSlug": "website-speed-optimization-muscat", "newArSlug": "تحسين-سرعة-الموقع-مسقط" },
    "ai-solutions-oman": { "newSlug": "ai-solutions-muscat", "newArSlug": "حلول-ذكاء-اصطناعي-مسقط" },
    "cybersecurity": { "newSlug": "cybersecurity-muscat", "newArSlug": "أمن-سيبراني-مسقط" },
    "mobile-app-development-oman": { "newSlug": "mobile-app-development-muscat", "newArSlug": "تطوير-تطبيقات-جوال-مسقط" },
    "erp-solutions-oman": { "newSlug": "erp-solutions-muscat", "newArSlug": "حلول-erp-مسقط" }
  },
  "industries": {
    "oil-and-gas": { "newSlug": "oil-and-gas-digital-solutions-muscat" },
    "manufacturing": { "newSlug": "manufacturing-digital-marketing-muscat" },
    "transportation-and-logistics": { "newSlug": "logistics-digital-marketing-muscat" },
    "agriculture-and-fisheries": { "newSlug": "agriculture-digital-marketing-muscat" },
    "tourism": { "newSlug": "tourism-digital-marketing-muscat" },
    "energy-and-mining": { "newSlug": "energy-digital-marketing-muscat" },
    "construction": { "newSlug": "construction-digital-marketing-muscat" },
    "financial-services": { "newSlug": "financial-services-digital-marketing-muscat" },
    "telecommunications": { "newSlug": "telecommunications-digital-marketing-muscat" },
    "real-estate": { "newSlug": "real-estate-digital-marketing-muscat" },
    "information-technology": { "newSlug": "it-digital-marketing-muscat" },
    "healthcare-sector": { "newSlug": "healthcare-digital-marketing-muscat" },
    "cleaning": { "newSlug": "cleaning-services-digital-marketing-muscat" },
    "education-sector": { "newSlug": "education-digital-marketing-muscat" }
  }
};

const enPath = path.join(__dirname, 'src/messages/en.json');
const arPath = path.join(__dirname, 'src/messages/ar.json');
let en = JSON.parse(fs.readFileSync(enPath, 'utf8'));
let ar = JSON.parse(fs.readFileSync(arPath, 'utf8'));

// Rename Service Keys
for (const [oldSlug, info] of Object.entries(data.services)) {
  if (en.Services && en.Services[oldSlug] && oldSlug !== info.newSlug) {
      en.Services[info.newSlug] = en.Services[oldSlug];
      delete en.Services[oldSlug];
  }
  if (ar.Services && ar.Services[oldSlug] && oldSlug !== info.newSlug) {
      ar.Services[info.newSlug] = ar.Services[oldSlug];
      delete ar.Services[oldSlug];
  }
}

// Rename Industry Keys
const indTranslationKeyMap = {
    'financial-services': 'banking-and-finance',
    'healthcare-sector': 'healthcare-and-pharmaceuticals',
    'energy-and-mining': 'energy-and-mining'
};

for (const [oldSlug, info] of Object.entries(data.industries)) {
  const tKey = indTranslationKeyMap[oldSlug] || oldSlug;
  if (en.Industries && en.Industries[tKey] && tKey !== info.newSlug) {
      en.Industries[info.newSlug] = en.Industries[tKey];
      delete en.Industries[tKey];
  }
  if (ar.Industries && ar.Industries[tKey] && tKey !== info.newSlug) {
      ar.Industries[info.newSlug] = ar.Industries[tKey];
      delete ar.Industries[tKey];
  }
}

fs.writeFileSync(enPath, JSON.stringify(en, null, 2));
fs.writeFileSync(arPath, JSON.stringify(ar, null, 2));

console.log("Translation keys renamed.");
