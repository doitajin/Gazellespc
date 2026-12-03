import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const root = path.resolve(__dirname, '..');
const oldMiningKey = 'energy-digital-marketing-muscat';
const newMiningKey = 'mining-and-minerals-digital-solutions-oman';

function required(value, label) {
  if (!value || typeof value !== 'object') throw new Error(`Missing ${label}`);
  return value;
}

function renameKey(object, oldKey, newKey) {
  if (!Object.prototype.hasOwnProperty.call(object, oldKey)) throw new Error(`Missing key ${oldKey}`);
  if (Object.prototype.hasOwnProperty.call(object, newKey)) throw new Error(`Key already exists: ${newKey}`);
  const entries = Object.entries(object).map(([key, value]) => [key === oldKey ? newKey : key, value]);
  for (const key of Object.keys(object)) delete object[key];
  for (const [key, value] of entries) object[key] = value;
}

const marketingCopy = {
  en: {
    shortDescription: 'Digital marketing scope for businesses serving customers in Oman, with channels and target locations agreed before launch.',
    longDescription: 'We plan search, paid media, social and content around the audiences, locations and languages you name. Before launch, we agree which channels, budget, account access and enquiry measures are in scope. Campaigns can focus on Muscat or include other locations you specify.',
    seo: {
      title: 'Digital Marketing Agency in Oman | Search, Ads and Social',
      description: 'Digital marketing in Oman with search, paid-media, social and content scope agreed around your audience, target locations and campaign goals.',
      keywords: 'digital marketing Oman, SEO Oman, paid media Oman, social media marketing Oman',
    },
    customerProblem: {
      title: 'Activity and enquiries are hard to connect',
      description: 'You may be paying for clicks or publishing regularly without a clear way to connect that activity to enquiries. We start by reviewing your audience, current channels, target locations and how enquiries are captured. WhatsApp is included only when it fits the customer journey and setup.',
    },
    solution: {
      title: 'Campaign scope set around your audience',
      description: 'We agree the target locations, audience, channels, language, budget and tracking before launch. Search, paid media, social and content are included only where they fit the brief and the required account access is available.',
    },
    faq: {
      title: 'Digital Marketing FAQ',
      subtitle: 'Questions about campaign scope, budgets and measurement in Oman.',
      q1: { question: 'How is a digital marketing budget scoped?', answer: 'Cost depends on the selected channels, work required and media budget. A proposal should show campaign management separately from advertising spend.' },
      q2: { question: 'Can you manage Google Ads?', answer: 'If Google Ads is in scope, we confirm account access, target locations, budget, conversion tracking and reporting before launch.' },
      q3: { question: 'Can social media work be included?', answer: 'It can be included when the platforms, post formats, language, approvals and publishing responsibilities are defined in the brief.' },
      q4: { question: 'How will campaign activity be measured?', answer: 'We agree measures before launch, such as forms, calls or WhatsApp requests. Available reporting depends on platform access and the tracking setup.' },
    },
  },
  ar: {
    shortDescription: 'تخطيط تسويقي للأنشطة التي تستهدف عملاء في عُمان، مع الاتفاق مسبقاً على القنوات والمناطق المشمولة.',
    longDescription: 'نخطط للظهور في البحث والإعلانات المدفوعة ووسائل التواصل والمحتوى وفق الجمهور والمناطق واللغات التي تحددها. قبل الإطلاق، نتفق على القنوات والميزانية والصلاحيات وطريقة تسجيل الاستفسارات ضمن نطاق العمل. ويمكن حصر الاستهداف في مسقط أو تحديد مناطق أخرى بحسب طلبك.',
    seo: {
      title: 'وكالة تسويق رقمي في عُمان | البحث والإعلانات والتواصل',
      description: 'خدمات تسويق رقمي في عُمان، مع تحديد قنوات البحث والإعلانات المدفوعة والتواصل والمحتوى وفق الجمهور والمناطق وأهداف الحملة.',
      keywords: 'تسويق رقمي عُمان، تحسين محركات البحث عُمان، إعلانات مدفوعة عُمان، تسويق وسائل التواصل عُمان',
    },
    customerProblem: {
      title: 'يصعب ربط النشاط التسويقي بالاستفسارات',
      description: 'قد تنفق على الإعلانات أو تنشر المحتوى بانتظام من دون طريقة واضحة لربط ذلك باستفسارات العملاء. نراجع الجمهور والقنوات الحالية والمناطق المستهدفة وطريقة تسجيل الاستفسارات. ونضيف واتساب عندما يناسب رحلة العميل والإعداد المتاح.',
    },
    solution: {
      title: 'نطاق حملة يراعي جمهورك',
      description: 'نتفق على المناطق والجمهور والقنوات واللغة والميزانية وآلية التتبع قبل الإطلاق. ونحدد خدمات البحث والإعلانات المدفوعة والتواصل والمحتوى بحسب متطلبات المشروع والصلاحيات المتاحة للحسابات.',
    },
    faq: {
      title: 'أسئلة التسويق الرقمي',
      subtitle: 'أسئلة حول نطاق الحملات والميزانية وقياس النشاط في عُمان.',
      q1: { question: 'كيف تُحدد ميزانية التسويق الرقمي؟', answer: 'تعتمد التكلفة على القنوات المختارة والعمل المطلوب وميزانية الإعلانات. يوضح العرض تكلفة إدارة الحملة منفصلة عن الإنفاق الإعلاني.' },
      q2: { question: 'هل يمكنكم إدارة إعلانات Google؟', answer: 'إذا شملت الخطة إعلانات Google، نتحقق من صلاحية الحساب والمناطق والميزانية وتتبع التحويلات والتقارير قبل الإطلاق.' },
      q3: { question: 'هل يمكن إدراج إدارة وسائل التواصل؟', answer: 'يمكن إدراجها بعد تحديد المنصات وصيغ المنشورات واللغة وآلية الاعتماد ومسؤولية النشر ضمن موجز المشروع.' },
      q4: { question: 'كيف سيُقاس نشاط الحملة؟', answer: 'نتفق على المؤشرات قبل الإطلاق، مثل النماذج أو المكالمات أو طلبات واتساب. وتعتمد التقارير المتاحة على صلاحيات المنصات وإعداد التتبع.' },
    },
  },
};

