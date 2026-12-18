"use client";

import { useEffect, useState } from "react";
import styles from "./Welcome.module.css";

const stars = Array.from({ length: 86 }, (_, i) => ({
  left: ((i * 73.13) % 100) + "%",
  top: ((i * i * 13.7 + 17) % 93) + "%",
  animationDelay: -(i % 13) / 5 + "s",
}));

export default function Welcome() {
  const [stage, setStage] = useState<"loading" | "ready" | "done">("loading");

  useEffect(() => {
    if (stage === "done") return;
    const skip = () => setStage("done");
    const key = (e: KeyboardEvent) => {
      if (e.key === "Escape") skip();
    };
    window.addEventListener("keydown", key);
    const reduced = matchMedia("(prefers-reduced-motion: reduce)").matches;
    let active = true;
    const timeout = window.setTimeout(skip, stage === "ready" ? (reduced ? 0 : 530) : 4500);
    let minimum: number | undefined;
    if (stage === "loading") {
      const art = new Image();
      art.src = "/sunset.png";
      const delay = new Promise<void>(resolve => {
        minimum = window.setTimeout(resolve, reduced ? 0 : 1350);
      });
      Promise.allSettled([delay, art.decode(), document.fonts.ready]).then(() => {
        if (active) setStage("ready");
      });
    }
    return () => {
      active = false;
      clearTimeout(minimum);
      clearTimeout(timeout);
      window.removeEventListener("keydown", key);
    };
  }, [stage]);

  if (stage === "done") return null;
  return (
    <div className={styles.welcome} data-ready={stage === "ready"}>
      <div aria-hidden="true" className={styles.sky}>
        {stars.map((style, i) => <span key={i} style={style}/>)}
        <svg className={styles.hills} viewBox="0 0 320 50" preserveAspectRatio="none">
          <path fill="#514071" d="M0 20h16v-6h13V8h12v6h14v6h12v5h14v4h28v-4h17v-5h11v-5h9v-4h12V6h8v6h10v6h9v5h12v4h25v-4h13v-6h13v-5h15v6h12v5h12v-5h12v-6h21v38H0Z"/>
          <path fill="#241f42" d="M0 10h9v4h8v4h12v5h11v4h13v4h18v5h35v4h68v-4h32v-4h12v-4h17v4h37v-5h10v-7h13v-4h8v-6h9V4h8v46H0Z"/>
          <path fill="#131126" d="M0 26h13v4h13v5h14v3h19v4h25v4h144v-4h21v-4h26v-4h11v-4h20v-7h14v27H0Z"/>
        </svg>
      </div>
      <div className={styles.center} role="status">
        <svg aria-hidden="true" className={styles.cat} viewBox="0 0 44 34" shapeRendering="crispEdges">
          <g stroke="#171126" strokeWidth="1.5" fill="#ffad55">
            <path d="M7 31V18h19v13z"/>
            <path d="M3 4h3v2h3v2h11V6h3V4h3v9h2v9h-3v2H5v-2H2v-9h1Z"/>
            <path className={styles.paw} d="M24 29v-5h5V14h2v-2h5v2h2v6h-2v6h-2v3h-3v2h-7z"/>
          </g>
          <path fill="#ce5c3a" d="M12 9h2v3h-2zm4 0h2v3h-2zM5 7l3 4H5zm19 0v4h-3z"/>
          <path fill="#fff1ce" d="M10 23v-4h3v-2h5v2h3v4zm1 8v-4h9v4z"/>
          <path className={styles.eyes} fill="#23162d" d="M8 14h3v4H8zm12 0h3v4h-3z"/>
          <path fill="#23162d" d="M14 18h3v1h-1v1h2v1h-2v-1h-1v1h-2v-1h2v-1h-1z"/>
          <path fill="#ff755b" d="M5 18h3v2H5zm18 0h3v2h-3z"/>
          <path fill="#ffe086" d="M34 1h2v3h3v2h-3v3h-2V6h-3V4h3z"/>
        </svg>
        <p>Welcome to</p>
        <strong>okta’s world<span>.</span></strong>
        <div className={styles.track} aria-hidden="true"><div/></div>
      </div>
      <button className={styles.skip} onClick={() => setStage("done")}>Skip intro</button>
    </div>
  );
}
