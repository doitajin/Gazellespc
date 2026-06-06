
'use client';

import { useParams } from 'next/navigation';
import { usePathname as useNextIntlPathname } from '@/navigation';
import { createContext, useContext, ReactNode } from 'react';
import { services, Service } from '@/lib/services';
import { industries, Industry } from '@/lib/industries';

interface NavigationContextType {
  pathname: string;
  params: ReturnType<typeof useParams>;
  currentItem: Service | Industry | null;
}

const NavigationContext = createContext<NavigationContextType | undefined>(undefined);

export const NavigationProvider = ({ children }: { children: ReactNode }) => {
  const pathname = useNextIntlPathname();
  const params = useParams();

  let currentItem: Service | Industry | null = null;
  if (params && typeof params.slug === 'string') {
    let slug: string;
    try {
      // Decode the slug from the URL params to handle encoded characters (like in Arabic)
      slug = decodeURIComponent(params.slug);
    } catch (e) {
      // If decoding fails, use the raw slug. This is a fallback.
      slug = params.slug;
    }
    
    currentItem = services.find(s => s.slug === slug || s.arabicSlug === slug) || 
                  industries.find(i => i.slug === slug || i.arabicSlug === slug) || 
                  null;
  }

  const value = {
    pathname,
    params,
    currentItem,
  };

  return (
    <NavigationContext.Provider value={value}>
      {children}
    </NavigationContext.Provider>
  );
};

export const useNavigationContext = () => {
  const context = useContext(NavigationContext);
  if (context === undefined) {
    throw new Error('useNavigationContext must be used within a NavigationProvider');
  }
  return context;
};
