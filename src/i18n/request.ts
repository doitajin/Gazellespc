import {getRequestConfig} from 'next-intl/server';
import {notFound} from 'next/navigation';
import {locales} from '@/navigation';
 
export default getRequestConfig(async ({ requestLocale }) => {
  // requestLocale may be a string or a Promise<string>; await to normalize
  const locale = await (requestLocale as Promise<string> | string);

  // Validate that the incoming `locale` parameter is valid
  if (!locales.includes(locale as any)) notFound();

  return {
    locale,
    messages: (await import(`../messages/${locale}.json`)).default,
  };
});
