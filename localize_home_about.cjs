const fs = require('fs');
const path = require('path');

const enPath = path.join(__dirname, 'src/messages/en.json');
const arPath = path.join(__dirname, 'src/messages/ar.json');

let en = JSON.parse(fs.readFileSync(enPath, 'utf8'));
let ar = JSON.parse(fs.readFileSync(arPath, 'utf8'));

// === PHASE 1 & 3: HomePage Hero, CTAs, and Experience ===

// English
en.HomePage.Hero.badge = "Oman's Trusted Digital Agency";
en.HomePage.Hero.title = "Grow Your Omani Business Online";
en.HomePage.Hero.subtitle = "Get more WhatsApp orders, rank #1 on Google in Muscat, and dominate your local market with a fully bilingual website.";
en.HomePage.Hero.learnMore = "Get a Free SEO Audit";
en.HomePage.Hero.contactUs = "Discuss Your Project";

en.HomePage.experienceTitle = "Digital Solutions Built for the GCC Market";
en.HomePage.experienceSubtitle = "We understand how Omani customers actually buy and search.";
en.HomePage.experienceParagraph1 = "Forget generic agency jargon. We know that in Oman, business runs on WhatsApp, Instagram discovery, and flawless bilingual experiences. We track exactly what customers in Muscat are searching for and build platforms that convert visitors into real foot traffic and leads.";
en.HomePage.experienceSubheading = "Our Local Approach";
en.HomePage.experienceParagraph2 = "From integrating the Thawani payment gateway for local e-commerce to ensuring your CR number and municipality requirements are clear, we handle the details that matter. Whether you need an engaging Arabic interface or targeted local SEO, our strategies are built for the Omani reality.";
en.HomePage.experienceParagraph3 = "We invest time in understanding your business goals and seasonal cycles—like Ramadan and National Day—to create campaigns that maximize your ROI when it counts the most.";

// Arabic
ar.HomePage.Hero.badge = "وكالتك الرقمية الموثوقة في عُمان";
ar.HomePage.Hero.title = "نمِّ أعمالك العمانية عبر الإنترنت";
ar.HomePage.Hero.subtitle = "احصل على المزيد من طلبات الواتساب، وتصدر نتائج بحث جوجل في مسقط، وسيطر على السوق المحلي بموقع إلكتروني ثنائي اللغة.";
ar.HomePage.Hero.learnMore = "احصل على تدقيق مجاني لموقعك";
ar.HomePage.Hero.contactUs = "ناقش مشروعك معنا";

ar.HomePage.experienceTitle = "حلول رقمية مصممة للسوق الخليجي";
ar.HomePage.experienceSubtitle = "نحن نفهم كيف يبحث ويشتري العميل العماني.";
ar.HomePage.experienceParagraph1 = "انسَ المصطلحات المعقدة. نحن نعلم أن الأعمال في عُمان تعتمد على الواتساب، والاستكشاف عبر إنستغرام، والتجارب ثنائية اللغة الخالية من العيوب. نحن نتتبع بدقة ما يبحث عنه العملاء في مسقط ونبني منصات تحول الزوار إلى عملاء فعليين ومبيعات.";
ar.HomePage.experienceSubheading = "نهجنا المحلي";
ar.HomePage.experienceParagraph2 = "من دمج بوابة الدفع (ثواني) للتجارة الإلكترونية المحلية إلى ضمان وضوح السجل التجاري والمتطلبات البلدية، نحن نهتم بالتفاصيل التي تهمك. سواء كنت بحاجة إلى واجهة عربية جذابة أو تحسين محركات البحث المحلية (SEO)، فإن استراتيجياتنا مبنية للواقع العماني.";
ar.HomePage.experienceParagraph3 = "نستثمر الوقت في فهم أهداف عملك والمواسم الشرائية - مثل شهر رمضان والعيد الوطني - لإنشاء حملات تزيد من عائد الاستثمار في الأوقات الأكثر أهمية.";


