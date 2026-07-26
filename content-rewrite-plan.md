# Gazelle Business Solutions — Content Rewrite Plan

> Created: July 2026
> Based on content.md (Content Writing Skill), .agents/skills/ (Design & Redesign Skills), SEO best practices, and full codebase audit

---

## Table of Contents

1. [Executive Summary](#1-executive-summary)
2. [Audit Findings](#2-audit-findings)
3. [Content Compliance Scorecard](#3-content-compliance-scorecard)
4. [Banned Words and Patterns](#4-banned-words--patterns)
5. [Design Constraints](#5-design-constraints)
6. [Phase 1 - Homepage](#6-phase-1--homepage-content-rewrite)
7. [Phase 2 - CTA Section](#7-phase-2--cta-section-rewrite)
8. [Phase 3 - About Page](#8-phase-3--about-page-content-rewrite)
9. [Phase 4 - Service Pages (12)](#9-phase-4--service-pages-content-rewrite)
10. [Phase 5 - Industry Pages (14)](#10-phase-5--industry-pages-content-rewrite)
11. [Phase 6 - Arabic Content](#11-phase-6--arabic-content-rewrite)
12. [Phase 7 - Global Fixes](#12-phase-7--global-fixes)
13. [Phase 8 - SEO Audit and Metadata](#13-phase-8--seo-audit--metadata)
14. [Files Modified Summary](#14-files-modified-summary)
15. [Execution Order](#15-execution-order)

## 1. Executive Summary

### Current State
- **Content compliance vs content.md guidelines: ~55-60%**
- Multiple cliches, generic agency language, and company-focused copy throughout
- Several hardcoded English strings bypassing the i18n system
- Arabic i18n infrastructure is fully built and ready - just needs better content
- No storytelling elements exist anywhere on the site
- SEO metadata has inconsistencies (key naming, provider names, truncated keywords)

### Scope
| Metric | Count |
|---|---|
| Files modified | ~35-40 |
| English content lines rewritten | ~300+ |
| Arabic content lines rewritten | ~300+ |
| TSX files updated (hardcoded strings) | 8-10 |
| Service pages rewritten | 12 |
| Industry pages rewritten | 14 |
| Bug fixes | 2 |
| SEO metadata fixes | ~26 pages |

### What Stays Unchanged
- All colors, design tokens, CSS variables
- All component architecture and UI components
- LiquidEther hero animation
- shadcn/ui component library
- All routing structure and URL slugs
- All i18n infrastructure (next-intl, RTL support)
- Font choices (PT Sans, Poppins)
- All existing animations and motion patterns

---

## 2. Audit Findings

### 2.1 Content Quality Assessment

| Guideline (from content.md) | Status | Notes |
|---|---|---|
| Customer-first language (70/30) | PARTIAL | Branding + Digital Marketing good; Website Design + Homepage company-focused |
| No cliches | FAILS | "end-to-end", "cutting-edge", "seamless", "scalable", "elevate", "excellence" |
| Benefits before features | PARTIAL | Industry pages lead with benefits; service pages lead with features |
| No keyword stuffing | GOOD | SEO handled naturally overall |
| Natural SEO | GOOD | Location-specific terms used naturally |
| Active voice | GOOD | Most content uses active voice |
| Short paragraphs (2-4 sentences) | GOOD | Content is scannable |
| Grade 7-9 reading level | GOOD | Most content is accessible |
| Trust-building elements | PARTIAL | Process sections exist but no transparency about pricing or timelines |
| Local relevance (Oman/GCC) | EXCELLENT | Thawani, WhatsApp, CR numbers, PDPL, Oman Vision 2040 present |
| Storytelling | MISSING | Almost no storytelling elements anywhere |
| No fake statistics | QUESTIONABLE | Metrics like "247 projects" + "96% satisfaction" are unsourced |
| CTA variety | PARTIAL | Homepage has good CTAs; service pages have no CTAs |
| Every service answers: Why, Who, How, Results, Why Gazelle, What is next | PARTIAL | Most cover "what" and "how"; miss "who needs it" and "what happens next" |

### 2.2 Current Cliches Found

| Cliche / Generic Phrase | Location | Violation |
|---|---|---|
| "We provide a full suite of digital services designed to meet your unique business needs and drive success." | en.json - HomePage.servicesSubtitle | "We provide..." / generic |
| "Measurable results that demonstrate our commitment to excellence" | en.json - HomePage metrics subtitle | "excellence" / self-congratulatory |
| "How We Deliver Excellence" | en.json - HomePage.processTitle | Self-congratulatory |
| "End-to-end solutions tailored to your unique needs, delivering consistent and scalable results." | en.json - HomePage.processSubtitle | "end-to-end", "scalable" |
| "cutting-edge technology and seamless user experiences" | en.json - HomePage.industriesSubtitle | "cutting-edge", "seamless" |
| "Ready to Elevate Your Business?" | en.json - CtaForm.title | "Elevate" |
| "We engineer intuitive, high-performance websites that deliver flawless user experiences." | en.json - web-design company longDescription | "flawless", "intuitive" |
| "To empower ambitious brands with innovative digital solutions that drive measurable growth..." | en.json - AboutPage.missionDescription | Template mission statement |
| "To be the foremost digital partner in the GCC..." | en.json - AboutPage.visionDescription | Self-congratulatory |
| "We bring innovation and artistic flair to every project." | en.json - AboutPage.qualities.creatives | Generic |
| "We strive for the highest standards in our work." | en.json - AboutPage.qualities.excellence | Most cliched sentence in corporate writing |
| "The passionate minds behind our success" | about/page.tsx - Team subtitle | Cliche |
| "Our Impact in Numbers" | home-page-client.tsx - Stats section heading | Generic (also hardcoded, bypasses i18n) |

### 2.3 Structural Gaps

#### Service Pages (per content.md: Hero > Customer Problem > Solution > Benefits > Approach > Process > Industries > Why Gazelle > FAQ > CTA)

| Element | Current Status |
|---|---|
| Customer problem statement | Missing from all service pages |
| Storytelling | Missing from all service pages |
| "Who needs it?" framing | Missing |
| "What happens next?" / CTA | Missing from most service pages |
| Industries served section | Missing from most service pages |
| Why Gazelle (specific) | PARTIAL - exists but generic in places |

#### Industry Pages

| Element | Current Status |
|---|---|
| FAQ section | Missing from all industry pages |
| CTA section at bottom | Missing from all industry pages |
| "Why Gazelle" section | Missing from all industry pages |
| Customer challenge framing | Missing - pages jump straight into features |

### 2.4 i18n and Code Issues

| Issue | File(s) | Impact |
|---|---|---|
| Hardcoded "Our Impact in Numbers" + "Measurable results..." | home-page-client.tsx:38-41 | Bypasses translation system |
| Hardcoded "Industries We Serve" badge | industries/[slug]/page.tsx:209 | Appears same in both EN/AR |
| Hardcoded "Home" breadcrumb label | breadcrumbs.tsx:35 | Not translated |
| Provider name inconsistency: "Gazelle SPC" vs "Gazelle Business Solutions" | services and industry page.tsx | JSON-LD inconsistency |
| Hardcoded price "500 OMR" in JSON-LD | services/[slug]/page.tsx:93 | Not a real pricing model |
| Global FAQ file not i18nd | src/lib/faq.ts | Only in English |
| Duplicate promise section | about/page.tsx:331-343 | Rendered twice |
| Truncated seo.keywords (trailing comma) | en.json - multiple services | Never consumed by metadata anyway |
| Metadata key naming inconsistency | services (nested seo.title) vs industries (flat seoTitle) | Maintenance burden |
| Industry OG images all use generic /og-image.png | industries/[slug]/page.tsx | Poor social sharing |


---

## 3. Content Compliance Scorecard

### Per-Service Quality Rating (Worst to Best)

| Rank | Service | Current Quality | Main Issues |
|---|---|---|---|
| 12 (worst) | Website Design | 3/10 | "flawless user experiences", pure buzzwords |
| 11 | WordPress Development | 4/10 | Generic, lacks local context |
| 10 | PageSpeed Optimization | 4/10 | Generic tech description |
| 9 | E-commerce Development | 5/10 | Needs Thawani/COD/Oman logistics context |
| 8 | WordPress Optimization | 5/10 | Generic |
| 7 | Mobile App Development | 5/10 | Generic |
| 6 | ERP Solutions | 5/10 | Generic |
| 5 | Social Media | 6/10 | Decent, can improve |
| 4 | Cybersecurity | 6/10 | Decent, some local context |
| 3 | AI Solutions | 7/10 | Good local context, some vague claims |
| 2 | Digital Marketing | 8/10 | Excellent local context ("built for the Omani reality") |
| 1 (best) | Branding | 9/10 | Specific, grounded, best content.md alignment |

---

## 4. Banned Words and Patterns

### From content.md
| Banned | Replace With |
|---|---|
| "We are the leading company..." | Demonstrate expertise naturally |
| "We provide high quality..." | Show, don't tell |
| "We have years of experience..." | Reference experience through specific examples |
| "We are one of the best..." | Let work speak for itself |

### From redesign-existing-projects SKILL.md
| Banned Phrase | Example Alternative |
|---|---|
| Elevate | Rephrase entirely |
| Seamless | Works perfectly on every device |
| Unleash | Rephrase entirely |
| Next-Gen | Modern / Built for todays needs |
| Game-changer | Transforms how you / Solves |
| Delve | Rephrase entirely |
| Tapestry | Rephrase entirely |
| "In the world of..." | Rephrase entirely |
| Exclamation marks in success messages | Remove. Be confident, not loud |
| "Oops!" error messages | "Connection failed. Please try again." |
| Fake round numbers (99.99%, 50%) | Use organic data (47.2%, .00) |

### From content.md CTA Philosophy
| Banned | Recommended |
|---|---|
| "Contact us today" | "Lets discuss your project" |
| "Contact us today" | "Book a free consultation" |
| "Contact us today" | "Request your custom quotation" |
| "Contact us today" | "Tell us about your business goals" |
| "Contact us today" | "See whats possible for your business" |
| "Contact us today" | "Lets build something your customers will remember" |

---

## 5. Design Constraints

### Do NOT Change
- Color scheme (HSL tokens in globals.css)
  - Accent: 203 100% 50% (vibrant sky blue)
  - Primary: 224 93% 2% (dark navy)
  - Background light: 222 83% 98% (light blue-gray)
  - Background dark: 224 93% 4% (very dark navy)
- Fonts: PT Sans (body), Poppins (headlines)
- Component architecture (shadcn/ui, all UI components)
- LiquidEther hero animation
- All routing structure and URL slugs
- i18n infrastructure (next-intl, RTL support)
- Any existing animations or motion patterns

### Do Improve
- **Content only** - copy, messaging, tone, metadata
- Move hardcoded strings to i18n system
- Add missing structural sections (FAQs, CTAs, "Why Gazelle", customer problems)
- Fix bugs (duplicate about section, breadcrumbs i18n)
- Fix SEO inconsistencies (metadata keys, provider names, OG images)

---

## 6. Phase 1 - Homepage Content Rewrite

**Files affected:**
- src/messages/en.json - Index and HomePage.* namespaces
- src/messages/ar.json - same namespaces
- src/app/[locale]/home-page-client.tsx - hardcoded strings (lines ~38-70)

### 6.1 Hero Section

**Current:**
- Badge: "Omans Trusted Digital Agency"
- Heading: "Grow Your Omani Business Online"
- Subtext: "Get more WhatsApp orders, rank #1 on Google in Muscat, and dominate your local market with a fully bilingual website."

**Assessment:** Heading decent but generic. Badge self-congratulatory (content.md: "Never sound like We are the leading company..."). Subtext is excellent - specific, concrete, local.

**Plan:**
- Remove or replace badge with customer-facing value statement
- Rewrite heading to be more specific and benefit-driven
- Keep subtext as-is (best part of homepage)

### 6.2 Services Section

**Current subtitle:**
> "We provide a full suite of digital services designed to meet your unique business needs and drive success."

**Plan:**
- Rewrite to be 100% customer-focused
- Drop "We provide" - lead with customer need
- Ground in Omani business reality

**Draft direction:**
> "Your customers expect your business to have a professional website, show up on Google, and engage on social media. We help you deliver all of it."

### 6.3 Stats Section

**Current (hardcoded in TSX):**
- Heading: "Our Impact in Numbers"
- Subtitle: "Measurable results that demonstrate our commitment to excellence"

**Plan:**
- Move both strings to i18n
- Rewrite heading to customer-focused: "What businesses like yours achieve with us"
- Rewrite subtitle: remove "excellence", be specific
- Add context to metrics so they do not read as fabricated

**Stats data (from companyMetrics.json):**
- 9 years in business
- 247 projects completed
- 96% client satisfaction
- 24 team members
- 12 countries served
- 156% average ROI

### 6.4 Process Section

**Current:**
- Title: "How We Deliver Excellence"
- Subtitle: "End-to-end solutions tailored to your unique needs, delivering consistent and scalable results."

**Plan:**
- Title to "How your project takes shape" (customer-centric)
- Subtitle to "A transparent process so you always know what is happening and when."

### 6.5 Industries Section

**Current subtitle:**
> "We provide tailored digital solutions across multiple industries, helping businesses innovate, grow, and stay ahead in a competitive market. From construction to healthcare, our expertise ensures cutting-edge technology and seamless user experiences."

**Plan:**
- Remove "cutting-edge", "seamless", "innovate, grow, and stay ahead"
- Ground in Omani business reality

**Draft direction:**
> "Every industry has different customers, different challenges, and different opportunities. We take the time to understand yours before we build anything."

### 6.6 Blog Section

**Current subtitle:**
> "Stay updated with the latest insights, trends, and expert advice on digital strategy, design, and technology."

**Plan:**
- Make more specific to Omani business owners
- Focus on practical value

**Draft direction:**
> "Practical digital marketing advice for Omani business owners - from WhatsApp strategy to Google ranking tips."

### 6.7 Hardcoded TSX Strings

**Move from home-page-client.tsx to en.json/ar.json:**
- "Our Impact in Numbers" to HomePage.statsTitle
- "Measurable results that demonstrate our commitment to excellence" to HomePage.statsSubtitle
- "How We Deliver Excellence" to HomePage.processTitle
- "End-to-end solutions tailored to your unique needs..." to HomePage.processSubtitle
- Metric labels to HomePage.metricsLabel
- "Industries We Serve" to HomePage.industriesTitle


---

## 7. Phase 2 - CTA Section Rewrite

**Files affected:**
- src/messages/en.json - CtaForm.* namespace
- src/messages/ar.json - same namespace

### CtaForm Title

**Current:** "Ready to Elevate Your Business?"
**Plan:** Replace with content.md-compliant CTA

Options (pick one):
- "Lets discuss your project"
- "See whats possible for your business"
- "Tell us about your business goals"

### CtaForm Subtitle

**Current:**
> "Lets discuss how Gazelle SPC can help you achieve your goals. Fill out the form below and well be in touch."

**Issues:**
- Company-focused ("how Gazelle SPC can help")
- Passive ("well be in touch")
- No timeline

**Plan:**
> "Share your project details below. Well get back to you within one business day with a clear plan and a custom quotation."

### CTA Label Standardization

Per redesign skill rule: one CTA label per intent.

**Current CTAs found across site:**
- "Get a Free SEO Audit"
- "Discuss Your Project"
- "Lets discuss your project"
- "Book a free consultation"

**Plan:** Standardize to "Lets discuss your project" as the primary contact CTA.

---

## 8. Phase 3 - About Page Content Rewrite

**Files affected:**
- src/messages/en.json - AboutPage.* namespace
- src/messages/ar.json - same namespace
- src/app/[locale]/about/page.tsx

### 8.1 Mission

**Current:**
> "To empower ambitious brands with innovative digital solutions that drive measurable growth, enhance market presence, and create lasting value."

**Issues:** Template mission statement. Could describe any digital agency. Violates "Never sound like We provide high quality..."

**Plan:** Rewrite to reflect genuine purpose. Per content.md: "Dont tell history. Tell purpose. Explain why Gazelle exists."

**Draft direction:**
> "To help Omani and GCC businesses build a digital presence that earns trust, generates enquiries, and creates real business results - without the agency jargon and unnecessary complexity."

### 8.2 Vision

**Current:**
> "To be the foremost digital partner in the GCC, recognized for creative excellence, strategic execution, and an unwavering commitment to client success."

**Plan:** Ground in customer reality.

**Draft direction:**
> "To be the digital partner that Omani businesses trust most - because we understand their customers, their market, and what actually works."

### 8.3 Team Qualities

**Current (4 qualities):**
- Creatives: "We bring innovation and artistic flair to every project." (generic)
- Client Focus: "Your needs guide our strategies and solutions." (vague)
- Excellence: "We strive for the highest standards in our work." (most cliched)
- Innovation: "We stay updated on the latest industry trends and technologies." (bland)

**Plan:** Replace each with specific, demonstrable statements.

**Draft direction:**
- Local Understanding: "We know how Omani businesses operate - from CR requirements to Thawani payments to WhatsApp communication."
- Clear Communication: "No jargon, no surprises. We keep you informed at every stage of your project."
- Practical Approach: "We build solutions that work for your actual customers, not just design awards."
- Long-term Partnership: "We are still in touch with clients from our first year of business."

### 8.4 Values

**Current:** "Client-Centric", "Innovation", "Results-Driven", "Integrity"
**Issues:** Every company has these exact values.

**Plan:** Replace with values only Gazelle could claim.

**Draft direction:**
- Bilingual by default: Every project works in Arabic and English, not as an afterthought
- Local first: We build for Omani customers, not adapted from global templates
- Transparent process: No hidden fees, no vague timelines, no surprises
- WhatsApp-ready: We understand how Omani businesses actually communicate

### 8.5 Bug Fix: Duplicate Section

about/page.tsx lines ~331-343 - promise section rendered twice. Remove duplicate.

### 8.6 Team Section Subtitle

**Current:** "The passionate minds behind our success"
**Plan:** "The team behind your next project"

### 8.7 Add Local Market Context

Add section explaining:
- Why Gazelle was founded in Oman
- Understanding of local business challenges
- Oman Vision 2040 context
- Serving Omani SMEs, startups, and established businesses

---

## 9. Phase 4 - Service Pages Content Rewrite

**Files affected:**
- 12 service detail TSX files in src/app/[locale]/services/[slug]/
- src/messages/en.json - Services.<slug>.* namespaces
- src/messages/ar.json - same namespaces
- src/app/[locale]/services/[slug]/page.tsx - hardcoded strings + JSON-LD

### 9.1 Content Structure (per content.md)

Every service page should follow this structure:

`
1. Customer problem statement   (NEW - currently missing)
2. Why it matters               (NEW - currently missing)
3. Solution with benefits       (IMPROVE - currently feature-heavy)
4. Our approach                 (EXISTING - improve)
5. Process                      (EXISTING - improve)
6. Industries served            (NEW - currently missing)
7. Why choose Gazelle           (IMPROVE - make specific)
8. FAQ                          (EXISTING - improve timeliness/objections)
9. CTA                          (NEW - currently missing on most pages)
`

### 9.2 Priority Rewrite Order

| Priority | Service | Key Changes |
|---|---|---|
| 1 | Website Design | Complete rewrite. Remove "flawless", "intuitive", "high-performance". Lead with customer problem |
| 2 | WordPress Development | Add local hosting context, bilingual requirements, CR needs |
| 3 | PageSpeed Optimization | Frame around business impact: "Every second of delay costs you customers" |
| 4 | E-commerce Development | Add Thawani payment gateway, COD logistics, Oman delivery context |
| 5 | WordPress Optimization | Make security + speed specific to Omani businesses |
| 6 | Mobile App Development | Add focus on bilingual apps, local payment gateways |
| 7 | ERP Solutions | Make specific to Omani SMEs |
| 8 | Social Media | Frame around WhatsApp + Instagram (Oman primary platforms) |
| 9 | Cybersecurity | Add PDPL compliance context, local data sovereignty |
| 10 | AI Solutions | Remove vague claims, keep excellent local context |
| 11 | Digital Marketing | Polish - already strong. Add specific case references |
| 12 | Branding | Polish - already strong. Keep as template for others |

### 9.3 Storytelling (NEW)

Per content.md, add mini-stories to each service page.

**Example (Website Design):**
> "Imagine a potential customer searching for your service at 10 PM. They find two websites. One loads in 2 seconds, clearly explains what you offer, and has a WhatsApp button. The other is slow, cluttered, and hard to navigate. Which one gets the call?"

**Example (Digital Marketing):**
> "A construction company in Muscat was spending thousands on print ads with no way to track results. We built them a simple Google Ads campaign targeting construction companies in Muscat. Within a month, they had 12 qualified enquiries and could see exactly which ad each came from."

### 9.4 Fix Hardcoded Strings in Service Page TSX

- "Service Not Found" to i18n
- Gazelle SPC (JSON-LD) to i18n or consistent constant
- Hardcoded price "500" and "OMR" to remove or make dynamic
- Metric labels ("Success Rate", "Performance Metrics") to i18n

### 9.5 Per-Service FAQ Improvements

Current per-service FAQs are good but can be improved per content.md FAQ Writing guidelines:
- Every FAQ should remove objections
- Add questions about: bilingual capabilities, local payment gateways, ongoing support, timeline
- Ensure Arabic FAQs are equally detailed

---

## 10. Phase 5 - Industry Pages Content Rewrite

**Files affected:**
- 14 industry detail TSX files in src/app/[locale]/industries/[slug]/
- src/messages/en.json - Industries.<slug>.* namespaces
- src/messages/ar.json - same namespaces
- src/app/[locale]/industries/[slug]/page.tsx - hardcoded strings + JSON-LD

### 10.1 Add Missing Sections

| Section | Status | Action |
|---|---|---|
| FAQ section | Missing from all industry pages | Add 4-5 industry-specific Q&As per page |
| CTA section at bottom | Missing from all industry pages | Add Lets discuss your project CTA |
| "Why Gazelle" section | Missing from all industry pages | Add industry-specific why choose us content |
| Customer challenge framing | Missing | Add problem statement at top of each page |

### 10.2 Fix Hardcoded Strings

- "Industries We Serve" badge (line 209) to i18n
- JSON-LD provider name: standardize to "Gazelle SPC"
- "Industry Not Found" fallback to i18n

### 10.3 SEO Metadata Consistency

- Standardize key naming: use nested seo.title / seo.description (like services) instead of flat seoTitle / seoDescription
- Add per-industry OG images (currently all use generic /og-image.png)
- Ensure meta descriptions are 150-160 chars, compelling, location-specific

### 10.4 Industry-Specific Storytelling

Add one mini-story per industry page. Example:

**Construction:**
> "A construction company in Seeb had a simple brochure website that wasnt generating any enquiries. We redesigned their site to showcase project portfolios, include client testimonials, and add a quick enquiry form. Within three months, they reported receiving 8 project inquiries directly through the website."

**Healthcare:**
> "A private clinic in Muscat wanted to make it easier for patients to find them online. We built a bilingual website with online booking, doctor profiles, and Google Maps integration. Their appointment bookings increased by 40% in the first month."

---

## 11. Phase 6 - Arabic Content Rewrite

**Files affected:**
- src/messages/ar.json

### Approach

Every English content change in Phases 1-5 will have a corresponding Arabic rewrite.

### Principles

- Written natively in Arabic, not translated from English
- Natural, modern Arabic appropriate for Omani/GCC business audience
- Same customer-centric, trust-first approach
- Respect RTL formatting
- Culturally appropriate messaging (not direct translation)
- Proper Arabic SEO terminology

### Arabic SEO

- Arabic meta titles with location keywords (e.g., "مسقط", "عمان")
- Arabic meta descriptions at 150-160 chars
- Natural Arabic keyword inclusion without stuffing
- Entity-based writing in Arabic

### Arabic CTA Strategy

CTAs should follow Arabic business communication norms:
- More formal but still approachable
- Common Arabic business phrases for "get in touch"
- Culturally appropriate tone for Omani market

---

## 12. Phase 7 - Global Fixes

### 12.1 Remove Banned Words

| Word | Files to Scan |
|---|---|
| "end-to-end" | en.json, ar.json |
| "cutting-edge" | en.json, ar.json |
| "seamless" | en.json, ar.json |
| "scalable" | en.json, ar.json |
| "elevate" | en.json, ar.json |
| "excellence" | en.json, ar.json |
| "unleash" | en.json, ar.json |
| "next-gen" | en.json, ar.json |
| "game-changer" | en.json, ar.json |
| "delve" | en.json, ar.json |
| "tapestry" | en.json, ar.json |

### 12.2 70/30 Customer Ratio Audit

Audit every page section for customer vs company language ratio.
Target: 70% customer-focused, 30% company-focused.
Flag any section where company language exceeds 50%.

### 12.3 FAQ Internationalization

**File:** src/lib/faq.ts

**Issue:** Global FAQ is hardcoded in English, not in i18n system.

**Plan:**
- Move FAQ data structure to en.json / ar.json
- Reference FAQs from i18n in the FAQ section component
- Ensure proper Arabic translations

### 12.4 Breadcrumbs i18n

**File:** breadcrumbs.tsx

**Issue:** "Home" label is hardcoded.

**Plan:**
- Move "Home" to translation system as navigation.home or similar
- Reference it dynamically in both schema and visible text

### 12.5 Provider Name Consistency

**Files:** services/[slug]/page.tsx, industries/[slug]/page.tsx

**Issue:** Some JSON-LD uses "Gazelle SPC", others use "Gazelle Business Solutions".

**Plan:** Standardize to "Gazelle SPC" everywhere.

### 12.6 Remove Fake Pricing from JSON-LD

**File:** services/[slug]/page.tsx

**Issue:** Hardcoded "500 OMR" price in Service JSON-LD offers block.

**Plan:** Remove the offers block or make it dynamic/hidden. A fixed price of 500 OMR for all services is not realistic and could mislead customers.

---

## 13. Phase 8 - SEO Audit and Metadata

### 13.1 Per-Service SEO Metadata

| Field | Current | Target |
|---|---|---|
| seo.title | 50-60 chars, varies | Include primary keyword + location + brand consistently |
| seo.description | 150-200 chars, varies | 150-160 chars, compelling, include CTA language |
| seo.keywords | Truncated, trailing commas | Complete, natural phrases. Consider consuming in metadata output |
| JSON-LD provider | "Gazelle SPC" (consistent here) | Keep "Gazelle SPC" |
| JSON-LD offers | Hardcoded "500 OMR" | Remove or make dynamic |
| OG images | Per-service images exist | Keep - this is working well |

### 13.2 Per-Industry SEO Metadata

| Field | Current | Target |
|---|---|---|
| seoTitle (flat) | 50-60 chars | Standardize to nested seo.title |
| seoDescription (flat) | 150-200 chars | Standardize to nested seo.description, 150-160 chars |
| seoKeywords | Exists at industry level | Complete, natural phrases |
| JSON-LD provider | "Gazelle Business Solutions" | Change to "Gazelle SPC" for consistency |
| JSON-LD type | Service | Keep Service type |
| OG images | Generic /og-image.png | Add per-industry images |

### 13.3 Homepage SEO

| Field | Current | Target |
|---|---|---|
| Meta title | "Gazelle SPC - Digital Marketing and Web Design in Muscat, Oman" | Keep as-is (good) |
| Meta description | Check current | Ensure specific value proposition, 150-160 chars |

### 13.4 Structured Data Audit

| Schema Type | Current Location | Issues |
|---|---|---|
| Service | Service pages, Industry pages | Provider name inconsistent (Gazelle SPC vs Gazelle Business Solutions) |
| BreadcrumbList | breadcrumbs.tsx | "Home" hardcoded, not i18nd |
| Organization | Check if exists | Should exist for local business SEO |

---

## 14. Files Modified Summary

### Translation Files
| File | Changes |
|---|---|
| src/messages/en.json | ~300+ lines rewritten across Homepage, About, Services, Industries, CTA |
| src/messages/ar.json | ~300+ lines of Arabic content rewritten (mirrors English) |

### TSX Components (Hardcoded Strings)
| File | Changes |
|---|---|
| src/app/[locale]/home-page-client.tsx | Move stats/process/industries headings to i18n |
| src/app/[locale]/about/page.tsx | Fix duplicate section, update team subtitle |
| src/app/[locale]/services/[slug]/page.tsx | Move hardcoded strings to i18n, fix JSON-LD price/provider |
| src/app/[locale]/industries/[slug]/page.tsx | Move badge/hardcoded strings to i18n, fix JSON-LD provider |
| src/components/breadcrumbs.tsx | Move "Home" to i18n |
| src/lib/faq.ts | Move global FAQ to i18n system |

### Service Detail Pages (12 files)
| File | Changes |
|---|---|
| All service detail TSX files | Add customer problem statement, storytelling, CTA, industries section |
| Worst offenders (website-design, wordpress-dev, pagespeed, ecommerce) | Complete content rewrite |

### Industry Detail Pages (14 files)
| File | Changes |
|---|---|
| All industry detail TSX files | Add FAQ, CTA, Why Gazelle, customer problem sections |
| All industry i18n namespaces | Add missing section content |

---

## 15. Execution Order

### Phase Sequence

`
Phase 1: Homepage          (highest visibility, sets tone)
        |
Phase 2: CTA Section       (quick win, conversion impact)
        |
Phase 3: About Page        (trust-building)
        |
Phase 7: Global Fixes      (banned words, bugs, consistency)
        |
Phase 8: SEO Audit         (metadata, structured data)
        |
Phase 4: Service Pages     (12 pages, revenue impact)
        |
Phase 5: Industry Pages    (14 pages, add missing sections)
        |
Phase 6: Arabic Rewrite    (after English finalized)
`

### Priority Within Each Phase

1. Fix bugs first (about page duplicate, breadcrumbs i18n)
2. Remove banned words across all files
3. Rewrite worst-quality content first (Website Design > WordPress Dev > etc.)
4. Add missing sections (FAQ, CTA, Why Gazelle)
5. Polish remaining good content (Digital Marketing, Branding)
6. Add storytelling elements
7. Audit and fix SEO metadata

### Verification Checklist (per content.md)

Before each phase is complete:
- [ ] Customer-first language (70/30 rule verified)
- [ ] Modern tone
- [ ] Benefits before features
- [ ] No cliches
- [ ] No keyword stuffing
- [ ] Natural SEO
- [ ] Helpful
- [ ] Trust-building
- [ ] Easy to scan
- [ ] Clear CTA
- [ ] Business-focused
- [ ] Local relevance when applicable
- [ ] Sounds like a premium consultancy, not a generic digital agency
- [ ] Arabic version mirrors quality

### Final Golden Rule Check

Every page should make the reader think:
"These people understand my business."

Not:
"These people are trying to sell me something."

--- 
*End of Plan*