const webDesignCopy = {
  en: {
    shortDescription: 'Website design and development for businesses serving Oman, with scope set around pages, content, features and integrations.',
    longDescription: 'We plan and build business websites around an agreed scope: page structure, visual design, development and launch checks. Projects can cover corporate sites, landing pages, content-managed sites or ecommerce. Arabic and English versions, forms, payment providers and third-party connections are included only when they are defined and supported for the project.',
    seo: {
      title: 'Web Design and Development in Oman | Gazelle SPC',
      description: 'Website design and development in Oman. Project scope can include responsive business pages, Arabic and English content, ecommerce or integrations when confirmed.',
      keywords: 'web design Oman, website development Oman, bilingual website Oman, ecommerce website Oman',
    },
    solution: {
      title: 'Website scope shaped around your business',
      description: 'We agree the page structure, content, design and development with your team. Arabic and English versions, forms, ecommerce and third-party connections are included only where defined and supported.',
    },
    coreServices: {
      title: 'Website work we can scope',
      s1: { title: 'Business website structure', description: 'Agree page hierarchy, service information, contact routes and content ownership before development.' },
      s2: { title: 'Responsive website design', description: 'Plan layouts for phone and desktop use. Performance depends on the site, hosting and external services.' },
      s3: { title: 'Arabic and English pages', description: 'Selected pages can be structured for both languages. Translation, review and update responsibilities are agreed in scope.' },
      s4: { title: 'Ecommerce and integrations', description: 'Product catalogues, checkout and provider connections depend on the selected systems, access and project requirements.' },
    },
    faq: {
      title: 'Website Design FAQ',
      subtitle: 'Questions about website scope and delivery in Oman.',
      q1: { question: 'How is a website schedule estimated?', answer: 'We set a schedule after the page list, features, access and content responsibilities are clear. The timing depends on the agreed scope and review process.' },
      q2: { question: 'Can a website include Arabic and English?', answer: 'Yes, when required. The pages, translation and review responsibilities, and right-to-left checks are agreed before development.' },
      q3: { question: 'Can you redesign an existing website?', answer: 'Yes. We first review the current pages, access and URLs or content you need to keep, then define the redesign and migration scope.' },
      q4: { question: 'How do you check mobile layouts?', answer: 'We agree the target devices and review responsive layouts at phone and desktop sizes. Loading behavior also depends on assets, hosting and third-party tools.' },
    },
  },
  ar: {
    shortDescription: 'تصميم وتطوير مواقع للأنشطة التي تخدم السوق العُماني، مع تحديد الصفحات والمحتوى والميزات والتكاملات المطلوبة.',
    longDescription: 'نخطط للموقع ونطوره وفق نطاق متفق عليه يشمل بنية الصفحات والتصميم والتطوير وفحوصات الإطلاق. قد يشمل المشروع موقعاً تعريفياً أو صفحات حملات أو إدارة محتوى أو تجارة إلكترونية. ولا تُدرج النسخ العربية والإنجليزية أو النماذج أو مزودو الدفع أو التكاملات إلا بعد تحديدها والتأكد من دعمها للمشروع.',
    seo: {
      title: 'تصميم وتطوير مواقع في عُمان | جازيل SPC',
      description: 'تصميم وتطوير مواقع في عُمان. قد يشمل نطاق المشروع صفحات متجاوبة ومحتوى بالعربية والإنجليزية أو التجارة الإلكترونية والتكاملات بعد التحقق منها.',
      keywords: 'تصميم مواقع عُمان، تطوير مواقع عُمان، موقع ثنائي اللغة عُمان، متجر إلكتروني عُمان',
    },
    solution: {
      title: 'نطاق الموقع وفق احتياجات نشاطك',
      description: 'نتفق مع فريقك على بنية الصفحات والمحتوى والتصميم والتطوير. وتُدرج اللغتان والنماذج والتجارة الإلكترونية والتكاملات الخارجية عند تحديدها والتحقق من دعمها.',
    },
    coreServices: {
      title: 'أعمال المواقع التي يمكن تحديد نطاقها',
      s1: { title: 'بنية موقع الأعمال', description: 'تحديد ترتيب الصفحات ومعلومات الخدمات وطرق التواصل ومسؤولية المحتوى قبل التطوير.' },
      s2: { title: 'تصميم متجاوب', description: 'تخطيط الواجهات للهاتف والحاسوب. ويعتمد الأداء على الموقع والاستضافة والخدمات الخارجية.' },
      s3: { title: 'صفحات بالعربية والإنجليزية', description: 'يمكن إعداد الصفحات المحددة باللغتين. ويُتفق على الترجمة والمراجعة ومسؤولية التحديث ضمن النطاق.' },
      s4: { title: 'التجارة الإلكترونية والتكاملات', description: 'تعتمد كتالوجات المنتجات والدفع وربط المزودين على الأنظمة المختارة والصلاحيات ومتطلبات المشروع.' },
    },
    faq: {
      title: 'أسئلة تصميم المواقع',
      subtitle: 'أسئلة حول نطاق الموقع وتسليمه في عُمان.',
      q1: { question: 'كيف يُحدد الجدول الزمني للموقع؟', answer: 'نحدد الجدول بعد وضوح الصفحات والميزات والصلاحيات ومسؤولية المحتوى. وتعتمد المدة على النطاق المتفق عليه وآلية المراجعة.' },
      q2: { question: 'هل يمكن أن يتضمن الموقع العربية والإنجليزية؟', answer: 'نعم عند الحاجة. نتفق قبل التطوير على الصفحات والترجمة والمراجعة وفحوصات اتجاه الكتابة من اليمين إلى اليسار.' },
      q3: { question: 'هل يمكن إعادة تصميم موقع قائم؟', answer: 'نعم. نراجع أولاً الصفحات الحالية والصلاحيات والروابط أو المحتوى المطلوب الاحتفاظ به، ثم نحدد نطاق إعادة التصميم والنقل.' },
      q4: { question: 'كيف تراجعون عرض الموقع على الهاتف؟', answer: 'نتفق على الأجهزة المستهدفة ونراجع الواجهات المتجاوبة على أحجام الهاتف والحاسوب. ويتأثر التحميل أيضاً بالملفات والاستضافة والأدوات الخارجية.' },
    },
  },
};

const wordpressCopy = {
  en: {
    shortDescription: 'WordPress-specific performance work for the theme, plugins, database and hosting a site uses.',
    longDescription: 'We inspect the WordPress installation, active theme and plugins, database, media handling and hosting. The review defines changes that fit the site and its access constraints. We re-test the agreed pages after those changes. Results vary with the site, device, network and third-party services.',
    seo: {
      title: 'WordPress Performance Review in Muscat, Oman | Gazelle SPC',
      description: 'WordPress performance review in Muscat, Oman. Scope may include theme and plugin review, database, media handling and caching based on the site setup.',
      keywords: 'WordPress performance Oman, WordPress theme review Muscat, WordPress plugin review Oman',
    },
    coreServices: {
      title: 'WordPress-specific review areas',
      s1: { title: 'Theme and plugin review', description: 'Review the active theme and plugins, their versions and dependencies before proposing changes.' },
      s2: { title: 'WordPress media and database', description: 'Check media handling and database activity in the context of the installed site and hosting.' },
      s3: { title: 'WordPress caching and updates', description: 'Review existing caching and update settings before changing them, since compatibility varies by setup.' },
      s4: { title: 'Site environment', description: 'Check the WordPress and PHP versions, hosting limits and external services that affect the pages in scope.' },
    },
    process: {
      title: 'WordPress review and testing',
      subtitle: 'The work is scoped to the installation and pages available for review.',
      step1: { title: 'Review the installation', description: 'Record the WordPress version, theme, plugins, database and hosting details available to the project.' },
      step2: { title: 'Agree the change list', description: 'Prioritize proposed changes and note the access or provider dependencies before implementation.' },
      step3: { title: 'Apply scoped changes', description: 'Make only the changes agreed for the WordPress setup and pages in scope.' },
      step4: { title: 'Check site behavior', description: 'Review the agreed pages and key functions after changes. The test scope depends on the access provided.' },
      step5: { title: 'Compare the same pages', description: 'Repeat the agreed checks and record the conditions and remaining constraints.' },
      step6: { title: 'Separate ongoing work', description: 'Updates, monitoring and maintenance are separate unless the project scope includes them.' },
    },
    faq: {
      title: 'WordPress Performance FAQ',
      subtitle: 'Questions about WordPress-specific review and remediation.',
      q1: { question: 'What do you review on a WordPress site?', answer: 'The review can cover the active theme, plugins, database, media handling, caching and hosting, based on the access and pages available.' },
      q2: { question: 'Could changes affect my design or site functions?', answer: 'They could. We identify likely dependencies and agree the changes and checks before implementation; the exact test scope depends on site access.' },
      q3: { question: 'Can WooCommerce be included?', answer: 'WooCommerce pages can be included after checkout and plugin dependencies are reviewed. The affected pages and test criteria are agreed in scope.' },
      q4: { question: 'Are updates and monitoring included?', answer: 'Ongoing updates and monitoring are not part of a performance review unless they are listed in the project scope.' },
    },
  },
  ar: {
    shortDescription: 'تحسين أداء ووردبريس وفق القالب والإضافات وقاعدة البيانات والاستضافة المستخدمة في الموقع.',
    longDescription: 'نراجع تثبيت ووردبريس والقالب والإضافات النشطة وقاعدة البيانات وطريقة التعامل مع الصور والاستضافة. وتحدد المراجعة التغييرات المناسبة للموقع والصلاحيات المتاحة. ثم نعيد فحص الصفحات المتفق عليها بعد التغييرات. وتختلف النتائج بحسب الموقع والجهاز والشبكة والخدمات الخارجية.',
    seo: {
      title: 'مراجعة أداء ووردبريس في مسقط، عُمان | جازيل SPC',
      description: 'مراجعة أداء ووردبريس في مسقط، عُمان. قد يشمل النطاق مراجعة القالب والإضافات وقاعدة البيانات والوسائط والتخزين المؤقت وفق إعداد الموقع.',
      keywords: 'أداء ووردبريس عُمان، مراجعة قالب ووردبريس مسقط، مراجعة إضافات ووردبريس عُمان',
    },
    coreServices: {
      title: 'مجالات مراجعة ووردبريس',
      s1: { title: 'مراجعة القالب والإضافات', description: 'مراجعة القالب والإضافات النشطة وإصداراتها واعتمادياتها قبل اقتراح أي تغيير.' },
      s2: { title: 'وسائط وقاعدة بيانات ووردبريس', description: 'فحص طريقة التعامل مع الوسائط ونشاط قاعدة البيانات بحسب إعداد الموقع والاستضافة.' },
      s3: { title: 'التخزين المؤقت والتحديثات', description: 'مراجعة إعدادات التخزين المؤقت والتحديثات قبل تعديلها، لأن التوافق يختلف حسب الموقع.' },
      s4: { title: 'بيئة الموقع', description: 'فحص إصدارات ووردبريس وPHP وحدود الاستضافة والخدمات الخارجية المؤثرة في الصفحات المشمولة.' },
    },
    process: {
      title: 'مراجعة ووردبريس واختباره',
      subtitle: 'يحدد النطاق وفق تثبيت ووردبريس والصفحات المتاحة للمراجعة.',
      step1: { title: 'مراجعة التثبيت', description: 'تسجيل إصدارات ووردبريس والقالب والإضافات وقاعدة البيانات والاستضافة المتاحة للمشروع.' },
      step2: { title: 'الاتفاق على التغييرات', description: 'ترتيب التغييرات المقترحة وتحديد الصلاحيات أو اعتماديات المزود قبل التنفيذ.' },
      step3: { title: 'تنفيذ التغييرات المحددة', description: 'تنفيذ التغييرات المتفق عليها فقط في إعداد ووردبريس والصفحات المشمولة.' },
      step4: { title: 'فحص وظائف الموقع', description: 'مراجعة الصفحات والوظائف المتفق عليها بعد التغيير. ويعتمد الاختبار على الصلاحيات المتاحة.' },
      step5: { title: 'إعادة فحص الصفحات نفسها', description: 'تكرار الفحوصات المتفق عليها وتسجيل ظروف الاختبار والقيود المتبقية.' },
      step6: { title: 'فصل الأعمال المستمرة', description: 'تُدرج التحديثات والمراقبة والصيانة ضمن نطاق منفصل ما لم ينص المشروع عليها.' },
    },
    faq: {
      title: 'أسئلة أداء ووردبريس',
      subtitle: 'أسئلة حول مراجعة ووردبريس والتغييرات المرتبطة به.',
      q1: { question: 'ما الذي تراجعونه في موقع ووردبريس؟', answer: 'قد تشمل المراجعة القالب والإضافات وقاعدة البيانات والوسائط والتخزين المؤقت والاستضافة، وفق الصفحات والصلاحيات المتاحة.' },
      q2: { question: 'هل يمكن أن تؤثر التغييرات في التصميم أو الوظائف؟', answer: 'قد يحدث ذلك. نحدد الاعتماديات المحتملة ونتفق على التغييرات والفحوصات قبل التنفيذ، ويعتمد نطاق الاختبار على صلاحيات الموقع.' },
      q3: { question: 'هل يمكن إدراج صفحات WooCommerce؟', answer: 'يمكن إدراجها بعد مراجعة الدفع واعتماديات الإضافات. ونتفق ضمن النطاق على الصفحات المتأثرة ومعايير الاختبار.' },
      q4: { question: 'هل تشمل الخدمة التحديثات والمراقبة؟', answer: 'لا تشمل مراجعة الأداء التحديثات والمراقبة المستمرة إلا إذا أدرجها المشروع صراحة ضمن نطاقه.' },
    },
  },
};

