# Webbigan Project - Development Context

## Project Overview
**Webbigan** adalah portfolio website untuk jasa pembuatan website. Dibangun dengan Next.js untuk frontend dan Laravel + Filament untuk CMS backend (local).

---

## Tech Stack

### Frontend (Webbigan Website)
- **Framework:** Next.js 16 (App Router)
- **Styling:** Tailwind CSS 4
- **Animations:** Framer Motion
- **Deployment:** Vercel (FREE)
- **Domain:** webbigan.vercel.app

### Backend/CMS (Webbigan Admin)
- **Framework:** Laravel 11
- **Admin Panel:** Filament 3
- **Database:** PostgreSQL (local)
- **Environment:** Local only (php artisan serve)
- **Purpose:** Manage portfolio projects

---

## Architecture

```
Webbigan Frontend (Next.js)
├─ Deployed: Vercel (always live)
├─ Data Source: Static JSON (data/projects.json)
└─ Pages: Home, Portfolio, Pricing, About

Webbigan Admin (Laravel + Filament)
├─ Location: ~/Documents/projects/webbigan-admin
├─ Database: PostgreSQL (webbigan_admin)
├─ Access: http://localhost:8000/admin
├─ Function: CRUD projects, export to JSON
└─ Export: Button to generate projects.json
```

---

## Workflow

### Update Portfolio Projects:

1. **Start Laravel Admin:**
   ```bash
   cd ~/Documents/projects/webbigan-admin
   php artisan serve
   ```

2. **Access Admin Panel:**
   - Open: http://localhost:8000/admin
   - Login: admin@webbigan.com / [password]

3. **Manage Projects:**
   - Add/Edit/Delete projects via Filament UI
   - Upload images (saved to storage/app/public/projects)

4. **Export to JSON:**
   - Click "Export to JSON" button (green, top right)
   - Data exported to: ~/Documents/projects/webbigan/data/projects.json

5. **Deploy:**
   ```bash
   cd ~/Documents/projects/webbigan
   git add data/projects.json
   git commit -m "Update projects from CMS"
   git push origin main
   ```

6. **Vercel Auto-Deploy:**
   - Vercel detects push → rebuild → live in 2-3 minutes

---

## Project Structure

### Frontend (webbigan/)
```
webbigan/
├── app/
│   ├── page.tsx                    # Homepage
│   ├── portfolio/
│   │   └── page.tsx                # Portfolio page (reads projects.json)
│   └── layout.tsx
├── components/
│   ├── layout/
│   │   ├── Navbar.tsx
│   │   └── Footer.tsx
│   ├── sections/
│   │   ├── Hero.tsx
│   │   ├── About.tsx
│   │   ├── WhyWebbigan.tsx
│   │   ├── HowItWorks.tsx
│   │   ├── ProjectShowcase.tsx
│   │   ├── ServicesPricing.tsx
│   │   ├── FAQ.tsx
│   │   └── FinalCTA.tsx
│   ├── portfolio/
│   │   ├── PortfolioGrid.tsx
│   │   └── PortfolioFilters.tsx
│   └── ui/
│       ├── Button.tsx
│       ├── Badge.tsx
│       └── ...
├── data/
│   ├── projects.ts                 # Static fallback
│   ├── projects.json               # Exported from Laravel CMS
│   ├── pricing.ts
│   ├── faq.ts
│   └── navigation.ts
├── public/
│   ├── projects/                   # Project images
│   └── ...
└── package.json
```

### Backend (webbigan-admin/)
```
webbigan-admin/
├── app/
│   ├── Models/
│   │   └── Project.php             # Project model
│   ├── Filament/
│   │   └── Resources/
│   │       └── ProjectResource.php # CRUD UI + Export button
│   └── Http/
├── database/
│   └── migrations/
│       └── *_create_projects_table.php
├── storage/
│   └── app/
│       └── public/
│           └── projects/           # Uploaded images
└── .env                            # DB config
```

---

## Database Schema

### Projects Table (PostgreSQL)
```sql
CREATE TABLE projects (
    id SERIAL PRIMARY KEY,
    title VARCHAR(255) NOT NULL,
    category VARCHAR(255) NOT NULL,
    type VARCHAR(255) NOT NULL,
    description TEXT NOT NULL,
    image VARCHAR(255),
    live_url VARCHAR(255),
    portfolio_url VARCHAR(255),
    "order" INTEGER DEFAULT 0,
    featured BOOLEAN DEFAULT true,
    created_at TIMESTAMP,
    updated_at TIMESTAMP
);
```

---

## Current Projects

1. **Tjangkir Kopi**
   - Type: Landing Page
   - Category: F&B · Local Business
   - Live: https://tjangkirkopi.com

2. **Studio Wo**
   - Type: Company Profile
   - Category: Creative Studio
   - Live: https://studiowo.com

3. **iadmin Notary**
   - Type: Landing Page
   - Category: Legal Services
   - Live: https://iadmin.notary.com

4. **BurnCup 2026**
   - Type: Custom · Full-Stack
   - Category: Event Platform
   - Live: https://burncup.id

---

## Pricing Packages

### Standard - Rp1.500.000
- Landing Page / Company Profile
- Custom UI/UX
- Responsive design
- Basic animations
- Integrations (WhatsApp, Instagram, Google Maps)
- Domain 1 year
- 2x revision
- **Optional:** +Rp100k untuk Admin Panel
- **Hosting:** Ditanggung client (Rp30-50k/bulan)

### Professional - Rp2.000.000 (Popular)
- All Standard features
- Advanced animations & interactions
- Custom portfolio presentation
- Business email setup
- Responsive tablet
- **Optional:** +Rp100k untuk Admin Panel
- **Hosting:** Ditanggung client (Rp30-50k/bulan)

