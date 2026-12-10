# Siratim Mustakim Chowdhury - Professional Portfolio

<div align="center">

![React](https://img.shields.io/badge/React-18.2.0-61DAFB?style=for-the-badge&logo=react&logoColor=black)
![Vite](https://img.shields.io/badge/Vite-5.0.8-646CFF?style=for-the-badge&logo=vite&logoColor=white)
![Tailwind CSS](https://img.shields.io/badge/Tailwind-3.4.0-38B2AC?style=for-the-badge&logo=tailwind-css&logoColor=white)
![Framer Motion](https://img.shields.io/badge/Framer_Motion-12.24-0055FF?style=for-the-badge&logo=framer&logoColor=white)
![GSAP](https://img.shields.io/badge/GSAP-3.15.0-88CE02?style=for-the-badge&logo=greensock&logoColor=white)

**A modern, responsive developer portfolio built to showcase full-stack projects, technical experience, and quick recruiter workflows.**

[![Live Demo](https://img.shields.io/badge/Live%20Demo-Website-4285F4?style=for-the-badge&logo=googlechrome&logoColor=white)](https://siratim-portfolio.vercel.app/)
[![Email](https://img.shields.io/badge/Email-Contact%20Me-EA4335?style=for-the-badge&logo=gmail&logoColor=white)](mailto:chysiratimmustakim@gmail.com)
[![LinkedIn](https://img.shields.io/badge/LinkedIn-Connect-0A66C2?style=for-the-badge&logo=linkedin&logoColor=white)](https://www.linkedin.com/in/siratim-mustakim-chowdhury)
[![GitHub](https://img.shields.io/badge/GitHub-Follow-181717?style=for-the-badge&logo=github&logoColor=white)](https://github.com/SiratimMChy)

</div>

---

## **Overview**

Welcome to my portfolio! I built this site to present my full-stack development work, academic background, and technical experience in a clean, interactive way. Every part of the site, from the 10-second Recruiter Brief modal to the custom AI assistant, is organized around modular React components, extracted data files, and smooth animations.

## **What Makes This Portfolio Special?**

- **Built-in AI Assistant (`AiChatbot`):** Powered by the **Groq API**, featuring 4 one-click starter questions, markdown formatting, and persisted chat history (`localStorage`) so visitors and recruiters can quickly ask about my background, skills, and projects.
- **10s Recruiter Brief Modal:** A dedicated quick-summary modal in the Hero section that lets busy recruiters review target roles, core stack, experience, competitive programming ratings, and key projects at a glance, with one-click email copy and resume download.
- **Interactive Project Showcase:** A **Swiper**-powered project carousel with category filtering (`All`, `Web`, `Backend`, `Mobile`), full project detail modals, and multi-repo source code modals (`Frontend` / `Backend`).
- **Smooth Motion & Scroll:** Combines **Framer Motion** micro-interactions, **GSAP** ScrollTrigger reveals, particle backgrounds, and **Lenis** smooth scrolling.
- **Consistent Theme & UI System:** Seamless light and dark modes built with **Tailwind CSS**, reusable **shadcn/ui**-style primitives, and unified border radii across buttons, cards, and modals.
- **Modular Architecture:** Static content (projects, skills, experience, education, certifications, and contact links) is cleanly separated inside `src/data/` and `src/lib/`.

---

## **Core Features**

- **Dark & Light Mode:** Persistent theme switching stored in `localStorage` with system preference fallback.
- **Hero & View Resume Actions:** Typewriter role showcase, `Get In Touch` and `10s Brief` CTAs, plus direct `Resume` preview links in the navbar.
- **AI Assistant Chatbot:** Real-time Groq-powered Q&A (`openai/gpt-oss-120b`) with quick-question chips and a grounded system prompt (`src/lib/chatbotPrompt.js`).
- **Contact Form & One-Click Copy:** Working EmailJS contact form (`@emailjs/browser`) paired with instant one-click email copying.
- **SEO & Performance Tuning:** Open Graph/Twitter meta tags, `Person` JSON-LD schema, `robots.txt`, `sitemap.xml`, Hero LCP image preload, and lazy-loaded media.
- **Lazy-Loaded Sections:** Route-level section code splitting with React `lazy` and `Suspense` plus manual Vite chunking.

---

## **Technology Stack**

### **Frontend & Build Tools**
- **React 18** (`^18.2.0`)
- **Vite 5** (`^5.0.8`)
- **Tailwind CSS 3.4** (`^3.4.0`)

### **AI & Integrations**
- **Groq API (`groq-sdk`)**
- **React Markdown (`react-markdown`)**
- **EmailJS (`@emailjs/browser`)**

### **Animation & Carousel**
- **Framer Motion 12** (`^12.24.0`)
- **GSAP 3.15** (`^3.15.0`)
- **Swiper 12** (`^12.2.0`)
- **Lenis** (`^1.3.23`)

### **UI Primitives & Icons**
- **Radix UI Slot (`@radix-ui/react-slot`)** & **class-variance-authority**
- **Lucide React**, **React Icons**, & **Boxicons**
- **clsx** & **tailwind-merge**

---

## **Why I Chose This Stack**

When planning this portfolio, I wanted it to be fast, interactive, and easy to maintain. I used **React** and **Vite** for fast builds and clean component composition, along with **Tailwind CSS** and reusable `ui/` primitives to keep spacing, dark mode, and border radius consistent across every section.

For motion, **Framer Motion** handles hover states and modal transitions, **GSAP** drives scroll-triggered reveals, **Swiper** powers the responsive project carousel, and **Lenis** keeps vertical scrolling smooth. Using the **Groq API** and **EmailJS** lets the AI assistant and contact form run cleanly without maintaining a separate backend server.

---

## **Project Architecture**

All UI sections, shared primitives, and static datasets are organized under `src/`:

```text
src/
├── components/
│   ├── AiChatbot/             # Groq-powered AI assistant with quick questions
│   │   └── AiChatbot.jsx
│   ├── layout/                # Global navigation and footer
│   │   ├── Footer/
│   │   │   ├── Footer.jsx
│   │   │   ├── FooterLinks.jsx
│   │   │   └── FooterSocials.jsx
│   │   └── Navbar/
│   │       ├── Navbar.jsx
│   │       ├── DesktopMenu.jsx
│   │       ├── MobileMenu.jsx
│   │       ├── NavbarActions.jsx
│   │       ├── Logo.jsx
│   │       └── navLinks.js
│   ├── sections/              # Lazy-loaded page sections
│   │   ├── About/
│   │   │   ├── About.jsx
│   │   │   ├── AboutContent.jsx
│   │   │   ├── AboutHeader.jsx
│   │   │   └── AboutImage.jsx
│   │   ├── Certifications/
│   │   │   └── Certifications.jsx
│   │   ├── Contact/
│   │   │   ├── Contact.jsx
│   │   │   └── ContactForm.jsx
│   │   ├── Education/
│   │   │   ├── Education.jsx
│   │   │   ├── AcademicProjects.jsx
│   │   │   └── RelevantSubjects.jsx
│   │   ├── Experience/
│   │   │   └── Experience.jsx
│   │   ├── Hero/
│   │   │   ├── Hero.jsx
│   │   │   ├── HeroBackground.jsx
│   │   │   ├── HeroContent.jsx
│   │   │   ├── HeroImage.jsx
│   │   │   └── RecruiterBriefModal.jsx
│   │   ├── Projects/
│   │   │   ├── Projects.jsx
│   │   │   ├── ProjectCard.jsx
│   │   │   ├── ProjectTechTags.jsx
│   │   │   ├── ProjectDetail.jsx
│   │   │   ├── ProjectDetailHeader.jsx
│   │   │   ├── ProjectDetailHighlights.jsx
│   │   │   ├── ProjectDetailLinks.jsx
│   │   │   ├── ProjectDetailOverview.jsx
│   │   │   ├── ProjectDetailTech.jsx
│   │   │   └── SourceCodeModal.jsx
│   │   └── Skills/
│   │       ├── Skills.jsx
│   │       └── SkillCategoryCard.jsx
│   └── ui/                    # Reusable UI primitives
│       ├── BackgroundParticles.jsx
│       ├── BrandLogo.jsx
│       ├── badge.jsx
│       ├── button.jsx
│       ├── card.jsx
│       └── modern-button.jsx
│
├── data/                      # Extracted static data for sections
│   ├── certificationsData.js
│   ├── contactData.js
│   ├── educationData.js
│   ├── experienceData.js
│   ├── projectsData.js
│   └── skillsData.js
│
├── lib/                       # Shared utilities and configurations
│   ├── chatbotPrompt.js       # Grounded system prompt for the AI assistant
│   ├── techConfig.js          # Tech badge icons and color mappings
│   └── utils.js               # clsx and tailwind-merge helper
│
├── App.jsx                    # Root layout, Lenis/GSAP setup, lazy sections
├── main.jsx                   # React DOM entry point
└── index.css                  # Global styles, custom scrollbars, Tailwind CSS variables
```

### **Component Flow & Architecture**

```mermaid
graph TD
    A["App.jsx (Root)"] --> Layout["Layout (Navbar & Footer)"]
    A --> Scroll["GSAP ScrollTrigger & Lenis"]
    A --> Sections{"Lazy Loaded Sections"}
    A -.-> AI["AiChatbot (Groq API)"]

    Sections --> Hero["Hero/"]
    Sections --> About["About/"]
    Sections --> Skills["Skills/"]
    Sections --> Education["Education/"]
    Sections --> Experience["Experience/"]
    Sections --> Certifications["Certifications/"]
    Sections --> Projects["Projects/"]
    Sections --> Contact["Contact/"]

    Hero --> RBM["RecruiterBriefModal"]
    Projects --> PC["ProjectCard"]
    Projects --> PD["ProjectDetail Modal"]
    Projects --> SCM["SourceCodeModal"]
    Skills --> SC["SkillCategoryCard"]
    Education --> AP["AcademicProjects"]
    Education --> RS["RelevantSubjects"]
    Contact --> CF["ContactForm (EmailJS)"]

    Data[("src/data/ Static Data")] -. "Feeds Data" .-> Projects
    Data -. "Feeds Data" .-> Skills
    Data -. "Feeds Data" .-> Education
    Data -. "Feeds Data" .-> Experience
    Data -. "Feeds Data" .-> Certifications
    Data -. "Feeds Data" .-> Contact

    Config["src/lib/techConfig.js"] -. "UI Config" .-> PC
    Config -. "UI Config" .-> PD
    Config -. "UI Config" .-> SC
    Prompt["src/lib/chatbotPrompt.js"] -. "System Prompt" .-> AI
    UI["src/components/ui/ Primitives"] -. "Used By" .-> Sections

    style A fill:#4F46E5,stroke:#fff,stroke-width:2px,color:#fff
    style Sections fill:#D97706,stroke:#fff,stroke-width:2px,color:#fff
    style Data fill:#2563EB,stroke:#fff,stroke-width:2px,color:#fff
    style Config fill:#059669,stroke:#fff,stroke-width:2px,color:#fff
    style Prompt fill:#059669,stroke:#fff,stroke-width:2px,color:#fff
    style UI fill:#9333EA,stroke:#fff,stroke-width:2px,color:#fff
    style AI fill:#0EA5E9,stroke:#fff,stroke-width:2px,color:#fff
```

---

## **Getting Started**

To run this project locally, ensure you have **Node.js (v18+)** installed.

1. **Clone the repository:**
   ```bash
   git clone https://github.com/SiratimMChy/My-Modern-Portfolio.git
   cd My-Modern-Portfolio
   ```

2. **Install dependencies:**
   ```bash
   npm install
   ```

3. **Configure Environment Variables:**
   Create a `.env` file in the root directory and add the following keys from your EmailJS and Groq dashboards:

   | Variable | Description |
   |----------|-------------|
   | `VITE_EMAILJS_SERVICE_ID` | Your EmailJS Service ID for the contact form |
   | `VITE_EMAILJS_TEMPLATE_ID` | Your EmailJS Template ID for routing messages |
   | `VITE_EMAILJS_PUBLIC_KEY` | Your EmailJS Public Key for authentication |
   | `VITE_GROQ_API_KEY` | Your Groq Cloud API Key for the AI Chatbot |

4. **Start the development server:**
   ```bash
   npm run dev
   ```
   Navigate to `http://localhost:5173` in your browser.

---

## **Available Scripts**

- `npm run dev` - Starts the local development server with HMR.
- `npm run build` - Compiles and minifies the application for production.
- `npm run preview` - Previews the production build locally.
- `npm run lint` - Runs ESLint to check for code quality and formatting.

---

## **Deployment**

The application is configured and ready for modern hosting platforms like **Vercel** and **Firebase Hosting**.

To deploy to Vercel via CLI:
```bash
npm install -g vercel
vercel --prod
```
*Note: Make sure to add both your EmailJS and Groq (`VITE_GROQ_API_KEY`) environment variables in your Vercel Project Settings before deploying.*

---

## **Recent Updates**

- **10s Recruiter Brief & Resume Access:** Added a quick recruiter overview modal in the Hero section alongside dedicated `Resume` view buttons in the desktop and mobile navigation bars.
- **Unified UI & Motion Consistency:** Standardized border radii across cards, modals (`rounded-xl`), and buttons (`rounded-lg` / `rounded-md`), aligned project card heights across slider views, and added diagonal shimmer hover states to primary and project CTAs.
- **Contact & AI Chatbot Improvements:** Added one-click email copying in the Contact section, added 4 quick-question chips in `AiChatbot`, and synchronized `chatbotPrompt.js` with current skills, projects (including `EventHive` and `Orvella`), competitive programming ratings, and humanized answers.
- **Custom Signature Branding & Build Tuning:** Updated the header/footer `BrandLogo` mark and configured manual Rollup chunking in `vite.config.js` for fast production builds.
- **QA & Testing Showcase:** Added a full-width `Software Testing & QA` category (`Manual`, `Functional`, `API`, `Negative`, and `Regression Testing`) in Skills, Postman API/validation testing highlights to `EventHive` and `Hemovia`, and updated resume links to the latest Full Stack Developer CV.
- **SEO & Load Optimization:** Added structured metadata (`Open Graph`, `Twitter Card`, `Person` JSON-LD, `robots.txt`, `sitemap.xml`, Google Search Console verification) and optimized font and image loading.

---

## **License**

This project is strictly **NOT open source**. Please refer to the [LICENSE](./LICENSE) file for more details. Copying, reproducing, or distributing any part of this project's code, design, or assets for personal or commercial purposes is strictly prohibited.

---

## **Author**

**Siratim Mustakim Chowdhury**  
*Full Stack Developer (MERN, Next.js, TypeScript, PostgreSQL) | AI/ML & SQA Enthusiast*  
B.Sc. in Computer Science & Engineering, Leading University, Sylhet (2025)

Feel free to reach out for collaborations or opportunities:

[![Email](https://img.shields.io/badge/Email-Contact%20Me-EA4335?style=for-the-badge&logo=gmail&logoColor=white)](mailto:chysiratimmustakim@gmail.com)
[![LinkedIn](https://img.shields.io/badge/LinkedIn-Connect-0A66C2?style=for-the-badge&logo=linkedin&logoColor=white)](https://www.linkedin.com/in/siratim-mustakim-chowdhury)
[![GitHub](https://img.shields.io/badge/GitHub-Follow-181717?style=for-the-badge&logo=github&logoColor=white)](https://github.com/SiratimMChy)

---

<div align="center">
  <b>If you found this project helpful or inspiring, consider leaving a star on the repository!</b>
</div>