const speedCopy = {
  en: {
    shortDescription: 'Platform-agnostic performance review and fixes, scoped around measured page bottlenecks and Core Web Vitals.',
    longDescription: 'We assess the selected pages under agreed device and test conditions, review issues such as image delivery, render-blocking assets, scripts and server response, then implement scoped changes and repeat the same checks. Scores vary by page, device, network and third-party dependencies. We do not guarantee a score or sales result.',
    seo: {
      title: 'Website Performance Review in Muscat, Oman | Gazelle SPC',
      description: 'Platform-agnostic website performance review in Muscat, Oman. Scope is based on selected pages, test conditions and verified bottlenecks.',
      keywords: 'website performance Oman, Core Web Vitals review Muscat, page speed diagnostics Oman',
    },
    coreServices: {
      title: 'Platform-agnostic performance review',
      s1: { title: 'Baseline and test conditions', description: 'Agree the URLs, device profile and test conditions, then record the available performance measures.' },
      s2: { title: 'Page assets', description: 'Review image, font, CSS and JavaScript loading where the selected tests show a bottleneck.' },
      s3: { title: 'Server response', description: 'Review server response and hosting dependencies where access and available measurements allow.' },
      s4: { title: 'Caching and delivery', description: 'Check current caching and content-delivery settings before proposing changes.' },
      s5: { title: 'Third-party scripts', description: 'Identify scripts affecting the pages in scope and agree any change with the site owner.' },
      s6: { title: 'Mobile test profile', description: 'Review selected pages under an agreed mobile test profile; actual field results vary by device and network.' },
      s7: { title: 'Core Web Vitals review', description: 'Review available LCP, INP and CLS data for the selected pages without promising a passing score.' },
      s8: { title: 'Repeat the checks', description: 'Run the same tests after approved changes and document the conditions and remaining dependencies.' },
    },
    process: {
      title: 'Performance review process',
      subtitle: 'The comparison uses the same pages and test conditions before and after agreed changes.',
      step1: { title: 'Choose pages and conditions', description: 'Agree which URLs, devices and test conditions are included in the review.' },
      step2: { title: 'Record a baseline', description: 'Capture the available measurements and note network, hosting and third-party dependencies.' },
      step3: { title: 'Prioritize findings', description: 'Separate issues the project can address from items controlled by hosting providers or external services.' },
      step4: { title: 'Apply approved changes', description: 'Implement the changes agreed with the site owner for the pages in scope.' },
      step5: { title: 'Repeat and report', description: 'Re-run the same checks and document results, test conditions and remaining constraints.' },
    },
    faq: {
      title: 'Website Performance FAQ',
      subtitle: 'Questions about performance testing and scope.',
      q1: { question: 'Which performance checks do you run?', answer: 'We agree the pages and test conditions first, then use the measures available for that setup. Results are comparable only when the same conditions are used.' },
      q2: { question: 'Could performance work change how my site behaves?', answer: 'Some changes can affect page behavior. We agree the changes and the functions to check before implementation; test access varies by site.' },
      q3: { question: 'Can you review a store or multilingual website?', answer: 'Yes, when the required pages and flows are accessible for review. Checkout, language variants and third-party tools are included only when specified in scope.' },
      q4: { question: 'Are ongoing monitoring and maintenance included?', answer: 'They are separate from a one-time performance review unless the project scope explicitly includes them.' },
    },
  },
  ar: {
    shortDescription: 'مراجعة أداء للمواقع بمختلف منصاتها، مع تحديد العمل وفق اختناقات الصفحات وبيانات Core Web Vitals المتاحة.',
    longDescription: 'نراجع الصفحات المحددة وفق أجهزة وظروف اختبار متفق عليها، ونفحص تحميل الصور والملفات والبرامج النصية واستجابة الخادم عند ظهورها ضمن الفحص، ثم ننفذ التغييرات المحددة ونعيد الاختبارات نفسها. وتختلف النتائج بحسب الصفحة والجهاز والشبكة والخدمات الخارجية. ولا نضمن نتيجة أو أثراً تجارياً محدداً.',
    seo: {
      title: 'مراجعة أداء المواقع في مسقط، عُمان | جازيل SPC',
      description: 'مراجعة أداء للمواقع بمختلف المنصات في مسقط، عُمان. يحدد النطاق وفق الصفحات وظروف الاختبار والاختناقات التي يتم التحقق منها.',
      keywords: 'أداء المواقع عُمان، مراجعة Core Web Vitals مسقط، تشخيص سرعة الصفحات عُمان',
    },
    coreServices: {
      title: 'مراجعة أداء المواقع بمختلف المنصات',
      s1: { title: 'خط الأساس وظروف الاختبار', description: 'الاتفاق على الروابط ونوع الجهاز وظروف الاختبار ثم تسجيل المؤشرات المتاحة.' },
      s2: { title: 'ملفات الصفحة', description: 'مراجعة تحميل الصور والخطوط وملفات CSS وJavaScript عندما يظهر الفحص وجود اختناق.' },
      s3: { title: 'استجابة الخادم', description: 'مراجعة استجابة الخادم واعتماديات الاستضافة عندما تسمح الصلاحيات والقياسات المتاحة.' },
      s4: { title: 'التخزين المؤقت والتوصيل', description: 'فحص إعدادات التخزين المؤقت وتوصيل المحتوى قبل اقتراح أي تعديل.' },
      s5: { title: 'النصوص الخارجية', description: 'تحديد النصوص المؤثرة في الصفحات المشمولة والاتفاق مع مالك الموقع على أي تغيير.' },
      s6: { title: 'اختبار الهاتف', description: 'مراجعة الصفحات المحددة وفق إعداد اختبار للهاتف يتم الاتفاق عليه. وتختلف النتائج الفعلية حسب الجهاز والشبكة.' },
      s7: { title: 'مراجعة Core Web Vitals', description: 'مراجعة بيانات LCP وINP وCLS المتاحة للصفحات المحددة من دون ضمان اجتياز نتيجة معينة.' },
      s8: { title: 'إعادة الفحوصات', description: 'إعادة الاختبارات نفسها بعد التغييرات المعتمدة وتوثيق الظروف والاعتماديات المتبقية.' },
    },
    process: {
      title: 'خطوات مراجعة الأداء',
      subtitle: 'تتم المقارنة على الصفحات وظروف الاختبار نفسها قبل التغييرات المتفق عليها وبعدها.',
      step1: { title: 'تحديد الصفحات والظروف', description: 'الاتفاق على الروابط والأجهزة وظروف الاختبار المشمولة في المراجعة.' },
      step2: { title: 'تسجيل خط الأساس', description: 'تسجيل القياسات المتاحة وملاحظات الشبكة والاستضافة والخدمات الخارجية.' },
      step3: { title: 'ترتيب النتائج', description: 'فصل المشكلات التي يمكن للمشروع معالجتها عن العناصر التي يتحكم بها مزود الاستضافة أو الخدمات الخارجية.' },
      step4: { title: 'تنفيذ التغييرات المعتمدة', description: 'تنفيذ التغييرات التي يعتمدها مالك الموقع للصفحات المشمولة.' },
      step5: { title: 'إعادة الاختبار والتقرير', description: 'إعادة الفحوصات نفسها وتوثيق النتائج وظروف الاختبار والقيود المتبقية.' },
    },
    faq: {
      title: 'أسئلة أداء المواقع',
      subtitle: 'أسئلة حول فحوصات الأداء ونطاقها.',
      q1: { question: 'ما فحوصات الأداء التي تنفذونها؟', answer: 'نتفق أولاً على الصفحات وظروف الاختبار، ثم نستخدم القياسات المتاحة لهذا الإعداد. ولا تصح المقارنة إلا عند تكرار الظروف نفسها.' },
      q2: { question: 'هل يمكن أن تؤثر تغييرات الأداء في وظائف الموقع؟', answer: 'قد تؤثر بعض التغييرات في سلوك الصفحات. نتفق على التغييرات والوظائف المطلوب فحصها قبل التنفيذ، وتختلف صلاحيات الاختبار حسب الموقع.' },
      q3: { question: 'هل يمكن مراجعة متجر أو موقع متعدد اللغات؟', answer: 'نعم عند إتاحة الصفحات ومسارات الاستخدام المطلوبة للمراجعة. ولا تشمل الخدمة الدفع أو نسخ اللغات أو الأدوات الخارجية إلا إذا حددها النطاق.' },
      q4: { question: 'هل تشمل الخدمة المراقبة والصيانة المستمرة؟', answer: 'تنفصل المراقبة والصيانة عن مراجعة الأداء لمرة واحدة ما لم يدرجها نطاق المشروع صراحة.' },
    },
  },
};

