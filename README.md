# Khushi Palankar — Developer Portfolio

A responsive, premium-dark personal portfolio built with React, Vite, Tailwind CSS, Framer Motion and Lucide icons.

## Requirements
- Node.js 18+ (Node 20 LTS recommended)
- npm

## Run locally
1. Extract the ZIP file.
2. Open the `khushi-portfolio` folder in VS Code.
3. Open a terminal in that folder.
4. Install dependencies:

   ```bash
   npm install
   ```

5. Start the development server:

   ```bash
   npm run dev
   ```

6. Open the local URL printed by Vite (usually `http://localhost:5173`).

## Production build

```bash
npm run build
npm run preview
```

The production website is generated in the `dist/` folder. Deploy the contents of `dist/` to any static hosting provider or approved web server.

## Personalise before publishing

Open `src/App.jsx` and update:
- `socials.github` and `socials.linkedin` with your real profile URLs. They are intentionally blank until verified.
- Project repository/demo links if you want to add them.
- Any experience dates or descriptions that need correction.

Your updated resume PDF is in `public/Khushi-Palankar-Resume.pdf` and is linked to the Download CV buttons. GitHub and LinkedIn profile links are configured in `src/App.jsx`.

## Contact form behaviour

The form validates required fields and opens the visitor's default email application with a pre-filled email addressed to `khushipalankar710@gmail.com`. It does not store messages or send them through a server. For a true in-page submission, connect a backend/API or a form provider and configure spam protection before deployment.

## Notes
- Google Fonts are loaded from Google Fonts; the site falls back to system fonts if unavailable.
- The website itself does not require a database or paid cloud service.
- Content is based on the supplied resume and previously discussed project details. Review all details and add verified GitHub/LinkedIn URLs before publishing.
