# Eddie — Product & UI Designer

Portfolio site for Nguyen Hong Anh (Eddie). React + TypeScript + Vite, styled with
Tailwind CSS and animated with Motion.

## Sections

| Section | What it holds |
| --- | --- |
| Hero | Background video, scrolling name marquee, portrait cutout, tool list |
| Marquee | Two rows of project previews that slide as you scroll |
| About | Animated paragraph with four floating 3D tool icons |
| Skills | Four disciplines, numbered and gradient-tinted |
| Projects | Four cards, each with a looping clip that opens a gallery and a live link |
| Contact | Phone, LinkedIn, Facebook and email, plus an inquiry form |

## Run locally

**Prerequisite:** Node.js

```bash
npm install
npm run dev
```

## Build

```bash
npm run build
```

The built site lands in `dist/`. It is fully static — no server, no database — so
it can be dropped onto Netlify, Vercel, GitHub Pages or any static host.

`netlify.toml` already carries the build command, publish directory and a
catch-all redirect, so connecting the repository to Netlify needs no setup in
the dashboard.

## Inquiry form

The "Send Inquiry" form posts to [FormSubmit](https://formsubmit.co), which
forwards each message to the address in `INQUIRY_EMAIL` (`src/utils/portfolioLogic.ts`).

**One-time setup:** the first submission from a live site triggers an activation
email to that address. Click the link in it, and later inquiries arrive normally.
If the service cannot be reached, the form falls back to opening the visitor's own
mail app.

## Media

Every picture, GIF and clip lives in `public/assets/`. Nothing is loaded from an
outside host except the Google Fonts stylesheet and the Helvetica Neue webfont.

## Tests

```bash
npx tsx --test src/utils/portfolioLogic.test.ts
```
