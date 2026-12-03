
"use client";

import { WhatsappIcon } from "./icons";
import { event } from "@/lib/analytics-events";
import { cn } from "@/lib/utils";
import { motion, useReducedMotion } from "framer-motion";
import { useLocale, useTranslations } from "next-intl";

export default function WhatsappFloat() {
  const locale = useLocale();
  const t = useTranslations('Header');
  const tWhatsApp = useTranslations('WhatsApp');
  const prefersReducedMotion = useReducedMotion();
  const message = tWhatsApp('floatMessage');
  return (
    <motion.a
        href={`https://api.whatsapp.com/send?phone=96879223620&text=${encodeURIComponent(message)}`}
        target="_blank"
        rel="noopener noreferrer"
        aria-label={t('chatOnWhatsApp')}
        onClick={() => event({ action: 'click_whatsapp', category: 'floating_button', label: 'WhatsApp Float' })}
        className={cn(
            "fixed bottom-4 z-50 hidden h-14 w-14 items-center justify-center rounded-full bg-[#25D366] text-white shadow-lg transition-transform lg:flex",
            "hover:scale-110 hover:bg-[#128C7E] focus-visible:outline focus-visible:outline-2 focus-visible:outline-transparent focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2",
            locale === 'ar' ? "left-4" : "right-4"
        )}
        initial={prefersReducedMotion ? { opacity: 1 } : { scale: 0, opacity: 0 }}
        animate={{ scale: 1, opacity: 1 }}
        transition={prefersReducedMotion ? { duration: 0 } : { delay: 1, duration: 0.5, type: "spring", stiffness: 120 }}
        whileHover={prefersReducedMotion ? undefined : { scale: 1.1 }}
        whileTap={prefersReducedMotion ? undefined : { scale: 0.95 }}
    >
      <WhatsappIcon className="h-7 w-7" />
    </motion.a>
  );
}
