'use client';

import { useTranslations } from 'next-intl';
import { LuClock, LuMail, LuPhone } from 'react-icons/lu';

import { WhatsappIcon } from '@/components/icons';
import { event } from '@/lib/analytics-events';

const WHATSAPP_NUMBER = '96879223620';
const PHONES = ['+968 79223620', '+968 97400919'];
const EMAILS = ['Info@gazellespc.com', 'ajin@gazellespc.com'];
const STEPS = [1, 2, 3] as const;

const LABEL = 'text-[0.66rem] font-medium uppercase tracking-[0.16em] text-muted-foreground';
const LINK =
  'text-foreground underline decoration-border decoration-1 underline-offset-4 transition-colors hover:text-accent-ink hover:decoration-accent/60';

/**
 * The "don't make me fill in a form" column. Sits beside the form so a visitor
 * who would rather call, message or e-mail has a first-class path instead of
 * scrolling to the footer, and so the page states its response commitment
 * before asking for anything.
 */
export default function ContactAside() {
  const t = useTranslations('ContactPage');
  const whatsappHref = `https://api.whatsapp.com/send?phone=${WHATSAPP_NUMBER}&text=${encodeURIComponent(
    t('heroWhatsappMessage')
  )}`;

  return (
    <div className="rounded-2xl border border-border/60 bg-secondary/25 p-5 md:p-6">
      <h2
        id="contact-aside-heading"
        className="font-headline text-xl font-normal tracking-tight text-foreground md:text-2xl"
      >
        {t('aside.title')}
      </h2>
      <p className="mt-1.5 text-sm text-muted-foreground">{t('aside.subtitle')}</p>

      <a
        href={whatsappHref}
        target="_blank"
        rel="noopener noreferrer"
        onClick={() => event({ action: 'click_whatsapp', category: 'contact', label: 'aside' })}
        className="mt-5 flex h-12 w-full items-center justify-center gap-2 rounded-lg bg-emerald-600 text-sm font-medium text-white transition-colors hover:bg-emerald-700 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 focus-visible:ring-offset-background"
      >
        <WhatsappIcon className="h-4 w-4" aria-hidden="true" />
        {t('heroWhatsappLabel')}
      </a>

      <dl className="mt-5 space-y-4 border-t border-border/60 pt-5">
        <div className="flex items-start gap-3">
          <LuPhone aria-hidden="true" className="mt-0.5 h-4 w-4 shrink-0 text-accent-ink" />
          <div>
            <dt className={LABEL}>{t('aside.phoneLabel')}</dt>
            <dd className="mt-1 space-y-1">
              {PHONES.map((phone) => (
                <a
                  key={phone}
                  href={`tel:${phone.replace(/[^+\d]/g, '')}`}
                  dir="ltr"
                  className={`block ${LINK}`}
                  onClick={() => event({ action: 'click_phone', category: 'contact', label: phone })}
                >
                  {phone}
                </a>
              ))}
            </dd>
          </div>
        </div>

        <div className="flex items-start gap-3">
          <LuMail aria-hidden="true" className="mt-0.5 h-4 w-4 shrink-0 text-accent-ink" />
          <div>
            <dt className={LABEL}>{t('aside.emailLabel')}</dt>
            <dd className="mt-1 space-y-1">
              {EMAILS.map((email) => (
                <a
                  key={email}
                  href={`mailto:${email}`}
                  dir="ltr"
                  className={`block ${LINK}`}
                  onClick={() => event({ action: 'click_email', category: 'contact', label: email })}
                >
                  {email}
                </a>
              ))}
            </dd>
          </div>
        </div>

        <div className="flex items-start gap-3">
          <LuClock aria-hidden="true" className="mt-0.5 h-4 w-4 shrink-0 text-accent-ink" />
          <div>
            <dt className={LABEL}>{t('aside.hoursLabel')}</dt>
            <dd className="mt-1 text-sm leading-relaxed text-foreground">{t('aside.hours')}</dd>
            <dd className="mt-0.5 text-xs text-muted-foreground">{t('aside.timezone')}</dd>
          </div>
        </div>
      </dl>

      <div className="mt-5 border-t border-border/60 pt-5">
        <p className={LABEL}>{t('aside.nextTitle')}</p>
        <ol className="mt-3 space-y-3.5">
          {STEPS.map((step) => (
            <li key={step} className="flex gap-3">
              <span
                aria-hidden="true"
                className="font-headline text-sm font-normal tabular-nums text-accent-ink"
              >
                {String(step).padStart(2, '0')}
              </span>
              <div>
                <p className="text-sm font-medium leading-snug text-foreground">
                  {t(`aside.step${step}Title`)}
                </p>
                <p className="mt-1 text-sm leading-relaxed text-muted-foreground">
                  {t(`aside.step${step}Body`)}
                </p>
              </div>
            </li>
          ))}
        </ol>
      </div>
    </div>
  );
}
