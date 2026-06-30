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

const mdPath = path.join(__dirname, 'Gazelle_SPC_SEO_Pages_Reference.md');
let mdContent = fs.readFileSync(mdPath, 'utf8');

// Combine services and industries
const allPages = { ...data.services, ...data.industries };

for (const [oldSlug, info] of Object.entries(allPages)) {
    // Replace URL
    const urlEnRegex = new RegExp(`https://www.gazellespc.com/en/(services|industries)/${oldSlug}`, 'g');
    mdContent = mdContent.replace(urlEnRegex, `https://www.gazellespc.com/en/$1/${info.newSlug}`);
    
    const urlArRegex = new RegExp(`https://www.gazellespc.com/ar/(services|industries)/${oldSlug}`, 'g');
    mdContent = mdContent.replace(urlArRegex, `https://www.gazellespc.com/ar/$1/${info.newSlug}`);

    // Insert titles into the table
    // We look for | **URL (AR)** | ... | and append Title rows below it
    const urlArLine = `| **URL (AR)** | \`https://www.gazellespc.com/ar/`;
    // Find the exact line
    const match = new RegExp(`(\\| \\*\\*URL \\(AR\\)\\*\\* \\| \`https://www\\.gazellespc\\.com/ar/(services|industries)/${info.newSlug}\` \\|\\n)`).exec(mdContent);
    if (match) {
        if (!mdContent.includes(`**Title (EN)** | ${info.enTitle}`)) {
            const insertion = `| **Title (EN)** | ${info.enTitle} |\n| **Title (AR)** | ${info.arTitle} |\n`;
            mdContent = mdContent.replace(match[1], match[1] + insertion);
        }
    }
}

// In Section 4 — Quick Reference Table, update slugs too
for (const [oldSlug, info] of Object.entries(allPages)) {
    mdContent = mdContent.replace(new RegExp(`/en/services/${oldSlug}`, 'g'), `/en/services/${info.newSlug}`);
    mdContent = mdContent.replace(new RegExp(`/en/industries/${oldSlug}`, 'g'), `/en/industries/${info.newSlug}`);
}

fs.writeFileSync(mdPath, mdContent);
console.log("Markdown updated.");