const healthcareCopy = {
  en: {
    shortDescription: 'Healthcare websites and patient information pages, scoped with the clinic’s approved content and selected systems.',
    longDescription: 'We plan clinic pages and enquiry flows around content the care team approves. Before adding forms, booking links or system connections, we confirm what information the site handles, where it goes, who may access it and which providers are involved. Security and legal requirements depend on the actual setup and must be verified for each project.',
    seo: {
      title: 'Healthcare Websites and Digital Projects in Muscat, Oman',
      description: 'Healthcare website content and digital project scope for clinics in Muscat, Oman. Appointment forms and system connections depend on the selected provider and confirmed requirements.',
      keywords: 'healthcare website Muscat, clinic website Oman, patient information website Oman',
    },
    empoweringPatients: {
      title: 'Clinic-approved information and contact routes',
      description: 'A clinic can publish approved service information and direct visitors to its chosen booking or patient system. The website does not replace clinical advice or verify health information.',
    },
    coreFeatures: {
      subtitle: 'Clinic websites need clear service information and contact routes. Forms and system links depend on the provider, data and access in scope.',
      f3: { title: 'Appointment request flow', description: 'Required fields, recipients and data destinations are confirmed with the clinic before a form is implemented.' },
      f4: { title: 'Link to an existing patient service', description: 'A link or connection is included only when the selected provider supports it and the clinic confirms the route.' },
    },
    techSolutions: {
      title: 'Forms and provider connections',
      subtitle: 'Any connection depends on the clinic’s selected providers, access and confirmed requirements.',
      s1: { title: 'Telehealth links', description: 'Link to a clinic-selected service only after the provider and the required data flow are confirmed.' },
      s2: { title: 'Service navigation', description: 'A website can direct visitors to clinic-approved services and contact details. It should not assess symptoms, diagnose conditions or recommend treatment.' },
      s3: { title: 'Patient enquiry forms', description: 'The clinic defines the fields, recipient, storage and access before patient information is collected.' },
      s4: { title: 'Data-flow and provider review', description: 'The clinic and its selected providers define hosting, access and data flow for each form or connection. Required controls must be verified before any compliance claim is made.' },
    },
    whyGazelle: {
      title: 'Project scope for healthcare websites',
      subtitle: 'The clinic approves the information, providers and data handling included in each project.',
      items: [
        { icon: 'LuHeartPulse', title: 'Patient information pages', description: 'Present clinic-approved service information and routes to existing booking or patient systems. Provider connections require separate verification.' },
        { icon: 'LuSmartphone', title: 'Responsive clinic pages', description: 'Scope service details and contact routes for mobile screens. Apps, reminders and telehealth are separate integrations, not assumed features.' },
        { icon: 'LuShield', title: 'Data flow and access', description: 'Map form fields, destinations, providers and access before collecting patient information. The clinic confirms applicable requirements with qualified advisors.' },
        { icon: 'LuUsers', title: 'Clinic workflows', description: 'Appointment and enquiry routing depends on the clinic’s existing system and the selected provider’s capabilities.' },
      ],
    },
    faq: {
      q1: 'How do you scope patient data on a website?',
      a1: 'We identify the form fields, where submissions go, who can access them and which providers process them. The clinic and its providers confirm applicable legal and security requirements. This page makes no blanket compliance promise.',
      q2: 'Can a website connect to our EHR or appointment system?',
      a2: 'Only after checking provider support, interface access, data mapping and permissions. We confirm the specific system and scope before proposing a connection.',
      q3: 'Can the site link to a telehealth or patient service?',
      a3: 'That depends on the clinic’s selected provider and approved configuration. We do not promise an embedded platform or claim that a provider meets a standard without verification.',
      q4: 'Can patient pages be available in Arabic and English?',
      a4: 'We can agree a language scope for selected pages and forms. The clinic team should review translated clinical content, and bilingual delivery is not assumed for every feature.',
    },
  },
  ar: {
    shortDescription: 'مواقع صحية وصفحات معلومات للمرضى، بنطاق يعتمد على المحتوى المعتمد من العيادة وأنظمتها المختارة.',
    longDescription: 'نخطط صفحات العيادة ومسارات الاستفسار وفق المحتوى الذي يعتمده الفريق الطبي. وقبل إضافة النماذج أو روابط الحجز أو ربط الأنظمة، نحدد المعلومات التي يتعامل معها الموقع والجهة التي تستقبلها ومن يمكنه الوصول إليها ومزودي الخدمة المشاركين. وتعتمد المتطلبات الأمنية والقانونية على الإعداد الفعلي ويجب التحقق منها لكل مشروع.',
    seo: {
      title: 'مواقع ومشاريع رقمية للرعاية الصحية في مسقط، عُمان',
      description: 'محتوى مواقع ومشاريع رقمية للعيادات في مسقط، عُمان. وتعتمد نماذج المواعيد وربط الأنظمة على المزود المختار والمتطلبات التي يتم التحقق منها.',
      keywords: 'موقع رعاية صحية مسقط، موقع عيادة عُمان، معلومات المرضى على المواقع عُمان',
    },
    empoweringPatients: {
      title: 'معلومات ومسارات تواصل تعتمدها العيادة',
      description: 'يمكن للعيادة نشر معلومات الخدمات التي تعتمدها وتوجيه الزوار إلى نظام الحجز أو خدمة المرضى التي تختارها. ولا يحل الموقع محل الاستشارة الطبية ولا يتحقق من المعلومات الصحية.',
    },
    coreFeatures: {
      subtitle: 'تحتاج مواقع العيادات إلى معلومات واضحة عن الخدمات وطرق التواصل. وتعتمد النماذج وروابط الأنظمة على المزود والبيانات والصلاحيات ضمن النطاق.',
      f3: { title: 'مسار طلب موعد', description: 'تحدد العيادة الحقول والجهة المستلمة ومكان انتقال البيانات قبل تنفيذ النموذج.' },
      f4: { title: 'رابط إلى خدمة مرضى قائمة', description: 'يضاف الرابط أو الربط عند دعم المزود المختار له وتأكيد العيادة للمسار المطلوب.' },
    },
    techSolutions: {
      title: 'النماذج والربط مع المزودين',
      subtitle: 'يعتمد أي ربط على مزودي الخدمة الذين تختارهم العيادة والصلاحيات والمتطلبات المؤكدة.',
      s1: { title: 'روابط التطبيب عن بعد', description: 'الربط بخدمة تختارها العيادة بعد تأكيد المزود ومسار البيانات المطلوب.' },
      s2: { title: 'التوجيه إلى الخدمات', description: 'يمكن للموقع توجيه الزوار إلى الخدمات وبيانات التواصل التي تعتمدها العيادة. ولا ينبغي له تقييم الأعراض أو تشخيص الحالات أو اقتراح العلاج.' },
      s3: { title: 'نماذج استفسارات المرضى', description: 'تحدد العيادة الحقول والجهة المستلمة والتخزين والصلاحيات قبل جمع معلومات المرضى.' },
      s4: { title: 'مراجعة تدفق البيانات والمزود', description: 'تحدد العيادة ومزودوها الاستضافة والصلاحيات وتدفق البيانات لكل نموذج أو ربط. ويجب التحقق من الضوابط المطلوبة قبل أي ادعاء بالامتثال.' },
    },
    whyGazelle: {
      title: 'نطاق مشاريع المواقع الصحية',
      subtitle: 'تعتمد العيادة المعلومات والمزودين وطريقة التعامل مع البيانات لكل مشروع.',
      items: [
        { icon: 'LuHeartPulse', title: 'صفحات معلومات المرضى', description: 'عرض معلومات الخدمات المعتمدة ومسارات الوصول إلى أنظمة الحجز أو خدمات المرضى القائمة. ويتطلب الربط بالمزود التحقق بشكل منفصل.' },
        { icon: 'LuSmartphone', title: 'صفحات عيادة متجاوبة', description: 'تحديد معلومات الخدمات وطرق التواصل للهاتف. أما التطبيقات والتذكيرات والتطبيب عن بعد فتتطلب تكاملات منفصلة ولا تُفترض ضمن الخدمة.' },
        { icon: 'LuShield', title: 'تدفق البيانات والصلاحيات', description: 'تحديد الحقول والوجهات والمزودين والصلاحيات قبل جمع معلومات المرضى. وتؤكد العيادة المتطلبات ذات الصلة مع مستشاريها المختصين.' },
        { icon: 'LuUsers', title: 'مهام العيادة', description: 'يعتمد توجيه المواعيد والاستفسارات على نظام العيادة الحالي وقدرات المزود المختار.' },
      ],
    },
    faq: {
      q1: 'كيف تحددون نطاق بيانات المرضى على الموقع؟',
      a1: 'نحدد حقول النموذج والجهة التي تستقبل البيانات ومن يمكنه الوصول إليها والمزودين الذين يعالجونها. وتؤكد العيادة ومزودوها المتطلبات القانونية والأمنية ذات الصلة. ولا تقدم هذه الصفحة ضمان امتثال عام.',
      q2: 'هل يمكن ربط الموقع بنظام السجلات أو المواعيد لدينا؟',
      a2: 'بعد التحقق من دعم المزود وواجهة الربط والصلاحيات وطريقة مطابقة البيانات فقط. نؤكد النظام والنطاق المحددين قبل اقتراح الربط.',
      q3: 'هل يمكن ربط الموقع بخدمة تطبيب عن بعد أو خدمة مرضى؟',
      a3: 'يعتمد ذلك على المزود الذي تختاره العيادة والإعداد المعتمد. ولا نعد بمنصة مدمجة أو بامتثال مزود لمعيار معين من دون تحقق.',
      q4: 'هل يمكن توفير صفحات المرضى بالعربية والإنجليزية؟',
      a4: 'يمكن الاتفاق على اللغات للصفحات والنماذج المحددة. وينبغي لفريق العيادة مراجعة المحتوى الطبي المترجم، ولا تُفترض الثنائية اللغوية لكل ميزة.',
    },
  },
};

