
"use client";

import { useForm, FormProvider, useFormContext } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import * as z from "zod";
import { Button } from "@/components/ui/button";
import {
  FormControl,
  FormField,
  FormItem,
  FormLabel,
  FormMessage,
} from "@/components/ui/form";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { useToast } from "@/hooks/use-toast";
import { submitQuoteForm } from "@/app/actions";
import React, { useState } from "react";
import { services } from "@/lib/services";
import { industries } from "@/lib/industries";
import { RadioGroup, RadioGroupItem } from "./ui/radio-group";
import { cn } from "@/lib/utils";
import { motion, AnimatePresence } from "framer-motion";
import { Progress } from "./ui/progress";
import { ArrowLeft, Send, Info, X } from "lucide-react";
import { Label } from "./ui/label";
import { Alert, AlertDescription } from "./ui/alert";
import { event } from "@/lib/analytics-events";
import { ScrollArea } from "./ui/scroll-area";
import { CardTitle } from "./ui/card";
import { useQuoteModal } from "@/hooks/use-quote-modal";
import { useTranslations } from "next-intl";
import { THESIS_DURATION, THESIS_EASE, stepEnterVariants } from "@/lib/motion";

const quoteFormSchema = z.object({
  service: z.array(z.string()).refine(value => value.some(item => item), {
    message: "You have to select at least one service.",
  }),
  industry: z.string().min(1, "Please select an industry."),
  budget: z.string().min(1, "Please select a budget range."),
  timeline: z.string().min(1, "Please select a timeline."),
  name: z.string().min(2, { message: "Name must be at least 2 characters." }),
  email: z.string().email({ message: "Please enter a valid email address." }),
  phone: z.string().min(8, { message: "Phone number is required (at least 8 digits)." }),
  message: z.string().min(10, { message: "Message must be at least 10 characters." }),
  honeypot: z.string().optional(),
});

const budgetOptions = [
  "Under OMR 500",
  "OMR 500 - 1,000",
  "OMR 1,000 - 1,500",
  "OMR 1,500 - 2,000",
  "OMR 2,000+",
];

const timelineOptions: { [key: string]: string } = {
  "oneToTwoWeeks": "1-2 Weeks",
  "twoToFourWeeks": "2-4 Weeks",
  "oneToTwoMonths": "1-2 Months",
  "threeToSixMonths": "3-6 Months",
  "sixPlusMonths": "6+ Months",
  "flexible": "Flexible"
};


const totalSteps = 5;

/**
 * Step transition variants — derive from the thesis easing and add a small
 * blur settle on enter so the wizard feels continuous with the hero BlurText.
 * Exit is faster than entrance.
 */
const stepTransitionEnter = {
  duration: THESIS_DURATION.state,
  ease: THESIS_EASE,
};
const stepTransitionExit = {
  duration: THESIS_DURATION.feedback,
  ease: THESIS_EASE,
};

const ServiceSelection = () => {
  const { control, setValue, getValues } = useFormContext<z.infer<typeof quoteFormSchema>>();
  const tServices = useTranslations('Services');

  const handleClick = (serviceSlug: string) => {
    const currentServices = getValues('service') || [];
    const serviceLabel = tServices(`${serviceSlug}.label`);
    const newServices = currentServices.includes(serviceLabel)
      ? currentServices.filter((s: string) => s !== serviceLabel)
      : [...currentServices, serviceLabel];
    setValue('service', newServices, { shouldValidate: true });
  };

  return (
    <FormField
      control={control}
      name="service"
      render={({ field }) => (
        <FormItem>
          <div className="flex flex-wrap gap-3">
            {services.map((item) => {
              const serviceLabel = tServices(`${item.slug}.label`);
              const isSelected = field.value?.includes(serviceLabel);
              return (
                <motion.button
                  key={item.slug}
                  type="button"
                  aria-pressed={isSelected}
                  onClick={() => handleClick(item.slug)}
                  whileTap={{ scale: 0.97 }}
                  transition={{ duration: THESIS_DURATION.feedback, ease: THESIS_EASE }}
                  className={cn(
                    "w-[calc(50%-0.375rem)] sm:w-[calc(33.333%-0.5rem)] flex flex-col items-center justify-center rounded-xl border-2 bg-popover/80 backdrop-blur-sm p-4 cursor-pointer h-full transition-all duration-300 focus-visible:outline focus-visible:outline-2 focus-visible:outline-transparent focus-visible:ring-2 focus-visible:ring-ring",
                    isSelected
                      ? "border-accent bg-accent/10 shadow-[0_0_15px_hsl(var(--accent) / 0.3)] dark:shadow-[0_0_20px_hsl(var(--accent) / 0.4)]"
                      : "border-input hover:border-accent/50 hover:bg-accent/5 hover:shadow-[0_0_10px_hsl(var(--accent) / 0.15)]"
                  )}
                >
                  <item.icon className={cn("h-8 w-8 mb-2 transition-colors", isSelected ? "text-accent-ink" : "text-muted-foreground")} aria-hidden="true" />
                  <span className={cn("text-center text-sm font-medium leading-snug transition-colors", isSelected ? "text-accent-ink font-semibold" : "")}>{serviceLabel}</span>
                </motion.button>
              );
            })}
          </div>
          <FormMessage className="pt-4 text-center" />
        </FormItem>
      )}
    />
  );
};


