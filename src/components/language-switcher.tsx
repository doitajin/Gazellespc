
'use client';

import { useLocale, useTranslations } from 'next-intl';
import { useRouter } from '@/navigation';
import { useTransition } from 'react';
import { Button } from './ui/button';
import { LuGlobe } from 'react-icons/lu';
import { useNavigationContext } from '@/hooks/use-navigation-context';

export default function LanguageSwitcher() {
  const t = useTranslations('Header');
  const [isPending, startTransition] = useTransition();
  const router = useRouter();
  const localActive = useLocale();
  const { pathname, params, currentItem } = useNavigationContext();

  const onSelectChange = (nextLocale: string) => {
    startTransition(() => {
      let targetPath = pathname;

      if (currentItem && params && typeof params.slug === 'string') {
        const currentSlug = params.slug;
        const nextSlug = nextLocale === 'ar' ? currentItem.arabicSlug : currentItem.slug;

        // If the current slug is in the pathname, replace it with the localized slug
        if (pathname.includes(currentSlug)) {
          targetPath = pathname.replace(currentSlug, nextSlug);
        }
      }

      router.replace(targetPath, { locale: nextLocale });
    });
  };

  const buttonText = localActive === 'en' ? t('switchToArabic') : t('switchToEnglish');
  const nextLocale = localActive === 'en' ? 'ar' : 'en';

  return (
    <Button
      variant="ghost"
      size="sm"
      onClick={() => onSelectChange(nextLocale)}
      disabled={isPending}
      className="text-sm px-2 font-bold w-[48px]"
      aria-label={`${buttonText} — ${t('switchLanguage')}`}
    >
      {isPending ? <LuGlobe className="h-4 w-4 animate-spin" /> : buttonText}
    </Button>
  );
}
