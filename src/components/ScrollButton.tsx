"use client";

import { useEffect, useState } from "react";
import { ArrowDown, ArrowUp } from "lucide-react";

export default function ScrollButton() {
  const [up, setUp] = useState(false);

  useEffect(() => {
    let previous = 0;
    function update() {
      const y = Math.max(0, window.scrollY);
      const bottom = y + window.innerHeight >= document.documentElement.scrollHeight - 2;
      // Ignore tiny direction changes from touch scrolling.
      if (!bottom && y > 2 && Math.abs(y - previous) < 6) return;
      setUp(y > 2 && (bottom || y < previous));
      previous = y;
    }
    update();
    window.addEventListener("scroll", update, { passive: true });
    window.addEventListener("resize", update);
    return () => {
      window.removeEventListener("scroll", update);
      window.removeEventListener("resize", update);
    };
  }, []);

  function scroll() {
    if (up) {
      window.scrollTo({ top: 0 });
      return;
    }
    const navHeight = document.querySelector("nav")?.offsetHeight ?? 0;
    const step = Math.max(1, window.innerHeight - navHeight);
    const next = Array.from(document.querySelectorAll("section, footer"))
      .map(section => section.getBoundingClientRect().top - navHeight)
      .find(distance => distance > 8);
    window.scrollBy({ top: Math.min(next ?? step, step) });
  }

  const label = up ? "Scroll to top" : "Scroll down";
  return (
    <button type="button" className="scroll-button" onClick={scroll}
      aria-label={label} title={label}>
      {up ? <ArrowUp aria-hidden /> : <ArrowDown aria-hidden />}
    </button>
  );
}
