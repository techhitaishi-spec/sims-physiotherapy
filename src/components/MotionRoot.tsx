"use client";
import { usePathname } from "next/navigation";
import { useEffect } from "react";

/**
 * One small engine for every effect, driven by data attributes in the markup:
 * data-reveal (enter from a side or by a wipe), data-parallax (drift), data-scrub (0 to 1 as an element crosses the screen),
 * data-track (vertical scroll moves a row sideways) and data-count (numbers count up once).
 * Everything is visible without JavaScript and for visitors who prefer reduced motion.
 */
export function MotionRoot() {
  const path = usePathname();

  useEffect(() => {
    const calm = matchMedia("(prefers-reduced-motion: reduce)").matches;
    const count = (el: HTMLElement) => {
      const end = Number(el.dataset.count), start = performance.now();
      if (calm) return;
      const step = (now: number) => {
        const t = Math.min(1, (now - start) / 1400);
        el.textContent = String(Math.round(end * (1 - (1 - t) ** 4)));
        if (t < 1) requestAnimationFrame(step);
      };
      requestAnimationFrame(step);
    };
    // The tall top margin counts everything already scrolled past as seen, so fast jumps never leave gaps.
    const seen = new IntersectionObserver((entries) => {
      for (const entry of entries) {
        if (!entry.isIntersecting) continue;
        entry.target.setAttribute("data-in", "");
        if (entry.target instanceof HTMLElement && entry.target.dataset.count) count(entry.target);
        seen.unobserve(entry.target);
      }
    }, { rootMargin: "100000px 0px -10% 0px", threshold: 0.05 });
    const wanted = "[data-reveal]:not([data-in]), [data-count]:not([data-in])";
    const watch = (root: ParentNode) => root.querySelectorAll(wanted).forEach((el) => seen.observe(el));
    watch(document);
    const added = new MutationObserver((changes) => changes.forEach((c) => c.addedNodes.forEach((n) => {
      if (!(n instanceof HTMLElement)) return;
      if (n.matches(wanted)) seen.observe(n);
      watch(n);
    })));
    added.observe(document.body, { childList: true, subtree: true });
    return () => { seen.disconnect(); added.disconnect(); };
  }, [path]);

  useEffect(() => {
    const root = document.documentElement;
    const calm = matchMedia("(prefers-reduced-motion: reduce)");
    const wide = matchMedia("(min-width: 900px)");
    let frame = 0, last = scrollY;
    const paint = () => {
      frame = 0;
      const max = root.scrollHeight - innerHeight;
      root.style.setProperty("--scroll", String(max > 0 ? scrollY / max : 0));
      root.toggleAttribute("data-scrolled", scrollY > 30);
      if (Math.abs(scrollY - last) > 6) { root.toggleAttribute("data-down", scrollY > last && scrollY > 500); last = scrollY; }
      if (calm.matches) return;
      document.querySelectorAll<HTMLElement>("[data-parallax]").forEach((el) => {
        const box = (el.parentElement ?? el).getBoundingClientRect();
        if (box.bottom < -200 || box.top > innerHeight + 200) return;
        el.style.setProperty("--shift", `${((box.top + box.height / 2 - innerHeight / 2) * Number(el.dataset.parallax)).toFixed(1)}px`);
      });
      document.querySelectorAll<HTMLElement>("[data-scrub]").forEach((el) => {
        const box = el.getBoundingClientRect();
        if (box.bottom < -300 || box.top > innerHeight + 300) return;
        const p = (innerHeight * 0.92 - box.top) / (innerHeight * 0.5 + box.height);
        el.style.setProperty("--p", Math.min(1, Math.max(0, p)).toFixed(4));
      });
      document.querySelectorAll<HTMLElement>("[data-track]").forEach((el) => {
        const row = el.querySelector<HTMLElement>("[data-row]");
        if (!row) return;
        if (!wide.matches) { el.style.removeProperty("height"); row.style.removeProperty("transform"); return; }
        const travel = Math.max(0, row.scrollWidth - innerWidth);
        el.style.height = `${travel + innerHeight}px`;
        const done = Math.min(travel, Math.max(0, -el.getBoundingClientRect().top));
        row.style.transform = `translate3d(${-done}px, 0, 0)`;
        el.style.setProperty("--p", String(travel ? done / travel : 0));
      });
    };
    const queue = () => { frame ||= requestAnimationFrame(paint); };
    const lean = (event: PointerEvent) => {
      if (event.pointerType !== "mouse" || calm.matches) return;
      const card = (event.target as Element).closest?.<HTMLElement>("[data-tilt]");
      if (!card) return;
      const box = card.getBoundingClientRect();
      card.style.setProperty("--ry", `${(((event.clientX - box.left) / box.width - 0.5) * 7).toFixed(2)}deg`);
      card.style.setProperty("--rx", `${((0.5 - (event.clientY - box.top) / box.height) * 7).toFixed(2)}deg`);
    };
    const settle = (event: PointerEvent) => {
      const card = (event.target as Element).closest?.<HTMLElement>("[data-tilt]");
      if (card && !card.contains(event.relatedTarget as Node)) { card.style.removeProperty("--rx"); card.style.removeProperty("--ry"); }
    };
    // The page wipe only plays when moving between pages, never on the first load.
    const leaving = (event: MouseEvent) => {
      const link = (event.target as Element).closest?.("a");
      if (link && link.origin === location.origin && link.pathname !== location.pathname && !link.target) root.setAttribute("data-nav", "");
    };
    paint();
    const sized = new ResizeObserver(queue);
    sized.observe(document.body);
    addEventListener("scroll", queue, { passive: true });
    addEventListener("resize", queue);
    document.addEventListener("pointermove", lean, { passive: true });
    document.addEventListener("pointerout", settle);
    document.addEventListener("click", leaving, true);
    return () => {
      cancelAnimationFrame(frame); sized.disconnect();
      removeEventListener("scroll", queue); removeEventListener("resize", queue);
      document.removeEventListener("pointermove", lean); document.removeEventListener("pointerout", settle);
      document.removeEventListener("click", leaving, true);
    };
  }, []);

  return null;
}