// === PHASE 2: Testimonials ===

en.HomePage.Testimonials.t1 = {
  "quote": "Gazelle understood exactly what we needed. Integrating our WhatsApp Business directly into the site made booking appointments for our clinic seamless. Our local foot traffic has doubled!",
  "name": "Dr. Fatma Al-Harthi",
  "company": "Founder, Nabta Health Center"
};
en.HomePage.Testimonials.t2 = {
  "quote": "They didn't just give us a generic template. They built a flawless Arabic and English e-commerce site with Thawani payment integration. It feels authentic to our brand and our customers love it.",
  "name": "Mohammed Al-Busaidi",
  "company": "CEO, Omani Heritage Boutique"
};
en.HomePage.Testimonials.t3 = {
  "quote": "Before Gazelle, we were invisible on Google Maps. Now, when contractors in Muscat search for construction supplies, we rank #1. Their local SEO knowledge is exactly what Oman businesses need.",
  "name": "Khalid Al-Amri",
  "company": "Director, Apex Construction LLC"
};

ar.HomePage.Testimonials.t1 = {
  "quote": "لقد فهم فريق جازيل ما نحتاجه بالضبط. كان دمج واتساب للأعمال مباشرة في الموقع خطوة ممتازة لتسهيل حجز المواعيد في عيادتنا. لقد تضاعف عدد الزوار الفعليين!",
  "name": "د. فاطمة الحارثية",
  "company": "مؤسسة مركز نبتة الطبي"
};
ar.HomePage.Testimonials.t2 = {
  "quote": "لم يقدموا لنا مجرد قالب جاهز، بل قاموا ببناء موقع تجارة إلكترونية متكامل باللغتين العربية والإنجليزية مع دمج بوابة دفع ثواني. الموقع يعكس هويتنا العمانية وعملاؤنا أحبوه جداً.",
  "name": "محمد البوسعيدي",
  "company": "الرئيس التنفيذي، بوتيك التراث العماني"
};
ar.HomePage.Testimonials.t3 = {
  "quote": "قبل التعامل مع جازيل، لم نكن نظهر على خرائط جوجل. الآن، عندما يبحث المقاولون في مسقط عن مواد البناء، نظهر في النتيجة الأولى. خبرتهم في الـ SEO المحلي هي بالضبط ما تحتاجه الشركات هنا.",
  "name": "خالد العامري",
  "company": "مدير شركة أبيكس للمقاولات ش.م.م"
};


// === PHASE 3: AboutPage & Process ===

en.AboutPage.subtitle = "Gazelle SPC is Oman's trusted digital partner. We help local businesses transition from traditional methods to highly profitable digital platforms, focusing on what works in the GCC.";
en.AboutPage.approachDescription = "Our personalized approach means we don't apply cookie-cutter solutions. We sit down with you, understand your Omani customer base, and design platforms that integrate local behaviors—from Instagram to WhatsApp to secure local payments.";

ar.AboutPage.subtitle = "جازيل SPC هي شريكك الرقمي الموثوق في عُمان. نحن نساعد الشركات المحلية على الانتقال من الأساليب التقليدية إلى منصات رقمية مربحة، مع التركيز على ما ينجح فعلياً في السوق الخليجي.";
ar.AboutPage.approachDescription = "نهجنا المخصص يعني أننا لا نستخدم حلولاً جاهزة ومكررة. نحن نجلس معك، ونفهم قاعدة عملائك في السوق العماني، ونصمم منصات تدمج السلوكيات المحلية - من إنستغرام إلى الواتساب، وصولاً إلى بوابات الدفع المحلية الآمنة.";

fs.writeFileSync(enPath, JSON.stringify(en, null, 2));
fs.writeFileSync(arPath, JSON.stringify(ar, null, 2));

console.log("Home and About page localized for Oman market.");
