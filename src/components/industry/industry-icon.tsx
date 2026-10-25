import type { ComponentType } from 'react';
import {
  LuBot,
  LuBuilding,
  LuCalendar,
  LuCamera,
  LuChartBar,
  LuChartLine,
  LuCloud,
  LuCode,
  LuFileText,
  LuGlobe,
  LuGraduationCap,
  LuHeartPulse,
  LuHouse,
  LuLaptop,
  LuLeaf,
  LuMap,
  LuRoute,
  LuSchool,
  LuServer,
  LuSettings,
  LuShield,
  LuShieldCheck,
  LuShoppingCart,
  LuSmartphone,
  LuSparkles,
  LuStar,
  LuTrendingUp,
  LuUsers,
  LuWorkflow,
} from 'react-icons/lu';

type IconComponent = ComponentType<{ className?: string; strokeWidth?: number }>;

/**
 * The `whyGazelle.items[].icon` values are plain strings in the message
 * bundles. Mapping them here (instead of a 26-case switch inside the page)
 * keeps the template data-driven and gives unknown names a safe fallback.
 */
const ICONS: Record<string, IconComponent> = {
  LuSettings,
  LuChartBar,
  LuChartLine,
  LuShield,
  LuShieldCheck,
  LuGlobe,
  LuUsers,
  LuRoute,
  LuFileText,
  LuLeaf,
  LuTrendingUp,
  LuCamera,
  LuCalendar,
  LuBuilding,
  LuSmartphone,
  LuHouse,
  LuCode,
  LuServer,
  LuCloud,
  LuHeartPulse,
  LuMap,
  LuStar,
  LuGraduationCap,
  LuSchool,
  LuLaptop,
  LuShoppingCart,
  LuBot,
  LuWorkflow,
};

export default function IndustryIcon({
  name,
  className,
}: {
  name: string;
  className?: string;
}) {
  const Icon = ICONS[name] ?? LuSparkles;
  return <Icon aria-hidden="true" className={className} strokeWidth={1.6} />;
}
