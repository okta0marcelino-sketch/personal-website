"use client";

import { useEffect, useRef, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { ExternalLink, Laptop, Loader2, Monitor, RotateCw, Smartphone, Tablet, X } from "lucide-react";
import { cn } from "@/lib/utils";

type Kind = "phone" | "tablet" | "laptop" | "desktop";

interface Device {
  id: string;
  label: string;
  kind: Kind;
  // Viewport in CSS pixels, portrait orientation (laptop/desktop are landscape by default).
  width: number;
  height: number;
  landscapeDefault?: boolean;
}

const DEVICES: Device[] = [
  { id: "phone-s", label: "Phone S", kind: "phone", width: 375, height: 667 },
  { id: "phone-m", label: "Phone M", kind: "phone", width: 390, height: 844 },
  { id: "phone-l", label: "Phone L", kind: "phone", width: 430, height: 932 },
  { id: "tablet-s", label: "Tablet S", kind: "tablet", width: 744, height: 1133 },
  { id: "tablet-m", label: "Tablet M", kind: "tablet", width: 820, height: 1180 },
  { id: "tablet-l", label: "Tablet L", kind: "tablet", width: 1024, height: 1366 },
  { id: "laptop", label: "Laptop", kind: "laptop", width: 900, height: 1440, landscapeDefault: true },
  { id: "desktop", label: "PC", kind: "desktop", width: 1080, height: 1920, landscapeDefault: true },
];

const BEZEL: Record<Kind, number> = { phone: 12, tablet: 16, laptop: 14, desktop: 12 };
const RADIUS: Record<Kind, number> = { phone: 44, tablet: 28, laptop: 14, desktop: 10 };
const EXTRA: Record<Kind, number> = { phone: 0, tablet: 0, laptop: 18, desktop: 44 };

function KindIcon({ kind, className }: { kind: Kind; className?: string }) {
  const Icon = kind === "phone" ? Smartphone : kind === "tablet" ? Tablet : kind === "laptop" ? Laptop : Monitor;
  return <Icon className={className} aria-hidden="true" />;
}

export interface PreviewTarget {
  title: string;
  url?: string;
}

function PreviewDialog({ target, onClose }: { target: PreviewTarget; onClose: () => void }) {
  const [deviceId, setDeviceId] = useState("phone-m");
  const [rotated, setRotated] = useState(false);
  const [loaded, setLoaded] = useState(false);
  const [stage, setStage] = useState({ w: 0, h: 0 });
  const stageRef = useRef<HTMLDivElement>(null);
  const closeRef = useRef<HTMLButtonElement>(null);

  const device = DEVICES.find((d) => d.id === deviceId) ?? DEVICES[1];
  const landscape = Boolean(device.landscapeDefault) !== rotated;
  const w = landscape ? Math.max(device.width, device.height) : Math.min(device.width, device.height);
  const h = landscape ? Math.min(device.width, device.height) : Math.max(device.width, device.height);
  const bezel = BEZEL[device.kind];
  const extra = EXTRA[device.kind];
  const outerW = w + bezel * 2;
  const outerH = h + bezel * 2 + extra;

  // Focus the close button, close on Escape and lock page scroll while the dialog is open.
  useEffect(() => {
    closeRef.current?.focus();
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && onClose();
    window.addEventListener("keydown", onKey);
    const prev = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    return () => {
      window.removeEventListener("keydown", onKey);
      document.body.style.overflow = prev;
    };
  }, [onClose]);

  // Track the stage size. The iframe keeps its real viewport size, so the site renders
  // with the true breakpoints of the selected device; the frame is only scaled to fit.
  useEffect(() => {
    const el = stageRef.current;
    if (!el) return;
    const ro = new ResizeObserver(() => setStage({ w: el.clientWidth, h: el.clientHeight }));
    ro.observe(el);
    return () => ro.disconnect();
  }, []);

  const scale =
    stage.w === 0
      ? 1
      : Math.max(0.1, Math.min(1, (stage.w - 32) / outerW, (stage.h - 32) / outerH));

  const selectDevice = (id: string) => {
    setDeviceId(id);
    setRotated(false);
    setLoaded(false);
  };

  return (
        <motion.div
          className="fixed inset-0 z-[100] flex flex-col bg-black/90 backdrop-blur-md"
          role="dialog"
          aria-modal="true"
          aria-label={`${target.title} live preview`}
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.2 }}
        >
          {/* Toolbar */}
          <div className="border-b border-white/10 bg-background/80 px-4 py-3 md:px-6">
            <div className="flex items-center gap-3">
              <h3 className="min-w-0 flex-1 truncate text-base font-bold text-white md:text-lg">
                {target.title}
                <span className="ml-3 hidden text-xs font-mono font-normal text-gray-400 sm:inline">
                  {w} × {h}
                </span>
              </h3>
              <button
                type="button"
                onClick={() => setRotated((r) => !r)}
                className="inline-flex h-9 items-center gap-2 rounded-md border border-white/20 px-3 text-sm text-gray-200 transition-colors hover:border-[oklch(var(--neon-primary))] hover:text-white"
                aria-label="Rotate screen"
              >
                <RotateCw className="h-4 w-4" aria-hidden="true" />
                <span className="hidden sm:inline">{landscape ? "Landscape" : "Portrait"}</span>
              </button>
              {target.url && (
                <a
                  href={target.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex h-9 items-center gap-2 rounded-md border border-white/20 px-3 text-sm text-gray-200 transition-colors hover:border-[oklch(var(--neon-primary))] hover:text-white"
                >
                  <ExternalLink className="h-4 w-4" aria-hidden="true" />
                  <span className="hidden sm:inline">Open site</span>
                  <span className="sr-only sm:hidden">Open site</span>
                </a>
              )}
              <button
                ref={closeRef}
                type="button"
                onClick={onClose}
                className="inline-flex h-9 w-9 items-center justify-center rounded-md border border-white/20 text-gray-200 transition-colors hover:bg-white/10"
                aria-label="Close preview"
              >
                <X className="h-5 w-5" aria-hidden="true" />
              </button>
            </div>

            <div className="no-scrollbar mt-3 flex gap-2 overflow-x-auto pb-1" role="tablist" aria-label="Device">
              {DEVICES.map((d) => (
                <button
                  key={d.id}
                  type="button"
                  role="tab"
                  aria-selected={d.id === deviceId}
                  onClick={() => selectDevice(d.id)}
                  className={cn(
                    "inline-flex shrink-0 items-center gap-2 rounded-full border px-3 py-1.5 text-xs font-medium transition-colors",
                    d.id === deviceId
                      ? "border-[oklch(var(--neon-primary))] bg-[oklch(var(--neon-primary))]/15 text-white"
                      : "border-white/15 text-gray-400 hover:border-white/40 hover:text-white"
                  )}
                >
                  <KindIcon kind={d.kind} className="h-3.5 w-3.5" />
                  {d.label}
                </button>
              ))}
            </div>
          </div>

          {/* Stage */}
          <div ref={stageRef} className="relative flex min-h-0 flex-1 items-center justify-center overflow-hidden p-4">
            <div
              className="relative transition-[width,height] duration-500 ease-out"
              style={{ width: outerW * scale, height: outerH * scale }}
            >
              <div
                className="absolute left-0 top-0 origin-top-left transition-transform duration-500 ease-out"
                style={{ width: outerW, height: outerH, transform: `scale(${scale})` }}
              >
                {/* Screen frame */}
                <div
                  className="relative overflow-hidden border-neutral-700 bg-neutral-900 shadow-[0_0_60px_oklch(var(--neon-primary)/0.15)] transition-[width,height] duration-500 ease-out"
                  style={{
                    width: outerW,
                    height: h + bezel * 2,
                    borderWidth: bezel,
                    borderStyle: "solid",
                    borderRadius: RADIUS[device.kind],
                  }}
                >
                  {target.url ? (
                    <>
                      <iframe
                        key={`${target.url}-${device.id}-${landscape}`}
                        src={target.url}
                        title={`${target.title} on ${device.label}`}
                        width={w}
                        height={h}
                        loading="lazy"
                        sandbox="allow-scripts allow-same-origin allow-forms allow-popups"
                        referrerPolicy="no-referrer"
                        onLoad={() => setLoaded(true)}
                        className="block border-0 bg-white"
                      />
                      {!loaded && (
                        <div className="absolute inset-0 flex items-center justify-center bg-neutral-950">
                          <Loader2 className="h-8 w-8 animate-spin text-[oklch(var(--neon-primary))]" aria-label="Loading" />
                        </div>
                      )}
                    </>
                  ) : (
                    <div className="flex h-full w-full flex-col items-center justify-center gap-3 bg-neutral-950 px-8 text-center">
                      <KindIcon kind={device.kind} className="h-12 w-12 text-[oklch(var(--neon-primary))] opacity-70" />
                      <p className="text-2xl font-bold text-white">Preview coming soon</p>
                      <p className="max-w-md text-lg text-gray-400">
                        The live demo for {target.title} will appear here.
                      </p>
                    </div>
                  )}
                </div>

                {/* Laptop base / desktop stand */}
                {device.kind === "laptop" && (
                  <div
                    className="mx-auto rounded-b-2xl bg-neutral-700"
                    style={{ width: outerW * 1.08, height: extra, marginLeft: -outerW * 0.04 }}
                  />
                )}
                {device.kind === "desktop" && (
                  <div className="flex flex-col items-center">
                    <div className="h-7 w-20 bg-neutral-700" />
                    <div className="h-4 w-56 rounded-t-md bg-neutral-600" />
                  </div>
                )}
              </div>
            </div>
          </div>

          <p className="border-t border-white/10 px-4 py-2 text-center text-xs text-gray-500">
            Rendered at the real {w} × {h} viewport. If the site stays blank, it blocks embedding: use
            &ldquo;Open site&rdquo;.
          </p>
        </motion.div>
  );
}

export default function DevicePreview({
  target,
  onClose,
}: {
  target: PreviewTarget | null;
  onClose: () => void;
}) {
  return (
    <AnimatePresence>
      {target && <PreviewDialog key={target.title} target={target} onClose={onClose} />}
    </AnimatePresence>
  );
}
