"use client";

import { motion } from "framer-motion";
import { Briefcase } from "lucide-react";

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
      "Build and run production web platforms end to end: backend, frontend, payments, infrastructure and AI integrations",
    projects: [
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
    company: "PT Bank Negara Indonesia (BNI), TSC Department, COE Group",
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

function BulletList({ points }: { points: string[] }) {
  return (
    <ul className="space-y-2">
      {points.map((point) => (
        <li key={point} className="flex gap-3 text-sm text-gray-400 leading-relaxed">
          <span className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-[oklch(var(--neon-primary))]" />
          <span>{point}</span>
        </li>
      ))}
    </ul>
  );
}

export default function Experience() {
  return (
    <section id="experience" className="py-24 relative">
      <div className="container mx-auto px-6 md:px-12">
        <div className="flex flex-col items-center mb-16">
          <Briefcase className="w-12 h-12 text-[oklch(var(--neon-primary))] mb-4 opacity-80" />
          <h2 className="text-3xl md:text-5xl font-bold tracking-tight text-white mb-4">
            Work Experience
          </h2>
          <p className="text-gray-400 max-w-2xl text-center">
            6+ years across banking, fintech, OTT streaming and telecom, from test automation to
            building production AI platforms.
          </p>
        </div>

        <div className="relative max-w-4xl mx-auto border-l border-white/10 pl-8 md:pl-10 space-y-12">
          {EXPERIENCES.map((job, index) => (
            <motion.div
              key={`${job.company}-${job.period}`}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-80px" }}
              transition={{ delay: Math.min(index * 0.05, 0.2), duration: 0.5 }}
              className="relative"
            >
              <span className="absolute -left-[41px] md:-left-[49px] top-2 h-4 w-4 rounded-full border-2 border-[oklch(var(--neon-primary))] bg-background shadow-[0_0_8px_oklch(var(--neon-primary)/0.6)]" />

              <div className="glassmorphism rounded-xl border border-white/10 p-6 hover:border-[oklch(var(--neon-primary))]/40 transition-colors">
                <div className="flex flex-col md:flex-row md:items-start md:justify-between gap-1 mb-2">
                  <h3 className="text-xl font-bold text-white">
                    {job.role}
                    <span className="text-[oklch(var(--neon-primary))]">, {job.company}</span>
                  </h3>
                  <span className="text-sm font-mono text-gray-400 whitespace-nowrap">
                    {job.period}
                  </span>
                </div>

                {job.summary && (
                  <p className="text-sm italic text-gray-500 mb-4">{job.summary}</p>
                )}

                {job.points && <BulletList points={job.points} />}

                {job.projects && (
                  <div className="space-y-6">
                    {job.projects.map((project) => (
                      <div key={project.title}>
                        <h4 className="text-sm font-semibold text-gray-200 mb-2">
                          {project.title}
                        </h4>
                        <BulletList points={project.points} />
                      </div>
                    ))}
                  </div>
                )}
              </div>
            </motion.div>
          ))}
        </div>

        <div className="max-w-4xl mx-auto mt-16 grid grid-cols-1 md:grid-cols-2 gap-6">
          <div className="glassmorphism rounded-xl border border-white/10 p-6">
            <h3 className="text-lg font-bold text-white mb-3">Education</h3>
            <p className="text-sm text-gray-400">
              Universitas Nasional, B.Sc. Information Systems (GPA 3.62/4.00)
            </p>
          </div>
          <div className="glassmorphism rounded-xl border border-white/10 p-6">
            <h3 className="text-lg font-bold text-white mb-3">Certifications</h3>
            <ul className="space-y-1 text-sm text-gray-400">
              <li>QA Engineer, Sanbercode (2023)</li>
              <li>Junior Web Developer, BNSP (2022)</li>
              <li>Junior Database Administrator, Microsoft (2021)</li>
            </ul>
          </div>
        </div>
      </div>
    </section>
  );
}
