"use client";
import { useEffect, useRef } from "react";

export default function Cursor() {
  const dotRef  = useRef<HTMLDivElement>(null);
  const ringRef = useRef<HTMLDivElement>(null);
  const pos     = useRef({ x: 0, y: 0 });
  const ring    = useRef({ x: 0, y: 0 });
  const raf     = useRef<number>(0);

  useEffect(() => {
    const dot  = dotRef.current;
    const ringEl = ringRef.current;
    if (!dot || !ringEl) return;

    // Only activate on pointer-fine devices
    if (!window.matchMedia("(pointer: fine)").matches) return;

    const onMove = (e: MouseEvent) => {
      pos.current = { x: e.clientX, y: e.clientY };
      dot.style.left = e.clientX + "px";
      dot.style.top  = e.clientY + "px";
    };

    const tick = () => {
      ring.current.x += (pos.current.x - ring.current.x) * 0.1;
      ring.current.y += (pos.current.y - ring.current.y) * 0.1;
      ringEl.style.left = ring.current.x + "px";
      ringEl.style.top  = ring.current.y + "px";
      raf.current = requestAnimationFrame(tick);
    };

    // Event delegation — catches all interactive elements including dynamic ones
    const onOver = (e: MouseEvent) => {
      const t = e.target as Element;
      if (t.closest("a, button, [data-hover]")) ringEl.classList.add("is-hovering");
    };
    const onOut = (e: MouseEvent) => {
      const t = e.target as Element;
      if (t.closest("a, button, [data-hover]")) ringEl.classList.remove("is-hovering");
    };

    document.addEventListener("mousemove", onMove, { passive: true });
    document.addEventListener("mouseover",  onOver, { passive: true });
    document.addEventListener("mouseout",   onOut,  { passive: true });
    raf.current = requestAnimationFrame(tick);

    return () => {
      document.removeEventListener("mousemove", onMove);
      document.removeEventListener("mouseover",  onOver);
      document.removeEventListener("mouseout",   onOut);
      cancelAnimationFrame(raf.current);
    };
  }, []);

  return (
    <>
      <div ref={dotRef}  className="dp-cursor"      aria-hidden="true" />
      <div ref={ringRef} className="dp-cursor-ring" aria-hidden="true" />
    </>
  );
}
