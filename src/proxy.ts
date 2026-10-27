import createMiddleware from 'next-intl/middleware';
import { routing } from './navigation';

export default createMiddleware(routing);

export const config = {
    // Match root, locale prefixed routes, and all application routes missing a locale prefix
    // Exclude API routes, Next.js / Vercel internals, and static assets with extensions
    matcher: ['/', '/(ar|en)/:path*', '/((?!api|_next|_vercel|.*\\..*).*)']
};
