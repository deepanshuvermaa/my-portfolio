"use client";

import { useEffect, useRef, useState } from "react";
import { usePathname } from "next/navigation";

/**
 * Hovering anything marked `data-focus-item` softly blurs the rest of the page:
 * a fixed blur layer fades in and the hovered element is raised above it.
 * Fine pointers only; touch devices never see it.
 */
export default function FocusLayer() {
  const [on, setOn] = useState(false);
  const reset = useRef<() => void>(() => {});
  const pathname = usePathname();

  useEffect(() => {
    if (!matchMedia("(hover: hover) and (pointer: fine)").matches) return;
    let active: Element | null = null; // what the pointer is on
    let raised: Element | null = null; // what currently sits above the layer
    let offTimer = 0;
    let dropTimer = 0;

    const raise = (el: Element | null) => {
      if (raised === el) return;
      raised?.classList.remove("is-focused");
      el?.classList.add("is-focused");
      raised = el;
    };

    const focus = (el: Element | null) => {
      if (el) {
        clearTimeout(offTimer);
        clearTimeout(dropTimer);
        active = el;
        raise(el);
        setOn(true);
      } else if (active) {
        // Short grace period so moving across the gap between two rows doesn't flicker.
        clearTimeout(offTimer);
        offTimer = window.setTimeout(() => {
          active = null;
          setOn(false);
          // Stay raised until the layer has faded, or the element would blur on the way out.
          dropTimer = window.setTimeout(() => raise(null), 240);
        }, 90);
      }
    };

    reset.current = () => {
      clearTimeout(offTimer);
      clearTimeout(dropTimer);
      active = null;
      raise(null);
      setOn(false);
    };

    const over = (e: PointerEvent) => focus((e.target as Element | null)?.closest?.("[data-focus-item]") ?? null);
    const leave = () => focus(null);
    document.addEventListener("pointerover", over);
    document.documentElement.addEventListener("pointerleave", leave);
    return () => {
      document.removeEventListener("pointerover", over);
      document.documentElement.removeEventListener("pointerleave", leave);
      reset.current();
    };
  }, []);

  useEffect(() => reset.current(), [pathname]);

  return <div aria-hidden className="focus-layer" data-on={on} />;
}
