const fs = require('fs');
const path = require('path');

const enPath = path.join(__dirname, 'src/messages/en.json');
const arPath = path.join(__dirname, 'src/messages/ar.json');

let en = JSON.parse(fs.readFileSync(enPath, 'utf8'));
let ar = JSON.parse(fs.readFileSync(arPath, 'utf8'));

// AboutPage
en.AboutPage = en.AboutPage || {};
en.AboutPage.seo = {
    title: "About Gazelle SPC - Leading Digital Agency in Muscat",
    description: "Learn about Gazelle SPC, our team, mission, and how we deliver cutting-edge digital transformation services in Oman."
};
ar.AboutPage = ar.AboutPage || {};
ar.AboutPage.seo = {
    title: "عن جازيل SPC - وكالة رقمية رائدة في مسقط",
    description: "تعرف على جازيل SPC، فريقنا، مهمتنا، وكيف نقدم خدمات تحول رقمي متطورة في عمان."
};

// ContactPage
en.ContactPage = en.ContactPage || {};
en.ContactPage.seo = {
    title: "Contact Us - Gazelle SPC",
    description: "Get in touch with Gazelle SPC to discuss your digital marketing, web design, or app development project in Oman."
};
ar.ContactPage = ar.ContactPage || {};
ar.ContactPage.seo = {
    title: "اتصل بنا - جازيل SPC",
    description: "تواصل مع جازيل SPC لمناقشة مشروع التسويق الرقمي، تصميم الويب، أو تطوير التطبيقات في عمان."
};

// PortfolioPage
en.PortfolioPage = en.PortfolioPage || {};
en.PortfolioPage.seo = {
    title: "Our Portfolio - Web Design & Marketing Work",
    description: "Explore our successful projects in web development, branding, and digital marketing across various industries in Oman."
};
ar.PortfolioPage = ar.PortfolioPage || {};
ar.PortfolioPage.seo = {
    title: "أعمالنا - تصميم الويب والتسويق",
    description: "اكتشف مشاريعنا الناجحة في تطوير الويب، بناء العلامات التجارية، والتسويق الرقمي عبر مختلف الصناعات في عمان."
};

// PrivacyPolicyPage
en.PrivacyPolicyPage = en.PrivacyPolicyPage || {};
en.PrivacyPolicyPage.seo = {
    title: "Privacy Policy - Gazelle SPC",
    description: "Read the Privacy Policy for Gazelle SPC to understand how we protect and manage your data."
};
ar.PrivacyPolicyPage = ar.PrivacyPolicyPage || {};
ar.PrivacyPolicyPage.seo = {
    title: "سياسة الخصوصية - جازيل SPC",
    description: "اقرأ سياسة الخصوصية لـ جازيل SPC لفهم كيف نحمي وندير بياناتك."
};

// TermsOfServicePage
en.TermsOfServicePage = en.TermsOfServicePage || {};
en.TermsOfServicePage.seo = {
    title: "Terms of Service - Gazelle SPC",
    description: "Read the Terms of Service for Gazelle SPC before using our website and services."
};
ar.TermsOfServicePage = ar.TermsOfServicePage || {};
ar.TermsOfServicePage.seo = {
    title: "شروط الخدمة - جازيل SPC",
    description: "اقرأ شروط الخدمة لـ جازيل SPC قبل استخدام موقعنا وخدماتنا."
};

// BlogPage
en.BlogPage = en.BlogPage || {};
en.BlogPage.seo = {
    title: "Gazelle SPC Blog - Digital Insights & News",
    description: "Stay updated with the latest digital marketing trends, web design tips, and technology news from Gazelle SPC experts."
};
ar.BlogPage = ar.BlogPage || {};
ar.BlogPage.seo = {
    title: "مدونة جازيل SPC - رؤى وأخبار رقمية",
    description: "ابق على اطلاع بأحدث اتجاهات التسويق الرقمي، نصائح تصميم الويب، وأخبار التكنولوجيا من خبراء جازيل SPC."
};

fs.writeFileSync(enPath, JSON.stringify(en, null, 2));
fs.writeFileSync(arPath, JSON.stringify(ar, null, 2));

console.log("SEO details added to en.json and ar.json");
