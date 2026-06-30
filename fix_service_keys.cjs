const fs = require('fs');
const path = require('path');

const dir = path.join(__dirname, 'src/app/[locale]/services/[slug]');
const map = {
    'branding-designs-oman': 'branding-agency-muscat',
    'website-design-muscat': 'web-design-company-muscat',
    'digital-marketing-oman': 'digital-marketing-agency-muscat',
    'social-media-optimization-oman': 'social-media-management-muscat',
    'ecommerce-development-oman': 'ecommerce-development-muscat',
    'wordpress-development-oman': 'wordpress-development-muscat',
    'website-speed-optimization-oman': 'website-speed-optimization-muscat',
    'ai-solutions-oman': 'ai-solutions-muscat',
    'cybersecurity': 'cybersecurity-muscat',
    'mobile-app-development-oman': 'mobile-app-development-muscat',
    'erp-solutions-oman': 'erp-solutions-muscat'
};

const files = fs.readdirSync(dir);
files.forEach(file => {
    if (file.endsWith('.tsx') && file !== 'page.tsx') {
        let content = fs.readFileSync(path.join(dir, file), 'utf8');
        Object.keys(map).forEach(key => {
            const regex = new RegExp(`useTranslations\\("Services\\.${key}"\\)`, 'g');
            content = content.replace(regex, `useTranslations("Services.${map[key]}")`);
        });
        fs.writeFileSync(path.join(dir, file), content);
    }
});

console.log("Fixed service keys");
