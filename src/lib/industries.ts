import type { LucideIcon } from "lucide-react";
import { Fuel, Truck, Plane, Gem, HardHat, Factory, Landmark, HeartPulse, Tractor, Building2, Signal, Cpu, Sparkles, GraduationCap, Store } from "lucide-react";

export interface Industry {
  slug: string;
  arabicSlug: string;
  componentKey: string;
  icon: LucideIcon;
}

export const industries: Industry[] = [
    { 
        slug: "oil-and-gas-digital-solutions-muscat",
        arabicSlug: "حلول-رقمية-نفط-غاز-مسقط",
        componentKey: "oilAndGas",
        icon: Fuel,
    },
    { 
        slug: "manufacturing-digital-marketing-muscat",
        arabicSlug: "تسويق-رقمي-تصنيع-مسقط",
        componentKey: "manufacturing",
        icon: Factory,
    },
    { 
        slug: "logistics-digital-marketing-muscat",
        arabicSlug: "تسويق-رقمي-لوجستيات-مسقط",
        componentKey: "transportation",
        icon: Truck,
    },
    {
        slug: "agriculture-digital-marketing-muscat",
        arabicSlug: "تسويق-رقمي-زراعة-مسقط",
        componentKey: "agriculture",
        icon: Tractor,
    },
    { 
        slug: "tourism-digital-marketing-muscat",
        arabicSlug: "تسويق-سياحي-مسقط",
        componentKey: "tourism",
        icon: Plane,
    },
    { 
        slug: "energy-digital-marketing-muscat",
        arabicSlug: "تسويق-رقمي-طاقة-مسقط",
        componentKey: "mining",
        icon: Gem,
    },
    { 
        slug: "construction-digital-marketing-muscat",
        arabicSlug: "تسويق-رقمي-مقاولات-مسقط",
        componentKey: "construction",
        icon: HardHat,
    },
     { 
        slug: "financial-services-digital-marketing-muscat",
        arabicSlug: "تسويق-رقمي-خدمات-مالية-مسقط",
        componentKey: "finance",
        icon: Landmark,
    },
    {
        slug: "retail-and-fb-digital-marketing-muscat",
        arabicSlug: "تسويق-رقمي-تجزئة-مطاعم-مسقط",
        componentKey: "retailAndFb",
        icon: Store,
    },
    {
        slug: "real-estate-digital-marketing-muscat",
        arabicSlug: "تسويق-عقاري-مسقط",
        componentKey: "realEstate",
        icon: Building2,
    },
    { 
        slug: "it-digital-marketing-muscat",
        arabicSlug: "تسويق-رقمي-تكنولوجيا-مسقط",
        componentKey: "it",
        icon: Cpu,
    },
    { 
        slug: "healthcare-digital-marketing-muscat",
        arabicSlug: "تسويق-رقمي-رعاية-صحية-مسقط",
        componentKey: "healthcare",
        icon: HeartPulse,
    },
    {
        slug: "cleaning-services-digital-marketing-muscat",
        arabicSlug: "تسويق-رقمي-تنظيف-مسقط",
        componentKey: "cleaning",
        icon: Sparkles,
    },
    {
        slug: "education-digital-marketing-muscat",
        arabicSlug: "تسويق-رقمي-تعليم-مسقط",
        componentKey: "education",
        icon: GraduationCap,
    },
];