const realEstateCopy = {
  en: {
    shortDescription: 'Property websites and digital work scoped around the listing data and systems each client already uses.',
    longDescription: 'We scope property pages, filters, enquiry forms and related content around information the client approves. Listing feeds, virtual tours, calculators, alerts and CRM connections depend on the selected providers and access. No Oman MLS or IDX compatibility is assumed.',
    seo: {
      title: 'Real Estate Websites and Digital Marketing in Muscat, Oman',
      description: 'Real estate websites and digital marketing in Muscat, Oman. Scope may include listing pages, filters and enquiry forms; data feeds and third-party connections are confirmed for each provider.',
      keywords: 'real estate website Oman, property website Muscat, property enquiries Oman',
    },
    keyBenefits: {
      b6: { title: 'Review listing data options', description: 'Any reporting view depends on data the client can share from selected systems. No MLS or IDX feed is assumed.' },
    },
    coreFeatures: {
      f2: { title: 'Listing data sources', description: 'Automatic updates depend on a compatible provider API or export and client access. We verify these before promising a feed.' },
    },
    coreServices: {
      f2: { title: 'Listing data sources', description: 'Automatic updates depend on a compatible provider API or export and client access. We verify these before promising a feed.' },
    },
    whyGazelle: {
      subtitle: 'Property pages and enquiry routes scoped around approved listing information and available systems.',
    },
    faq: {
      q1: { question: 'Can my site sync with our property data source?', answer: 'Only if the selected provider offers a compatible API or export and the client can provide access. We verify this before promising automatic listings; no Oman MLS feed is assumed.' },
      q2: { question: 'Can property pages include virtual tours?', answer: 'That depends on the tour provider, available media and the way the client wants to publish it. We confirm these details before including a tour connection in scope.' },
      q3: { question: 'Where do website enquiries go?', answer: 'We agree the recipient and route for each form. Email, WhatsApp or CRM delivery depends on the selected setup and available access.' },
      q4: { question: 'Can visitors use the property pages on a phone?', answer: 'The page layout can be scoped for phone and desktop sizes. Search, maps and external media depend on the selected tools and their behavior.' },
    },
  },
  ar: {
    shortDescription: 'مواقع عقارية وأعمال رقمية يحدد نطاقها وفق بيانات القوائم والأنظمة المستخدمة لدى كل عميل.',
    longDescription: 'نحدد صفحات العقارات والفلاتر ونماذج الاستفسار والمحتوى وفق المعلومات التي يعتمدها العميل. وتعتمد تغذية القوائم والجولات الافتراضية والحاسبات والتنبيهات وربط إدارة العملاء على المزود المختار والصلاحيات المتاحة. ولا نفترض توافقاً مع MLS أو IDX في عُمان.',
    seo: {
      title: 'مواقع وتسويق رقمي للعقارات في مسقط، عُمان',
      description: 'مواقع وتسويق رقمي للعقارات في مسقط، عُمان. قد يشمل النطاق صفحات القوائم والفلاتر ونماذج الاستفسار، بعد التحقق من مزود البيانات والأنظمة الخارجية.',
      keywords: 'موقع عقاري عُمان، موقع عقارات مسقط، استفسارات عقارية عُمان',
    },
    keyBenefits: {
      b6: { title: 'مراجعة خيارات بيانات القوائم', description: 'تعتمد التقارير على البيانات التي يستطيع العميل مشاركتها من الأنظمة المختارة. ولا نفترض وجود تغذية من MLS أو IDX.' },
    },
    coreFeatures: {
      f2: { title: 'مصادر بيانات العقارات', description: 'يعتمد التحديث التلقائي على واجهة أو ملف تصدير متوافق وصلاحية وصول من العميل. نتحقق من ذلك قبل الوعد بالتغذية.' },
    },
    coreServices: {
      f2: { title: 'مصادر بيانات العقارات', description: 'يعتمد التحديث التلقائي على واجهة أو ملف تصدير متوافق وصلاحية وصول من العميل. نتحقق من ذلك قبل الوعد بالتغذية.' },
    },
    whyGazelle: {
      subtitle: 'صفحات عقارية ومسارات استفسار تعتمد على معلومات القوائم المعتمدة والأنظمة المتاحة.',
    },
    faq: {
      q1: { question: 'هل يمكن مزامنة الموقع مع مصدر بيانات العقارات لدينا؟', answer: 'فقط إذا وفر المزود المختار واجهة أو ملف تصدير متوافقاً وأتاح العميل الصلاحيات. نتحقق من ذلك قبل الوعد بتحديث القوائم تلقائياً، ولا نفترض وجود تغذية MLS في عُمان.' },
      q2: { question: 'هل يمكن أن تتضمن صفحات العقارات جولات افتراضية؟', answer: 'يعتمد ذلك على مزود الجولات والوسائط المتاحة وطريقة النشر التي يحددها العميل. نؤكد هذه التفاصيل قبل إدراج الربط ضمن النطاق.' },
      q3: { question: 'إلى أين تصل استفسارات الموقع؟', answer: 'نتفق على الجهة والمسار لكل نموذج. ويعتمد الإرسال إلى البريد أو واتساب أو نظام إدارة العملاء على الإعداد والصلاحيات المتاحة.' },
      q4: { question: 'هل يمكن استخدام صفحات العقارات على الهاتف؟', answer: 'يمكن تحديد تصميم الصفحات للهاتف والحاسوب. وتعتمد وظائف البحث والخرائط والوسائط الخارجية على الأدوات المختارة وطريقة عملها.' },
    },
  },
};

