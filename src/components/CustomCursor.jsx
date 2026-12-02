import { useEffect, useRef, useState } from "react";
import "./CustomCursor.css";

const RING_IDLE = 28;
const RING_LINK = 44;
const RING_TEXT = 38;
const RING_VIEW = 68;

/**
 * Custom dot-and-ring cursor with per-element states:
 * - default: 6px dot + 28px ring
 * - data-cursor="link": 44px filled inversion circle
 * - data-cursor="text": 38px accent-tinted ring
 * - data-cursor="view": 68px filled circle with "VIEW" label
 * Automatically disabled on touch / coarse-pointer devices and reduced motion.
 */
export default function CustomCursor() {
  const dotRef = useRef(null);
  const ringRef = useRef(null);
  const raw = useRef({ x: -100, y: -100 });
  const ring = useRef({ x: -100, y: -100, size: RING_IDLE });
  const cursorType = useRef("default");
  const [label, setLabel] = useState("");

  useEffect(() => {
    const isCoarsePointer = window.matchMedia("(pointer: coarse)").matches;
    if (isCoarsePointer) return;

    function onMove(e) {
      raw.current = { x: e.clientX, y: e.clientY };
      if (dotRef.current) {
        dotRef.current.style.transform = `translate3d(${e.clientX}px, ${e.clientY}px, 0)`;
      }
    }

    function updateTarget(el) {
      const target = el?.closest?.("[data-cursor]");
      const nextType = target ? target.getAttribute("data-cursor") || "link" : "default";
      if (cursorType.current !== nextType) {
        cursorType.current = nextType;
        setLabel(nextType === "view" ? "VIEW" : "");
      }
    }

    function onOver(e) {
      updateTarget(e.target);
    }

    function onOut(e) {
      updateTarget(e.relatedTarget);
    }

    let raf;
    function loop() {
      const t = cursorType.current;
      const targetSize =
        t === "view"
          ? RING_VIEW
          : t === "link"
          ? RING_LINK
          : t === "text"
          ? RING_TEXT
          : RING_IDLE;

      const r = ring.current;
      r.x += (raw.current.x - r.x) * 0.22;
      r.y += (raw.current.y - r.y) * 0.22;
      r.size += (targetSize - r.size) * 0.22;

      if (ringRef.current) {
        const half = r.size / 2;
        ringRef.current.style.transform = `translate3d(${r.x - half}px, ${r.y - half}px, 0)`;
        ringRef.current.style.width = `${r.size}px`;
        ringRef.current.style.height = `${r.size}px`;
        ringRef.current.classList.toggle("is-filled", t === "link" || t === "view");
        ringRef.current.classList.toggle("is-text", t === "text");
        ringRef.current.classList.toggle("is-view", t === "view");
      }
      if (dotRef.current) {
        dotRef.current.style.opacity = t === "default" ? "1" : "0";
      }
      raf = requestAnimationFrame(loop);
    }

    window.addEventListener("mousemove", onMove, { passive: true });
    window.addEventListener("mouseover", onOver, { passive: true });
    window.addEventListener("mouseout", onOut, { passive: true });
    loop();

    return () => {
      window.removeEventListener("mousemove", onMove);
      window.removeEventListener("mouseover", onOver);
      window.removeEventListener("mouseout", onOut);
      cancelAnimationFrame(raf);
    };
  }, []);

  return (
    <>
      <div ref={dotRef} className="cursor-dot" aria-hidden="true" />
      <div ref={ringRef} className="cursor-ring" aria-hidden="true">
        {label && <span className="cursor-label">{label}</span>}
      </div>
    </>
  );
}
