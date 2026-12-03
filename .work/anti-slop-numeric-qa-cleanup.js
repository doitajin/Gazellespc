import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
const dryRun = process.env.DRY_RUN === '1';

const serviceAnswers = {
  en: {
    'branding-agency-muscat': {
      q1: 'We confirm the number of initial concepts and included revision rounds in the selected package.',
      q4: 'Timing depends on the deliverables, review rounds and approval process. We confirm a schedule after defining the project scope.',
    },
    'web-design-company-muscat': {
      q2: 'Timing depends on page count, features, content readiness and review cycles. We agree the schedule after confirming the scope.',
    },
    'digital-marketing-agency-muscat': {
      q1: 'Search visibility depends on the current site, competition, content and technical changes. We do not guarantee a ranking or a date; we agree the work and reporting measures for the project.',
    },
    'social-media-management-muscat': {
      q4: 'Progress depends on the account, audience, content, budget and platform changes. We do not promise a follower or engagement timeline; we agree reporting measures for the work in scope.',
    },
    'ecommerce-development-muscat': {
      q1: 'Timing depends on the catalogue, design, integrations, payment and delivery requirements. We confirm a schedule after reviewing the agreed scope.',
    },
    'wordpress-development-muscat': {
      q1: 'Timing depends on the pages, features, content and integrations in scope. We agree the schedule after reviewing the requirements and access.',
    },
    'mobile-app-development-muscat': {
      q1: 'We estimate timing after the feature list, target platforms, integrations and testing requirements are defined.',
    },
    'erp-solutions-muscat': {
      q1: 'We estimate timing after reviewing the module scope, customizations, data migration and integrations. We confirm a schedule after discovery.',
    },
    'seo-company-oman': {
      q1: 'Timing depends on the site, competition, content and technical work required. We do not guarantee a ranking date; we agree the work and tracked measures for the project.',
    },
    'medusa-js-ecommerce-oman': {
      q3: 'Build and running costs depend on implementation scope, hosting, support and provider fees. Compare a project-specific estimate with the selected Shopify plan; do not assume a break-even period.',
    },
  },
  ar: {
    'branding-agency-muscat': {
      q1: 'نتفق على عدد المفاهيم الأولية وجولات التعديل المشمولة في الباقة المختارة قبل بدء العمل.',
      q4: 'تعتمد المدة على المخرجات وجولات المراجعة وآلية الاعتماد. نحدد الجدول بعد الاتفاق على نطاق المشروع.',
    },
    'web-design-company-muscat': {
      q2: 'تعتمد المدة على عدد الصفحات والميزات وجاهزية المحتوى وجولات المراجعة. نتفق على الجدول بعد تحديد النطاق.',
    },
    'digital-marketing-agency-muscat': {
      q1: 'يعتمد ظهور الموقع في البحث على حالته والمنافسة والمحتوى والتغييرات التقنية. ولا نضمن ترتيباً أو موعداً، بل نتفق على العمل ومؤشرات المتابعة للمشروع.',
    },
    'social-media-management-muscat': {
      q4: 'يعتمد التقدم على الحساب والجمهور والمحتوى والميزانية وتغييرات المنصة. ولا نعد بمدة لنمو المتابعين أو التفاعل، بل نتفق على مؤشرات المتابعة ضمن النطاق.',
    },
    'ecommerce-development-muscat': {
      q1: 'تعتمد المدة على المنتجات والتصميم والتكاملات ومتطلبات الدفع والتوصيل. نحدد الجدول بعد مراجعة النطاق المتفق عليه.',
    },
    'wordpress-development-muscat': {
      q1: 'تعتمد المدة على الصفحات والميزات والمحتوى والتكاملات المطلوبة. نتفق على الجدول بعد مراجعة المتطلبات والصلاحيات.',
    },
    'mobile-app-development-muscat': {
      q1: 'نقدر المدة بعد تحديد الميزات والمنصات المستهدفة والتكاملات ومتطلبات الاختبار.',
    },
    'erp-solutions-muscat': {
      q1: 'نقدر المدة بعد مراجعة الوحدات والتخصيصات ونقل البيانات والتكاملات. ونحدد الجدول بعد مرحلة الاستكشاف.',
    },
    'seo-company-oman': {
      q1: 'تعتمد المدة على حالة الموقع والمنافسة والمحتوى والعمل التقني المطلوب. ولا نضمن موعداً للترتيب، بل نتفق على العمل ومؤشرات المتابعة للمشروع.',
    },
    'medusa-js-ecommerce-oman': {
      q3: 'تعتمد تكلفة التطوير والتشغيل على نطاق التنفيذ والاستضافة والدعم ورسوم المزودين. قارن تقديراً خاصاً بالمشروع بخطة Shopify المختارة، من دون افتراض مدة لاسترداد التكلفة.',
    },
  },
};

function required(value, label) {
  if (!value || typeof value !== 'object') throw new Error(`Missing ${label}`);
  return value;
}

