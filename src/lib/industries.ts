import { LuFuel, LuTruck, LuPlane, LuGem, LuHardHat, LuFactory, LuLandmark, LuHeartPulse, LuTractor, LuBuilding2, LuSignal, LuCpu, LuSparkles, LuGraduationCap, LuStore } from "react-icons/lu";

export interface Industry {
  slug: string;
  arabicSlug: string;
  componentKey: string;
  icon: React.ComponentType<{ className?: string; strokeWidth?: number }>;
}

export const industries: Industry[] = [
    { 
        slug: "oil-and-gas-digital-solutions-muscat",
        arabicSlug: "حلول-رقمية-نفط-غاز-مسقط",
        componentKey: "oilAndGas",
        icon: LuFuel,
    },
    { 
        slug: "manufacturing-digital-marketing-muscat",
        arabicSlug: "تسويق-رقمي-تصنيع-مسقط",
        componentKey: "manufacturing",
        icon: LuFactory,
    },
    { 
        slug: "logistics-digital-marketing-muscat",
        arabicSlug: "تسويق-رقمي-لوجستيات-مسقط",
        componentKey: "transportation",
        icon: LuTruck,
    },
    {
        slug: "agriculture-digital-marketing-muscat",
        arabicSlug: "تسويق-رقمي-زراعة-مسقط",
        componentKey: "agriculture",
        icon: LuTractor,
    },
    { 
        slug: "tourism-digital-marketing-muscat",
        arabicSlug: "تسويق-سياحي-مسقط",
        componentKey: "tourism",
        icon: LuPlane,
    },
    { 
        slug: "mining-and-minerals-digital-solutions-oman",
        arabicSlug: "حلول-رقمية-للتعدين-والمعادن-عمان",
        componentKey: "mining",
        icon: LuGem,
    },
    { 
        slug: "construction-digital-marketing-muscat",
        arabicSlug: "تسويق-رقمي-مقاولات-مسقط",
        componentKey: "construction",
        icon: LuHardHat,
    },
     { 
        slug: "financial-services-digital-marketing-muscat",
        arabicSlug: "تسويق-رقمي-خدمات-مالية-مسقط",
        componentKey: "finance",
        icon: LuLandmark,
    },
    {
        slug: "retail-and-fb-digital-marketing-muscat",
        arabicSlug: "تسويق-رقمي-تجزئة-مطاعم-مسقط",
        componentKey: "retailAndFb",
        icon: LuStore,
    },
    {
        slug: "real-estate-digital-marketing-muscat",
        arabicSlug: "تسويق-عقاري-مسقط",
        componentKey: "realEstate",
        icon: LuBuilding2,
    },
    { 
        slug: "it-digital-marketing-muscat",
        arabicSlug: "تسويق-رقمي-تكنولوجيا-مسقط",
        componentKey: "it",
        icon: LuCpu,
    },
    { 
        slug: "healthcare-digital-marketing-muscat",
        arabicSlug: "تسويق-رقمي-رعاية-صحية-مسقط",
        componentKey: "healthcare",
        icon: LuHeartPulse,
    },
    {
        slug: "cleaning-services-digital-marketing-muscat",
        arabicSlug: "تسويق-رقمي-تنظيف-مسقط",
        componentKey: "cleaning",
        icon: LuSparkles,
    },
    {
        slug: "education-digital-marketing-muscat",
        arabicSlug: "تسويق-رقمي-تعليم-مسقط",
        componentKey: "education",
        icon: LuGraduationCap,
    },
];
