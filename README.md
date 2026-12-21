# Katta Abhijeet — Portfolio

Single-page, scroll-reactive AI/ML & Software Engineering portfolio built with **Next.js (App Router)**, **TypeScript**, **Tailwind CSS**, and **Framer Motion**.

## Local Development

```bash
npm install
npm run dev
```

## Contact Form Setup (Web3Forms)

The contact form sends messages via [Web3Forms](https://web3forms.com/) (free tier, zero backend) straight to the email inbox bound to your Web3Forms access key, while publicly displaying `kattaabhijeet2006@gmail.com` on the site.

1. Create a free access key at https://web3forms.com using the email where you want form notifications delivered.
2. Copy `.env.example` to `.env.local` and paste your key:
   ```env
   NEXT_PUBLIC_WEB3FORMS_ACCESS_KEY=your_key_here
   ```
3. In **Vercel → Project Settings → Environment Variables**, add `NEXT_PUBLIC_WEB3FORMS_ACCESS_KEY` and redeploy.

Without the key set, submitting the form gracefully opens a prefilled `mailto:` draft instead.

## Adding Your Resume PDF Later

1. Place a phone-free copy of your resume at `public/resume.pdf`.
2. In `src/data/portfolio.ts`, update `resumeUrl: null` to `resumeUrl: "/resume.pdf"`.
3. Update `.gitignore` if you want `public/resume.pdf` tracked in Git (`!public/resume.pdf`).

## Deploying to Vercel

Push this repository to GitHub (`.gitignore` already excludes source PDFs, PPTX decks, `.env.local`, and local markdown notes) and import it into Vercel. No extra build configuration is needed.

