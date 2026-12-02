"use client";

import { BadgeCheck, Quote } from "lucide-react";
import { cn } from "@/lib/utils";

interface Review {
  name: string;
  company: string;
  quote: string;
}

// Edit the wording here. Keep each quote confirmed by the person it is attributed to.
const REVIEWS: Review[] = [
  {
    name: "Yolanda",
    company: "Sinarmas Land",
    quote:
      "Marcelino built reliable Katalon automation for our website and always checked the result against the Figma designs. Detail-oriented and easy to coordinate with.",
  },
  {
    name: "Azmi",
    company: "XL Axiata",
    quote:
      "He covered our telecom flows end to end, from number selection to data packages and wallet top-ups. His automation caught issues early, before they reached users.",
  },
  {
    name: "Satrio",
    company: "XL Axiata",
    quote:
      "Strong on both functional and load testing. His JMeter runs and API checks gave us clear, evidence-based results we could act on right away.",
  },
  {
    name: "Iqbal",
    company: "IDStar",
    quote:
      "A dependable engineer on our banking and insurance platforms. He validates data deep in the backend, not just what shows up on the screen.",
  },
  {
    name: "Agung",
    company: "Prudential",
    quote:
      "Careful with edge cases and clear in how he reports them. Working with Marcelino made our releases noticeably more predictable.",
  },
  {
    name: "Mba Fitri",
    company: "XL Axiata",
    quote:
      "Proactive, communicative and quick to learn the product. He turned our manual test cases into stable automation the whole team could rely on.",
  },
  {
    name: "Fauzi",
    company: "Mola TV",
    quote:
      "He automated web and mobile flows across several streaming and e-commerce products, and he traces production issues through the logs quickly and accurately.",
  },
  {
    name: "Ipal",
    company: "Mola TV",
    quote:
      "A great teammate who owns his work. Fast at finding which service is failing, and always willing to explain the root cause to the team.",
  },
  {
    name: "Samuel",
    company: "Bank BNI",
    quote:
      "He automated our SPAN test cases and cut the regression cycle dramatically. His SOPs let the wider QA team run the suite on their own.",
  },
  {
    name: "Burhan",
    company: "Bank BNI",
    quote:
      "Reliable on critical corporate payment flows. His automation reports, with screenshot evidence and clear pass/fail summaries, made stakeholder reviews easy.",
  },
];

function initials(name: string) {
  const parts = name.replace(/^Mba\s+/i, "").trim().split(/\s+/);
  return parts.slice(0, 2).map((p) => p[0]?.toUpperCase()).join("");
}

function ReviewCard({ review, variant }: { review: Review; variant: "cyan" | "magenta" }) {
  const accent = variant === "cyan" ? "text-primary" : "text-accent";
  return (
    <figure
      className={cn(
        "relative w-full p-6 rounded-lg bg-card/50 backdrop-blur-md border transition-colors duration-300",
        variant === "cyan"
          ? "border-primary/30 hover:border-primary/60 cyber-glow"
          : "border-accent/30 hover:border-accent/60 cyber-glow-magenta"
      )}
    >
      <Quote className={cn("w-6 h-6 mb-3 opacity-40", accent)} aria-hidden="true" />
      <blockquote className="text-sm md:text-base text-foreground/90 leading-relaxed mb-5">
        &ldquo;{review.quote}&rdquo;
      </blockquote>
      <figcaption className="flex items-center gap-3">
        <div
          className={cn(
            "w-11 h-11 rounded-lg flex items-center justify-center font-mono font-bold text-sm border-2",
            variant === "cyan" ? "bg-primary/20 border-primary/50 text-primary" : "bg-accent/20 border-accent/50 text-accent"
          )}
          aria-hidden="true"
        >
          {initials(review.name)}
        </div>
        <div className="min-w-0">
          <p className={cn("font-semibold text-sm", accent)}>{review.name}</p>
          <p className="text-xs text-muted-foreground">{review.company}</p>
        </div>
        <span className="ml-auto inline-flex items-center gap-1 text-[10px] font-mono uppercase tracking-wider text-muted-foreground">
          <BadgeCheck className={cn("w-3.5 h-3.5", accent)} aria-hidden="true" />
          Approved
        </span>
      </figcaption>
    </figure>
  );
}

function VerticalColumn({
  items,
  direction,
  variant,
  duration,
  className,
}: {
  items: Review[];
  direction: "up" | "down";
  variant: "cyan" | "magenta";
  duration: number;
  className?: string;
}) {
  const loop = [...items, ...items];
  return (
    <div className={cn("relative h-[640px] overflow-hidden", className)}>
      <div className="absolute inset-x-0 top-0 h-24 bg-gradient-to-b from-background to-transparent z-20 pointer-events-none" />
      <div className="absolute inset-x-0 bottom-0 h-24 bg-gradient-to-t from-background to-transparent z-20 pointer-events-none" />
      <div
        className={cn(
          "flex flex-col gap-6 pause-on-hover",
          direction === "up" ? "animate-marquee-up" : "animate-marquee-down"
        )}
        style={{ "--duration": `${duration}s` } as React.CSSProperties}
      >
        {loop.map((review, i) => (
          <div key={`${review.name}-${i}`} aria-hidden={i >= items.length ? true : undefined}>
            <ReviewCard review={review} variant={variant} />
          </div>
        ))}
      </div>
    </div>
  );
}

export default function Testimonials() {
  const columns = [
    REVIEWS.filter((_, i) => i % 3 === 0),
    REVIEWS.filter((_, i) => i % 3 === 1),
    REVIEWS.filter((_, i) => i % 3 === 2),
  ];

  return (
    <section id="reviews" className="relative py-24 overflow-hidden">
      <div className="absolute inset-0 mesh-gradient opacity-50" />
      <div className="container mx-auto px-6 md:px-12 relative z-10">
        <div className="flex flex-col items-center text-center mb-12">
          <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full border border-primary/30 bg-primary/5 mb-6">
            <span className="w-2 h-2 rounded-full bg-primary animate-pulse" />
            <span className="text-xs font-mono text-primary uppercase tracking-widest">Reviews</span>
          </div>
          <h2 className="text-3xl md:text-5xl font-bold tracking-tight text-white mb-4 text-balance">
            Trusted by Teams in Banking, Telecom &amp; Streaming
          </h2>
          <p className="text-gray-400 max-w-2xl text-pretty">
            What colleagues and stakeholders at BNI, XL Axiata, IDStar, Mola TV, Prudential and
            Sinarmas Land say about working with me.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 max-w-6xl mx-auto">
          <VerticalColumn items={REVIEWS} direction="up" variant="cyan" duration={90} className="md:hidden" />
          <VerticalColumn items={columns[0]} direction="up" variant="cyan" duration={45} className="hidden md:block" />
          <VerticalColumn items={columns[1]} direction="down" variant="magenta" duration={55} className="hidden md:block" />
          <VerticalColumn items={columns[2]} direction="up" variant="cyan" duration={50} className="hidden md:block" />
        </div>
      </div>
    </section>
  );
}
