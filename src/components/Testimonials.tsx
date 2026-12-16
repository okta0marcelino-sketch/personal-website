"use client";

import { useEffect, useRef } from "react";
import { BadgeCheck, ChevronLeft, ChevronRight, Quote } from "lucide-react";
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

// Pixels per second for the auto-scroll, and how long it stays paused after the visitor scrolls.
const AUTO_SPEED = 40;
const RESUME_AFTER_MS = 2500;

function HorizontalRow({
  items,
  direction,
  variant,
  label,
}: {
  items: Review[];
  direction: "left" | "right";
  variant: "cyan" | "magenta";
  label: string;
}) {
  const loop = [...items, ...items];
  const scrollerRef = useRef<HTMLDivElement>(null);
  const pausedUntil = useRef(0);
  const pauseRequested = useRef(false);
  const hovering = useRef(false);

  // Auto-scroll through the cards, wrapping around seamlessly. The row stays a normal
  // scroll container, so visitors can swipe, drag, use the wheel or the arrow buttons.
  useEffect(() => {
    const el = scrollerRef.current;
    if (!el) return;
    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    let pos = direction === "right" ? el.scrollWidth / 2 : 0;
    el.scrollLeft = pos;
    let last = performance.now();
    let raf = 0;

    const frame = (now: number) => {
      const dt = Math.min(now - last, 100) / 1000;
      last = now;
      if (pauseRequested.current) {
        pausedUntil.current = now + RESUME_AFTER_MS;
        pauseRequested.current = false;
      }
      const half = el.scrollWidth / 2;
      const active = !reduced && !hovering.current && now >= pausedUntil.current;
      pos = active ? pos + (direction === "left" ? 1 : -1) * AUTO_SPEED * dt : el.scrollLeft;
      if (half > 0) {
        if (pos >= half) pos -= half;
        if (pos <= 0) pos += half;
      }
      if (Math.abs(el.scrollLeft - pos) > 0.5 || active) el.scrollLeft = pos;
      raf = requestAnimationFrame(frame);
    };
    raf = requestAnimationFrame(frame);
    return () => cancelAnimationFrame(raf);
  }, [direction]);

  const pause = () => {
    // The animation frame turns this into a resume time.
    pauseRequested.current = true;
  };

  // Drag to scroll with a mouse (touch devices scroll natively).
  const drag = useRef<{ x: number; left: number } | null>(null);
  const onPointerDown = (e: React.PointerEvent<HTMLDivElement>) => {
    pause();
    if (e.pointerType !== "mouse" || !scrollerRef.current) return;
    drag.current = { x: e.clientX, left: scrollerRef.current.scrollLeft };
    e.currentTarget.setPointerCapture(e.pointerId);
  };
  const onPointerMove = (e: React.PointerEvent<HTMLDivElement>) => {
    if (!drag.current || !scrollerRef.current) return;
    pause();
    scrollerRef.current.scrollLeft = drag.current.left - (e.clientX - drag.current.x);
  };
  const endDrag = () => {
    drag.current = null;
  };

  const step = (dir: -1 | 1) => {
    const el = scrollerRef.current;
    if (!el) return;
    pause();
    const card = el.querySelector<HTMLElement>("[data-card]");
    el.scrollBy({ left: dir * ((card?.offsetWidth ?? 320) + 24), behavior: "smooth" });
  };

  const arrow = (dir: -1 | 1) => (
    <button
      type="button"
      onClick={() => step(dir)}
      aria-label={`${label}: scroll ${dir < 0 ? "left" : "right"}`}
      className={cn(
        "absolute top-1/2 z-30 hidden h-10 w-10 -translate-y-1/2 items-center justify-center rounded-full border border-white/20 bg-background/80 text-gray-200 backdrop-blur transition-colors hover:border-[oklch(var(--neon-primary))] hover:text-white md:flex",
        dir < 0 ? "left-4" : "right-4"
      )}
    >
      {dir < 0 ? <ChevronLeft className="h-5 w-5" aria-hidden="true" /> : <ChevronRight className="h-5 w-5" aria-hidden="true" />}
    </button>
  );

  return (
    <div
      className="relative w-full"
      onMouseEnter={() => (hovering.current = true)}
      onMouseLeave={() => {
        hovering.current = false;
        endDrag();
      }}
    >
      <div className="absolute inset-y-0 left-0 w-16 md:w-32 bg-gradient-to-r from-background to-transparent z-20 pointer-events-none" />
      <div className="absolute inset-y-0 right-0 w-16 md:w-32 bg-gradient-to-l from-background to-transparent z-20 pointer-events-none" />
      {arrow(-1)}
      {arrow(1)}
      <div
        ref={scrollerRef}
        role="region"
        aria-label={label}
        tabIndex={0}
        onWheel={pause}
        onTouchStart={pause}
        onKeyDown={pause}
        onPointerDown={onPointerDown}
        onPointerMove={onPointerMove}
        onPointerUp={endDrag}
        onPointerCancel={endDrag}
        className="no-scrollbar overflow-x-auto py-3 cursor-grab active:cursor-grabbing select-none focus-visible:outline-none"
      >
        <div className="flex w-max gap-6 px-3">
          {loop.map((review, i) => (
            <div
              key={`${review.name}-${i}`}
              data-card
              className="w-[300px] md:w-[400px] shrink-0"
              aria-hidden={i >= items.length ? true : undefined}
            >
              <ReviewCard review={review} variant={variant} />
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}

export default function Testimonials() {
  const firstRow = REVIEWS.slice(0, 5);
  const secondRow = REVIEWS.slice(5);

  return (
    <section id="reviews" className="relative py-24 overflow-hidden">
      <div className="absolute inset-0 mesh-gradient opacity-50" />
      <div className="relative z-10">
        <div className="container mx-auto px-6 md:px-12 flex flex-col items-center text-center mb-12">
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

        <div className="space-y-4">
          <HorizontalRow items={firstRow} direction="left" variant="cyan" label="Reviews, row 1" />
          <HorizontalRow items={secondRow} direction="right" variant="magenta" label="Reviews, row 2" />
        </div>
      </div>
    </section>
  );
}
