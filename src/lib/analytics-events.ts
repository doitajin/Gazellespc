
declare global {
  interface Window {
    gtag: (
      command: 'config' | 'event',
      targetId: string | undefined,
      config?: Record<string, unknown>
    ) => void;
  }
}

type GTagEvent = {
  action: string;
  category?: string;
  label?: string;
  value?: string;
};

export const pageview = (url: string) => {
  if (typeof window.gtag !== 'function' || !process.env.NEXT_PUBLIC_GA_ID) {
    return;
  }
  window.gtag("config", process.env.NEXT_PUBLIC_GA_ID, {
    page_path: url,
  });
};

export const event = ({ action, category, label, value }: GTagEvent) => {
  if (typeof window.gtag !== 'function' || !process.env.NEXT_PUBLIC_GA_ID) {
    return;
  }
  window.gtag("event", action, {
    event_category: category,
    event_label: label,
    value: value,
  });
};
