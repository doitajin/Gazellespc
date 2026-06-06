
export interface PortfolioItem {
    title: string;
    description: string;
    category: string;
    imageId: string;
    url?: string;
}

export const portfolio: PortfolioItem[] = [
    {
        title: "Aurora Digital Solutions",
        description: "A complete branding and website redesign for a leading tech consultancy, focusing on a modern UI/UX and improved lead generation.",
        category: "Website Design",
        imageId: "client-aurora",
    },
    {
        title: "Summit Apparel Co.",
        description: "Developed a comprehensive brand identity and e-commerce strategy for a new sustainable fashion line, resulting in a successful market launch.",
        category: "Branding & E-commerce",
        imageId: "client-summit",
    },
    {
        title: "Nova Foods International",
        description: "Executed a multi-channel digital marketing campaign, including SEO and social media, to increase brand awareness and drive online sales.",
        category: "Digital Marketing",
        imageId: "client-nova",
    },
    {
        title: "Zenith Gadgets",
        description: "Built a high-performance Shopify e-commerce store with custom features to handle a large product catalog and high traffic volume.",
        category: "E-commerce Development",
        imageId: "client-zenith",
    },
    {
        title: "Pinnacle Finance",
        description: "Conducted a thorough cybersecurity audit and implemented a robust security protocol to protect sensitive client data.",
        category: "Cybersecurity",
        imageId: "client-pinnacle",
    },
    {
        title: "Oasis Wellness Apps",
        description: "Designed and developed a cross-platform mobile app for wellness tracking, featuring a user-friendly interface and seamless integrations.",
        category: "Mobile App Development",
        imageId: "client-oasis",
    },
];
