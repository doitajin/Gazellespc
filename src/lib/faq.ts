export interface FAQ {
  id: string;
  question: string;
  answer: string;
}

export const faqs: FAQ[] = [
  {
    id: "faq-business-types",
    question: "What types of businesses do you work with?",
    answer: "We work with a diverse range of businesses, from startups and small local shops to large established corporations. Our strategies are tailored to fit the unique needs and goals of each client, regardless of their industry or size.",
  },
  {
    id: "faq-project-timeline",
    question: "How long does a typical website design project take?",
    answer: "A typical website design project takes between 1 to 8 weeks from start to finish. This timeline can vary depending on the complexity of the site, the number of pages, and the extent of custom features required. We'll provide a detailed project timeline after our initial discovery call.",
  },
  {
    id: "faq-seo-importance",
    question: "What is SEO and why is it important?",
    answer: "SEO stands for Search Engine Optimization. It's the practice of increasing the quantity and quality of traffic to your website through organic search engine results. It's crucial because it makes your business more visible, which leads to more traffic and more opportunities to convert prospects into customers.",
  },
  {
    id: "faq-ongoing-support",
    question: "Do you offer ongoing support after a project is complete?",
    answer: "Yes, we offer a range of ongoing support and maintenance packages to ensure your website remains secure, up-to-date, and performing optimally. We can also provide ongoing digital marketing and SEO services to continue driving growth.",
  },
  {
    id: "faq-campaign-success",
    question: "How do you measure the success of a digital marketing campaign?",
    answer: "We measure success using a variety of key performance indicators (KPIs) tailored to your campaign goals. These can include website traffic, conversion rates, cost per acquisition (CPA), return on ad spend (ROAS), and search engine rankings. We provide regular, detailed reports to keep you informed of our progress.",
  },
];
