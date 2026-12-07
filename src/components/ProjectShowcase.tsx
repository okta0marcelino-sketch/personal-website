"use client";

import { useCallback, useState } from "react";
import { motion } from "framer-motion";
import DevicePreview, { type PreviewTarget } from "@/components/DevicePreview";
import { Card, CardContent, CardFooter, CardHeader, CardTitle } from "@/components/ui/card";
import { Github, ExternalLink, Code2, MonitorSmartphone } from "lucide-react";
import Link from "next/link";
import { Button, buttonVariants } from "@/components/ui/button";
import { cn } from "@/lib/utils";

const PROJECTS: {
  title: string;
  description: string;
  tags: string[];
  github?: string;
  live?: string;
  // Opens the device preview. `url` is embedded in an iframe; leave it out for "coming soon".
  preview?: { url?: string };
}[] = [
  {
    title: "kilatin.store: AI API Gateway",
    description: "OpenAI-compatible gateway routing to hundreds of AI models with streaming, fallback, auto-cheapest routing, a Rupiah double-entry wallet, per-request billing and Tripay payments.",
    tags: ["Go", "React", "PostgreSQL", "Tripay", "Docker", "Caddy"],
    preview: { url: "https://kilatin.store" }
  },
  {
    title: "Knowledge Base RAG for AI Agents",
    description: "Multi-tenant RAG service with cited answers, hybrid retrieval (vector + full-text, RRF), reranking, row-level tenant isolation and a golden-set evaluation that blocks bad releases.",
    tags: ["Python", "FastAPI", "pgvector", "GitHub Actions", "SSE"]
  },
  {
    title: "Vardora.io: AI SaaS",
    description: "Monorepo with async image, video and GIF generation using BullMQ/Redis workers and ffmpeg, with live job status over SSE.",
    tags: ["Next.js", "Node.js", "Prisma", "NextAuth", "Redis"],
    preview: { url: "https://vardora.io" }
  },
  {
    title: "Virtual Office AI",
    description: "A 3D office where AI agents run real DevOps work on production sites: issue, AI PR, QA, automerge, nightly deploy with auto rollback and 24/7 monitoring.",
    tags: ["Node.js", "Three.js", "AI Agents"],
    preview: { url: "https://kantor.lestariakdemika.com/kantor" }
  },
  {
    title: "BNI Direct Test Automation",
    description: "Automated 100% of SPAN test cases and cut the regression cycle from 5 days to 1 across payroll and bulk payment flows, with a custom PDF reporting module.",
    tags: ["Groovy", "Katalon", "Postman", "PostgreSQL", "Oracle"]
  },
  {
    title: "Lestari Informatika Website",
    description: "Company website with SEO, a security-audit request flow, a digital-readiness assessment and Zod-validated forms.",
    tags: ["Next.js", "TypeScript", "Zod"]
  }
];

export default function ProjectShowcase() {
  const [preview, setPreview] = useState<PreviewTarget | null>(null);
  const closePreview = useCallback(() => setPreview(null), []);

  return (
    <section id="projects" className="py-24 relative mesh-gradient">
      <div className="container mx-auto px-6 md:px-12">
        <div className="flex flex-col items-center mb-16">
          <Code2 className="w-12 h-12 text-[oklch(var(--neon-primary))] mb-4 opacity-80" />
          <h2 className="text-3xl md:text-5xl font-bold tracking-tight text-white mb-4">
            Featured Projects
          </h2>
          <p className="text-gray-400 max-w-2xl text-center">
            A selection of AI platforms, SaaS products and automation suites I have built and run in production.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {PROJECTS.map((project, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, scale: 0.9 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              transition={{ delay: index * 0.2, duration: 0.5 }}
            >
              <Card className="h-full flex flex-col glassmorphism border-white/10 hover:border-[oklch(var(--neon-primary))]/50 transition-colors group">
                <CardHeader>
                  <CardTitle className="text-xl text-white group-hover:text-[oklch(var(--neon-primary))] transition-colors">
                    {project.title}
                  </CardTitle>
                </CardHeader>
                <CardContent className="flex-1">
                  <p className="text-sm text-gray-400 leading-relaxed mb-6">
                    {project.description}
                  </p>
                  <div className="flex flex-wrap gap-2">
                    {project.tags.map((tag) => (
                      <span key={tag} className="px-2 py-1 text-xs font-semibold bg-white/5 border border-white/10 rounded-md text-gray-300">
                        {tag}
                      </span>
                    ))}
                  </div>
                </CardContent>
                {(project.github || project.live || project.preview) && (
                <CardFooter className="gap-4 pt-6 border-t border-white/5">
                  {project.preview && (
                    <button
                      type="button"
                      onClick={() => setPreview({ title: project.title, url: project.preview?.url })}
                      className={cn(buttonVariants({ variant: "ghost", size: "sm" }), "cursor-pointer hover:text-[oklch(var(--neon-primary))]")}
                    >
                      <MonitorSmartphone className="w-4 h-4 mr-2" />
                      Live Preview
                    </button>
                  )}
                  {project.github && <Link
                    href={project.github}
                    className={cn(buttonVariants({ variant: "ghost", size: "sm" }), "hover:text-[oklch(var(--neon-blue))]")}
                  >
                    <Github className="w-4 h-4 mr-2" />
                    Source Code
                  </Link>}
                  {project.live && <Link
                    href={project.live}
                    className={cn(buttonVariants({ variant: "ghost", size: "sm" }), "hover:text-[oklch(var(--neon-primary))]")}
                  >
                    <ExternalLink className="w-4 h-4 mr-2" />
                    Live Demo
                  </Link>}
                </CardFooter>
                )}
              </Card>
            </motion.div>
          ))}
        </div>
      </div>
      <DevicePreview target={preview} onClose={closePreview} />
    </section>
  );
}