### Additional Fees
- Admin Panel: +Rp100.000
- Extra Revision: Rp200.000/round
- Visual/Image Assets: Rp300.000/5 foto

---

## Best Practices for Client Projects

### Recommended Tech Stack:
```
Laravel 11 + Inertia.js + React + Filament 3
```

### Architecture:
- **Monolith** (1 codebase, 1 server)
- Frontend: Inertia.js + React (with Framer Motion)
- Backend: Laravel
- Admin: Filament (/admin)
- Database: MySQL/PostgreSQL

### Deployment:
- **Shared Hosting:** Niagahoster/Hostinger (Rp30-50k/bulan)
- **VPS:** DigitalOcean + Laravel Forge ($18/mo professional)

### Why Monolith over API-Driven:
- ✅ Client edits → Save → Live immediately (no push)
- ✅ 1 domain, 1 codebase (easier maintenance)
- ✅ No CORS issues
- ✅ Cheaper hosting
- ✅ Client-friendly workflow

---

## Key Decisions Made

### 1. CMS Approach
**Tried:** Sanity (headless CMS)
- Issues: Complex setup, 2 projects, permission errors
- Result: Removed

**Current:** Laravel + Filament (local)
- Pros: Full control, professional UI, export to JSON
- Cons: Manual export step, local only
- Status: Working perfectly for personal use

### 2. Frontend-Only for Webbigan
- Next.js with static data (exported from Laravel)
- No API needed (personal portfolio, infrequent updates)
- Cost: $0 (Vercel free tier)

### 3. Client Projects Strategy
- Use Laravel Inertia monolith
- Include Filament admin panel
- Charge +Rp100k for admin panel feature
- Hosting ditanggung client
- Deploy to shared hosting or VPS

---

## Environment Setup

### Frontend (.env.local)
```env
NEXT_PUBLIC_SERVER_URL=http://localhost:3000
```

### Backend (.env)
```env
DB_CONNECTION=pgsql
DB_HOST=127.0.0.1
DB_PORT=5432
DB_DATABASE=webbigan_admin
DB_USERNAME=postgres
DB_PASSWORD=your_password
```

---

## Commands Reference

### Frontend (Next.js)
```bash
# Development
npm run dev

# Build
npm run build

# Production test
npm start
```

### Backend (Laravel)
```bash
# Start server
php artisan serve

# Run migrations
php artisan migrate

# Create admin user
php artisan make:filament-user

# Clear cache
php artisan config:clear
php artisan cache:clear
php artisan optimize:clear

# Storage link
php artisan storage:link
```

---

## Git Workflow

### Current Setup
- **Remote:** https://github.com/ghanisiapfullstack/webbigan.git
- **Branch:** main
- **Deployment:** Auto-deploy to Vercel on push

### Typical Commit Flow
```bash
# After updating projects in CMS and exporting:
cd ~/Documents/projects/webbigan
git add data/projects.json
git commit -m "Update projects from CMS"
git push origin main
# Vercel auto-deploys
```

---

## Known Issues & Solutions

### 1. Image Upload Loading Forever (Filament)
**Issue:** File upload hangs in admin panel
**Solution:** Skip image upload for now, images stored correctly in storage
**Status:** Non-blocking, can add images later

### 2. Git Push Authentication
**Issue:** `could not read Username for 'https://github.com'`
**Solution:** Use GitHub token or SSH, or push manually from terminal
**Status:** Manual workaround needed

### 3. PostgreSQL Connection
**Issue:** Connection refused initially
**Solution:** Start PostgreSQL service: `sudo systemctl start postgresql`
**Status:** Resolved

---

## Design System

### Colors
- **Primary (Orange):** #ff5900
- **Text Dark:** #000000
- **Text Gray:** #60646c
- **Border:** #b9bbc6
- **Background:** #ffffff (white)
- **Background Alt:** #f3f3f7 (fog)

### Typography
- **Font:** System fonts (sans-serif stack)
- **Tracking:** -0.01em to -0.02em (tight)

### Animation
- **Library:** Framer Motion
- **Easing:** [0.22, 1, 0.36, 1] (custom ease-out)
- **Duration:** 0.6s standard, 0.3s fast

---

## Next Steps / TODO

### Immediate
- [ ] Push updated pricing to production
- [ ] Test admin panel workflow end-to-end
- [ ] Add remaining project images

### Short Term
- [ ] Fix image upload in Filament (permissions)
- [ ] Add more projects to portfolio (5-10 total)
- [ ] Create demo video of admin panel for clients

### Long Term
- [ ] Build first client project with Laravel Inertia
- [ ] Create reusable Laravel boilerplate for clients
- [ ] Setup VPS + Laravel Forge for professional hosting
- [ ] Add testimonials section to Webbigan

---

## Resources & Documentation

### Official Docs
- Next.js: https://nextjs.org/docs
- Laravel: https://laravel.com/docs
- Filament: https://filamentphp.com/docs
- Inertia.js: https://inertiajs.com

### Deployment
- Vercel Dashboard: https://vercel.com/dashboard
- GitHub Repo: https://github.com/ghanisiapfullstack/webbigan

---

## Contact & Access

### Admin Credentials
- **Email:** admin@webbigan.com
- **Password:** [stored securely]
- **Access:** http://localhost:8000/admin

### Database Access
```bash
psql -U postgres -d webbigan_admin
```

---

## Notes

- **Last Updated:** 2024 (date of this context save)
- **Status:** Production-ready frontend, working local CMS
- **Deployment:** Automated via Vercel
- **Maintenance:** Update projects via CMS, export, commit, push

---

*This context document tracks the complete setup, architecture, and workflow for the Webbigan project.*
