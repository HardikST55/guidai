# Project Structure Documentation

## File and Folder Tree

```
guidai/
├── .clerk/
├── .env
├── .git/
├── .gitignore
├── .next/
├── node_modules/
├── app/
│   ├── (auth)/
│   │   ├── layout.js
│   │   ├── sign-in/
│   │   │   └── [[...sign-in]]/
│   │   │       └── page.jsx
│   │   └── sign-up/
│   │       └── [[...sign-up]]/
│   │           └── page.jsx
│   ├── api/
│   │   └── inngest/
│   │       └── route.js
│   ├── favicon.ico
│   ├── globals.css
│   ├── layout.js
│   └── page.jsx
├── components/
│   ├── header.jsx
│   ├── hero.jsx
│   ├── theme-provider.jsx
│   └── ui/
│       ├── accordion.jsx
│       ├── alert-dialog.jsx
│       ├── badge.jsx
│       ├── button.jsx
│       ├── card.jsx
│       ├── dialog.jsx
│       ├── dropdown-menu.jsx
│       ├── input.jsx
│       ├── label.jsx
│       ├── progress.jsx
│       ├── radio-group.jsx
│       ├── select.jsx
│       ├── sonner.jsx
│       ├── tabs.jsx
│       └── textarea.jsx
├── data/
│   ├── faqs.js
│   ├── features.js
│   ├── howItWorks.js
│   ├── industries.js
│   └── testimonial.js
├── lib/
│   ├── checkUser.js
│   ├── prisma.js
│   ├── utils.js
│   └── inngest/
│       ├── client.js
│       └── functions.js
├── prisma/
│   ├── schema.prisma
│   └── migrations/
│       ├── migration_lock.toml
│       └── 20260221073321_create_models/
│           └── migration.sql
├── public/
├── components.json
├── eslint.config.mjs
├── jsconfig.json
├── middleware.js
├── next.config.mjs
├── package-lock.json
├── package.json
├── postcss.config.mjs
├── prisma.config.ts
└── README.md
```

## Directory Summary

| Directory | Purpose |
|-----------|---------|
| `.clerk/` | Clerk authentication configuration files |
| `.git/` | Git version control directory |
| `.next/` | Next.js build output directory |
| `node_modules/` | Project dependencies |
| `app/` | Next.js app directory (routes and pages) |
| `components/` | Reusable React components |
| `data/` | Static data files and configurations |
| `lib/` | Utility functions and library code |
| `prisma/` | Database schema and migrations |
| `public/` | Static assets |

## Key Files

| File | Description |
|------|-------------|
| `package.json` | Project dependencies and scripts |
| `next.config.mjs` | Next.js configuration |
| `jsconfig.json` | JavaScript/TypeScript compiler options |
| `schema.prisma` | Prisma database schema |
| `middleware.js` | Next.js middleware |
| `eslint.config.mjs` | ESLint configuration |
| `postcss.config.mjs` | PostCSS configuration |
| `.env` | Environment variables |