const miningCopy = {
  en: {
    shortDescription: 'Digital project and website scope for Oman’s mining and minerals sector.',
    longDescription: 'We scope company, site and project information around material the client approves for publication. Data feeds, dashboards and system connections depend on verified sources, provider support and access; they are not assumed.',
    seo: {
      title: 'Mining and Minerals Digital Solutions in Oman | Gazelle SPC',
      description: 'Web content and digital project scope for mining and minerals organizations in Oman. Data sources, system connections and reporting are confirmed per project.',
      keywords: 'mining digital solutions Oman, minerals website Oman, mining sector digital services Oman',
    },
    seoKeywords: 'mining digital solutions Oman, minerals website Oman, mining sector digital services Oman',
    serviceOutputName: 'Websites and digital project support for mining and minerals organizations',
    coreFeatures: {
      f1: { title: 'Company and project information', description: 'Publish company, site and project details that the client has approved for release.' },
    },
    customerProblem: {
      title: 'Mining and minerals project information',
      description: 'Teams may need to present site details, project updates and approved operational information to different audiences. The page scope depends on which information the client can verify and publish.',
    },
    whyGazelle: {
      title: 'Project scope for mining and minerals',
      subtitle: 'Pages and data connections depend on approved information and verified project sources.',
      items: [
        { icon: 'LuGem', title: 'Mining project pages', description: 'Organize company and project details using information approved for publication.' },
        { icon: 'LuShield', title: 'Verified data sources', description: 'Include operational or environmental data only when the client confirms its source, units and reporting scope.' },
        { icon: 'LuGlobe', title: 'Stakeholder information', description: 'Define which information is intended for investors, partners, staff or the public before publishing.' },
        { icon: 'LuUsers', title: 'Project access', description: 'Any restricted information or user access depends on the systems and permissions included in scope.' },
      ],
    },
    faq: {
      title: 'Mining and Minerals FAQ',
      subtitle: 'Questions about project information, data sources and system access.',
      q1: 'What project data can appear on a website or dashboard?',
      a1: 'Only information the client approves and can verify. The source, units, date range and update responsibility should be agreed before publication.',
      q2: 'Can a site connect to operational or field systems?',
      a2: 'That depends on the system interface, data access and site connectivity. We check provider support and permissions before including an integration in scope.',
      q3: 'Can separate mining projects have their own pages?',
      a3: 'Page structure can be scoped around project information the client provides and approves. Live status or resource data is not assumed.',
      q4: 'How do you prepare information for different audiences?',
      a4: 'The client defines which approved information is intended for investors, partners, staff or public visitors before the page structure is agreed.',
    },
  },
  ar: {
    shortDescription: 'نطاق رقمي ومواقع لقطاع التعدين والمعادن في عُمان.',
    longDescription: 'نحدد معلومات الشركة والمواقع والمشاريع وفق المواد التي يعتمدها العميل للنشر. وتعتمد مصادر البيانات ولوحات العرض وربط الأنظمة على التحقق من المصدر ودعم المزود والصلاحيات المتاحة، ولا تُفترض مسبقاً.',
    seo: {
      title: 'حلول رقمية للتعدين والمعادن في عُمان | جازيل SPC',
      description: 'محتوى مواقع ونطاق مشاريع رقمية لقطاع التعدين والمعادن في عُمان. ويُتفق لكل مشروع على مصادر البيانات وربط الأنظمة والتقارير.',
      keywords: 'حلول رقمية للتعدين عُمان، موقع قطاع المعادن عُمان، خدمات رقمية للتعدين عُمان',
    },
    seoKeywords: 'حلول رقمية للتعدين عُمان، موقع قطاع المعادن عُمان، خدمات رقمية للتعدين عُمان',
    serviceOutputName: 'مواقع ودعم مشاريع رقمية لقطاع التعدين والمعادن',
    coreFeatures: {
      f1: { title: 'معلومات الشركة والمشاريع', description: 'نشر تفاصيل الشركة والمواقع والمشاريع التي يعتمد العميل إتاحتها.' },
    },
    customerProblem: {
      title: 'معلومات مشاريع التعدين والمعادن',
      description: 'قد تحتاج الفرق إلى عرض تفاصيل المواقع وتحديثات المشاريع والمعلومات التشغيلية المعتمدة لجمهور مختلف. ويتحدد نطاق الصفحة وفق المعلومات التي يستطيع العميل التحقق منها ونشرها.',
    },
    whyGazelle: {
      title: 'نطاق مشاريع التعدين والمعادن',
      subtitle: 'تعتمد الصفحات ومصادر البيانات على معلومات معتمدة ومصادر يمكن التحقق منها.',
      items: [
        { icon: 'LuGem', title: 'صفحات مشاريع التعدين', description: 'تنظيم معلومات الشركة والمشاريع باستخدام بيانات يعتمد العميل نشرها.' },
        { icon: 'LuShield', title: 'مصادر بيانات قابلة للتحقق', description: 'إدراج البيانات التشغيلية أو البيئية بعد تأكيد مصدرها ووحداتها ونطاق إعدادها من العميل.' },
        { icon: 'LuGlobe', title: 'معلومات أصحاب المصلحة', description: 'تحديد المعلومات المناسبة للمستثمرين والشركاء والموظفين أو الجمهور قبل النشر.' },
        { icon: 'LuUsers', title: 'صلاحيات المشروع', description: 'تعتمد أي معلومات مقيدة أو صلاحيات للمستخدمين على الأنظمة والأذونات ضمن النطاق.' },
      ],
    },
    faq: {
      title: 'أسئلة التعدين والمعادن',
      subtitle: 'أسئلة حول معلومات المشاريع ومصادر البيانات والصلاحيات.',
      q1: 'ما بيانات المشاريع التي يمكن عرضها على الموقع أو لوحة المعلومات؟',
      a1: 'تُعرض المعلومات التي يعتمدها العميل ويستطيع التحقق منها فقط. وينبغي الاتفاق على المصدر والوحدات والفترة ومسؤولية التحديث قبل النشر.',
      q2: 'هل يمكن ربط الموقع بأنظمة التشغيل أو المواقع الميدانية؟',
      a2: 'يعتمد ذلك على واجهة النظام وإمكانية الوصول للبيانات والاتصال في الموقع. نتحقق من دعم المزود والصلاحيات قبل إدراج الربط ضمن النطاق.',
      q3: 'هل يمكن تخصيص صفحة لكل مشروع تعدين؟',
      a3: 'يمكن تحديد بنية الصفحات وفق معلومات المشروع التي يقدمها العميل ويعتمدها. ولا يُفترض توفر حالة مباشرة أو بيانات موارد تلقائية.',
      q4: 'كيف تُجهز المعلومات لجماهير مختلفة؟',
      a4: 'يحدد العميل المعلومات المعتمدة للمستثمرين أو الشركاء أو الموظفين أو الزوار قبل الاتفاق على بنية الصفحات.',
    },
  },
};

