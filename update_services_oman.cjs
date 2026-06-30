const fs = require('fs');
const path = require('path');

const enPath = path.join(__dirname, 'src/messages/en.json');
const arPath = path.join(__dirname, 'src/messages/ar.json');

let en = JSON.parse(fs.readFileSync(enPath, 'utf8'));
let ar = JSON.parse(fs.readFileSync(arPath, 'utf8'));

const s = en.Services;
const sa = ar.Services;

// Helper to update whyUs safely
function updateWhyUs(obj, arObj, titleEn, descEn, titleAr, descAr) {
  if (obj && obj.whyUs && obj.whyUs.w1) {
    obj.whyUs.w1.title = titleEn;
    obj.whyUs.w1.description = descEn;
  }
  if (arObj && arObj.whyUs && arObj.whyUs.w1) {
    arObj.whyUs.w1.title = titleAr;
    arObj.whyUs.w1.description = descAr;
  }
}

// 1. Web Design
if (s['website-design-muscat']) {
  s['website-design-muscat'].shortDescription = "Websites that load fast and drive local Omani sales.";
  s['website-design-muscat'].longDescription = "We build fast, responsive, and bilingual websites that rank highly on Google Oman and integrate seamlessly with WhatsApp to turn your visitors into customers.";
  updateWhyUs(s['website-design-muscat'], sa['website-design-muscat'], 
    "Local Market Focus", "We understand how Omani consumers browse. Our designs prioritize mobile speed, bilingual clarity, and seamless WhatsApp ordering flows.",
    "التركيز على السوق المحلي", "نحن نفهم كيف يتصفح المستهلك العماني. تصميماتنا تعطي الأولوية لسرعة التصفح عبر الجوال، ووضوح المحتوى ثنائي اللغة، وسهولة الطلب عبر الواتساب."
  );
  
  sa['website-design-muscat'].shortDescription = "مواقع إلكترونية سريعة التحميل لزيادة المبيعات المحلية في عُمان.";
  sa['website-design-muscat'].longDescription = "نبني مواقع إلكترونية سريعة، متجاوبة وثنائية اللغة تتصدر نتائج بحث جوجل في عُمان، وتتكامل بسلاسة مع واتساب لتحويل زوارك إلى عملاء.";
}

// 2. Branding
if (s['branding-agency-muscat']) {
  s['branding-agency-muscat'].shortDescription = "Build trust with a brand identity tailored for the GCC.";
  s['branding-agency-muscat'].longDescription = "From your logo to your corporate guidelines, we craft brand identities that resonate with local Omani culture while maintaining modern, international appeal.";
  updateWhyUs(s['branding-agency-muscat'], sa['branding-agency-muscat'], 
    "Cultural Resonance", "We don't use generic templates. We design brands that align with Omani heritage and contemporary GCC aesthetics to build immediate local trust.",
    "الرنين الثقافي", "نحن لا نستخدم قوالب جاهزة. نصمم علامات تجارية تتماشى مع التراث العماني والجماليات الخليجية المعاصرة لبناء ثقة محلية فورية."
  );

  sa['branding-agency-muscat'].shortDescription = "ابنِ الثقة من خلال هوية تجارية مصممة للسوق الخليجي.";
  sa['branding-agency-muscat'].longDescription = "من الشعار إلى الإرشادات المؤسسية، نصمم هويات تجارية تتردد صداها مع الثقافة العمانية المحلية مع الحفاظ على الجاذبية العصرية العالمية.";
}

// 3. Digital Marketing
if (s['digital-marketing-agency-muscat']) {
  s['digital-marketing-agency-muscat'].shortDescription = "Drive targeted leads and sales in the Muscat market.";
  s['digital-marketing-agency-muscat'].longDescription = "Our digital marketing strategies are built for the Omani reality. We optimize for local search, manage peak seasonal campaigns, and integrate WhatsApp to maximize your ROI.";
  updateWhyUs(s['digital-marketing-agency-muscat'], sa['digital-marketing-agency-muscat'], 
    "Local Campaigns & Timings", "We align our strategies with local purchasing behaviors, optimizing your ad spend around Friday-Saturday weekends and major events like Ramadan and National Day.",
    "الحملات والمواقيت المحلية", "نوائم استراتيجياتنا مع سلوكيات الشراء المحلية، ونحسن إنفاقك الإعلاني حول عطلات نهاية الأسبوع (الجمعة والسبت) والأحداث الكبرى مثل رمضان والعيد الوطني."
  );

  sa['digital-marketing-agency-muscat'].shortDescription = "زيادة العملاء المحتملين والمبيعات المستهدفة في سوق مسقط.";
  sa['digital-marketing-agency-muscat'].longDescription = "استراتيجياتنا للتسويق الرقمي مبنية للواقع العماني. نقوم بتحسين البحث المحلي، وإدارة حملات المواسم القصوى، ودمج الواتساب لتعظيم عائد الاستثمار.";
}

