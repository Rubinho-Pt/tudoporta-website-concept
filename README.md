# Tudoporta — Website Concept

A modern, responsive homepage concept for **Tudoporta, Lda.**, a Portuguese company specializing in doors, gates, automation systems, and security grilles.

![Tudoporta homepage preview](public/og.png)

## Project goal

The redesign gives Tudoporta a premium industrial presence, highlights the company’s real installations, and guides visitors toward a simple quote request.

## Included in this demo

- Responsive homepage for desktop and mobile devices
- Tudoporta’s red, white, and graphite visual identity
- Dedicated areas for doors, gates, automation systems, and grilles
- Portfolio gallery featuring real company projects
- Trust section and a four-step quote process
- Visual assistant that prepares a quote request by email

## Privacy and security

This release is a static demonstration. It has no database, user accounts, passwords, administration panel, payments, or file uploads. Information entered in the assistant stays in the browser and is only placed into an email when the visitor chooses to continue.

Dependencies are kept up to date, local secrets are excluded from version control, and automated checks validate the code, production build, and known dependency vulnerabilities. Before the operational phase, forms and photographs should receive server-side validation, request rate limiting, anti-spam protection, file scanning, audit logging, and a tested backup policy.

## Run locally

Node.js 22.13 or later is required.

```bash
npm install
npm run dev
```

Validate a production release with:

```bash
npm run lint
npm audit --audit-level=high
npm run build
```

## Technology

React, TypeScript, vinext, Vite, and Cloudflare Workers.

## Disclaimer

This concept was created for client presentation and portfolio purposes. Tudoporta’s photography and brand identity remain the property of their respective owners.
