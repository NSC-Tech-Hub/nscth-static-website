## Live Site

🚀 View the deployed site: https://nsctechhub.com

# Base Structure Setup

# NSC Tech Hub Static Website

## 📌 Project Overview

NSC Tech Hub is a student-led digital agency at North Seattle College that connects Creative, Business, and Technical disciplines.

This website serves as the marketing site for the NSC Tech Hub. It will help explain the agency, showcase student-led work, and provide a clear public-facing presence for the program.

## ⚙️ Tech Stack

This project uses:

- Astro
- Tailwind CSS
- Cloudflare Pages for deployment

## 🚀 Getting Started

Follow the steps below to run the project locally.

### Prerequisites

Make sure you have the following installed:

- Node.js 22.12.0 or newer
- npm or yarn

You can check your versions with:

```bash
node -v
npm -v
```

### Installation

Clone the repository:
git clone https://github.com/NSC-Tech-Hub/nscth-static-website.git

Go into the project folder:
cd nscth-static-website

Install dependencies:
npm install

### Running Locally

Start the local development server:
npm run dev

The app should run at:
http://localhost:4321

### 🏗️ Project Structure

```text
.github/
.vscode/
functions/
public/
scripts/
src/
  components/
  data/
  layouts/
  pages/
  styles/
tests/
```

### Folder Purpose

- `.github/` contains GitHub workflows and issue templates.
- `.vscode/` contains recommended extensions and launch settings for VS Code.
- `functions/` contains Cloudflare Pages Functions, including the contact form API.
- `public/` contains static files served as-is, including images, favicons, and `robots.txt`.
- `scripts/` contains repository utilities, including the script that generates the social sharing image.
- `src/` contains the Astro site source.
  - `src/components/` contains reusable UI such as headers, footers, and cards.
  - `src/data/` contains TypeScript data for navigation, services, the team, and the gallery.
  - `src/layouts/` contains shared page layouts.
  - `src/pages/` defines the site's routes and pages.
  - `src/styles/` contains global styles and Tailwind CSS setup.
- `tests/` contains automated tests. Run them with `npm test`.

### 🌐 Deployment

The site runs on Cloudflare Pages. Merges to `main` automatically deploy to production.
[View the live site](https://nsctechhub.com).

### 🤝 Contributing

To contribute to this project:

1. Create a new branch for your issue.
2. Make your changes.
3. Test the project locally.
4. Submit a pull request.

Example branch name:
git checkout -b feature/issue-number-description

Before opening a pull request, make sure the project runs locally:
npm run dev

You can also test the production build with:
npm run build

### Contact form protection (issue #65)

Before deploying, create a Cloudflare Turnstile widget with the production and preview
hostnames allowed. Configure these Cloudflare Pages variables for each environment:

- `PUBLIC_TURNSTILE_SITE_KEY`: public widget key, available during the Astro build.
- `TURNSTILE_SECRET_KEY`: matching secret, available to Pages Functions at runtime.
- `SLACK_WEBHOOK_URL`: existing secret Slack incoming webhook URL.

Rebuild after changing the public key. Missing configuration disables submission or
returns an error; verification is never bypassed. The widget uses the `contact`
action, which the function checks after server-side Siteverify validation.

For local integration testing, build with the public key and serve `dist` using
Cloudflare Pages tooling with both runtime secrets configured. `astro dev` alone
does not serve the Pages Function. Use Cloudflare's documented Turnstile testing
keys for local tests only, never production. Do not commit secrets.

Run `npm test` for mocked endpoint regression tests and `npm run build` for the
production build. Before release, verify a real challenge sends one message to the
test Slack channel and a failed challenge sends none. Name, email, and message
limits are 100, 254, and 2000 characters; filled honeypots silently succeed without
contacting Turnstile or Slack.

References: [Turnstile server validation](https://developers.cloudflare.com/turnstile/get-started/server-side-validation/)
and [Slack text escaping](https://docs.slack.dev/messaging/formatting-message-text/).
