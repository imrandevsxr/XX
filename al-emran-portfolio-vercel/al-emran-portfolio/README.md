# AL Emran — Portfolio Website

A multi-page Next.js portfolio starter designed for deployment on Vercel.

## Requirements

- Node.js 20.9 or later
- npm

## Run locally

```bash
npm install
npm run dev
```

Open http://localhost:3000.

## Production build

```bash
npm run build
npm run start
```

## Deploy to Vercel

1. Extract this ZIP.
2. Create a GitHub repository and upload the extracted project files.
3. Import the repository at https://vercel.com/new.
4. Keep the detected framework as **Next.js**.
5. No environment variables are required for the included version.
6. Deploy.

You can also use Vercel CLI from the project directory:

```bash
npm install
npx vercel
```

## Important content setup before publishing

- Replace `https://example.com` in `app/layout.tsx` with your actual deployed domain.
- Upload your verified CV PDF to `public/AL-Emran-CV.pdf` and add a download link on the Resume page.
- Add real screenshots and verified technical stacks for each project.
- Add a public Telegram username only if you want a Telegram profile link. A phone number alone is not used to fabricate one.
- Confirm all listed technologies reflect your actual experience.
- The project descriptions are deliberately written to avoid promoting unauthorized account creation or security-control bypassing.
- The contact form opens the visitor's email application with a prefilled message. It does **not** send or store messages on a server. For direct website submissions, connect a trusted form provider or implement a protected backend endpoint.

## Included pages

- `/` Home
- `/about` About
- `/skills` Skills
- `/projects` Projects
- `/projects/meta-workflow-automation` Project case study
- `/projects/browser-visual-recognition-research` Project case study
- `/projects/social-video-publishing-workflow` Project case study
- `/experience` Experience
- `/services` Services
- `/contact` Contact
- `/resume` Resume

## Design and implementation notes

- Next.js App Router + TypeScript
- Custom CSS design system (no Tailwind build step required)
- CSS motion with IntersectionObserver reveal effects
- Responsive navigation and dark/light theme switcher
- Reduced-motion support
- Lucide icons
- No database, API keys, or external backend required

The visual design uses Google Fonts via CSS import. If you prefer self-hosted fonts, download and configure them locally before deployment.
