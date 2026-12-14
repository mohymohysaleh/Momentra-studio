# Momentra Studio website

React 18 + TypeScript + Vite + React Router.

## Run it

You need Node.js 18 or newer.

```bash
cd momentra-studio
npm install
npm run dev        # opens http://localhost:5173
```

Other commands: `npm run build` (production build in `dist/`), `npm run preview` (serve the build), `npm run typecheck`.

Fonts (Google Fonts) load from the internet, so the first run needs a connection.

## Pages

| URL | Page |
|---|---|
| `/` | Home |
| `/about` | Who we are |
| `/services` | Services |
| `/medical` | Medical websites |
| `/specialties` | Specialties |
| `/features` | Features library |
| `/how-we-work` | How we work |
| `/packages` | Packages |
| `/demo` | Demo clinic (Essential plan, with design/colour/language/view switches) |
| `/contact` | Contact. No backend: the message opens WhatsApp or the visitor's email app with the text already written. |
| `/faq` | FAQ (4 groups, accordion) |
| `/legal` | Privacy policy and Terms (`/legal#privacy`, `/legal#terms`). A plain-language starting text: have a lawyer review it, especially liability and governing law, before relying on it. |

## "Book a free call" buttons

Every "Book a free call" button opens a pop-up (`src/components/BookCallModal.tsx`) asking for name, mobile and best time, then opens WhatsApp or the email app with the message ready. Change the number and emails in `src/lib/bookCall.ts`.

## Team photos

The About page founders section reads `public/team/mohyeldeen.jpg` and `public/team/momen.jpg`. Replace the files to change the photos; the text is in `src/pages/About.tsx` (`FOUNDERS`).

## Contact form without a backend

`src/pages/Contact.tsx` builds the message and opens `wa.me` (WhatsApp) or a `mailto:` link, so nothing needs a server. If you prefer a real form that lands in your inbox, use a form service such as Formspree or Web3Forms: point a `<form action="...">` at the URL they give you.

## Deploy on Vercel (free)

1. Push this folder to a GitHub repository (or use the Vercel CLI).
2. On vercel.com choose **Add New, Project**, import the repository.
3. Framework preset: **Vite**. Build command `npm run build`, output directory `dist`.
4. Deploy. You get a `yourname.vercel.app` address. `vercel.json` already makes links like `/packages` work after a refresh.

Note: Vercel's free Hobby plan is intended for personal, non-commercial use, so check their current terms for a business site.

## Notes

- Still-open placeholders in the texts: `[DEPOSIT %]`, `[X ROUNDS]`, `[NAME]`, `[ROLE]`, `[CONFIRM LOCAL RULES]`.
- Real contacts are in `src/components/Footer.tsx` (phones, WhatsApp, emails, Instagram).
- Page styles are in `src/styles/<Page>.css`; texts and logic in `renderVals()` of each page file.
- No backend: the demo and any forms are front-end only.
- Structure of the code is the same as the dental project (`src/lib/dc.tsx`, `src/routes.ts`, `src/App.tsx`).
