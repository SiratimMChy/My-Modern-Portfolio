# Siratim Mustakim Chowdhury - Full Stack Developer Portfolio

<div align="center">

![React](https://img.shields.io/badge/React-18.2.0-61DAFB?style=for-the-badge&logo=react&logoColor=black)
![Vite](https://img.shields.io/badge/Vite-5.0.8-646CFF?style=for-the-badge&logo=vite&logoColor=white)
![Tailwind CSS](https://img.shields.io/badge/Tailwind-3.4.0-38B2AC?style=for-the-badge&logo=tailwind-css&logoColor=white)
![Framer Motion](https://img.shields.io/badge/Framer_Motion-12.24-0055FF?style=for-the-badge&logo=framer&logoColor=white)
![GSAP](https://img.shields.io/badge/GSAP-3.15.0-88CE02?style=for-the-badge&logo=greensock&logoColor=white)

**Personal developer portfolio showcasing full-stack projects, engineering experience, and QA testing work.**

[![Live Demo](https://img.shields.io/badge/Live%20Demo-Website-4285F4?style=for-the-badge&logo=googlechrome&logoColor=white)](https://siratim-portfolio.vercel.app/)
[![Email](https://img.shields.io/badge/Email-Contact%20Me-EA4335?style=for-the-badge&logo=gmail&logoColor=white)](mailto:chysiratimmustakim@gmail.com)
[![LinkedIn](https://img.shields.io/badge/LinkedIn-Connect-0A66C2?style=for-the-badge&logo=linkedin&logoColor=white)](https://www.linkedin.com/in/siratim-mustakim-chowdhury)
[![GitHub](https://img.shields.io/badge/GitHub-Follow-181717?style=for-the-badge&logo=github&logoColor=white)](https://github.com/SiratimMChy)

</div>

---

## Overview

This is my personal portfolio built with React, Vite, and Tailwind CSS. All section content (projects, skills, experience, education, and certifications) is separated into `src/data/` so updates stay clean and easy to maintain.

## Key Features

- **10s Recruiter Brief & Resume Preview:** Quick modal summary covering target roles, core stack, experience, competitive programming ratings, and direct `Resume` links in the navbar.
- **AI Assistant (`AiChatbot`):** Powered by a serverless `/api/chat` proxy using `groq-sdk` (`openai/gpt-oss-120b`), 4 starter questions, markdown rendering, and `localStorage` chat history.
- **Project Showcase:** Category-filtered `Swiper` carousel (`All`, `Web`, `Backend`, `Mobile`) with project detail modals and multi-repo source links.
- **Theme, Motion & Performance:** Light/Dark mode toggle, `Lenis` smooth scrolling, `GSAP` ScrollTrigger and `Framer Motion` transitions, lazy-loaded sections, and manual Vite chunking.
- **Contact & SEO:** `EmailJS` contact form with one-click email copy, Open Graph / Twitter metadata, `Person` JSON-LD schema, `robots.txt`, and `sitemap.xml`.

## Tech Stack

| Category | Technologies |
|---|---|
| **Core** | React 18, Vite 5, Tailwind CSS 3.4 |
| **Animation & Carousel** | Framer Motion 12, GSAP 3.15, Swiper 12, Lenis |
| **AI & Integrations** | Groq SDK (`groq-sdk`), React Markdown, EmailJS (`@emailjs/browser`) |
| **UI & Icons** | Radix UI Slot, `class-variance-authority`, Lucide React, React Icons, Boxicons |

## Project Structure

```text
api/                    # Vercel serverless functions (chat.js for Groq API proxy)
public/                 # Favicons, resume PDF, profile image, robots.txt, sitemap.xml
src/
├── components/
│   ├── AiChatbot/      # Groq AI assistant widget
│   ├── layout/         # Navbar, MobileMenu, Footer, BrandLogo
│   ├── sections/       # Lazy-loaded page sections (Hero, About, Skills, Education, Experience, Certifications, Projects, Contact)
│   └── ui/             # Reusable UI primitives (button, card, badge, BrandLogo, particles)
├── data/               # Static data modules for each section
├── lib/                # System prompt (chatbotPrompt.js), tech badge config, class helpers
├── App.jsx             # Root layout, theme state, Lenis & GSAP setup
├── main.jsx            # Application entry point
└── index.css           # Tailwind directives and custom styles
```

## Software Architecture

```mermaid
flowchart TD
    App["App.jsx (Root & Theme)"] --> Layout["Layout (Navbar, Footer)"]
    App --> Motion["Lenis Scroll & GSAP ScrollTrigger"]
    App --> Sections["Lazy-Loaded Sections"]
    App --> Chat["AiChatbot"]

    Sections --> Hero["Hero & RecruiterBriefModal"]
    Sections --> Core["About, Skills, Education, Experience, Certifications"]
    Sections --> Projects["Projects, ProjectDetail & SourceCodeModal"]
    Sections --> Contact["Contact & ContactForm"]

    Data["src/data/ (Static Datasets)"] --> Core
    Data --> Projects
    Data --> Contact

    Lib["src/lib/ (techConfig, chatbotPrompt, utils)"] --> Projects
    Lib --> Core
    Lib --> Chat
    UI["src/components/ui/ (Primitives)"] --> Sections

    Chat -.-> Api["/api/chat (Serverless Proxy)"] -.-> Groq["Groq API (openai/gpt-oss-120b)"]
    Contact -.-> EmailJS["EmailJS"]
```

## Getting Started

Requires **Node.js (v18+)**.

1. **Clone and install:**
   ```bash
   git clone https://github.com/SiratimMChy/My-Modern-Portfolio.git
   cd My-Modern-Portfolio
   npm install
   ```

2. **Set up environment variables:**
   Create a `.env` file in the project root:

   | Variable | Description |
   |---|---|
   | `VITE_EMAILJS_SERVICE_ID` | EmailJS Service ID for the contact form |
   | `VITE_EMAILJS_TEMPLATE_ID` | EmailJS Template ID for incoming messages |
   | `VITE_EMAILJS_PUBLIC_KEY` | EmailJS Public Key |
   | `GROQ_API_KEY` | Server-side Groq API Key for `/api/chat` |

3. **Run locally:**
   ```bash
   npm run dev
   ```
   Open `http://localhost:5173`.

## Scripts & Deployment

- `npm run dev` - Start development server
- `npm run build` - Create production build in `dist/`
- `npm run preview` - Preview production build locally
- `npm run lint` - Run ESLint

To deploy on **Vercel**, add `GROQ_API_KEY` and the EmailJS variables above in your Vercel Project Settings, then run:
```bash
vercel --prod
```

## License

This project is **not open source**. See [LICENSE](./LICENSE) for details. Copying, reproducing, or redistributing the code, design, or assets is not permitted.

## Author

**Siratim Mustakim Chowdhury**  
Full Stack Developer (MERN, Next.js, TypeScript, PostgreSQL) | AI/ML & SQA Enthusiast  
B.Sc. in Computer Science & Engineering, Leading University, Sylhet (2025)
