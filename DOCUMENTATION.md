# GuidAI Project Documentation
**Project Name:** GuidAI  
**Version:** 0.1.0  
**Type:** Next.js AI-Powered Career Development Platform

---

## 📋 Project Overview

**GuidAI** is an AI-powered career development tool that helps users advance their careers through intelligent resume building, cover letter generation, and adaptive interview preparation. The application is built with modern web technologies and integrates advanced AI capabilities using Inngest for background job processing.

---

## 📦 Installed Dependencies & Usage

### Production Dependencies (Runtime)

| Package | Version | Purpose | In Use |
|---------|---------|---------|--------|
| **next** | 16.1.6 | React framework for production | ✅ Yes |
| **react** | 19.2.3 | UI library | ✅ Yes |
| **react-dom** | 19.2.3 | React DOM bindings | ✅ Yes |
| **@clerk/nextjs** | 6.37.3 | Authentication & user management | ✅ Yes |
| **@clerk/themes** | 2.4.52 | Clerk UI themes | ✅ Yes |
| **inngest** | 3.52.0 | Job processing & background tasks | ✅ Yes |
| **lucide-react** | 0.563.0 | Icon library | ✅ Yes |
| **next-themes** | 0.4.6 | Theme switching (light/dark mode) | ✅ Yes |
| **radix-ui** | 1.4.3 | Unstyled accessible components | ✅ Yes |
| **sonner** | 2.0.7 | Toast notification library | ✅ Yes |
| **tailwind-merge** | 3.4.0 | Utility for merging Tailwind classes | ✅ Yes |
| **class-variance-authority** | 0.7.1 | CSS class management | ✅ Yes |
| **clsx** | 2.1.1 | Conditional CSS class builder | ✅ Yes |

### Development Dependencies

| Package | Version | Purpose | In Use |
|---------|---------|---------|--------|
| **tailwindcss** | 4 | CSS utility framework | ✅ Yes |
| **@tailwindcss/postcss** | 4 | Tailwind PostCSS plugin | ✅ Yes |
| **postcss** | - | CSS transformation (via tailwindcss) | ✅ Yes |
| **eslint** | 9 | Code linting & quality | ✅ Yes |
| **eslint-config-next** | 16.1.6 | Next.js ESLint configuration | ✅ Yes |
| **prisma** | 7.4.0 | Database ORM | ✅ Yes |
| **babel-plugin-react-compiler** | 1.0.0 | React optimization compiler | ✅ Yes |
| **shadcn** | 3.8.4 | Component library CLI | ✅ Yes |
| **tw-animate-css** | 1.4.0 | Tailwind animation utilities | ✅ Yes |

---

## 🛠️ Tech Stack Overview

### Frontend
- **Framework:** Next.js 16.1.6 (React 19.2.3)
- **Styling:** Tailwind CSS 4
- **UI Components:** Radix UI, shadcn
- **Icons:** Lucide React
- **Themes:** next-themes (Dark/Light mode support)

### Authentication & Security
- **Auth Service:** Clerk (via @clerk/nextjs)
- **User Management:** Clerk with custom themes

### Backend & APIs
- **Job Processing:** Inngest
- **Database ORM:** Prisma
- **Route Handler:** Next.js API Routes

### Development Tools
- **Linting:** ESLint 9
- **Optimization:** Babel React Compiler
- **CSS Processing:** PostCSS 4

---

## 📁 Project Structure

```
guidai/
├── app/                          # Next.js App Directory
│   ├── layout.js                 # Root layout
│   ├── page.jsx                  # Home page
│   ├── globals.css               # Global styles
│   ├── (auth)/                   # Auth route group
│   │   ├── layout.js
│   │   ├── sign-in/[[...sign-in]]/page.jsx
│   │   └── sign-up/[[...sign-up]]/page.jsx
│   └── api/
│       └── inngest/
│           └── route.js          # Inngest webhook endpoint
│
├── components/                   # Reusable React components
│   ├── header.jsx
│   ├── hero.jsx
│   ├── theme-provider.jsx
│   └── ui/                       # shadcn UI components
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
│
├── data/                         # Static data & content
│   ├── faqs.js                   # FAQs (Updated: GuidAI)
│   ├── features.js               # Platform features
│   ├── howItWorks.js             # Process explanation
│   ├── industries.js             # Industry data
│   └── testimonial.js            # User testimonials
│
├── lib/                          # Utility functions
│   ├── utils.js                  # General utilities
│   └── inngest/
│       ├── client.js             # Inngest client initialization
│       └── functions.js          # Inngest function definitions
│
├── public/                       # Static assets
│
├── configuration files
│   ├── next.config.mjs           # Next.js configuration
│   ├── tailwind.config.js        # Tailwind CSS config
│   ├── postcss.config.mjs        # PostCSS config
│   ├── eslint.config.mjs         # ESLint rules
│   ├── jsconfig.json             # JavaScript compiler options
│   ├── components.json           # shadcn components registry
│   ├── middleware.js             # Next.js middleware
│   └── package.json              # Dependencies & scripts
│
└── README.md                     # Project info
```

---

## ⚙️ Configuration Details

### Next.js Configuration (`next.config.mjs`)
```javascript
- Image optimization enabled
- Remote pattern: https://randomuser.me (for testimonial images)
- React Compiler enabled for performance optimization
```