const arabicIndustryFaqs = {
  'oil-and-gas-digital-solutions-muscat': {
    q1: 'كيف يُحدد نطاق الوصول إلى بيانات النفط والغاز؟',
    a1: 'يحدد العميل المعلومات الحساسة والمستخدمين المصرح لهم وحدود المشروع مع فريقه التقني. وتُراجع ضوابط المشروع المحددة قبل أي ربط، من دون افتراض امتثال أو مستوى أمني مسبق.',
    q2: 'هل يمكن ربط الموقع بأنظمة SCADA أو ERP الحالية؟',
    a2: 'يعتمد الربط على واجهات الأنظمة والصلاحيات وتنسيق البيانات. نتحقق من هذه النقاط قبل إدراج أي تكامل ضمن النطاق.',
  },
  'manufacturing-digital-marketing-muscat': {
    q1: 'هل يمكن ربط الحل بنظام ERP المستخدم في المصنع؟',
    a1: 'يعتمد ذلك على النظام وواجهة الربط وإمكانية الوصول إلى البيانات. نتحقق من هذه المتطلبات قبل تأكيد أي تكامل.',
    q2: 'هل يمكن تحديد نطاق مناسب لمصنع صغير؟',
    a2: 'يمكن البدء بسير عمل محدد إذا كان ذلك مناسباً للمصنع. وتُرتب الأولويات والتكلفة وفق العمليات والبيانات المتاحة.',
  },
  'logistics-digital-marketing-muscat': {
    q1: 'هل يمكن ربط الحل بأدوات إدارة الأسطول الحالية؟',
    a1: 'يعتمد الربط على أداة الأسطول ومزودها وواجهات البيانات والصلاحيات. نتحقق من التوافق قبل الوعد بمزامنة المواقع أو الرحلات.',
    q2: 'هل يحتاج السائقون إلى هواتف ذكية لاستخدام النظام؟',
    a2: 'يتوقف ذلك على طريقة تسجيل تحديثات الرحلات والأجهزة المتاحة والاتصال في المواقع. نحدد المتطلبات مع العميل قبل اقتراح التنفيذ.',
  },
  'agriculture-digital-marketing-muscat': {
    q1: 'هل يمكن استخدام النظام في مناطق اتصالها بالإنترنت محدود؟',
    a1: 'يعتمد ذلك على الأجهزة وطريقة الاتصال والحاجة إلى حفظ البيانات دون اتصال. نراجع هذه القيود قبل تحديد التصميم أو التكامل.',
    q2: 'كيف يتحدد نطاق التقنية للمزرعة؟',
    a2: 'تعتمد المتطلبات والتكلفة على الأجهزة ومصادر البيانات وطريقة الاتصال وسير العمل المطلوب. ويُحدد النطاق بعد حصر هذه الاحتياجات.',
  },
  'tourism-digital-marketing-muscat': {
    q1: 'هل يمكن ربط الموقع بمنصات الحجز الخارجية؟',
    a1: 'يعتمد ذلك على مدير القنوات أو مزود الحجز وواجهات البيانات والصلاحيات. نتحقق من دعم المزود قبل الوعد بمزامنة الأسعار أو التوفر.',
    q2: 'كيف تُحدّث الأسعار والتوفر بين قنوات الحجز؟',
    a2: 'يتوقف التحديث على النظام الذي يدير القنوات وما يتيحه من واجهات أو ملفات تصدير. نحدد طريقة التحديث بعد مراجعة المزود والإعداد الحالي.',
  },
  [newMiningKey]: {
    q1: 'ما بيانات المشاريع التي يمكن عرضها للجهات المعنية؟',
    a1: 'تُعرض المعلومات التي يعتمدها العميل ويستطيع التحقق منها فقط. وينبغي الاتفاق على المصدر والوحدات والفترة قبل النشر.',
    q2: 'هل يمكن عرض معلومات المواقع الميدانية البعيدة؟',
    a2: 'يعتمد ذلك على مصدر البيانات والاتصال في الموقع والصلاحيات المتاحة. نتحقق من هذه القيود قبل اقتراح تحديثات مباشرة.',
  },
  'construction-digital-marketing-muscat': {
    q1: 'كيف يمكن جعل إدخال تحديثات الموقع مناسباً لفريق البناء؟',
    a1: 'نحدد مع الفريق نوع التحديثات والأجهزة والحقول المطلوبة قبل تصميم مسار الإدخال. ولا يُفترض وجود تطبيق أو وضع دون اتصال ما لم يحدده النطاق.',
    q2: 'هل يمكن ربط المشروع ببرنامج المحاسبة؟',
    a2: 'يعتمد الربط على البرنامج وواجهاته والصلاحيات المتاحة. نتحقق من التوافق قبل إدراج نقل البيانات ضمن النطاق.',
  },
  'financial-services-digital-marketing-muscat': {
    q1: 'من يحدد المتطلبات التنظيمية للموقع المالي؟',
    a1: 'يؤكد فريق الامتثال لدى المؤسسة ومستشاروها المختصون المتطلبات ذات الصلة. ولا نعد بالامتثال التنظيمي قبل تحديد الضوابط والتحقق من إعداد المشروع.',
    q2: 'هل يمكن ربط الموقع بنظام مصرفي أساسي؟',
    a2: 'يعتمد ذلك على النظام وواجهات المزود والصلاحيات ونطاق البيانات. نتحقق من هذه المتطلبات قبل اقتراح أي تكامل.',
  },
  'real-estate-digital-marketing-muscat': {
    q1: 'هل يمكن مزامنة الموقع مع MLS أو مصدر بيانات العقارات لدينا؟',
    a1: 'فقط إذا وفر المزود المختار واجهة أو ملف تصدير متوافقاً وأتاح العميل الصلاحيات. نتحقق من ذلك قبل الوعد بتحديث القوائم تلقائياً، ولا نفترض وجود تكامل جاهز في عُمان.',
    q2: 'كيف تظهر القوائم الجديدة على الموقع؟',
    a2: 'يعتمد التحديث على مصدر البيانات المتاح. نحدد ما إذا كان الربط التلقائي ممكناً بعد مراجعة الواجهة والصلاحيات، وإلا نتفق على طريقة تحديث أخرى.',
  },
  'it-digital-marketing-muscat': {
    q1: 'كيف يمكن عرض منتج تقني معقد على الموقع؟',
    a1: 'تُبنى الصفحات على معلومات المنتج التي يقدمها الفريق ويعتمدها. ويحدد الفريق مستوى التفاصيل والمصطلحات قبل النشر.',
    q2: 'هل يمكن ربط الموقع بأدوات إدارة المشاريع؟',
    a2: 'يعتمد ذلك على الأداة وواجهاتها والصلاحيات المطلوبة. نتحقق من التوافق قبل إدراج التكامل ضمن النطاق.',
  },
  'healthcare-digital-marketing-muscat': {
    q1: 'كيف تحددون نطاق بيانات المرضى على الموقع؟',
    a1: 'نحدد حقول النموذج والجهة المستلمة والصلاحيات والمزودين الذين يعالجون البيانات. وتؤكد العيادة ومزودوها المتطلبات القانونية والأمنية ذات الصلة. ولا تقدم هذه الصفحة ضمان امتثال عام.',
    q2: 'هل يمكن ربط الموقع بنظام السجلات أو المواعيد لدينا؟',
    a2: 'بعد التحقق من دعم المزود وواجهة الربط والصلاحيات وطريقة مطابقة البيانات فقط. نؤكد النظام والنطاق المحددين قبل اقتراح الربط.',
  },
  'cleaning-services-digital-marketing-muscat': {
    q1: 'كيف يُحدد توفر المواعيد على الموقع؟',
    a1: 'يعتمد عرض التوفر على نظام الجدولة وطريقة تحديث المواعيد والصلاحيات. نراجع الإعداد المختار قبل الوعد بمزامنة مباشرة.',
    q2: 'هل يمكن حجز خدمات تنظيف متكررة؟',
    a2: 'يعتمد ذلك على قواعد الجدولة والإلغاء في النشاط ونظام الحجز المستخدم. نتحقق من الخيارات قبل إدراجها ضمن النطاق.',
  },
  'education-digital-marketing-muscat': {
    q1: 'هل يمكن ربط الموقع بنظام معلومات الطلاب؟',
    a1: 'يعتمد ذلك على النظام وواجهاته والصلاحيات ونوع البيانات. نتحقق من هذه المتطلبات قبل تأكيد أي تكامل.',
    q2: 'هل يمكن ربط الموقع بمنصة تعلم إلكتروني؟',
    a2: 'يتوقف ذلك على مزود المنصة وخيارات الربط والوصول المتاحة. نراجعها قبل تحديد ما يمكن إدراجه في المشروع.',
  },
  'retail-and-fb-digital-marketing-muscat': {
    q1: 'كيف تُحدد مناطق التوصيل في الموقع؟',
    a1: 'تعتمد المناطق على قواعد التوصيل والبيانات التي يعتمدها النشاط. نتفق على طريقة إدارتها قبل بناء خيارات الطلب.',
    q2: 'هل يمكن ربط الطلبات بمنصات التوصيل؟',
    a2: 'يعتمد ذلك على المنصة المختارة وما تتيحه من واجهات وصلاحيات للحساب. نتحقق من الدعم قبل الوعد بمزامنة الطلبات.',
  },
};

