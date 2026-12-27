# Noman Ahmad — AI Engineer Portfolio

A developer portfolio built for **Noman Ahmad** ([GitHub](https://github.com/Noman-Ahmad25) • [LinkedIn](https://linkedin.com/in/noman-ahmad25)): LLM systems, agentic workflows, and Python backends.

---

## 🚀 Highlights

- **Resume-aligned content**: `src/data/portfolioData.ts` mirrors `resume/resume.tex`.
- **Experience**: internships at **SolviumX**, **Dream Filler**, and **Quantumbay Cloud**.
- **Featured projects**:
  1. **JobFalcon**: LangGraph job discovery with deterministic eligibility and ranking.
  2. **AI Requirement Analyzer & Decision Engine**: Pydantic v2 validation and TAKE/REVIEW/DECLINE decisions.
  3. **AlumniConn**: multi-tenant platform with RBAC, WebSockets, and pgvector recommendations.
  4. **RepoMind**: Tree-sitter analysis, pgvector embeddings, and Gemini reasoning.
  5. **AI Ticket Triage**: deterministic checks before the LLM, with human-reviewed drafts.

## 📄 Updating the Resume

Edit `resume/resume.tex`, compile it with pdfLaTeX (for example on Overleaf), and save the PDF as `public/Noman Ahmad-Resume.pdf`.

---

## 🛠️ Tech Stack

- **Framework**: React 18 with TypeScript
- **Bundler & Server**: Vite 5.4
- **Styling**: Vanilla CSS with modern custom tokens, dark obsidian theme, and glassmorphism
- **Icons**: Lucide React + custom SVG icons for brand fidelity
- **Fonts**: Google Fonts (`Plus Jakarta Sans` for typography, `JetBrains Mono` for telemetry and code)

---

## 📂 Project Structure

```
├── public/
│   ├── og-image.png            # Link-preview image (1200x630)
│   ├── favicon.svg             # Custom geometric NA developer favicon
│   └── Noman Ahmad-Resume.pdf  # Resume PDF, opened in a new tab
├── design/
│   └── og-image.html           # Source of the link-preview image
├── resume/
│   └── resume.tex              # LaTeX source of the resume PDF
├── src/
│   ├── assets/                 # Icons & static assets
│   ├── components/
│   │   ├── Navbar.tsx          # Responsive navigation & mobile drawer
│   │   ├── ResumeLink.tsx      # Shared link that opens the resume in a new tab
│   │   ├── SocialIcons.tsx     # Clean SVG brand icons
│   │   └── Footer.tsx          # Footer links
│   ├── data/
│   │   └── portfolioData.ts    # Single source of truth containing resume data
│   ├── sections/
│   │   ├── Hero.tsx            # Introduction & engineering highlights
│   │   ├── About.tsx           # Engineering approach & trust boundary map
│   │   ├── Experience.tsx      # Internship timeline
│   │   ├── Projects.tsx        # Project cards with architecture visuals
│   │   ├── Skills.tsx          # Skills grouped by category
│   │   ├── Achievements.tsx    # India Runs AI challenge, NPTEL, and freeCodeCamp
│   │   ├── Education.tsx       # B.Tech CS degree & foundational focus
│   │   └── Contact.tsx         # Direct channels and copyable email
│   ├── App.tsx                 # Core page composition
│   ├── index.css               # Comprehensive design tokens & responsive CSS
│   └── main.tsx                # React application entry point
├── package.json
└── vite.config.ts
```

---

## 💻 Running Locally

### Development Server
```bash
npm run dev
```
The server will start at `http://127.0.0.1:5173/`.

### Production Build
```bash
npm run build
```
Creates an optimized, minified bundle in `dist/`.

### Preview Production Build
```bash
npm run preview
```
