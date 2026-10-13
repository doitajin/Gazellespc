import { readFileSync, writeFileSync } from 'fs';

function readJson(path) {
  return JSON.parse(readFileSync(path, 'utf8'));
}

function writeJson(path, obj) {
  writeFileSync(path, JSON.stringify(obj, null, 4) + '\n', 'utf8');
}

const enPath = 'D:\\gazelle\\website\\Gazelle\\src\\messages\\en.json';
const arPath = 'D:\\gazelle\\website\\Gazelle\\src\\messages\\ar.json';

const en = readJson(enPath);
const ar = readJson(arPath);

// 1. Add Industries.badge top-level key
const enIndustries = en.Industries;
const arIndustries = ar.Industries;

// Get all keys (industry slugs)
const enIndustrySlugs = Object.keys(enIndustries).filter(k => k !== 'badge');
const arIndustrySlugs = Object.keys(arIndustries).filter(k => k !== 'badge');

// Add top-level badge
if (!enIndustries.badge) {
  // Create new object with badge first
  const newEn = { badge: 'Industries We Serve' };
  for (const slug of enIndustrySlugs) {
    newEn[slug] = enIndustries[slug];
  }
  en.Industries = newEn;
}

if (!arIndustries.badge) {
  const newAr = { badge: 'الصناعات التي نخدمها' };
  for (const slug of arIndustrySlugs) {
    newAr[slug] = arIndustries[slug];
  }
  ar.Industries = newAr;
}

// 2. Add serviceOutputName to each industry
const industryMap = {
  'oil-and-gas-digital-solutions-muscat': { en: 'oil and gas', ar: 'النفط والغاز' },
  'manufacturing-digital-marketing-muscat': { en: 'manufacturing', ar: 'التصنيع' },
  'logistics-digital-marketing-muscat': { en: 'logistics and transport', ar: 'النقل والخدمات اللوجستية' },
  'agriculture-digital-marketing-muscat': { en: 'agriculture and fisheries', ar: 'الزراعة والثروة السمكية' },
  'tourism-digital-marketing-muscat': { en: 'tourism and hospitality', ar: 'السياحة والضيافة' },
  'energy-digital-marketing-muscat': { en: 'mining and minerals', ar: 'التعدين والمعادن' },
  'construction-digital-marketing-muscat': { en: 'construction', ar: 'البناء والتشييد' },
  'financial-services-digital-marketing-muscat': { en: 'banking and finance', ar: 'الخدمات المالية' },
  'retail-and-fb-digital-marketing-muscat': { en: 'retail and food/beverage', ar: 'قطاع التجزئة والأغذية' },
  'real-estate-digital-marketing-muscat': { en: 'real estate', ar: 'العقارات' },
  'it-digital-marketing-muscat': { en: 'IT and telecommunications', ar: 'تكنولوجيا المعلومات والاتصالات' },
  'healthcare-digital-marketing-muscat': { en: 'healthcare and pharma', ar: 'قطاع الرعاية الصحية' },
  'cleaning-services-digital-marketing-muscat': { en: 'cleaning services', ar: 'خدمات التنظيف' },
  'education-digital-marketing-muscat': { en: 'education', ar: 'قطاع التعليم' },
};

for (const [slug, names] of Object.entries(industryMap)) {
  if (enIndustries[slug] && !enIndustries[slug].serviceOutputName) {
    enIndustries[slug].serviceOutputName = `Custom websites and digital marketing for the ${names.en} industry`;
  }
  if (arIndustries[slug] && !arIndustries[slug].serviceOutputName) {
    arIndustries[slug].serviceOutputName = `مواقع ويب وتسويق رقمي لقطاع ${names.ar}`;
  }
}

// 3. Add metrics to each service
const serviceNames = {
  'branding-agency-muscat': { en: 'Branding', ar: 'العلامات التجارية' },
  'web-design-company-muscat': { en: 'Web Design', ar: 'تصميم المواقع' },
  'digital-marketing-agency-muscat': { en: 'Digital Marketing', ar: 'التسويق الرقمي' },
  'social-media-management-muscat': { en: 'Social Media', ar: 'وسائل التواصل الاجتماعي' },
  'ecommerce-development-muscat': { en: 'E-commerce', ar: 'التجارة الإلكترونية' },
  'wordpress-development-muscat': { en: 'WordPress', ar: 'تطوير ووردبريس' },
  'website-speed-optimization-muscat': { en: 'PageSpeed', ar: 'تحسين السرعة' },
  'ai-solutions-muscat': { en: 'AI Solutions', ar: 'حلول الذكاء الاصطناعي' },
  'cybersecurity-muscat': { en: 'Cybersecurity', ar: 'الأمن السيبراني' },
  'mobile-app-development-muscat': { en: 'Mobile Apps', ar: 'تطبيقات الجوال' },
  'erp-solutions-muscat': { en: 'ERP', ar: 'أنظمة ERP' },
};

for (const [slug, names] of Object.entries(serviceNames)) {
  const enService = en.Services?.[slug];
  const arService = ar.Services?.[slug];

  if (enService && !enService.metrics) {
    enService.metrics = {
      title: `${names.en} Impact by the Numbers`,
      label1: 'Projects Delivered',
      label2: 'Happy Clients',
      label3: 'Client Retention',
      label4: 'Team Members'
    };
  }
  if (arService && !arService.metrics) {
    arService.metrics = {
      title: `أثر ${names.ar} بالأرقام`,
      label1: 'المشاريع المنفذة',
      label2: 'العملاء الراضون',
      label3: 'الاحتفاظ بالعملاء',
      label4: 'أعضاء الفريق'
    };
  }
}

writeJson(enPath, en);
writeJson(arPath, ar);

console.log('Done - added all missing translations');
