'use client';

import { useTranslations } from 'next-intl';

import FaqBlock from '@/components/sections/faq-block';

const QUESTIONS = [1, 2, 3, 4, 5, 6] as const;

/**
 * Objection-handling block that sits before the global quote wizard. Every
 * answer here is also emitted as FAQPage structured data from `page.tsx` —
 * the visible copy and the schema are read from the same message keys so they
 * cannot drift apart.
 */
export default function ContactFaq() {
  const t = useTranslations('ContactPage');

  const items = QUESTIONS.map((index) => ({
    question: t(`faq.q${index}`),
    answer: t(`faq.a${index}`),
  }));

  return (
    <FaqBlock
      id="contact-faq"
      eyebrow={t('faq.eyebrow')}
      title={t('faq.title')}
      items={items}
    />
  );
}