function setServiceAnswer(messages, locale, slug, question, answer) {
  const bundle = required(messages.Services[slug], `${locale} service ${slug}`);
  const faq = required(bundle.faq, `${locale} FAQ ${slug}`);
  const item = faq[question];
  if (!item || typeof item !== 'object') throw new Error(`Missing ${locale} ${slug}.${question}`);
  item.answer = answer;
}

function setIndustryAnswer(messages, locale, slug, key, answer) {
  const bundle = required(messages.Industries[slug], `${locale} industry ${slug}`);
  const faq = required(bundle.faq, `${locale} FAQ ${slug}`);
  if (!(key in faq)) throw new Error(`Missing ${locale} ${slug}.${key}`);
  faq[key] = answer;
}

for (const locale of ['en', 'ar']) {
  const file = path.join(root, 'src', 'messages', `${locale}.json`);
  const raw = fs.readFileSync(file, 'utf8');
  const messages = JSON.parse(raw);
  if (JSON.stringify(messages, null, 2) + (raw.endsWith('\n') ? '\n' : '') !== raw) {
    throw new Error(`Unexpected JSON formatting in ${file}; refusing to rewrite unrelated content.`);
  }

  for (const [slug, answers] of Object.entries(serviceAnswers[locale])) {
    for (const [question, answer] of Object.entries(answers)) setServiceAnswer(messages, locale, slug, question, answer);
  }

  const erp = required(messages.Services['erp-solutions-muscat'], `${locale} ERP service`);
  erp.seo = {
    ...erp.seo,
    title: locale === 'en' ? 'ERPNext Implementation in Oman | Gazelle SPC' : 'تنفيذ ERPNext في عُمان | جازيل SPC',
    description: locale === 'en'
      ? 'ERPNext implementation scope for businesses in Oman. Modules, localization, data migration and third-party integrations depend on project requirements and confirmed access.'
      : 'نطاق تنفيذ ERPNext للأنشطة في عُمان. وتعتمد الوحدات والتهيئة ونقل البيانات والتكاملات الخارجية على متطلبات المشروع والصلاحيات المؤكدة.',
    keywords: locale === 'en'
      ? 'ERPNext implementation Oman, ERPNext configuration Oman, ERP solutions Oman'
      : 'تنفيذ ERPNext عُمان، تهيئة ERPNext عُمان، حلول تخطيط موارد المؤسسات عُمان',
  };
  erp.longDescription = locale === 'en'
    ? 'We implement ERPNext when it fits the project requirements. Scope can cover accounting, HR, inventory, sales and manufacturing modules. Localization, tax settings, Arabic content, data migration, hosting and third-party connections are agreed and checked against current systems and provider access.'
    : 'ننفذ ERPNext عندما يناسب متطلبات المشروع. وقد يشمل النطاق وحدات المحاسبة والموارد البشرية والمخزون والمبيعات والتصنيع. ونتفق على التهيئة وإعدادات الضرائب والمحتوى العربي ونقل البيانات والاستضافة والربط الخارجي بعد مراجعة الأنظمة والصلاحيات المتاحة.';
  const q5 = required(erp.faq?.q5, `${locale} ERP hosting FAQ`);
  q5.question = locale === 'en' ? 'How is ERPNext hosted?' : 'كيف تُحدد استضافة ERPNext؟';
  q5.answer = locale === 'en'
    ? 'Hosting depends on the project environment, security requirements and provider responsibilities. We confirm the environment and access before scoping deployment.'
    : 'تعتمد الاستضافة على بيئة المشروع ومتطلبات الحماية ومسؤوليات المزود. نؤكد البيئة والصلاحيات قبل تحديد نطاق النشر.';

  const cybersecurity = required(messages.Services['cybersecurity-muscat'], `${locale} cybersecurity service`);
  cybersecurity.faq.q3.question = locale === 'en' ? 'What monitoring coverage can be included?' : 'ما نطاق مراقبة الأمان الذي يمكن إدراجه؟';
  cybersecurity.faq.q3.answer = locale === 'en'
    ? 'Monitoring depends on the selected tools, access, package and service agreement. We confirm coverage hours, response responsibilities and exclusions before work begins.'
    : 'تعتمد المراقبة على الأدوات والصلاحيات والباقة واتفاق الخدمة. نحدد ساعات التغطية ومسؤوليات الاستجابة والاستثناءات قبل بدء العمل.';

  if (locale === 'en') {
    setIndustryAnswer(messages, locale, 'oil-and-gas-digital-solutions-muscat', 'a4', 'Timing depends on integrations, site access, information approvals and operational constraints. We agree a schedule after reviewing the project scope.');
    setIndustryAnswer(messages, locale, 'logistics-digital-marketing-muscat', 'a4', 'Timing depends on the fleet tools, data access, integrations and rollout requirements. We agree a schedule after reviewing the current systems and project scope.');
  }

  if (!dryRun) fs.writeFileSync(file, JSON.stringify(messages, null, 2) + (raw.endsWith('\n') ? '\n' : ''), 'utf8');
  console.log(`${dryRun ? 'Validated' : 'Updated'} numeric and timeline copy in ${file}`);
}
