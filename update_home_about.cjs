const fs = require('fs');
const path = require('path');

const enPath = path.join(__dirname, 'src/messages/en.json');
const arPath = path.join(__dirname, 'src/messages/ar.json');

let en = JSON.parse(fs.readFileSync(enPath, 'utf8'));
let ar = JSON.parse(fs.readFileSync(arPath, 'utf8'));

// 1. Update HomePage English
en.HomePage.Hero.badge = "Premier Digital Agency in Oman";
en.HomePage.Hero.title = "Sculpting digital experiences from concept to execution";
en.HomePage.Hero.subtitle = "We deliver innovative strategies and cutting-edge technology that transform visions into seamless digital realities.";
en.HomePage.Hero.learnMore = "Start a Project";
en.HomePage.Hero.contactUs = "Let's Talk";

en.HomePage.experienceTitle = "Transforming visions into seamless digital experiences";
en.HomePage.experienceSubtitle = "Innovative solutions that exceed client goals and drive revenue.";
en.HomePage.experienceParagraph1 = "We bridge the gap between innovative strategy and flawless execution. Our team of experts is dedicated to shaping your impactful campaigns and robust platforms to elevate your brand.";
en.HomePage.experienceSubheading = "Our Approach to Digital Excellence";
en.HomePage.experienceParagraph2 = "Leveraging deep industry expertise and data-driven insights, we build digital strategies that work. Whether it's scalable website development, targeted SEO, or dynamic digital marketing, we focus on measurable results.";
en.HomePage.experienceParagraph3 = "We invest time in understanding your specific goals, then customize our solutions to address your unique needs. No guesswork, just performance.";

en.HomePage.processBadge = "Our Approach";
en.HomePage.processTitle = "How We Deliver Excellence";
en.HomePage.processSubtitle = "End-to-end solutions tailored to your unique needs, delivering consistent and scalable results.";

// 1. Update HomePage Arabic
ar.HomePage.Hero.badge = "وكالتك الرقمية الرائدة في عُمان";
ar.HomePage.Hero.title = "نصنع تجارب رقمية من الفكرة إلى التنفيذ";
ar.HomePage.Hero.subtitle = "نقدم استراتيجيات مبتكرة وتكنولوجيا متطورة تحول الرؤى إلى حقائق رقمية سلسة.";
ar.HomePage.Hero.learnMore = "ابدأ مشروعك";
ar.HomePage.Hero.contactUs = "لنتحدث";

ar.HomePage.experienceTitle = "تحويل الرؤى إلى تجارب رقمية سلسة";
ar.HomePage.experienceSubtitle = "حلول مبتكرة تتجاوز أهداف العملاء وتدفع نمو الإيرادات.";
ar.HomePage.experienceParagraph1 = "نحن نسد الفجوة بين الاستراتيجية المبتكرة والتنفيذ الخالي من العيوب. يكرس فريقنا من الخبراء جهوده لتشكيل حملاتك المؤثرة ومنصاتك القوية للارتقاء بعلامتك التجارية.";
ar.HomePage.experienceSubheading = "نهجنا نحو التميز الرقمي";
ar.HomePage.experienceParagraph2 = "بالاستفادة من الخبرة العميقة في الصناعة والرؤى القائمة على البيانات، نبني استراتيجيات رقمية ناجحة. سواء كان ذلك تطوير مواقع ويب قابلة للتطوير، أو تحسين محركات البحث، أو التسويق الرقمي الديناميكي، فإن تركيزنا ينصب على النتائج الملموسة.";
ar.HomePage.experienceParagraph3 = "نستثمر الوقت في فهم أهدافك المحددة، ثم نخصص حلولنا لتلبية احتياجاتك الفريدة. لا مجال للتخمين، فقط الأداء الفعلي.";

ar.HomePage.processBadge = "نهجنا";
ar.HomePage.processTitle = "كيف نقدم التميز";
ar.HomePage.processSubtitle = "حلول متكاملة مصممة خصيصًا لتلبية احتياجاتك الفريدة، مما يوفر نتائج متسقة وقابلة للتطوير.";


// 2. Update AboutPage English
en.AboutPage.subtitle = "Gazelle SPC is Oman's premier digital transformation agency. We combine strategic foresight with cutting-edge engineering to build scalable, high-performance web solutions that drive tangible business growth.";
en.AboutPage.missionDescription = "To empower ambitious brands with innovative digital solutions that drive measurable growth, enhance market presence, and create lasting value.";
en.AboutPage.visionDescription = "To be the foremost digital partner in the GCC, recognized for creative excellence, strategic execution, and an unwavering commitment to client success.";
en.AboutPage.approachDescription = "Our personalized approach means we invest time in understanding your specific goals and challenges. We deliver end-to-end services tailored to your unique needs, providing expert guidance from concept to deployment.";
en.AboutPage.promiseDescription = "We promise 100% data confidentiality, easy collaboration, and quality delivered. We are dedicated to ensuring your digital presence drives significant business growth.";

// 2. Update AboutPage Arabic
ar.AboutPage.subtitle = "جازيل SPC هي وكالة التحول الرقمي الرائدة في عُمان. نحن نجمع بين البصيرة الاستراتيجية والهندسة المتطورة لبناء حلول ويب قابلة للتطوير وعالية الأداء تدفع نمو الأعمال الملموس.";
ar.AboutPage.missionDescription = "تمكين العلامات التجارية الطموحة من خلال حلول رقمية مبتكرة تدفع النمو القابل للقياس، وتعزز التواجد في السوق، وتخلق قيمة دائمة.";
ar.AboutPage.visionDescription = "أن نكون الشريك الرقمي الأول في دول مجلس التعاون الخليجي، والمعروفين بالتميز الإبداعي، والتنفيذ الاستراتيجي، والالتزام الراسخ بنجاح العملاء.";
ar.AboutPage.approachDescription = "نهجنا المخصص يعني أننا نستثمر الوقت في فهم أهدافك وتحدياتك المحددة. نحن نقدم خدمات متكاملة مصممة خصيصًا لتلبية احتياجاتك، مع تقديم إرشادات الخبراء من الفكرة إلى التنفيذ.";
ar.AboutPage.promiseDescription = "نعدك بسرية تامة للبيانات بنسبة 100٪، وتعاون سهل، وجودة مضمونة. نحن ملتزمون بضمان أن حضورك الرقمي يدفع نموًا كبيرًا في الأعمال.";


fs.writeFileSync(enPath, JSON.stringify(en, null, 2));
fs.writeFileSync(arPath, JSON.stringify(ar, null, 2));

console.log("Home and About page content updated.");
