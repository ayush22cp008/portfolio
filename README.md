# Ayush Halpati — Applied AI & Full-Stack Developer

Portfolio of a 2026 Computer Engineering graduate building practical AI-enabled and full-stack applications. Featured work includes NCERT AI Tutor, ZENI, TableFlow and DeliveryProof; MechVision documents an AI/ML internship project.

## Local development

```bash
npm ci
npm run dev
```

Open <http://localhost:3000>. The Next.js App Router site includes project case studies, Ask Ayush (RAG and trace viewer), and JD-fit. Server features require the appropriate server-side environment variables (Neon, Groq, rate-limit secret and JD-fit configuration); never commit credentials. See `Portfolio_Handoff.md` for the scope and operational safeguards.

## Checks

```bash
npm run lint
npx next typegen
npx tsc --noEmit
node scripts/test-portfolio-refresh.mjs
node scripts/node3_parser_offline_test.cjs
npm run build
```

The portfolio refresh check runs with Node 22.18+ and needs no external services. The repo's Jest command requires test files; previous handoff results are historical, not a current verification.

## Profile and RAG

`lib/data.ts` is the public site catalog; `corpus/profile/data.ts` supplies grounded project evidence to Ask Ayush and JD-fit. Keep the project and hands-on skill lists synchronized. Contact details and the downloadable resume are not ingestion inputs. Updated corpus files and manifest metadata require a separately approved ingestion to a verified isolated Preview database before any production ingestion.

Use a feature branch, verify a Preview deployment and open a pull request. Do not merge or modify production data without approval.
