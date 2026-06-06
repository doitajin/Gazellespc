
import type { LucideIcon } from "lucide-react";
import { Fuel, Truck, Plane, Gem, HardHat, Factory, Landmark, HeartPulse, Tractor, Building2, Signal, Cpu, Sparkles, GraduationCap } from "lucide-react";

export interface Industry {
  slug: string;
  arabicSlug: string;
  componentKey: string;
  icon: LucideIcon;
}

export const industries: Industry[] = [
    { 
        slug: "oil-and-gas",
        arabicSlug: "النفط-والغاز",
        componentKey: "oilAndGas",
        icon: Fuel,
    },
    { 
        slug: "manufacturing",
        arabicSlug: "التصنيع",
        componentKey: "manufacturing",
        icon: Factory,
    },
    { 
        slug: "transportation-and-logistics",
        arabicSlug: "النقل-والخدمات-اللوجستية",
        componentKey: "transportation",
        icon: Truck,
    },
    {
        slug: "agriculture-and-fisheries",
        arabicSlug: "الزراعة-والثروة-السمكية",
        componentKey: "agriculture",
        icon: Tractor,
    },
    { 
        slug: "tourism",
        arabicSlug: "السياحة",
        componentKey: "tourism",
        icon: Plane,
    },
    { 
        slug: "energy-and-mining",
        arabicSlug: "الطاقة-والتعدين",
        componentKey: "mining",
        icon: Gem,
    },
    { 
        slug: "construction",
        arabicSlug: "البناء",
        componentKey: "construction",
        icon: HardHat,
    },
     { 
        slug: "financial-services",
        arabicSlug: "الخدمات-المالية",
        componentKey: "finance",
        icon: Landmark,
    },
    {
        slug: "telecommunications",
        arabicSlug: "الاتصالات",
        componentKey: "telecom",
        icon: Signal,
    },
    {
        slug: "real-estate",
        arabicSlug: "العقارات",
        componentKey: "realEstate",
        icon: Building2,
    },
    { 
        slug: "information-technology",
        arabicSlug: "تكنولوجيا-المعلومات",
        componentKey: "it",
        icon: Cpu,
    },
    { 
        slug: "healthcare-sector",
        arabicSlug: "قطاع-الرعاية-الصحية",
        componentKey: "healthcare",
        icon: HeartPulse,
    },
    {
        slug: "cleaning",
        arabicSlug: "خدمات-التنظيف",
        componentKey: "cleaning",
        icon: Sparkles,
    },
    {
        slug: "education-sector",
        arabicSlug: "قطاع-التعليم",
        componentKey: "education",
        icon: GraduationCap,
    },
];
