# Usman Rasheed — Developer Portfolio

A fast, responsive, accessible, and SEO-optimized developer portfolio built with **Next.js 15 (App Router)**, **JavaScript (ES6+)**, **React**, and **Tailwind CSS**.

---

## ⚡ Tech Stack

* **Framework**: Next.js 15 (App Router)
* **Language**: JavaScript (No TypeScript)
* **Styling**: Tailwind CSS
* **Icons**: Lucide React
* **Hosting / Deployment**: Vercel

---

## 📂 File Structure

```text
portfolio/
│
├── app/
│   ├── page.js                 # Homepage (Hero, About, Projects, Skills, Services, Experience, Testimonials, CTA)
│   ├── layout.js               # Root layout (Inter font, Navbar, Footer, JSON-LD Structured Data, SEO)
│   ├── globals.css             # Tailwind CSS tokens & dark theme styles
│   ├── not-found.js            # Custom 404 page
│   ├── sitemap.js              # Automated XML Sitemap generator (/sitemap.xml)
│   ├── robots.js               # Automated Robots.txt generator (/robots.txt)
│   │
│   ├── about/
│   │   └── page.js             # About page (Bio, CS background at GIFT University, Core values, Skills, Timeline)
│   │
│   ├── projects/
│   │   ├── page.js             # Projects catalog page
│   │   └── [slug]/
│   │       └── page.js         # Dynamic case study detail pages (SSG pre-rendered)
│   │
│   ├── services/
│   │   └── page.js             # Freelance services, 4-step workflow, and FAQs
│   │
│   ├── resume/
│   │   └── page.js             # Web resume & qualifications page
│   │
│   ├── contact/
│   │   └── page.js             # Contact page with direct info & guarantees
│   │
│   └── api/
│       └── contact/
│           └── route.js        # Contact form POST API with rate-limiting & honeypot spam protection
│
├── components/
│   ├── Navbar.js               # Sticky responsive navigation with mobile drawer
│   ├── Footer.js               # Clean footer with quick links & social links
│   ├── Button.js               # Reusable button & link component
│   ├── SectionHeading.js       # Reusable section header component
│   ├── ProjectCard.js          # Reusable project card component
│   └── ContactForm.js          # Interactive contact form with client validation & status states
│
├── data/
│   ├── projects.js             # Projects list & detailed case study data
│   ├── skills.js               # Technical skills categorized by domain
│   ├── experience.js           # Education & career experience milestones
│   ├── services.js             # Freelance offerings & deliverables
│   └── testimonials.js         # Client feedback & trust quotes
│
├── public/
│   ├── images/                 # Project screenshots & assets
│   ├── icons/                  # Custom icons
│   └── resume.pdf              # Downloadable resume PDF
│
├── .env.local                  # Local environment variables
├── .gitignore                  # Git ignore rules
├── jsconfig.json               # Path alias configuration (@/*)
├── next.config.js              # Next.js security headers & image settings
├── package.json                # Dependencies & scripts
├── vercel.json                 # Vercel deployment config
└── README.md                   # Documentation
```

---

## 🚀 Getting Started

### 1. Install Dependencies
```bash
npm install
```

### 2. Run the Development Server
```bash
npm run dev
```
Open [http://localhost:3000](http://localhost:3000) in your browser.

### 3. Build for Production
```bash
npm run build
```

---

## ✏️ How to Customize Your Data

All portfolio data is separated into clean, easy-to-edit JavaScript files in the `data/` folder:

* **Projects & Case Studies**: Edit `data/projects.js` to add your own real projects, screenshots, GitHub links, and live demos.
* **Skills**: Edit `data/skills.js` to update your technical proficiencies.
* **Experience & Education**: Edit `data/experience.js` to add your degrees, certifications, or jobs.
* **Services**: Edit `data/services.js` to customize your freelance offerings and pricing models.
* **Resume PDF**: Replace `public/resume.pdf` with your updated resume file.

---

## 🚢 Deploying to Vercel

1. Push your repository to **GitHub**:
   ```bash
   git add .
   git commit -m "Ready for production"
   git push origin main
   ```
2. Go to [vercel.com](https://vercel.com) and click **"Add New Project"**.
3. Import your GitHub repository (`p.web`).
4. Set the Environment Variable:
   * `NEXT_PUBLIC_SITE_URL`: `https://your-custom-domain.com` (or your Vercel URL).
5. Click **Deploy**. Vercel will build and launch your site in seconds!