// 4. Social Media
if (s['social-media-management-muscat']) {
  s['social-media-management-muscat'].shortDescription = "Engage your Omani audience on Instagram and WhatsApp.";
  s['social-media-management-muscat'].longDescription = "We manage your social presence where it matters most. From Instagram discovery for retail to WhatsApp Business integration for customer service, we turn likes into leads.";
  updateWhyUs(s['social-media-management-muscat'], sa['social-media-management-muscat'], 
    "Platform Focus", "We focus on the platforms Omani consumers actually use, creating authentic bilingual content that drives engagement and direct WhatsApp inquiries.",
    "التركيز على المنصات الأساسية", "نركز على المنصات التي يستخدمها المستهلكون العمانيون بالفعل، وننشئ محتوى ثنائي اللغة أصيلاً يعزز التفاعل واستفسارات الواتساب المباشرة."
  );

  sa['social-media-management-muscat'].shortDescription = "تفاعل مع جمهورك العماني على إنستغرام وواتساب.";
  sa['social-media-management-muscat'].longDescription = "ندير حضورك الاجتماعي حيثما كان ذلك مهماً. من استكشاف إنستغرام لتجارة التجزئة إلى دمج واتساب للأعمال لخدمة العملاء، نحول الإعجابات إلى عملاء محتملين.";
}

// 5. E-commerce (Doesn't have whyUs, so we update keyFeatures instead)
if (s['ecommerce-development-muscat']) {
  s['ecommerce-development-muscat'].shortDescription = "Launch a high-converting online store in Oman.";
  s['ecommerce-development-muscat'].longDescription = "We build robust e-commerce platforms with Thawani payment integration, OmanNet compliance, and seamless WhatsApp order processing tailored for local retail.";
  
  if (s['ecommerce-development-muscat'].keyFeatures && s['ecommerce-development-muscat'].keyFeatures.f2) {
    s['ecommerce-development-muscat'].keyFeatures.f2 = "Secure Local Transactions (Thawani, OmanNet)";
    sa['ecommerce-development-muscat'].keyFeatures.f2 = "معاملات محلية آمنة (ثواني، عُمان نت)";
  }

  sa['ecommerce-development-muscat'].shortDescription = "أطلق متجراً إلكترونياً عالي التحويل في عُمان.";
  sa['ecommerce-development-muscat'].longDescription = "نبني منصات تجارة إلكترونية قوية مع دمج بوابة الدفع (ثواني)، والامتثال لمعايير (عُمان نت)، ومعالجة طلبات الواتساب السلسة المصممة لقطاع التجزئة المحلي.";
}

// 6. AI Solutions
if (s['ai-solutions-muscat']) {
  s['ai-solutions-muscat'].shortDescription = "Secure, compliant AI solutions for GCC enterprises.";
  s['ai-solutions-muscat'].longDescription = "Automate your operations with intelligent AI tools built for the Gulf. We ensure all data processing complies with local data sovereignty requirements and ethical frameworks.";
  updateWhyUs(s['ai-solutions-muscat'], sa['ai-solutions-muscat'], 
    "Data Sovereignty & Ethics", "Our AI solutions are designed with Oman's data sovereignty and ethical AI frameworks in mind, keeping your enterprise data secure and compliant.",
    "سيادة البيانات والأخلاقيات", "تم تصميم حلول الذكاء الاصطناعي لدينا مع مراعاة سيادة البيانات في عُمان وأطر الذكاء الاصطناعي الأخلاقية، مما يحافظ على أمان بيانات مؤسستك وامتثالها."
  );

  sa['ai-solutions-muscat'].shortDescription = "حلول ذكاء اصطناعي آمنة ومتوافقة للشركات الخليجية.";
  sa['ai-solutions-muscat'].longDescription = "أتمت عملياتك بأدوات ذكاء اصطناعي ذكية مبنية للسوق الخليجي. نضمن أن جميع عمليات معالجة البيانات تتوافق مع متطلبات سيادة البيانات المحلية والأطر الأخلاقية.";
}

// 7. Cybersecurity
if (s['cybersecurity-muscat']) {
  s['cybersecurity-muscat'].shortDescription = "Protect your business data and ensure PDPL compliance.";
  s['cybersecurity-muscat'].longDescription = "We safeguard your digital assets against evolving threats while ensuring full compliance with Oman's Personal Data Protection Law (PDPL) enforced by the MTCIT.";
  updateWhyUs(s['cybersecurity-muscat'], sa['cybersecurity-muscat'], 
    "PDPL Compliance Focus", "We specialize in aligning your IT infrastructure with Oman's Personal Data Protection Law (PDPL), mitigating regulatory risks for your business.",
    "التركيز على الامتثال لـ PDPL", "نحن متخصصون في مواءمة بنيتك التحتية لتكنولوجيا المعلومات مع قانون حماية البيانات الشخصية العماني (PDPL)، لتقليل المخاطر التنظيمية لعملك."
  );

  sa['cybersecurity-muscat'].shortDescription = "احمِ بيانات عملك واضمن الامتثال لقانون حماية البيانات الشخصية.";
  sa['cybersecurity-muscat'].longDescription = "نحمي أصولك الرقمية ضد التهديدات المتطورة مع ضمان الامتثال الكامل لقانون حماية البيانات الشخصية (PDPL) العماني الصادر عن وزارة النقل والاتصالات وتقنية المعلومات.";
}

