# Ramkumar Ketti Moorthy — Portfolio

Personal portfolio website for **Ramkumar Ketti Moorthy**, Full Stack Engineer. Built with **Angular 21** using standalone components, a centralized JSON data model, and a responsive Light/Dark theme system.

🌐 **Live Website**: [https://ramkumar93.github.io/portfolio/](https://ramkumar93.github.io/portfolio/)

---

## 📝 Updating Portfolio Content (Easy Workflow)

All portfolio content lives in **one single file**: `src/app/data/portfolio.json`.

### Option A: Edit Directly on GitHub (Fastest)
1. Open [`src/app/data/portfolio.json`](src/app/data/portfolio.json) on GitHub.
2. Click the **Edit (pencil)** icon, update any text (title, summary, skills, experience bullets, certifications, etc.), and commit to `main`.
3. To update your resume PDF or profile photo, replace `public/Ramkumar_Ketti_Moorthy_Resume.pdf` or `public/profile.jpg` in GitHub (keeping the same filename means no code changes are needed).
4. **GitHub Actions** (`.github/workflows/deploy.yml`) automatically builds and publishes your changes to `https://ramkumar93.github.io/portfolio/` within ~1–2 minutes.

### Option B: Edit with a Visual Form UI (Pages CMS)
This repository includes a `.pages.yml` configuration file compatible with [Pages CMS](https://pagescms.org/):
1. Sign in at `pagescms.org` with your GitHub account and select `ramkumar93/portfolio`.
2. Edit your profile, experience, skills, and assets through a clean web form — clicking **Save** commits directly to `main` and triggers automatic deployment.

---

## 🛠️ Tech Stack

- **Framework**: Angular 21 (Standalone Components, `@if` / `@for` control flow)
- **Content Management**: Single-source JSON (`src/app/data/portfolio.json`) + `.pages.yml` CMS schema
- **Styling**: SCSS with CSS Custom Properties for Light (default) / Dark theme switching
- **Language**: TypeScript
- **Deployment**: Automated via GitHub Actions to `gh-pages` branch

---

## 💻 Local Development

1. Clone repository:
   ```bash
   git clone https://github.com/ramkumar93/portfolio.git
   cd portfolio
   ```

2. Install dependencies:
   ```bash
   npm install
   ```

3. Run development server:
   ```bash
   npx ng serve
   ```
   Open [http://localhost:4200/](http://localhost:4200/) in your browser.

---

## 🚀 Building for Production

```bash
npx ng build --base-href /portfolio/
```
The production bundle will be output to `dist/ramkumar-portfolio/browser`.
