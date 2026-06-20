# Portfolio Website Build Instructions — Dheeraj D R

## Project Goal
Build a unique, modern, single-page portfolio website for a Java Backend Developer using React JS. The site should reflect a backend/cloud engineering identity — clean, professional, slightly technical/dev-tool aesthetic (not a generic template look). Avoid cliché "purple gradient SaaS landing page" styling. Think: terminal/IDE-inspired accents, monospace touches for code-related bits, dark mode by default with light mode toggle.

Deploy target: free hosting (Vercel or Netlify or GitHub Pages — pick Vercel by default for simplicity with Vite).

---

## 1. Tech Stack

- **React 18** with **Vite** (fast build, easy free deploy)
- **React Router DOM** — for smooth in-page scroll/section navigation (or just anchor links if single page)
- **Framer Motion** — scroll-triggered animations, section transitions
- **Tailwind CSS** — utility-first styling, fast theming, easy dark/light mode
- **lucide-react** — icon set (clean, modern icons for skills/tech badges, contact links)
- **react-icons** (optional) — for brand icons (AWS, Java, Docker, Kafka, GitHub, LinkedIn logos)
- **EmailJS** (`@emailjs/browser`) — free tier email sending for the Contact form (no backend needed)
- **react-scroll** (optional) — smooth scroll-to-section navigation
- Deployment: **Vercel** (free) connected to GitHub repo, auto-deploy on push

---

## 2. Folder Structure

```
dheeraj-portfolio/
├── public/
│   ├── favicon.ico
│   └── resume.pdf                 # downloadable resume
├── src/
│   ├── assets/
│   │   ├── images/                # profile photo, project thumbnails (optional)
│   │   └── icons/                 # custom svg icons if any
│   ├── components/
│   │   ├── layout/
│   │   │   ├── Navbar.jsx
│   │   │   ├── Footer.jsx
│   │   │   └── ThemeToggle.jsx
│   │   ├── sections/
│   │   │   ├── Hero.jsx
│   │   │   ├── About.jsx
│   │   │   ├── Skills.jsx
│   │   │   ├── Experience.jsx
│   │   │   ├── Projects.jsx
│   │   │   ├── Certifications.jsx
│   │   │   ├── Education.jsx
│   │   │   └── Contact.jsx
│   │   └── ui/
│   │       ├── SectionHeading.jsx
│   │       ├── SkillBadge.jsx
│   │       ├── TimelineItem.jsx
│   │       ├── ProjectCard.jsx
│   │       └── Button.jsx
│   ├── data/
│   │   ├── skills.js               # skill categories + items as data, not hardcoded JSX
│   │   ├── experience.js
│   │   ├── projects.js
│   │   ├── certifications.js
│   │   └── education.js
│   ├── hooks/
│   │   └── useTheme.js
│   ├── context/
│   │   └── ThemeContext.jsx
│   ├── App.jsx
│   ├── main.jsx
│   └── index.css                  # Tailwind imports + custom CSS vars
├── tailwind.config.js
├── vite.config.js
├── package.json
└── README.md
```

**Why data-driven structure:** Keep all resume content in `/src/data/*.js` as exported arrays/objects, not hardcoded inside JSX. This makes the site easy to update later without touching component logic — just edit the data file.

---

## 3. Section-by-Section Content

### A. Hero Section
- Name: **Dheeraj D R**
- Title: "Java Backend Developer | Microservices · Spring Boot · AWS Cloud"
- One-line tagline (write something fresh, e.g.): *"Building scalable, event-driven backend systems for enterprise cloud applications."*
- CTA buttons: "View Projects", "Download Resume" (links to `/resume.pdf` in public folder)
- Social links: GitHub, LinkedIn, Email — use lucide-react icons
- Optional: animated typing effect cycling through role keywords (Backend Developer / Microservices Engineer / Cloud Enthusiast)

### B. About
- 2.6+ years experience summary (rewritten conversationally, not copy-pasted resume text)
- Mention: Java, Spring Boot, Hibernate, REST APIs, Microservices, AWS
- Mention collaboration, mentoring junior devs, Agile delivery
- Location: Bangalore, India

### C. Skills (grouped, not a flat list)
Organize as categories with badges/icons:
- **Languages:** Java 8/11, JavaScript, SQL
- **Backend:** Spring Boot, Spring MVC, Spring Data JPA, Hibernate, REST APIs, Microservices
- **Frontend:** HTML5, CSS3, JavaScript, ReactJS
- **Cloud (AWS):** EC2, ECS, Lambda, S3, SNS, SQS, EventBridge, Secrets Manager, CodePipeline, CodeBuild
- **Messaging:** Apache Kafka, RabbitMQ, AWS EventBridge/SNS/SQS
- **Databases:** PostgreSQL, MySQL, Redis, MongoDB (exposure)
- **DevOps/Tools:** Docker, Kubernetes (exposure), Git, GitHub, Maven, Gradle, JUnit, Mockito, TestNG, SonarQube, Swagger/OpenAPI
- **Security:** OAuth2, JWT
- **Methodology:** Agile/Scrum

