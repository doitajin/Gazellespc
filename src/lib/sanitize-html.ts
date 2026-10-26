/**
 * HTML Sanitization utilities for WordPress content
 * Works on both server and client side to prevent XSS attacks
 */

/**
 * Server-side sanitization using regex-based approach
 * This is used for SSR/SSG contexts where DOMPurify cannot run
 */
function serverSanitize(html: string): string {
  if (!html) return '';
  
  return html
    // Remove script tags and their content
    .replace(/<script\b[^<]*(?:(?!<\/script>)<[^<]*)*<\/script>/gi, '')
    // Remove event handlers (onclick, onerror, onload, etc.)
    .replace(/\s*on\w+\s*=\s*["'][^"']*["']/gi, '')
    .replace(/\s*on\w+\s*=\s*[^\s>]*/gi, '')
    // Remove javascript: protocol
    .replace(/javascript\s*:/gi, '')
    // Remove data: protocol in URLs (potential XSS vector)
    .replace(/data\s*:\s*text\/html/gi, '')
    // Remove vbscript: protocol
    .replace(/vbscript\s*:/gi, '')
    // Remove expression() CSS
    .replace(/expression\s*\(/gi, '')
    // Remove iframe tags
    .replace(/<iframe\b[^<]*(?:(?!<\/iframe>)<[^<]*)*<\/iframe>/gi, '')
    // Remove object tags
    .replace(/<object\b[^<]*(?:(?!<\/object>)<[^<]*)*<\/object>/gi, '')
    // Remove embed tags
    .replace(/<embed\b[^>]*>/gi, '')
    // Remove form tags that could be used for phishing
    .replace(/<form\b[^<]*(?:(?!<\/form>)<[^<]*)*<\/form>/gi, '')
    // Remove style tags with potentially dangerous content
    .replace(/<style\b[^<]*(?:(?!<\/style>)<[^<]*)*<\/style>/gi, '')
    // Remove base tags that could redirect resources
    .replace(/<base\b[^>]*>/gi, '')
    // Remove meta refresh tags
    .replace(/<meta[^>]*http-equiv\s*=\s*["']?refresh["']?[^>]*>/gi, '');
}

/**
 * Server-side title sanitization - strips all HTML and decodes entities
 */
function serverSanitizeTitle(title: string): string {
  if (!title) return '';
  
  return title
    // Remove all HTML tags
    .replace(/<[^>]*>/g, '')
    // Decode common HTML entities
    .replace(/&amp;/g, '&')
    .replace(/&lt;/g, '<')
    .replace(/&gt;/g, '>')
    .replace(/&quot;/g, '"')
    .replace(/&#039;/g, "'")
    .replace(/&#39;/g, "'")
    .replace(/&apos;/g, "'")
    .replace(/&nbsp;/g, ' ')
    // Decode numeric entities
    .replace(/&#(\d+);/g, (_, dec) => String.fromCharCode(parseInt(dec, 10)))
    .replace(/&#x([0-9a-fA-F]+);/g, (_, hex) => String.fromCharCode(parseInt(hex, 16)));
}

/**
 * Sanitizes HTML content to prevent XSS attacks
 * Works on both server and client side
 * 
 * @param html - The HTML string to sanitize
 * @returns Sanitized HTML string safe for dangerouslySetInnerHTML
 * 
 * @example
 * <div dangerouslySetInnerHTML={{ __html: sanitizeHtml(post.content.rendered) }} />
 */
export function sanitizeHtml(html: string): string {
  if (!html) return '';
  return serverSanitize(html);
}

/**
 * Sanitizes WordPress title content
 * Strips all HTML tags and decodes HTML entities
 * 
 * @param title - The title string from WordPress (may contain HTML entities)
 * @returns Plain text title safe for rendering
 */
export function sanitizeTitle(title: string): string {
  if (!title) return '';
  return serverSanitizeTitle(title);
}

/**
 * Decode HTML entities without allowing any HTML
 * Useful for text-only contexts like meta tags, alt text, etc.
 * 
 * @param text - Text that may contain HTML entities
 * @returns Plain text with decoded entities
 */
export function decodeHtmlEntities(text: string): string {
  if (!text) return '';
  return serverSanitizeTitle(text); // Uses same logic
}
