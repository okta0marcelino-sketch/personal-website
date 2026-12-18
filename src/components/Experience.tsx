import { lestariApps } from "@/lib/lestariApps";

interface Project {
  title: string;
  points: string[];
}

interface Job {
  role: string;
  company: string;
  period: string;
  summary: string;
  points?: string[];
  projects?: Project[];
}

const EXPERIENCES: Job[] = [
  {
    role: "Founder & Full-Stack Engineer",
    company: "Lestari Informatika",
    period: "Feb 2020 – Present",
    summary:
      "Build and run apps and web platforms end to end: backend, frontend, payments, infrastructure and AI integrations",
    projects: [
      ...lestariApps.map(app => ({
        title: app.title + " (Kotlin Multiplatform)",
        points: [app.description],
      })),
      {
        title: "kilatin.store: AI API gateway (Go, React)",
        points: [
          "Built an OpenAI-compatible Go gateway (chi, sqlc, PostgreSQL) that routes requests to hundreds of AI models, with streaming, retry, fallback and auto-cheapest/fastest routing.",
          "Designed a double-entry ledger wallet in Rupiah with per-request billing (provider cost + margin) and daily/monthly spend limits per API key.",
          "Integrated Tripay payments (QRIS, VA, e-wallets) with HMAC-verified, idempotent webhooks and transactional email.",
          "Built the React/TypeScript app: analytics dashboard, API key management, model catalog with cost calculator, streaming playground, admin panel, PWA and 6-language i18n.",
          "Migrated the gateway off LiteLLM and shipped Docker/Caddy deploys with health checks, rollbacks with no downtime and GitHub Actions CI.",
        ],
      },
      {
        title: "Knowledge Base RAG for AI agents (Python, FastAPI, PostgreSQL/pgvector)",
        points: [
          "Built a multi-tenant RAG service that lets AI agents answer from each client's SOPs, FAQs and product documents, with source citations on every answer.",
          "Built an async ingest pipeline for PDF, DOCX and web pages: structure-aware chunking, PII masking, deduplication and batched embeddings, with live status over SSE.",
          "Implemented hybrid retrieval (vector + full-text with Reciprocal Rank Fusion) and reranking, with a confidence threshold that declines and escalates to a human when the answer is not in the documents.",
          "Exposed retrieval to AI agents as a search_knowledge tool through function calling, and isolated tenant data with PostgreSQL Row Level Security.",
          "Added a golden-set evaluation in GitHub Actions (retrieval recall, faithfulness, refusal rate) that blocks releases when quality drops; routed embedding and LLM calls through kilatin.store with per-tenant cost tracking.",
        ],
      },
      {
        title: "Vardora.io: AI SaaS (Next.js, Node.js)",
        points: [
          "Built a monorepo with an Express API, Prisma, NextAuth and BullMQ/Redis workers for async image, video and GIF generation (ffmpeg), with live job status over SSE.",
        ],
      },
      {
        title: "Virtual Office AI (Node.js, Three.js)",
        points: [
          "Built a 3D office where AI agents run real DevOps work on several production sites: issue → AI PR → QA → automerge → nightly deploy with auto rollback, plus 24/7 uptime, log and security monitoring.",
        ],
      },
      {
        title: "Lestari Informatika website (Next.js, TypeScript)",
        points: [
          "Built a company website with SEO, a security-audit request flow and Zod-validated forms.",
        ],
      },
    ],
  },
  {
    role: "QA Engineer",
    company: "PT Bank Negara Indonesia (BNI)",
    period: "Apr 2026 – Present",
    summary:
      "BNI Direct corporate banking platform: SPAN, Payroll, Bulk Payment, Transfer & Liquidity Management",
    points: [
      "Automated 100% of test cases for the SPAN module (State Treasury and Budget System, integrated with Indonesia's Ministry of Finance) with a suite that runs from the command line.",
      "Cut the regression cycle from 5 days to 1 day with data-driven automation in Groovy and Excel-backed test data covering payroll (InHouse, LLG, FOREX Local) and bulk payment flows (InHouse, Online, LLG, RTGS, BI-Fast, International).",
      "Led junior QA engineers on the BNI Direct project: assigned test scope, reviewed their test cases and scripts, and cleared blockers so each module was tested and delivered.",
      "Found 45 bugs before release in payroll, bulk payment and treasury flows, validating REST APIs with Postman and transaction data with SQL (PostgreSQL, Oracle).",
      "Wrote SOPs that let 35 manual QA engineers run the automation suite on their own.",
      "Built a custom PDF reporting module that generates execution reports with screenshot evidence and pass/fail summaries for stakeholders.",
    ],
  },
  {
    role: "QA Engineer",
    company: "Mola TV",
    period: "Jul 2025 – Mar 2026",
    summary:
      "MolaTV, ComoTV, ShopComo, Como Football (OTT streaming, e-commerce and web platforms)",
    points: [
      "Built web and mobile automation for MolaTV, ComoTV, ShopComo and Como Football with Selenium, Appium and Katalon.",
      "Led junior QA engineers: split the testing work across the team, reviewed their test cases and bug reports, and coached them on automation to complete project releases.",
      "Wrote SQL checks for data consistency across PostgreSQL, Oracle, MySQL and MSSQL.",
      "Traced production issues through Kibana and Kubernetes logs (k8dash) to find the failing service.",
    ],
  },
  {
    role: "QA Automation Engineer",
    company: "IDStar",
    period: "Jan 2024 – Jun 2025",
    summary:
      "KBStar mobile banking, CSsmart customer service portal, CDS insurance platform, core banking T24",
    points: [
      "Built automation in Python, Playwright, Selenium, Appium and Katalon for KBStar mobile banking, the CSsmart customer service portal, the CDS insurance platform and core banking T24.",
      "Led a team of 10 junior QA engineers for 6 months: planned and divided test scope, reviewed test cases and automation scripts, and mentored the team through project delivery.",
      "Tested REST APIs, validated backend data across PostgreSQL, Oracle, MySQL and MSSQL, and debugged issues through Kibana and k8dash.",
      "Verified implementations against Figma designs and requirements with exploratory testing.",
    ],
  },
  {
    role: "QA Automation Engineer",
    company: "Axiata Digital Labs",
    period: "Jan 2023 – Jan 2024",
    summary:
      "Telecom digital products: number selection, data packages, top-ups through third-party wallets, Pulsa Later",
    points: [
      "Built automation in Python, Playwright, Selenium, Appium and Katalon for number selection, data packages, top-ups through third-party wallets and Pulsa Later.",
      "Ran load tests with JMeter and API tests with Postman, and validated results in PostgreSQL, Oracle and MySQL.",
    ],
  },
  {
    role: "QA Engineer",
    company: "Sinarmas Land",
    period: "Jan 2022 – Jan 2023",
    summary: "",
    points: [
      "Built Katalon automation and ran manual testing for the Sinarmas Land website against Figma designs.",
    ],
  },
];

export default function Experience() {
  return (
    <section id="experience">
      <h2>Experience</h2>
      {EXPERIENCES.map(job => (
        <details key={job.company}>
          <summary><span>{job.company}<small>{job.role}</small></span><time>{job.period}</time></summary>
          <p>{job.summary}</p>
          {job.projects?.map(project => (
            <div key={project.title}>
              <h3>{project.title}</h3>
              <ul>{project.points.map(point => <li key={point}>{point}</li>)}</ul>
            </div>
          ))}
          {job.points && <ul>{job.points.map(point => <li key={point}>{point}</li>)}</ul>}
        </details>
      ))}
    </section>
  );
}