export default function RequestQuoteWizard() {
  const t = useTranslations('QuoteForm');
  const tA11y = useTranslations('A11y');
  const tIndustries = useTranslations('Industries');
  const { toast } = useToast();
  const { onClose } = useQuoteModal();
  const [currentStep, setCurrentStep] = useState(0);
  const [isSubmitting, setIsSubmitting] = useState(false);

  const methods = useForm<z.infer<typeof quoteFormSchema>>({
    resolver: zodResolver(quoteFormSchema),
    defaultValues: {
      service: [],
      industry: "",
      budget: "",
      timeline: "",
      name: "",
      email: "",
      phone: "",
      message: "",
      honeypot: "",
    },
  });

  const { trigger, handleSubmit, formState: { errors } } = methods;

  const nextStep = async () => {
    let isValid = false;
    if (currentStep === 0) isValid = await trigger("service");
    else if (currentStep === 1) isValid = await trigger("industry");
    else if (currentStep === 2) isValid = await trigger("budget") && await trigger("timeline");
    else if (currentStep === 3) isValid = await trigger("name") && await trigger("email") && await trigger("phone");

    if (isValid) setCurrentStep(prev => prev + 1);
  };

  const prevStep = () => {
    setCurrentStep(prev => prev - 1);
  };

  async function onSubmit(values: z.infer<typeof quoteFormSchema>) {
    setIsSubmitting(true);
    try {
      const result = await submitQuoteForm(values);
      if (result.error) throw new Error(result.error);

      event({
        action: 'generate_lead',
        category: 'engagement',
        label: 'Quote Form Submission',
        value: values.budget
      });

      toast({
        title: t('toast.successTitle'),
        description: t('toast.successDescription'),
      });
      methods.reset();
      setCurrentStep(0);
      onClose();
    } catch (error: any) {
      toast({
        variant: "destructive",
        title: t('toast.errorTitle'),
        description: error.message || t('toast.errorDescription'),
      });
    } finally {
      setIsSubmitting(false);
    }
  }

  const progressValue = ((currentStep + 1) / totalSteps) * 100;

  const translationKeyMap: { [key: string]: string } = {
    'financial-services': 'banking-and-finance',
    'healthcare-sector': 'healthcare-and-pharmaceuticals',
    'energy-and-mining': 'energy-and-mining',
  };

  return (
    <FormProvider {...methods}>
      <div className="flex flex-col h-full">
        <div className="px-6 pt-6 mb-4">
          <Progress value={progressValue} className="mb-4" aria-label={tA11y('quoteProgress')} />
          <div className="flex items-start justify-between gap-4">
            <AnimatePresence mode="wait">
              <motion.div
                key={currentStep}
                variants={stepEnterVariants}
                initial="hidden"
                animate="visible"
                exit="exit"
                transition={stepTransitionEnter}
                className="flex items-center"
              >
                {currentStep === 0 && <CardTitle className="font-headline text-2xl">{t('step1.title')}</CardTitle>}
                {currentStep === 1 && <CardTitle className="font-headline text-2xl">{t('step2.title')}</CardTitle>}
                {currentStep === 2 && <CardTitle className="font-headline text-2xl">{t('step3.title')}</CardTitle>}
                {currentStep === 3 && <CardTitle className="font-headline text-2xl">{t('step4.title')}</CardTitle>}
                {currentStep === 4 && <CardTitle className="font-headline text-2xl">{t('step5.title')}</CardTitle>}
              </motion.div>
            </AnimatePresence>
            <Button variant="ghost" size="icon" onClick={onClose} className="sm:hidden flex-shrink-0">
              <X className="h-5 w-5" />
              <span className="sr-only">{t('close')}</span>
            </Button>
          </div>
        </div>
        <form onSubmit={handleSubmit(onSubmit)} className="flex-grow flex flex-col overflow-hidden">
          <ScrollArea className="flex-grow">
            <div className="px-6 pb-6">
              <AnimatePresence mode="wait">
                <motion.div
                  key={currentStep}
                  variants={stepEnterVariants}
                  initial="hidden"
                  animate="visible"
                  exit="exit"
                  transition={stepTransitionEnter}
                >
                  {currentStep === 0 && <ServiceSelection />}
                  {currentStep === 1 && (
                    <FormField
                      control={methods.control}
                      name="industry"
                      render={({ field }) => (
                        <FormItem>
                          <FormControl>
                            <RadioGroup onValueChange={field.onChange} defaultValue={field.value} className="flex flex-wrap gap-3">
                              {industries.map(item => {
                                const translationSlug = translationKeyMap[item.slug] || item.slug;
                                const industryTitle = tIndustries(`${translationSlug}.title`);
                                const isSelected = field.value === industryTitle;
                                return (
                                  <FormItem key={item.slug} className="w-[calc(50%-0.375rem)] sm:w-[calc(33.333%-0.5rem)]">
                                    <FormControl>
                                      <RadioGroupItem value={industryTitle} id={item.slug} className="sr-only" />
                                    </FormControl>
                                    <motion.div whileTap={{ scale: 0.97 }} transition={{ duration: THESIS_DURATION.feedback, ease: THESIS_EASE }}>
                                      <Label htmlFor={item.slug} className={cn(
                                        "flex flex-col items-center justify-center rounded-xl border-2 bg-popover/80 backdrop-blur-sm p-4 cursor-pointer h-full transition-all duration-300",
                                        isSelected
                                          ? "border-accent bg-accent/10 shadow-[0_0_15px_hsl(var(--accent) / 0.3)] dark:shadow-[0_0_20px_hsl(var(--accent) / 0.4)]"
                                          : "border-input hover:border-accent/50 hover:bg-accent/5 hover:shadow-[0_0_10px_hsl(var(--accent) / 0.15)]"
                                      )}>
                                        <item.icon className={cn("h-8 w-8 mb-2 transition-colors", isSelected ? "text-accent-ink" : "text-muted-foreground")} aria-hidden="true" />
                                        <span className={cn("text-center font-medium transition-colors", isSelected ? "text-accent-ink font-semibold" : "")}>{industryTitle}</span>
                                      </Label>
                                    </motion.div>
                                  </FormItem>
                                );
                              })}
                            </RadioGroup>
                          </FormControl>
                          <FormMessage className="pt-2 text-center" />
                        </FormItem>
                      )}
                    />
                  )}
                  {currentStep === 2 && (
                    <div className="space-y-8">
                      <FormField control={methods.control} name="budget" render={({ field }) => (
                        <FormItem>
                          <FormLabel className="text-lg font-semibold">{t('step3.budgetLabel')}</FormLabel>
                          <FormControl>
                            <RadioGroup onValueChange={field.onChange} defaultValue={field.value} className="flex flex-wrap gap-3 mt-3">
                              {budgetOptions.map(option => {
                                const isSelected = field.value === option;
                                return (
                                  <FormItem key={option} className="w-[calc(50%-0.375rem)] md:w-[calc(33.333%-0.5rem)]">
                                    <FormControl><RadioGroupItem value={option} id={`budget-${option}`} className="sr-only" /></FormControl>
                                    <motion.div whileTap={{ scale: 0.97 }} transition={{ duration: THESIS_DURATION.feedback, ease: THESIS_EASE }}>
                                      <Label htmlFor={`budget-${option}`} className={cn(
                                        "flex items-center justify-center rounded-xl border-2 bg-popover/80 backdrop-blur-sm p-4 cursor-pointer h-full transition-all duration-300 font-medium",
                                        isSelected
                                          ? "border-accent bg-accent/10 text-accent-ink font-semibold shadow-[0_0_15px_hsl(var(--accent) / 0.3)] dark:shadow-[0_0_20px_hsl(var(--accent) / 0.4)]"
                                          : "border-input hover:border-accent/50 hover:bg-accent/5 hover:shadow-[0_0_10px_hsl(var(--accent) / 0.15)]"
                                      )}>{option}</Label>
                                    </motion.div>
                                  </FormItem>
                                );
                              })}
                            </RadioGroup>
                          </FormControl>
                          <FormMessage className="pt-2 text-center" />
                        </FormItem>
                      )} />
                      <FormField control={methods.control} name="timeline" render={({ field }) => (
                        <FormItem>
                          <FormLabel className="text-lg font-semibold">{t('step3.timelineLabel')}</FormLabel>
                          <FormControl>
                            <RadioGroup onValueChange={field.onChange} defaultValue={field.value} className="flex flex-wrap gap-3 mt-3">
                              {Object.entries(timelineOptions).map(([key, value]) => {
                                const isSelected = field.value === value;
                                return (
                                  <FormItem key={key} className="w-[calc(50%-0.375rem)] md:w-[calc(33.333%-0.5rem)]">
                                    <FormControl><RadioGroupItem value={value} id={`timeline-${key}`} className="sr-only" /></FormControl>
                                    <motion.div whileTap={{ scale: 0.97 }} transition={{ duration: THESIS_DURATION.feedback, ease: THESIS_EASE }}>
                                      <Label htmlFor={`timeline-${key}`} className={cn(
                                        "flex items-center justify-center rounded-xl border-2 bg-popover/80 backdrop-blur-sm p-4 cursor-pointer h-full transition-all duration-300 font-medium",
                                        isSelected
                                          ? "border-accent bg-accent/10 text-accent-ink font-semibold shadow-[0_0_15px_hsl(var(--accent) / 0.3)] dark:shadow-[0_0_20px_hsl(var(--accent) / 0.4)]"
                                          : "border-input hover:border-accent/50 hover:bg-accent/5 hover:shadow-[0_0_10px_hsl(var(--accent) / 0.15)]"
                                      )}>
                                        {t(`step3.timelineOptions.${key}`)}
                                      </Label>
                                    </motion.div>
                                  </FormItem>
                                );
                              })}
                            </RadioGroup>
                          </FormControl>
                          <FormMessage className="pt-2 text-center" />
                        </FormItem>
                      )} />
                    </div>
                  )}
                  {currentStep === 3 && (
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                      <FormField control={methods.control} name="name" render={({ field }) => (
                        <FormItem><FormLabel>{t('step4.name')}</FormLabel><FormControl><Input placeholder={t('step4.namePlaceholder')} {...field} /></FormControl><FormMessage /></FormItem>
                      )} />
                      <FormField control={methods.control} name="email" render={({ field }) => (
                        <FormItem><FormLabel>{t('step4.email')}</FormLabel><FormControl><Input placeholder={t('step4.emailPlaceholder')} {...field} /></FormControl><FormMessage /></FormItem>
                      )} />
                      <FormField control={methods.control} name="phone" render={({ field }) => (
                        <FormItem className="md:col-span-2"><FormLabel>{t('step4.phone')}</FormLabel><FormControl><Input placeholder={t('phonePlaceholder')} dir="ltr" {...field} /></FormControl><FormMessage /></FormItem>
                      )} />
                    </div>
                  )}
                  {currentStep === 4 && (
                    <div className="space-y-4">
                      <FormField
                        control={methods.control}
                        name="message"
                        render={({ field }) => (
                          <FormItem>
                            <FormLabel>{t('step5.details')}</FormLabel>
                            <FormControl>
                              <Textarea
                                placeholder={t('step5.detailsPlaceholder')}
                                className="min-h-[160px]"
                                {...field}
                              />
                            </FormControl>
                            <FormMessage />
                          </FormItem>
                        )}
                      />
                      <Alert className="bg-muted text-foreground border-border">
                        <Info className="h-4 w-4" />
                        <AlertDescription>
                          {t('step5.alert')}
                        </AlertDescription>
                      </Alert>
                    </div>
                  )}
                </motion.div>
              </AnimatePresence>
              <FormField control={methods.control} name="honeypot" render={({ field }) => (<FormItem className="hidden"><FormControl><Input tabIndex={-1} {...field} /></FormControl></FormItem>)} />
            </div>
          </ScrollArea>
          <div className="flex justify-between px-6 py-4 mt-auto">
            {currentStep > 0 ? (
              <Button type="button" variant="outline" onClick={prevStep}>
                <ArrowLeft className="h-4 w-4 me-2 rtl:rotate-180" /> {t('previous')}
              </Button>
            ) : <div />}
            {currentStep < totalSteps - 1 ? (
              <Button type="button" variant="shine" onClick={nextStep}>{t('next')}</Button>
            ) : (
              <Button type="submit" variant="shine" disabled={isSubmitting}>
                {isSubmitting ? t('submitting') : t('submit')}
                <Send className="h-4 w-4 ms-2" />
              </Button>
            )}
          </div>
        </form>
      </div>
    </FormProvider>
  );
}