// 8. ERP Solutions
if (s['erp-solutions-muscat']) {
  s['erp-solutions-muscat'].shortDescription = "Streamline your operations with localized ERPNext.";
  s['erp-solutions-muscat'].longDescription = "Manage your entire business from one platform. We deploy localized ERPNext solutions with built-in HR, accounting, and helpdesk modules tailored for Omani businesses.";
  
  if (s['erp-solutions-muscat'].platformDescription) {
    s['erp-solutions-muscat'].platformDescription = "Unlike generic global software resellers, our ERPNext deployments are proven in the GCC. We have successfully launched live, comprehensive ERP systems for Muscat-based clients, including localized telephony and helpdesk integrations hosted securely in the region.";
    sa['erp-solutions-muscat'].platformDescription = "على عكس موزعي البرامج العالمية التقليدية، أثبتت تطبيقات ERPNext لدينا نجاحها في دول مجلس التعاون الخليجي. لقد أطلقنا بنجاح أنظمة تخطيط موارد المؤسسات الشاملة للعملاء في مسقط، بما في ذلك التكامل مع الأنظمة الهاتفية ومكاتب المساعدة المستضافة بشكل آمن في المنطقة.";
  }

  sa['erp-solutions-muscat'].shortDescription = "بسّط عملياتك مع نظام ERPNext المخصص محلياً.";
  sa['erp-solutions-muscat'].longDescription = "أدر عملك بالكامل من منصة واحدة. نحن ننشر حلول ERPNext المخصصة مع وحدات مدمجة للموارد البشرية والمحاسبة ومكتب المساعدة المصممة للشركات العمانية.";
}

// 9. WordPress Dev
if (s['wordpress-development-muscat']) {
  s['wordpress-development-muscat'].shortDescription = "Custom WordPress sites built for the Oman market.";
  s['wordpress-development-muscat'].longDescription = "We create highly scalable and secure WordPress websites tailored for Omani businesses, ensuring complete bilingual support and fast loading times.";
  
  sa['wordpress-development-muscat'].shortDescription = "مواقع ووردبريس مخصصة مبنية للسوق العماني.";
  sa['wordpress-development-muscat'].longDescription = "ننشئ مواقع ووردبريس آمنة وقابلة للتطوير مخصصة للشركات العمانية، مما يضمن دعماً كاملاً ثنائي اللغة وأوقات تحميل سريعة.";
}

// 10. WordPress Optimization
if (s['wordpress-optimization-muscat']) {
  s['wordpress-optimization-muscat'].shortDescription = "Lightning-Fast Performance for Omani Audiences.";
  s['wordpress-optimization-muscat'].longDescription = "We optimize your WordPress website for peak performance across Oman's mobile networks, ensuring your site loads instantly and retains local visitors.";
  
  sa['wordpress-optimization-muscat'].shortDescription = "أداء فائق السرعة للجمهور العماني.";
  sa['wordpress-optimization-muscat'].longDescription = "نقوم بتحسين موقع ووردبريس الخاص بك لتحقيق أعلى أداء عبر شبكات الهاتف المحمول في عُمان، مما يضمن تحميل موقعك فوراً والاحتفاظ بالزوار المحليين.";
}

// 11. Website Speed Optimization
if (s['website-speed-optimization-muscat']) {
  s['website-speed-optimization-muscat'].shortDescription = "Accelerate your website for better local SEO.";
  s['website-speed-optimization-muscat'].longDescription = "Don't lose customers to slow load times. We optimize your website's speed to improve user experience and boost your Google rankings in Muscat.";
  
  sa['website-speed-optimization-muscat'].shortDescription = "سرّع موقعك لتحسين محركات البحث المحلية (SEO).";
  sa['website-speed-optimization-muscat'].longDescription = "لا تخسر عملاءك بسبب بطء التحميل. نقوم بتحسين سرعة موقعك لتعزيز تجربة المستخدم ورفع تصنيفك على جوجل في مسقط.";
}

// 12. Mobile App Development
if (s['mobile-app-development-muscat']) {
  s['mobile-app-development-muscat'].shortDescription = "Native and cross-platform apps for GCC users.";
  s['mobile-app-development-muscat'].longDescription = "We design and develop mobile applications that resonate with users in Oman and the GCC, focusing on intuitive bilingual interfaces and secure local integrations.";
  
  sa['mobile-app-development-muscat'].shortDescription = "تطبيقات أصلية ومتعددة المنصات للمستخدمين في الخليج.";
  sa['mobile-app-development-muscat'].longDescription = "نصمم ونطور تطبيقات جوال تلاقي صدى لدى المستخدمين في عُمان ودول مجلس التعاون الخليجي، مع التركيز على الواجهات البديهية ثنائية اللغة وعمليات الدمج المحلية الآمنة.";
}

fs.writeFileSync(enPath, JSON.stringify(en, null, 2));
fs.writeFileSync(arPath, JSON.stringify(ar, null, 2));

console.log("Services localized safely for Oman market.");
