const fs = require('fs');
const path = require('path');

const dir = path.join(__dirname, 'src/app/[locale]/industries/[slug]');
const map = {
    'agriculture-and-fisheries': 'agriculture-digital-marketing-muscat',
    'cleaning': 'cleaning-services-digital-marketing-muscat',
    'construction': 'construction-digital-marketing-muscat',
    'education-sector': 'education-digital-marketing-muscat',
    'banking-and-finance': 'financial-services-digital-marketing-muscat',
    'healthcare-and-pharmaceuticals': 'healthcare-digital-marketing-muscat',
    'information-technology': 'it-digital-marketing-muscat',
    'manufacturing': 'manufacturing-digital-marketing-muscat',
    'energy-and-mining': 'energy-digital-marketing-muscat',
    'oil-and-gas': 'oil-and-gas-digital-solutions-muscat',
    'real-estate': 'real-estate-digital-marketing-muscat',
    'telecommunications': 'it-digital-marketing-muscat',
    'tourism': 'tourism-digital-marketing-muscat',
    'transportation-and-logistics': 'logistics-digital-marketing-muscat'
};

const files = fs.readdirSync(dir);
files.forEach(file => {
    if (file.endsWith('.tsx') && file !== 'page.tsx') {
        let content = fs.readFileSync(path.join(dir, file), 'utf8');
        Object.keys(map).forEach(key => {
            const regex = new RegExp(`useTranslations\\("Industries\\.${key}"\\)`, 'g');
            content = content.replace(regex, `useTranslations("Industries.${map[key]}")`);
        });
        fs.writeFileSync(path.join(dir, file), content);
    }
});

console.log("Fixed industry keys");