function updateFaq(target, values) {
  const faq = required(target.faq, 'FAQ block');
  for (const [key, value] of Object.entries(values)) {
    const question = /^q([1-4])$/.exec(key);
    if (question && value && typeof value === 'object') {
      faq[key] = value.question;
      faq[`a${question[1]}`] = value.answer;
    } else faq[key] = value;
  }
  if (!Object.hasOwn(values, 'q3') && !Object.hasOwn(values, 'a3')) {
    for (const key of ['q3', 'a3', 'q4', 'a4']) delete faq[key];
  }
}

function apply(target, values) {
  for (const [key, value] of Object.entries(values)) {
    if (key === 'faq') updateFaq(target, value);
    else if (value && typeof value === 'object' && !Array.isArray(value)) {
      target[key] = { ...(target[key] || {}), ...value };
    } else target[key] = value;
  }
}

for (const locale of ['en', 'ar']) {
  const file = path.join(root, 'src', 'messages', `${locale}.json`);
  const raw = fs.readFileSync(file, 'utf8');
  const messages = JSON.parse(raw);
  const expectedFormat = JSON.stringify(messages, null, 2) + (raw.endsWith('\n') ? '\n' : '');
  if (expectedFormat !== raw) throw new Error(`Unexpected JSON formatting in ${file}; refusing to rewrite unrelated content.`);
  const protectedBlogMessages = JSON.stringify({ BlogPage: messages.BlogPage, BlogPostPage: messages.BlogPostPage });

  renameKey(required(messages.Industries, 'Industries namespace'), oldMiningKey, newMiningKey);
  renameKey(required(messages.Industries.tags, 'industry tags'), oldMiningKey, newMiningKey);
  messages.Industries.tags[newMiningKey] = locale === 'en' ? 'Mining & Minerals' : 'التعدين والمعادن';

  apply(required(messages.Services['digital-marketing-oman'], 'Oman digital marketing bundle'), marketingCopy[locale]);
  const webDesign = required(messages.Services['web-design-company-oman'], 'Oman web design bundle');
  apply(webDesign, webDesignCopy[locale]);
  delete webDesign.story;
  apply(required(messages.Services['wordpress-optimization-muscat'], 'WordPress optimization bundle'), wordpressCopy[locale]);
  apply(required(messages.Services['website-speed-optimization-muscat'], 'website speed bundle'), speedCopy[locale]);

  const healthcare = required(messages.Industries['healthcare-digital-marketing-muscat'], 'healthcare bundle');
  apply(healthcare, healthcareCopy[locale]);

  const realEstate = required(messages.Industries['real-estate-digital-marketing-muscat'], 'real-estate bundle');
  apply(realEstate, realEstateCopy[locale]);
  delete realEstate.story;

  const mining = required(messages.Industries[newMiningKey], 'Mining bundle');
  apply(mining, miningCopy[locale]);
  delete mining.story;

  const erp = required(messages.Services['erp-solutions-muscat'], 'ERP service bundle');
  erp.platformDescription = locale === 'en'
    ? 'This page describes ERPNext implementation. The platform and project scope must be confirmed against each client’s requirements.'
    : 'تصف هذه الصفحة تنفيذ ERPNext. ويجب تحديد المنصة ونطاق المشروع وفق متطلبات كل عميل.';
  delete erp.story;

  const privacy = required(messages.PrivacyPolicyPage, 'privacy policy bundle');
  privacy.li1_strong = locale === 'en' ? 'Analytics after consent:' : 'التحليلات بعد الموافقة:';
  privacy.li1_text = locale === 'en'
    ? 'Google Analytics and tags loaded through Google Tag Manager may process usage information after you grant consent. The details depend on the tools’ configuration.'
    : 'قد تعالج Google Analytics والعلامات التي يحملها Google Tag Manager معلومات الاستخدام بعد منح الموافقة. وتعتمد التفاصيل على إعداد الأدوات.';
  privacy.li2_strong = locale === 'en' ? 'Consent and browser storage:' : 'الموافقة وتخزين المتصفح:';
  privacy.li2_text = locale === 'en'
    ? 'The site saves your consent choice in this browser’s local storage. Google Analytics and Google Tag Manager load only after you grant consent. If you decline, these tools do not load.'
    : 'يحفظ الموقع اختيارك للموافقة في وحدة التخزين المحلية لهذا المتصفح. ولا يتم تحميل Google Analytics وGoogle Tag Manager إلا بعد منح الموافقة. وإذا رفضت، فلن يتم تحميل هاتين الأداتين.';
  privacy.seo.description = locale === 'en'
    ? 'Read how Gazelle SPC describes information use and how analytics consent controls work on the site.'
    : 'اقرأ وصف جازيل SPC لاستخدام المعلومات وكيفية عمل خيار الموافقة على التحليلات في الموقع.';

  messages.CookieConsent.description = locale === 'en'
    ? 'Google Analytics and Google Tag Manager load only after you accept. If you decline, these tools do not load. We save your choice in this browser. Read our <link>Privacy Policy</link>.'
    : 'لا يتم تحميل Google Analytics وGoogle Tag Manager إلا بعد موافقتك. وإذا رفضت، فلن يتم تحميل هاتين الأداتين. نحفظ اختيارك في هذا المتصفح. اقرأ <link>سياسة الخصوصية</link>.';

  messages.PortfolioPostPage.arabicNarrativeUnavailable = locale === 'en'
    ? 'The case narrative is currently available only in English.'
    : 'تتوفر تفاصيل هذه الحالة باللغة الإنجليزية فقط حالياً.';
  messages.PortfolioPostPage.viewEnglishCaseStudy = locale === 'en'
    ? 'View the case study in English'
    : 'عرض تفاصيل الحالة باللغة الإنجليزية';

  if (locale === 'ar') {
    for (const [slug, faqCopy] of Object.entries(arabicIndustryFaqs)) {
      updateFaq(required(messages.Industries[slug], `Arabic industry bundle ${slug}`), faqCopy);
    }
  }

  if (JSON.stringify({ BlogPage: messages.BlogPage, BlogPostPage: messages.BlogPostPage }) !== protectedBlogMessages) {
    throw new Error(`Blog message namespace changed in memory for locale ${locale}.`);
  }

  if (process.env.DRY_RUN !== '1') {
    fs.writeFileSync(file, JSON.stringify(messages, null, 2) + (raw.endsWith('\n') ? '\n' : ''), 'utf8');
    console.log(`Updated ${file}`);
  } else console.log(`Validated ${file} without writing`);
}
