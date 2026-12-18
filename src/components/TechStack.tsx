const STACK = [
  { name: "Go", category: "Backend" },
  { name: "Python", category: "AI & Backend" },
  { name: "Java", category: "JVM Language" },
  { name: "Kotlin", category: "Kotlin Multiplatform (KMP)" },
  { name: "TypeScript", category: "Full-Stack" },
  { name: "React / Next.js", category: "Frontend" },
  { name: "PostgreSQL", category: "pgvector, RLS" },
  { name: "RAG", category: "Hybrid Search & Rerank" },
  { name: "LLM APIs", category: "OpenAI & Anthropic" },
  { name: "FastAPI", category: "Python Backend" },
  { name: "Docker", category: "Deployment" },
  { name: "GitHub Actions", category: "CI/CD" },
  { name: "Redis / BullMQ", category: "Queues & Workers" },
  { name: "Tripay", category: "QRIS, VA, E-Wallets" },
  { name: "Playwright", category: "Web Automation" },
  { name: "Selenium", category: "Web Automation" },
  { name: "Appium", category: "Mobile Automation" },
  { name: "Katalon", category: "Automation Testing" },
  { name: "Postman", category: "API Testing" },
  { name: "JMeter", category: "Load Testing" },
  { name: "Groovy", category: "Data-Driven Testing" },
  { name: "Kibana / k8dash", category: "Observability" }
];

export default function TechStack() {
  return (
    <section id="tech-stack">
      <h2>Tech stack</h2>
      <ul className="tools">{STACK.map(tool => (
        <li key={tool.name}>{tool.name}<small>{tool.category}</small></li>
      ))}</ul>
    </section>
  );
}
