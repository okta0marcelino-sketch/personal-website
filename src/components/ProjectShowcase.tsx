const PROJECTS: {
  title: string;
  description: string;
  tags: string[];
  github?: string;
  live?: string;
}[] = [
  {
    title: "isqris",
    description: "Detects incoming QRIS payments so users can tell when money arrives.",
    tags: ["Kotlin", "Kotlin Multiplatform", "QRIS"]
  },
  {
    title: "itswallet",
    description: "Tracks income and expenses. The AI feature activates when spending exceeds the daily limit.",
    tags: ["Kotlin", "Kotlin Multiplatform", "AI"]
  },
  {
    title: "kilatin.store: AI API Gateway",
    description: "OpenAI-compatible gateway routing to hundreds of AI models with streaming, fallback, auto-cheapest routing, a Rupiah double-entry wallet, per-request billing and Tripay payments.",
    tags: ["Go", "React", "PostgreSQL", "Tripay", "Docker", "Caddy"]
  },
  {
    title: "Knowledge Base RAG for AI Agents",
    description: "Multi-tenant RAG service with cited answers, hybrid retrieval (vector + full-text, RRF), reranking, row-level tenant isolation and a golden-set evaluation that blocks bad releases.",
    tags: ["Python", "FastAPI", "pgvector", "GitHub Actions", "SSE"]
  },
  {
    title: "Vardora.io: AI SaaS",
    description: "Monorepo with async image, video and GIF generation using BullMQ/Redis workers and ffmpeg, with live job status over SSE.",
    tags: ["Next.js", "Node.js", "Prisma", "NextAuth", "Redis"]
  },
  {
    title: "Virtual Office AI",
    description: "A 3D office where AI agents run real DevOps work on production sites: issue, AI PR, QA, automerge, nightly deploy with auto rollback and 24/7 monitoring.",
    tags: ["Node.js", "Three.js", "AI Agents"]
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
  return (
    <section id="projects">
      <h2>Selected projects</h2>
      {PROJECTS.map((project, index) => (
        <article key={project.title}>
          <span className="pixel">0{index + 1}</span>
          <h3>{project.title}</h3>
          <div><p>{project.description}</p><small>{project.tags.join(" / ")}</small></div>
        </article>
      ))}
    </section>
  );
}
