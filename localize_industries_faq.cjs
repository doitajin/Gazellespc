const fs = require('fs');
const path = require('path');

const enPath = path.join(__dirname, 'src/messages/en.json');
const arPath = path.join(__dirname, 'src/messages/ar.json');

let en = JSON.parse(fs.readFileSync(enPath, 'utf8'));
let ar = JSON.parse(fs.readFileSync(arPath, 'utf8'));

// === PHASE 4: FAQ Update ===

en.Faq.q1 = "Will my website be fully bilingual in Arabic and English?";
en.Faq.a1 = "Yes, absolutely. We know that Omani customers search and buy in both languages. We build seamless bilingual platforms to ensure you capture your entire market.";
en.Faq.q2 = "Do you integrate local payment gateways like Thawani?";
en.Faq.a2 = "Yes, we integrate local payment solutions like Thawani to make e-commerce transactions smooth and familiar for your customers in Oman.";
en.Faq.q3 = "Can you integrate WhatsApp Business into my site?";
en.Faq.a3 = "Definitely. Since WhatsApp is the preferred communication channel in Oman, we integrate direct chat and order buttons so your customers can reach you instantly.";
en.Faq.q4 = "Do you understand local regulations like CR and municipality requirements?";
en.Faq.a4 = "Yes, our team is highly experienced with the Omani market. We ensure your website displays necessary credentials like your CR number and complies with local digital commerce regulations.";
en.Faq.q5 = "How fast can you launch my new website?";
en.Faq.a5 = "Most projects launch within 4 to 8 weeks. We understand that time is money, and we work efficiently without compromising on the high-quality digital experience your Omani audience expects.";

ar.Faq.q1 = "هل سيكون موقعي ثنائي اللغة (عربي/إنجليزي) بالكامل؟";
ar.Faq.a1 = "نعم، بالتأكيد. نحن نعلم أن العملاء في عُمان يبحثون ويشترون باللغتين. نبني منصات ثنائية اللغة سلسة لضمان وصولك إلى السوق بأكمله.";
ar.Faq.q2 = "هل تقومون بدمج بوابات الدفع المحلية مثل ثواني؟";
ar.Faq.a2 = "نعم، نقوم بدمج حلول الدفع المحلية مثل ثواني لجعل معاملات التجارة الإلكترونية سهلة ومألوفة لعملائك في عُمان.";
ar.Faq.q3 = "هل يمكنكم ربط واتساب للأعمال بموقعي؟";
ar.Faq.a3 = "بالتأكيد. بما أن واتساب هو قناة التواصل المفضلة في عُمان، نقوم بدمج أزرار الدردشة والطلب المباشر حتى يتمكن عملاؤك من الوصول إليك فوراً.";
ar.Faq.q4 = "هل تفهمون اللوائح المحلية مثل متطلبات السجل التجاري والبلدية؟";
ar.Faq.a4 = "نعم، فريقنا يتمتع بخبرة واسعة في السوق العماني. نضمن عرض بياناتك الأساسية مثل رقم السجل التجاري والتوافق مع لوائح التجارة الرقمية المحلية.";
ar.Faq.q5 = "ما هي المدة اللازمة لإطلاق موقعي الجديد؟";
ar.Faq.a5 = "يتم إطلاق معظم المشاريع خلال 4 إلى 8 أسابيع. نحن ندرك أهمية الوقت، ونعمل بكفاءة دون المساومة على الجودة الرقمية العالية التي يتوقعها جمهورك في عُمان.";


// === PHASE 4: ContactPage Update ===

en.ContactPage.title = "Let's Grow Your Business in Oman";
en.ContactPage.subtitle = "Ready to get more leads, integrate WhatsApp, and dominate local search results? Our team in Muscat is ready to help you build a digital strategy that works in the GCC.";

ar.ContactPage.title = "لنمِّ أعمالك في عُمان معاً";
ar.ContactPage.subtitle = "هل أنت مستعد لجذب المزيد من العملاء، ودمج الواتساب، وتصدر نتائج البحث المحلية؟ فريقنا في مسقط مستعد لمساعدتك في بناء استراتيجية رقمية ناجحة في الخليج.";


// === PHASE 4: Industries (Local Flavor Injection) ===

// Logistics
en.Industries["logistics-digital-marketing-muscat"].longDescription = "We build custom technology solutions for the transportation and logistics sector. Our platforms optimize fleet management and enable real-time tracking, connecting you seamlessly across GCC supply chains and ports like Salalah and Sohar.";
ar.Industries["logistics-digital-marketing-muscat"].longDescription = "نبني حلولًا تكنولوجية مخصصة لقطاع النقل واللوجستيات. تعمل منصاتنا على تحسين إدارة الأسطول وتمكين التتبع في الوقت الفعلي، مما يربطك بسلاسة عبر سلاسل التوريد الخليجية وموانئ مثل صلالة وصحار.";

// Real Estate
en.Industries["real-estate-digital-marketing-muscat"].longDescription = "We transform real estate marketing with high-performance property portals and virtual tours. Whether you're selling ITC properties like Al Mouj or local rentals, our solutions accelerate sales and streamline property management.";
ar.Industries["real-estate-digital-marketing-muscat"].longDescription = "نحول التسويق العقاري من خلال بوابات عقارية عالية الأداء وجولات افتراضية. سواء كنت تبيع عقارات في المجمعات السياحية المتكاملة مثل الموج أو إيجارات محلية، فإن حلولنا تسرع المبيعات وتبسط إدارة العقارات.";

// Tourism
en.Industries["tourism-digital-marketing-muscat"].longDescription = "We develop comprehensive digital platforms for the Omani tourism industry. From robust booking engines to immersive guides for the Khareef season or Jabal Akhdar, we enhance guest experiences and streamline operations.";
ar.Industries["tourism-digital-marketing-muscat"].longDescription = "نطور منصات رقمية شاملة لصناعة السياحة العمانية. من محركات الحجز القوية إلى الأدلة الغامرة لموسم الخريف أو الجبل الأخضر، نعزز تجارب الضيوف ونبسط العمليات.";

// Manufacturing
en.Industries["manufacturing-digital-marketing-muscat"].longDescription = "We help manufacturers in industrial estates like Rusayl and Sohar embrace Industry 4.0. Our solutions streamline supply chains, integrate predictive maintenance, and automate quality control to significantly reduce downtime.";
ar.Industries["manufacturing-digital-marketing-muscat"].longDescription = "نساعد المصنعين في المناطق الصناعية مثل الرسيل وصحار على تبني الثورة الصناعية الرابعة. تعمل حلولنا على تبسيط سلاسل التوريد ودمج الصيانة التنبؤية لتقليل وقت التوقف عن العمل.";


fs.writeFileSync(enPath, JSON.stringify(en, null, 2));
fs.writeFileSync(arPath, JSON.stringify(ar, null, 2));

console.log("FAQ, Contact, and Industries localized for Oman market.");
