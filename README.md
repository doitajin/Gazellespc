# Gazelle Business Solutions - Corporate Website

This is a comprehensive, full-stack corporate website for "Gazelle Business Solutions," built with a modern, production-ready technology stack. The project was bootstrapped with Firebase Studio.

## Key Features

- **Fully Internationalized (i18n)**: Supports English and Arabic out-of-the-box, with a clear structure for adding more languages.
- **Dynamic Content Sections**:
    - **Services**: A detailed showcase of all business services, with individual dynamic pages.
    - **Industries**: A section dedicated to the industries the company serves, with unique pages for each.
    - **Portfolio**: A case study section to showcase past work.
    - **Blog**: A fully functional blog.
- **Headless CMS Integration**: The Blog and Portfolio sections are powered by a **WordPress** backend, allowing for easy content management.
- **AI-Powered SEO**: The blog leverages a Genkit AI flow to automatically generate SEO-optimized titles and meta descriptions for new posts.
- **Multi-Step Quote Request Wizard**: A user-friendly, multi-step form for lead generation, integrated with **Resend** for email notifications.
- **Modern UI/UX**: Built with **ShadCN UI** components, **Tailwind CSS**, and engaging animations via **Framer Motion**.
- **SEO Best Practices**: Includes dynamic sitemap generation, structured data (JSON-LD), and robust metadata handling for all pages and languages.

## Tech Stack

- **Framework**: Next.js 15 (App Router)
- **Styling**: Tailwind CSS & ShadCN UI
- **Internationalization**: `next-intl`
- **Form Management**: React Hook Form & Zod
- **Animations**: Framer Motion
- **Email**: Resend
- **Headless CMS**: WordPress (for Blog and Portfolio)
- **Generative AI**: Google Genkit

---

## Getting Started

Follow these instructions to get a copy of the project up and running on your local machine for development and testing purposes.

### Prerequisites

You need to have Node.js and npm (or yarn/pnpm) installed on your system.
- **Node.js**: v20 or later is recommended.
- **npm**: Comes bundled with Node.js.

### Installation

1.  **Clone the Repository**:
    ```bash
    git clone <your-repository-url>
    cd <repository-name>
    ```

2.  **Install Dependencies**:
    Open a terminal in the project root and run:
    ```bash
    npm install
    ```
    This command will install all the necessary packages from `package.json` and also apply a necessary patch for the `three-globe` library using `patch-package`.

3.  **Set Up Environment Variables**:
    Create a `.env.local` file in the project root by copying the `.env` file. You will need to add the following keys:

    ```env
    # For the Resend email service used by the contact form
    RESEND_API_KEY=your_resend_api_key

    # The public URL of your WordPress site for the API
    NEXT_PUBLIC_WP_API_URL=https://your-wordpress-site.com/wp-json/wp/v2

    # The public URL of your live site (used for metadata and sitemaps)
    NEXT_PUBLIC_BASE_URL=http://localhost:9002
    ```

### Running the Development Server

To run the app in development mode, use:
```bash
npm run dev
```
Open [http://localhost:9002](http://localhost:9002) to view it in your browser. The page will auto-update as you make changes.

---

## Available Scripts

- **`npm run dev`**: Starts the development server.
- **`npm run build`**: Builds the application for production.
- **`npm run start`**: Starts a production server (requires a build first).
- **`npm run lint`**: Lints the code to check for errors and style issues.
- **`npm run typecheck`**: Runs the TypeScript compiler to check for type errors.

---

## Customizing Content

This website is designed to be easily customized. Here’s where to edit the core content:

### 1. Services & Industries

- **Location**: `src/lib/services.ts` and `src/lib/industries.ts`
- **How-to**: These files contain arrays of objects. You can edit the `title`, `description`, `slugs`, and SEO metadata for each service or industry directly in these files.

### 2. Static Page Content (About, FAQ, etc.)

- **Location**: `src/messages/en.json` and `src/messages/ar.json`
- **How-to**: All text content for static pages is managed in these translation files. Find the relevant section (e.g., `AboutPage`, `Faq`) and edit the text for each language.

### 3. Blog & Portfolio

- **Location**: Your WordPress Admin Dashboard.
- **How-to**: Simply create, edit, or delete posts (for the blog) and case studies (for the portfolio) in WordPress. The website will automatically fetch and display the latest content.

### 4. Images

- **Location**: `src/lib/placeholder-images.json` and `/public/images/`
- **How-to**:
    1.  Add your new images to the `/public/images/` directory.
    2.  Update the paths in `src/lib/placeholder-images.json` to point to your new images. This file acts as a central registry for all static images used in the site, making them easy to manage.

### 5. Contact Form Recipient

- **Location**: `src/app/actions.ts`
- **How-to**: In the `submitQuoteForm` function, find the `to:` field inside the `resend.emails.send()` call and change the email address to your own.
