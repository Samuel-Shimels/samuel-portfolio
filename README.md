# Samuel Shimels — Personal Portfolio

Personal portfolio website for **Samuel Shimels**, a full-stack developer and SMB automation specialist based in Addis Ababa, Ethiopia.

Live Next.js App Router site: Home, About, Work, and Contact. Tosa Systems appears as one project on `/work`, not as the site brand.

## About

- Top Rated Upwork freelancer — 100% Job Success Score, 4.9★ ([samuels232](https://www.upwork.com/freelancers/samuels232))
- Founder of [Tosa Systems](https://github.com/Samuel-Shimels/tosa-systems-strategy) (shown as a case study)

## Certifications

- Google AppSheet
- IBM Full Stack Software Developer
- TypeScript / Next.js
- Google Data Analytics
- IBM Data Science
- AI Agents & Agentic Workflows

## Stack

- Next.js (App Router)
- TypeScript
- Tailwind CSS

## Develop

```bash
npm install
npm run dev
```

Open [http://localhost:3000](http://localhost:3000).

## Pages

| Route      | Content                                              |
| ---------- | ---------------------------------------------------- |
| `/`        | Home — intro, Upwork proof, featured Tosa card       |
| `/about`   | First-person bio, certifications, location           |
| `/work`    | Projects — Tosa Systems, Medusa, Manus, AppSheet     |
| `/contact` | Email, Upwork, Fiverr, GitHub, LinkedIn (placeholder) |

## Brand

Site chrome is Samuel’s personal identity (wordmark in the header, `public/favicon.svg`). Tosa logos live only under `public/work/tosa/` for the case-study card.

The previous static HTML baseline (`index.html`, `style.css`, `script.js`, `html_finalprojimages/`) remains in the repo for history. See [docs/site-plan.md](docs/site-plan.md).

## Deploy

Build for production with `npm run build`, then `npm start`, or deploy to Vercel / Google Cloud Run.
