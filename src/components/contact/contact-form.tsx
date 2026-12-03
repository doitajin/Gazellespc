'use client';

import { useMemo, useState } from 'react';
import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import * as z from 'zod';
import { useTranslations } from 'next-intl';
import { LuArrowRight, LuCheck, LuChevronDown, LuTriangleAlert } from 'react-icons/lu';

import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Textarea } from '@/components/ui/textarea';
import { Form, FormControl, FormField, FormItem, FormLabel, FormMessage } from '@/components/ui/form';
import { Link } from '@/navigation';
import { submitContactForm } from '@/app/actions';
import { event } from '@/lib/analytics-events';
import { cn } from '@/lib/utils';

const TOPICS = ['website', 'seo', 'marketing', 'branding', 'app', 'software', 'other'] as const;

const FIELD = 'h-11 rounded-lg bg-background text-base md:text-sm placeholder:text-muted-foreground';

type Status = 'idle' | 'submitting' | 'success' | 'error';

export default function ContactForm() {
  const t = useTranslations('ContactPage');

  /**
   * The schema is rebuilt per locale so validation messages can be translated
   * at the source. Building it at module scope would freeze English copy into
   * the Arabic page.
   */
  const contactSchema = useMemo(
    () =>
      z.object({
        name: z.string().min(2, { message: t('form.errors.name') }),
        email: z.string().email({ message: t('form.errors.email') }),
        phone: z.string().max(32).optional(),
        company: z.string().max(120).optional(),
        topic: z.string().min(1, { message: t('form.errors.topic') }),
        message: z.string().min(10, { message: t('form.errors.message') }),
        honeypot: z.string().optional(),
      }),
    [t]
  );

  type ContactValues = z.infer<typeof contactSchema>;

  const [status, setStatus] = useState<Status>('idle');

  const form = useForm<ContactValues>({
    resolver: zodResolver(contactSchema),
    defaultValues: {
      name: '',
      email: '',
      phone: '',
      company: '',
      topic: '',
      message: '',
      honeypot: '',
    },
  });

  const { control, handleSubmit, reset } = form;

  async function onSubmit(values: ContactValues) {
    setStatus('submitting');
    try {
      const result = await submitContactForm(values);
      if (result?.error) throw new Error(result.error);

      event({ action: 'generate_lead', category: 'contact', label: values.topic });
      reset();
      setStatus('success');
    } catch {
      setStatus('error');
    }
  }

  if (status === 'success') {
    return (
      <div
        role="status"
        aria-live="polite"
        className="flex min-h-[420px] flex-col items-start justify-center rounded-2xl border border-border/60 bg-secondary/20 p-6 md:p-8"
      >
        <span className="flex h-12 w-12 items-center justify-center rounded-full bg-accent/10 text-accent-ink">
          <LuCheck aria-hidden="true" className="h-6 w-6" />
        </span>
        <h3 className="mt-6 font-headline text-2xl font-light tracking-tight text-foreground">
          {t('form.successTitle')}
        </h3>
        <p className="mt-3 max-w-md text-base leading-relaxed text-muted-foreground">
          {t('form.successBody')}
        </p>
        <Button
          type="button"
          variant="outline"
          onClick={() => setStatus('idle')}
          className="mt-7 h-11 rounded-lg px-5 text-sm font-medium"
        >
          {t('form.successAgain')}
        </Button>
      </div>
    );
  }

  return (
    <Form {...form}>
      <form
        onSubmit={handleSubmit(onSubmit)}
        noValidate
        className="rounded-2xl border border-border/60 bg-card/60 p-5 md:p-6"
      >
        <div className="grid gap-x-5 gap-y-5 sm:grid-cols-2">
          <FormField
            control={control}
            name="name"
            render={({ field }) => (
              <FormItem>
                <FormLabel>{t('form.name')}</FormLabel>
                <FormControl>
                  <Input
                    {...field}
                    autoComplete="name"
                    placeholder={t('form.namePlaceholder')}
                    className={FIELD}
                  />
                </FormControl>
                <FormMessage />
              </FormItem>
            )}
          />

          <FormField
            control={control}
            name="email"
            render={({ field }) => (
              <FormItem>
                <FormLabel>{t('form.email')}</FormLabel>
                <FormControl>
                  <Input
                    {...field}
                    type="email"
                    inputMode="email"
                    autoComplete="email"
                    placeholder={t('form.emailPlaceholder')}
                    className={FIELD}
                  />
                </FormControl>
                <FormMessage />
              </FormItem>
            )}
          />

          <FormField
            control={control}
            name="phone"
            render={({ field }) => (
              <FormItem>
                <FormLabel className="flex items-baseline justify-between gap-2">
                  <span>{t('form.phone')}</span>
                  <span className="text-[0.7rem] font-normal text-muted-foreground">
                    {t('form.optional')}
                  </span>
                </FormLabel>
                <FormControl>
                  <Input
                    {...field}
                    type="tel"
                    inputMode="tel"
                    autoComplete="tel"
                    placeholder={t('form.phonePlaceholder')}
                    className={cn(FIELD, 'rtl:text-right')}
                    /* Keep digits and the leading + in logical order, then
                       re-align to the start edge of the RTL form. */
                    dir="ltr"
                  />
                </FormControl>
                <FormMessage />
              </FormItem>
            )}
          />

          <FormField
            control={control}
            name="company"
            render={({ field }) => (
              <FormItem>
                <FormLabel className="flex items-baseline justify-between gap-2">
                  <span>{t('form.company')}</span>
                  <span className="text-[0.7rem] font-normal text-muted-foreground">
                    {t('form.optional')}
                  </span>
                </FormLabel>
                <FormControl>
                  <Input
                    {...field}
                    autoComplete="organization"
                    placeholder={t('form.companyPlaceholder')}
                    className={FIELD}
                  />
                </FormControl>
                <FormMessage />
              </FormItem>
            )}
          />

          <FormField
            control={control}
            name="topic"
            render={({ field }) => (
              <FormItem className="sm:col-span-2">
                <FormLabel>{t('form.topic')}</FormLabel>
                <div className="relative">
                  <FormControl>
                    <select
                      {...field}
                      className={cn(
                        FIELD,
                        'w-full appearance-none border border-input px-3 pe-10 text-foreground',
                        'focus-visible:outline focus-visible:outline-2 focus-visible:outline-transparent focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 focus-visible:ring-offset-background',
                        !field.value && 'text-muted-foreground'
                      )}
                    >
                      <option value="">{t('form.topicPlaceholder')}</option>
                      {TOPICS.map((topic) => (
                        <option key={topic} value={t(`form.topics.${topic}`)}>
                          {t(`form.topics.${topic}`)}
                        </option>
                      ))}
                    </select>
                  </FormControl>
                  <LuChevronDown
                    aria-hidden="true"
                    className="pointer-events-none absolute end-3 top-1/2 h-4 w-4 -translate-y-1/2 text-muted-foreground"
                  />
                </div>
                <FormMessage />
              </FormItem>
            )}
          />

          <FormField
            control={control}
            name="message"
            render={({ field }) => (
              <FormItem className="sm:col-span-2">
                <FormLabel>{t('form.message')}</FormLabel>
                <FormControl>
                  <Textarea
                    {...field}
                    rows={5}
                    placeholder={t('form.messagePlaceholder')}
                    className="min-h-[132px] resize-y rounded-lg bg-background text-base md:text-sm placeholder:text-muted-foreground"
                  />
                </FormControl>
                <FormMessage />
              </FormItem>
            )}
          />

          {/* Honeypot — pushed off-canvas rather than display:none so bots that
              skip hidden inputs still fill it in. */}
          <FormField
            control={control}
            name="honeypot"
            render={({ field }) => (
              <FormItem className="absolute -left-[9999px] h-0 w-0 overflow-hidden" aria-hidden="true">
                <FormLabel>{t('form.honeypotLabel')}</FormLabel>
                <FormControl>
                  <Input {...field} tabIndex={-1} autoComplete="off" />
                </FormControl>
              </FormItem>
            )}
          />
        </div>

        {status === 'error' ? (
          <div
            role="alert"
            className="mt-6 flex items-start gap-3 rounded-lg border border-destructive/40 bg-destructive/5 p-4 text-sm text-destructive"
          >
            <LuTriangleAlert aria-hidden="true" className="mt-0.5 h-4 w-4 shrink-0" />
            <div>
              <p className="font-medium">{t('form.errorTitle')}</p>
              <p className="mt-1 text-destructive/90">{t('form.errorBody')}</p>
            </div>
          </div>
        ) : null}

        <div className="mt-6 flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
          <p className="max-w-xs text-xs leading-relaxed text-muted-foreground">
            {t('form.privacy')}{' '}
            <Link
              href="/privacy-policy"
              className="text-accent-ink underline decoration-accent/40 underline-offset-2 transition-colors hover:decoration-accent"
            >
              {t('form.privacyLink')}
            </Link>
          </p>

          <Button
            type="submit"
            size="lg"
            disabled={status === 'submitting'}
            className="group h-12 w-full shrink-0 px-7 text-sm font-medium sm:w-auto"
          >
            {status === 'submitting' ? t('form.submitting') : t('form.submit')}
            <LuArrowRight
              aria-hidden="true"
              className="ms-2 h-4 w-4 transition-transform duration-300 ease-out group-hover:translate-x-0.5 rtl:rotate-180 rtl:group-hover:-translate-x-0.5"
            />
          </Button>
        </div>
      </form>
    </Form>
  );
}
