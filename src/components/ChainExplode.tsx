"use client";

import { useEffect, useRef } from "react";
import type { ChainCell } from "../types";

/** Cells start fanned out by ring: edges after this much progress, corners after twice it. */
const RING_DELAY = 0.12;

const easeOutCubic = (t: number) => 1 - Math.pow(1 - t, 3);
const clamp01 = (t: number) => Math.min(1, Math.max(0, t));

/**
 * Scroll-linked "exploded view" of the circular-economy grid: the cells start
 * stacked on the centre cell and fly out to their places as the diagram
 * scrolls towards the middle of the viewport, re-collapsing on scroll back up.
 * Renders the plain grid without JS and under prefers-reduced-motion.
 */
export default function ChainExplode({ rows }: { rows: ChainCell[][] }) {
  const visualRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const visual = visualRef.current;
    if (!visual) return;

    const reducedMotion = window.matchMedia?.("(prefers-reduced-motion: reduce)").matches;
    if (reducedMotion) return;

    const cells = Array.from(visual.querySelectorAll<HTMLElement>(".chain-cell"));
    visual.classList.add("exploding");

    let raf = 0;
    const update = () => {
      raf = 0;
      const rect = visual.getBoundingClientRect();
      const vh = window.innerHeight;
      // 0 when the diagram's top enters the viewport, 1 when its centre reaches mid-screen.
      const progress = clamp01((vh - rect.top) / (vh * 0.5 + rect.height / 2));

      cells.forEach((cell) => {
        const dCol = 1 - Number(cell.dataset.col);
        const dRow = 1 - Number(cell.dataset.row);
        const ring = Math.abs(dCol) + Math.abs(dRow);
        const local = clamp01((progress - ring * RING_DELAY) / (1 - 2 * RING_DELAY));
        const collapse = 1 - easeOutCubic(local);

        // Translate percentages are of the cell's own size, so 100% (+2px gap) is one slot.
        const x = `calc(${dCol * collapse} * (100% + 2px))`;
        const y = `calc(${dRow * collapse} * (100% + 2px))`;
        const tilt = (dCol * 6 - dRow * 4) * collapse;
        const scale = 1 - 0.12 * collapse;
        cell.style.transform = `translate(${x}, ${y}) rotate(${tilt}deg) scale(${scale})`;
        cell.style.opacity = String(ring === 0 ? 1 : 0.35 + 0.65 * (1 - collapse));
      });
    };
    const onScroll = () => {
      if (!raf) raf = requestAnimationFrame(update);
    };

    update();
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", onScroll);
    return () => {
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", onScroll);
      if (raf) cancelAnimationFrame(raf);
      visual.classList.remove("exploding");
      cells.forEach((cell) => {
        cell.style.transform = "";
        cell.style.opacity = "";
      });
    };
  }, []);

  return (
    <div className="chain-visual" ref={visualRef}>
      {rows.map((row, r) => (
        <div className="chain-row" key={r}>
          {row.map((cell, c) => (
            <div
              className={`chain-cell${cell.highlight ? " highlight" : ""}`}
              key={cell.label}
              data-row={r}
              data-col={c}
            >
              <span>{cell.icon}</span>
              <p>{cell.label}</p>
            </div>
          ))}
        </div>
      ))}
    </div>
  );
}
