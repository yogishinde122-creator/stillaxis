# StillAxis

Modern full-stack digital agency web platform built with Next.js (App Router), TypeScript, Tailwind CSS, Supabase, and Resend.

## Overview

StillAxis structures multi-disciplinary agency capabilities across **7 departments** and **52 services**, complete with industry pages, a project enquiry flow (`/start-a-project`), persistent database storage in Supabase, automated email alerts via Resend, and a protected admin workspace (`/admin/login` and `/admin/enquiries`).

## Key Features

- **Departments & Services:** Organized catalog covering 7 departments and 52 specialized services plus industry-focused pages.
- **Project Enquiry Intake:** Structured `/start-a-project` flow that validates and stores client enquiries in Supabase.
- **Email Notifications:** Automated email alerts sent via Resend upon new enquiry submissions.
- **Admin Dashboard:** Session-protected `/admin/login` and `/admin/enquiries` views to review and manage incoming leads.

## Tech Stack

- **Framework:** Next.js (App Router)
- **Language:** TypeScript
- **Styling:** Tailwind CSS
- **Database:** Supabase
- **Email:** Resend
- **Hosting & Version Control:** Vercel & GitHub

## Environment Variables

Create a `.env.local` file in the project root with the following variables:

```env
NEXT_PUBLIC_SUPABASE_URL=
NEXT_PUBLIC_SUPABASE_ANON_KEY=
SUPABASE_SERVICE_ROLE_KEY=
ADMIN_PASSWORD=
ADMIN_SESSION_SECRET=
RESEND_API_KEY=
ADMIN_NOTIFICATION_EMAIL=
# Optional: powers the live AI chatbot demo at /demo/chatbot (without it the demo uses rule-based answers)
GEMINI_API_KEY=
# Optional: override the Gemini model (default: gemini-3.8-flash, with automatic fallback to other stable and flash-lite models when busy)
GEMINI_MODEL=
```

## Local Setup

1. Install dependencies:

```bash
npm install
```

2. Start the development server:

```bash
npm run dev
```

3. Verify the production build:

```bash
npm run build
```

## Deployment

1. Push the code to the `main` branch on GitHub.
2. Import the repository into Vercel and configure all 7 environment variables.
3. Deploy the project and test `/start-a-project`, email delivery, and `/admin/login` on the live URL.
## Demos

- `/demo/chatbot`: AI chatbot demo (Gemini with rule-based fallback), sample business data.
- `/demo/crm`: Inquiry & CRM pipeline demo. Sample data only; nothing is stored or sent.
