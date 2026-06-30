const fs = require('fs');
const path = require('path');

const data = {
  "services": {
    "branding-designs-oman": { "newSlug": "branding-agency-muscat" },
    "website-design-muscat": { "newSlug": "web-design-company-muscat" },
    "digital-marketing-oman": { "newSlug": "digital-marketing-agency-muscat" },
    "social-media-optimization-oman": { "newSlug": "social-media-management-muscat" },
    "ecommerce-development-oman": { "newSlug": "ecommerce-development-muscat" },
    "wordpress-development-oman": { "newSlug": "wordpress-development-muscat" },
    "wordpress-optimization-muscat": { "newSlug": "wordpress-optimization-muscat" },
    "website-speed-optimization-oman": { "newSlug": "website-speed-optimization-muscat" },
    "ai-solutions-oman": { "newSlug": "ai-solutions-muscat" },
    "cybersecurity": { "newSlug": "cybersecurity-muscat" },
    "mobile-app-development-oman": { "newSlug": "mobile-app-development-muscat" },
    "erp-solutions-oman": { "newSlug": "erp-solutions-muscat" }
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

const indTranslationKeyMap = {
    'financial-services': 'banking-and-finance',
    'healthcare-sector': 'healthcare-and-pharmaceuticals',
    'energy-and-mining': 'energy-and-mining'
};

function processDirectory(directory, map, namespace) {
    fs.readdirSync(directory).forEach(file => {
        const fullPath = path.join(directory, file);
        if (fs.statSync(fullPath).isDirectory()) {
            processDirectory(fullPath, map, namespace);
        } else if (file.endsWith('.tsx') || file.endsWith('.ts')) {
            let content = fs.readFileSync(fullPath, 'utf8');
            let changed = false;
            for (const [oldSlug, info] of Object.entries(map)) {
                let searchKey = oldSlug;
                if (namespace === 'Industries' && indTranslationKeyMap[oldSlug]) {
                    searchKey = indTranslationKeyMap[oldSlug];
                }
                const searchString = `useTranslations("${namespace}.${searchKey}")`;
                const searchString2 = `useTranslations('${namespace}.${searchKey}')`;
                const replaceString = `useTranslations("${namespace}.${info.newSlug}")`;
                
                if (content.includes(searchString)) {
                    content = content.replace(new RegExp(searchString.replace(/[.*+?^$\/{}()|[\\]\\\\]/g, '\\\\$&'), 'g'), replaceString);
                    changed = true;
                }
                if (content.includes(searchString2)) {
                    content = content.replace(new RegExp(searchString2.replace(/[.*+?^$\/{}()|[\\]\\\\]/g, '\\\\$&'), 'g'), replaceString);
                    changed = true;
                }
            }
            if (changed) {
                fs.writeFileSync(fullPath, content);
            }
        }
    });
}

processDirectory(path.join(__dirname, 'src/app/[locale]/services'), data.services, 'Services');
processDirectory(path.join(__dirname, 'src/app/[locale]/industries'), data.industries, 'Industries');

console.log('Components updated.');
