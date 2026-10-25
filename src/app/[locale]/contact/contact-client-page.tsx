'use client';

import { LuPhone } from 'react-icons/lu';
import { useTranslations } from 'next-intl';

import Breadcrumbs from '@/components/breadcrumbs';
import PageHero from '@/components/sections/page-hero';
import { Button } from '@/components/ui/button';
import { WhatsappIcon } from '@/components/icons';
import SectionHeading from '@/components/sections/section-heading';
import ContactForm from '@/components/contact/contact-form';
import ContactAside from '@/components/contact/contact-aside';
import OfficeSwitcher from '@/components/contact/office-switcher';
import ContactFaq from '@/components/contact/contact-faq';

const WHATSAPP_NUMBER = '96879223620';
const HQ_PHONE = '+96879223620';

/**
 * Contact page composition.
 *
 * Order follows the order a real enquiry happens in: the hero offers the two
 * zero-effort channels (WhatsApp, phone) before asking for anything, the form
 * and the direct-lines column sit side by side so nobody has to choose between
 * writing and calling, and the locations/FAQ blocks only appear once the
 * visitor is already committed. The quote wizard mounted in the root layout
 * still closes the page, so the deeper qualification flow stays available
 * without competing with the short form at the top.
 */
export default function ContactClientPage() {
  const t = useTranslations('ContactPage');
  const whatsappHref = `https://api.whatsapp.com/send?phone=${WHATSAPP_NUMBER}&text=${encodeURIComponent(
    t('heroWhatsappMessage')
  )}`;

  return (
    <div className="bg-background">
      <PageHero
        eyebrow={t('heroEyebrow')}
        title={t('title')}
        subtitle={t('subtitle')}
        breadcrumb={<Breadcrumbs pageTitle={t('title')} />}
        actions={
          <>
            <Button size="lg" asChild className="h-12 px-7 text-sm font-medium">
              <a href={whatsappHref} target="_blank" rel="noopener noreferrer">
                <WhatsappIcon aria-hidden="true" className="me-2 h-4 w-4" />
                {t('heroWhatsappLabel')}
              </a>
            </Button>
            <Button size="lg" variant="outline" asChild className="h-12 px-6 text-sm font-medium">
              <a href={`tel:${HQ_PHONE}`}>
                <LuPhone aria-hidden="true" className="me-2 h-4 w-4" />
                {t('heroCallLabel')}
                {/* Isolated so the number keeps LTR order inside the Arabic UI. */}
                <span dir="ltr" className="ms-1.5 tabular-nums">
                  +968 7922 3620
                </span>
              </a>
            </Button>
          </>
        }
        proof={[t('proof.consultation'), t('proof.response'), t('proof.coverage')]}
      />

      <div className="container mx-auto px-4 md:px-6">
        <div className="mx-auto max-w-7xl space-y-12 pb-12 md:space-y-16 md:pb-16">
          <div className="grid gap-8 lg:grid-cols-12">
            <section
              id="contact-form"
              aria-labelledby="contact-form-heading"
              className="scroll-mt-32 lg:col-span-7"
            >
              <SectionHeading
                id="contact-form-heading"
                eyebrow={t('form.eyebrow')}
                title={t('form.title')}
                subtitle={t('form.subtitle')}
              />
              <div className="mt-6 md:mt-8">
                <ContactForm />
              </div>
            </section>

            {/* A sibling of the form, not a child — the direct-lines column is
                an alternative to the form, not part of it. */}
            <aside aria-labelledby="contact-aside-heading" className="lg:col-span-5">
              <ContactAside />
            </aside>
          </div>

          <OfficeSwitcher />
          <ContactFaq />
        </div>
      </div>
    </div>
  );
}
