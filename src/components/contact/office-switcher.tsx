'use client';

import { useTranslations } from 'next-intl';
import { LuArrowUpRight, LuMail, LuMapPin, LuPhone } from 'react-icons/lu';

import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import { Reveal } from '@/components/reveal';
import { event } from '@/lib/analytics-events';
import SectionHeading from '@/components/sections/section-heading';

const MUSCAT_MAP =
  'https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3656.41739502697!2d58.383816!3d23.588824!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x3e91ffbb171dce91%3A0x5a6be4c2553d2d37!2sGazelle%20business%20solutions!5e0!3m2!1sen!2som!4v1720512844141!5m2!1sen!2som';
const MUSCAT_DIRECTIONS = 'https://www.google.com/maps/dir/?api=1&destination=23.588824,58.383816';

const INDIA_MAP =
  'https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3949.44433748366!2d77.4070349!3d8.1874498!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x3ba8586e457df191%3A0xe1f71adf2d91d203!2sGazelle%20Business%20Solutions%20Pvt.%20Ltd.!5e0!3m2!1sen!2som!4v1720512901287!5m2!1sen!2som';
const INDIA_DIRECTIONS = 'https://www.google.com/maps/dir/?api=1&destination=8.1874498,77.4070349';

const LABEL = 'text-[0.66rem] font-medium uppercase tracking-[0.16em] text-muted-foreground';
const LINK =
  'text-foreground underline decoration-border decoration-1 underline-offset-4 transition-colors hover:text-accent-ink hover:decoration-accent/60';

/**
 * Replaces the old two-column wall of always-on Google Maps iframes. Only the
 * active office's map is mounted, so the page ships one embed instead of two —
 * roughly half the third-party weight and no layout shift from a half-loaded
 * second map. Tabs also collapse cleanly on mobile, where two 350px maps
 * stacked vertically made the page feel endless.
 */