### Tailwind CSS Configuration
```
- Version: 4.0
- PostCSS integration enabled
- Custom animations via tw-animate-css
- Utility-first approach for styling
```

### ESLint Configuration
```
- ESLint v9
- Next.js recommended rules
- Code quality enforcement enabled
```

### Prisma Setup
```
- ORM for database operations
- Configuration in prisma/schema.prisma
- Database migrations supported
```

---

## 🚀 Available Commands & Scripts

| Command | Purpose | Usage |
|---------|---------|-------|
| `npm run dev` | Start development server | Local development at http://localhost:3000 |
| `npm run build` | Build optimized production bundle | Pre-deployment |
| `npm start` | Start production server | Production deployment |
| `npm run lint` | Run ESLint for code quality | Code review before commits |

---

## 🔐 Security & Authentication Features

### Clerk Integration
- User authentication (Sign In / Sign Up)
- Customizable UI themes
- Session management
- OAuth support

### API Routes
- `/api/inngest` - Webhook handler for background jobs
- Protected routes using Clerk

---

## 🎯 Key Features & Components

### Feature Modules
1. **Resume Builder** - AI-powered resume generation
2. **Cover Letter Generator** - Intelligent letter creation
3. **Interview Preparation** - Adaptive practice with analytics

### UI Components (shadcn/ui)
- Accordion - Collapsible content sections
- Alert Dialog - Important notifications
- Badge - Status/tag display
- Button - Interactive actions
- Card - Content containers
- Dialog - Modal interactions
- Dropdown Menu - Navigation menus
- Input - Form field inputs
- Label - Form labels
- Progress - Task progress display
- Radio Group - Option selection
- Select - Dropdown selection
- Tabs - Content organization
- Textarea - Multi-line text input
- Toast Notifications - User feedback via Sonner

### Data Models
- **FAQs** - Frequently asked questions (GuidAI focused)
- **Features** - Platform capabilities
- **How It Works** - Process flow explanation
- **Industries** - Supported industry data
- **Testimonials** - User feedback

---

## 📅 Installation & Setup Timeline

| Component | Version | Status |
|------|-----------|---------|--------|
| Next.js | 16.1.6 | ✅ Installed |
| React | 19.2.3 | ✅ Installed |
| Clerk Auth | 6.37.3 | ✅ Installed |
| Tailwind CSS | 4.0 | ✅ Installed |
| Inngest | 3.52.0 | ✅ Installed |
| Prisma | 7.4.0 | ✅ Installed |
| ESLint | 9 | ✅ Installed |
| FAQs | Updated | ✅ Updated to GuidAI |

---

## 🔄 Development Workflow

### 1. **Development Phase**
```bash
npm run dev
# File changes auto-reload
# Navigate to http://localhost:3000
```

### 2. **Code Quality**
```bash
npm run lint
# Review and fix any ESLint warnings
```

### 3. **Building**
```bash
npm run build
# Compiles Next.js project
# Generates optimized bundle
```

### 4. **Production Deployment**
```bash
npm start
# Runs production server
```

---

## 📊 Performance Optimizations

| Feature | Technology | Benefit |
|---------|-----------|---------|
| React Compiler | Babel React Compiler | Auto-memoization & optimization |
| Image Optimization | Next.js Image | Automatic format conversion & sizing |
| CSS Merging | tailwind-merge | Prevented duplicate Tailwind classes |
| Code Splitting | Next.js App Router | Automatic per-route code splitting |
| Theme Optimization | next-themes | No flash of wrong theme |

---

## 🔌 Integration Points

### Clerk Authentication
- OAuth providers
- Multi-factor authentication
- User session management

### Inngest Background Jobs
- Resume generation jobs
- Cover letter processing
- Interview analytics processing
- Interview question generation

### Prisma Database
- User profiles
- Generated documents
- Interview history
- Progress tracking

---

## 📝 Recent Updates (Feb 17, 2026)

### Content Updates
- ✅ Updated all FAQ questions and answers from "Sensai" to "GuidAI"
- ✅ Created comprehensive project documentation

---

## 🐛 Troubleshooting Guide

### Common Issues

| Issue | Solution |
|-------|----------|
| Port 3000 in use | `kill -9 $(lsof -t -i:3000)` or change port with `npm run dev -- -p 3001` |
| Module not found | Run `npm install` to reinstall dependencies |
| Clerk auth failing | Check `.env.local` for Clerk API keys |
| Tailwind styles not applying | Rebuild with `npm run build` |
| ESLint errors | Run `npm run lint` to see issues |

---

## 📚 Additional Resources

- **Next.js Docs:** https://nextjs.org/docs
- **React 19 Docs:** https://react.dev
- **Tailwind CSS:** https://tailwindcss.com
- **Clerk Documentation:** https://clerk.com/docs
- **Inngest Documentation:** https://www.inngest.com/docs
- **Prisma Documentation:** https://www.prisma.io/docs

---

## 🎓 Project Goals & Status

**Primary Objectives:**
- ✅ AI-powered career development platform
- ✅ Secure user authentication
- ✅ Modern, responsive UI
- ✅ Background job processing
- 🔄 Database integration (Prisma)
- 🔄 Advanced analytics feature

**Current Status:** In active development (v0.1.0)

---

**Last Updated:** February 17, 2026  
**Documentation Version:** 1.0
