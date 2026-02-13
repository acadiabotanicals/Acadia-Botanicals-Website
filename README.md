# Santos for Congress - NY-25 Campaign Website

A modern, grassroots political campaign website for New York's 25th Congressional District. Built with Next.js, TypeScript, and Tailwind CSS.

## Overview

This is a people-powered campaign website designed to be authentic, energetic, and accessible. It prioritizes mobile-first responsive design, fast loading times, and WCAG 2.1 AA accessibility compliance.

## Tech Stack

- **Framework**: Next.js 14 (App Router)
- **Language**: TypeScript
- **Styling**: Tailwind CSS
- **Icons**: Lucide React
- **UI Primitives**: Radix UI

## Pages

| Page | Route | Description |
|------|-------|-------------|
| Homepage | `/` | Hero, grassroots counter, candidate bio, featured issues, events, email signup |
| About | `/about` | Candidate biography, campaign values, why she's running |
| Issues | `/issues` | All policy positions with detailed content |
| Get Involved | `/get-involved` | Volunteer signup form, ways to help, downloadable resources |
| Donate | `/donate` | Donation form with suggested amounts, no-PAC pledge |
| Events | `/events` | Calendar of events with filtering and RSVP |
| News | `/news` | Campaign updates, press releases, endorsements |
| Privacy | `/privacy` | Privacy policy |

## Getting Started

### Prerequisites

- Node.js 18+
- npm, yarn, or pnpm

### Installation

```bash
# Clone the repository
git clone <repo-url>
cd santos-for-congress

# Install dependencies
npm install

# Copy environment variables
cp .env.example .env.local

# Start development server
npm run dev
```

Open [http://localhost:3000](http://localhost:3000) to view the site.

### Build for Production

```bash
npm run build
npm start
```

## Configuration

### Environment Variables

Copy `.env.example` to `.env.local` and fill in your values:

- `NEXT_PUBLIC_GA_MEASUREMENT_ID` - Google Analytics measurement ID
- `MAILCHIMP_API_KEY` / `MAILCHIMP_LIST_ID` - For email signup integration
- `ACTBLUE_FORM_ID` - For donation processing via ActBlue
- `ACTION_NETWORK_API_KEY` - For volunteer signup integration

### Updating Content

Campaign content is centralized in two files:

- **`src/lib/constants.ts`** - Campaign info, issues, events, and news posts. Update this file to change policy positions, add events, or post news.
- **`src/lib/translations.ts`** - All UI text in English and Spanish. Update this file to change messaging or add translations.

### Integrations

#### ActBlue (Donations)
Update `CAMPAIGN.actblueUrl` in `src/lib/constants.ts` with your ActBlue form URL. The donate page includes suggested amounts and monthly recurring options.

#### Action Network (Volunteer Signups)
Update `CAMPAIGN.actionNetworkUrl` in `src/lib/constants.ts`. The volunteer form in `/get-involved` is ready to connect.

#### Mailchimp (Email Signups)
Add your Mailchimp API integration in the email signup form handlers (found in Footer and Homepage components). Forms are pre-built with email validation.

#### Google Analytics
Set `NEXT_PUBLIC_GA_MEASUREMENT_ID` in your environment variables. Add the GA script to `src/app/layout.tsx`.

## Features

- **Spanish Language Toggle** - Full Spanish translation support via language context
- **Mobile-First Responsive Design** - Optimized for phones, tablets, and desktop
- **Accessibility** - Skip-to-content link, semantic HTML, ARIA labels, focus indicators, color contrast compliance
- **Social Sharing** - Share buttons on issues pages
- **Grassroots Counter** - Animated stats showing donor/volunteer counts
- **Event Filtering** - Filter events by type and virtual/in-person
- **News Categories** - Filter news by press releases, endorsements, policy, trail updates

## Deployment

### Vercel (Recommended)

1. Push to GitHub
2. Import project in Vercel
3. Set environment variables
4. Deploy

### Other Platforms

The site is a standard Next.js application and can be deployed to any platform that supports Node.js:

- **Netlify**: Use the Next.js plugin
- **AWS Amplify**: Supports Next.js apps
- **Docker**: Build with `next build` and serve with `next start`
- **Static Export**: Add `output: 'export'` to `next.config.mjs` for static hosting

## Legal

Paid for by Santos for Congress. Not authorized by any candidate or candidate's committee.