export default function OfficeSwitcher() {
  const t = useTranslations('ContactPage');

  const offices = [
    {
      id: 'muscat',
      tab: t('offices.tabMuscat'),
      city: 'Muscat',
      name: t('omanOffice'),
      role: t('offices.roleMuscat'),
      address: t('omanAddress'),
      phones: ['+968 79223620', '+968 97400919'],
      emails: ['ajin@gazellespc.com', 'Info@gazellespc.com'],
      map: MUSCAT_MAP,
      directions: MUSCAT_DIRECTIONS,
    },
    {
      id: 'nagercoil',
      tab: t('offices.tabIndia'),
      city: 'Nagercoil',
      name: t('indiaOffice'),
      role: t('offices.roleIndia'),
      address: t('indiaAddress'),
      phones: ['+91 8122017770'],
      emails: ['Info@gazellespc.com'],
      map: INDIA_MAP,
      directions: INDIA_DIRECTIONS,
    },
    {
      id: 'dubai',
      tab: t('offices.tabDubai'),
      city: 'Dubai',
      name: t('dubaiPartners'),
      role: t('strategicAlliance'),
      address: t('strategicAllianceDesc'),
      phones: [],
      emails: ['Info@gazellespc.com'],
      map: null,
      directions: null,
    },
  ];

  return (
    <section id="offices" aria-labelledby="offices-heading" className="scroll-mt-32">
      <SectionHeading
        id="offices-heading"
        eyebrow={t('offices.eyebrow')}
        title={t('offices.title')}
        subtitle={t('offices.subtitle')}
      />

      <Reveal variant="rise" duration={0.5} delay={0.05} className="mt-6 md:mt-8">
        <Tabs defaultValue="muscat">
          <TabsList
            aria-label={t('offices.tabsLabel')}
            className="inline-flex h-auto w-full flex-wrap justify-start gap-1 rounded-xl border border-border/60 bg-secondary/40 p-1.5 md:w-auto"
          >
            {offices.map((office) => (
              <TabsTrigger
                key={office.id}
                value={office.id}
                className="flex-1 whitespace-normal rounded-lg px-3 py-2.5 text-center text-sm font-medium leading-tight text-muted-foreground transition-colors data-[state=active]:bg-background data-[state=active]:text-foreground data-[state=active]:shadow-none md:flex-none md:whitespace-nowrap md:px-4"
              >
                {office.tab}
              </TabsTrigger>
            ))}
          </TabsList>

          {offices.map((office) => (
            <TabsContent
              key={office.id}
              value={office.id}
              className="mt-5 rounded-2xl border border-border/60 bg-card/50 p-5 md:mt-6 md:p-6"
            >
              <div
                className={
                  office.map
                    ? 'grid gap-6 lg:grid-cols-2 lg:items-start'
                    : 'grid gap-6'
                }
              >
                <div>
                  <h3 className="font-headline text-xl font-normal tracking-tight text-foreground md:text-2xl">
                    {office.name}
                  </h3>
                  <p className="mt-1 text-sm text-muted-foreground">{office.role}</p>

                  <div className="mt-5 space-y-4">
                    <div className="flex items-start gap-3">
                      <LuMapPin aria-hidden="true" className="mt-0.5 h-4 w-4 shrink-0 text-accent-ink" />
                      <div>
                        <p className={LABEL}>{t('address')}</p>
                        <p className="mt-1 max-w-sm text-sm leading-relaxed text-foreground">
                          {office.address}
                        </p>
                        {office.directions ? (
                          <a
                            href={office.directions}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="group mt-2 inline-flex items-center gap-1 text-sm font-medium text-accent-ink"
                          >
                            {t('offices.directions')}
                            <LuArrowUpRight
                              aria-hidden="true"
                              className="h-3.5 w-3.5 transition-transform duration-300 ease-out group-hover:-translate-y-0.5 group-hover:translate-x-0.5 rtl:-scale-x-100"
                            />
                          </a>
                        ) : null}
                      </div>
                    </div>

                    {office.phones.length > 0 ? (
                      <div className="flex items-start gap-3">
                        <LuPhone aria-hidden="true" className="mt-0.5 h-4 w-4 shrink-0 text-accent-ink" />
                        <div>
                          <p className={LABEL}>{t('phone')}</p>
                          <ul className="mt-1 space-y-1">
                            {office.phones.map((phone) => (
                              <li key={phone}>
                                <a
                                  href={`tel:${phone.replace(/[^+\d]/g, '')}`}
                                  dir="ltr"
                                  className={LINK}
                                  onClick={() =>
                                    event({ action: 'click_phone', category: 'contact', label: phone })
                                  }
                                >
                                  {phone}
                                </a>
                              </li>
                            ))}
                          </ul>
                        </div>
                      </div>
                    ) : null}

                    <div className="flex items-start gap-3">
                      <LuMail aria-hidden="true" className="mt-0.5 h-4 w-4 shrink-0 text-accent-ink" />
                      <div>
                        <p className={LABEL}>{t('email')}</p>
                        <ul className="mt-1 space-y-1">
                          {office.emails.map((email) => (
                            <li key={email}>
                              <a
                                href={`mailto:${email}`}
                                dir="ltr"
                                className={LINK}
                                onClick={() =>
                                  event({ action: 'click_email', category: 'contact', label: email })
                                }
                              >
                                {email}
                              </a>
                            </li>
                          ))}
                        </ul>
                      </div>
                    </div>

                    {office.id === 'muscat' ? (
                      <div className="border-t border-border/60 pt-4">
                        <p className={LABEL}>{t('aside.hoursLabel')}</p>
                        <p className="mt-1 text-sm text-foreground">{t('aside.hours')}</p>
                      </div>
                    ) : null}
                  </div>
                </div>

                {office.map ? (
                  <div className="overflow-hidden rounded-xl border border-border/60">
                    <iframe
                      src={office.map}
                      title={t('offices.mapTitle', { city: office.city })}
                      loading="lazy"
                      allowFullScreen
                      referrerPolicy="no-referrer-when-downgrade"
                      className="h-[300px] w-full lg:h-[360px]"
                      style={{ border: 0 }}
                    />
                  </div>
                ) : (
                  <div className="rounded-xl border border-dashed border-border/70 bg-secondary/20 p-6">
                    <p className="text-sm leading-relaxed text-muted-foreground">
                      {t('uaeInquiriesDesc')}
                    </p>
                  </div>
                )}
              </div>
            </TabsContent>
          ))}
        </Tabs>
      </Reveal>
    </section>
  );
}