### D. Experience (timeline format)
**Assistant System Engineer — Tata Consultancy Services (TCS), Bengaluru**
Client: GE Aerospace | Nov 2023 – Present

Key bullets (pick 5–6 strongest, rewritten concisely):
- Built and enhanced 10+ scalable REST APIs using Spring Boot, Java 8 Streams/Lambdas
- Implemented JWT/OAuth2 secured authentication across microservices
- Designed API → EventBridge → Lambda → S3 → PostgreSQL automated pipeline
- Used Redis caching to cut DB load and improve response times
- Achieved 90%+ unit test coverage (JUnit, Mockito); used TestNG for integration tests
- Automated CI/CD with AWS CodePipeline, CodeBuild, Maven, Docker
- Mentored junior developers; collaborated cross-functionally in Agile sprints

### E. Projects (cards — 3 projects)
1. **Enterprise Event-Driven Microservices Backend System**
   Tech: Java 8, Spring Boot, Kafka, AWS EventBridge, Lambda, PostgreSQL, Docker, Maven
   - Event-driven architecture for real-time enterprise workflows
   - Reduced coupling via async Kafka/EventBridge communication
   - Secured REST APIs with OAuth2/JWT, documented via Swagger

2. **AWS Serverless Data Synchronization & Credential Management**
   Tech: AWS Lambda, PostgreSQL, Secrets Manager, Spring Boot, Maven
   - Serverless automation for DB sync + JFrog credential rotation
   - Reduced manual ops effort by 40%, zero-downtime credential management

3. **Automated Excel Report Generation Pipeline**
   Tech: Java 8, Spring Boot, AWS S3, Lambda, PostgreSQL, EventBridge
   - Dynamic Excel report generation from enterprise datasets
   - Status tracking via PostgreSQL + REST status APIs

### F. Certifications
- AWS Certified Cloud Practitioner
- Microsoft GitHub Copilot Certification
(Display as badge cards, optionally with logos)

### G. Education
- Bachelor of Engineering (B.E.) — Computer Science & Engineering
- CGPA: 9.03

### H. Key Achievements (optional standalone or merge into About)
- Delivered enterprise backend microservices for GE Aerospace
- Reduced manual DB sync effort by 40% via Lambda automation
- 90%+ unit test coverage with JUnit/Mockito
- Improved API performance via Redis caching, PostgreSQL tuning, CI/CD automation

### I. Contact
- Email: dheerajdr52@gmail.com
- Phone: +91 7975220663
- LinkedIn: linkedin.com/in/dheerajdr
- GitHub: github.com/DheerajDR
- Simple contact form (Name, Email, Message) using EmailJS — free tier, no backend server needed

---

## 4. Design Direction (for uniqueness)

- **Theme:** Dark mode default, toggleable to light. Use a deep navy/charcoal background (#0d1117-ish, GitHub-dark inspired) with one accent color (e.g., amber, teal, or electric blue) used sparingly for highlights/CTAs.
- **Typography:** Pair a clean sans-serif (Inter, Sora, or Space Grotesk) for body text with a monospace font (JetBrains Mono, Fira Code) for code-like accents (e.g., skill tags, section labels like `// 01. About`).
- **Motifs:** Use subtle terminal/IDE visual cues — section numbering like comments (`// 02_experience`), a blinking cursor in the hero tagline, skill badges styled like code chips.
- **Animation:** Framer Motion fade/slide-in on scroll for each section; avoid overused parallax clichés.
- **Layout:** Single-page scroll with sticky nav showing section progress; avoid generic 3-column "feature grid" look for skills — instead use grouped chip clusters.
- **Avoid:** stock-photo hero images, generic Bootstrap-card look, purple/pink gradient overuse.

---

## 5. Functional Requirements
- Fully responsive (mobile-first)
- Dark/light theme toggle persisted via localStorage
- Smooth scroll navigation with active-section highlighting in navbar
- Downloadable resume PDF button
- Contact form sends email via EmailJS (free tier — no backend)
- Fast load (Vite build, lazy-load any heavy assets)
- SEO basics: meta title, description, OpenGraph tags for link previews
- Accessible: semantic HTML, alt text, sufficient color contrast

---

## 6. Free Hosting Steps (after build)
1. Push project to a GitHub repository.
2. Go to vercel.com → "Add New Project" → import the GitHub repo.
3. Framework preset: Vite. Build command: `npm run build`. Output dir: `dist`.
4. Deploy — Vercel gives a free `*.vercel.app` URL automatically, and auto-redeploys on every git push.
5. (Optional) Add a free custom domain later if desired, or use the default Vercel subdomain.

---

## 7. Instructions for Claude (build prompt summary)
When handing this to Claude to build:
> "Build this React + Vite + Tailwind portfolio site using the section content, folder structure, and design direction specified above. Use Framer Motion for scroll animations, lucide-react for icons, and EmailJS for the contact form. Keep all resume content in `/src/data/*.js` files separate from components. Make the visual design distinctive — dark-mode-first, dev/terminal-inspired aesthetic, not a generic template. Ensure full responsiveness and that the project builds cleanly with `npm run build` for Vercel deployment."
