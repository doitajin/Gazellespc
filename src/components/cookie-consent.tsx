
"use client";

import { useState, useEffect } from 'react';
import { Button } from '@/components/ui/button';
import { Link } from '@/navigation';
import Analytics from '@/components/analytics';
import GoogleTagManager from '@/components/google-tag-manager';
import { useTranslations } from 'next-intl';

export default function CookieConsent() {
  const t = useTranslations('CookieConsent');
  const [showConsent, setShowConsent] = useState(false);
  const [analyticsEnabled, setAnalyticsEnabled] = useState(false);
  const [isBarVisible, setIsBarVisible] = useState(false);

  useEffect(() => {
    const syncBar = () => setIsBarVisible(window.scrollY >= 100);
    window.addEventListener('scroll', syncBar, { passive: true });
    syncBar();
    return () => window.removeEventListener('scroll', syncBar);
  }, []);

  useEffect(() => {
    try {
      const consent = localStorage.getItem('cookie_consent');
      if (consent === 'granted') {
        setAnalyticsEnabled(true);
      } else if (consent === null) {
        let shown = false;
        const showConsent = () => {
          if (!shown) {
            shown = true;
            setShowConsent(true);
          }
        };

        // Show after 5 seconds or on scroll
        const timer = setTimeout(showConsent, 5000);

        const handleScroll = () => {
          if (window.scrollY > 100) { // Show after scrolling 100px
            showConsent();
            window.removeEventListener('scroll', handleScroll);
            clearTimeout(timer);
          }
        };

        window.addEventListener('scroll', handleScroll, { passive: true });

        return () => {
          clearTimeout(timer);
          window.removeEventListener('scroll', handleScroll);
        };
      }
    } catch (e) {
      // localStorage is not available
    }
  }, []);

  const acceptConsent = () => {
    try {
      localStorage.setItem('cookie_consent', 'granted');
      setShowConsent(false);
      setAnalyticsEnabled(true);
    } catch (e) {
      // localStorage is not available
    }
  };

  const declineConsent = () => {
    try {
      localStorage.setItem('cookie_consent', 'denied');
      setShowConsent(false);
      setAnalyticsEnabled(false);
    } catch (e) {
      // localStorage is not available
    }
  };

  if (analyticsEnabled) {
    return (
      <>
        <GoogleTagManager />
        <Analytics />
      </>
    );
  }

  if (!showConsent) {
    return null;
  }

  return (
    <div
      className={`fixed inset-x-0 z-[60] p-3 sm:p-4 lg:bottom-0 lg:p-6 transition-[bottom] duration-200 ${
        isBarVisible ? 'bottom-20 lg:bottom-0' : 'bottom-0'
      }`}
    >
      <div className="p-4 sm:p-6 bg-secondary/90 backdrop-blur-lg rounded-lg border border-border/20 shadow-lg max-w-4xl mx-auto flex flex-col md:flex-row items-start md:items-center gap-4 md:gap-6">
        <div className="flex-grow min-w-0">
          <h3 className="font-bold text-base sm:text-lg font-headline leading-snug">{t('title')}</h3>
          <p className="mt-1 text-sm leading-relaxed text-muted-foreground">
            {t.rich('description', {
              link: (chunks) => <Link href="/privacy-policy" className="underline hover:text-primary">{chunks}</Link>
            })}
          </p>
        </div>
        <div className="flex flex-wrap gap-3 w-full md:w-auto justify-end flex-shrink-0">
          <Button variant="outline" onClick={declineConsent}>{t('decline')}</Button>
          <Button onClick={acceptConsent}>{t('acceptAll')}</Button>
        </div>
      </div>
    </div>
  );
}
