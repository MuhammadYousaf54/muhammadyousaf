import { useEffect, useRef } from "react";

export function useScrollProgress(targetRef) {
  const progressRef = useRef(0);
  useEffect(() => {
    const target = targetRef?.current;
    if (!target) return undefined;
    let frame = 0;
    const update = () => {
      cancelAnimationFrame(frame);
      frame = requestAnimationFrame(() => {
        const rect = target.getBoundingClientRect();
        const distance = window.innerHeight + rect.height;
        progressRef.current = Math.max(0, Math.min(1, (window.innerHeight - rect.top) / distance));
      });
    };
    update();
    window.addEventListener("scroll", update, { passive: true });
    window.addEventListener("resize", update);
    return () => {
      cancelAnimationFrame(frame);
      window.removeEventListener("scroll", update);
      window.removeEventListener("resize", update);
    };
  }, [targetRef]);
  return progressRef;
}

export default function Reveal3D({ as: Element = "div", children, className = "", index = 0, disabled = false, stacked = false, ...props }) {
  const ref = useRef(null);
  useEffect(() => {
    const element = ref.current;
    if (!element) return undefined;
    const reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (disabled || reduceMotion) {
      element.dataset.revealed = "true";
      return undefined;
    }
    element.style.setProperty("--reveal-delay", `${Math.min(index * 90, 450)}ms`);
    let frame = 0;
    const observer = new IntersectionObserver((entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          element.dataset.revealed = "true";
          observer.unobserve(element);
        }
      });
    }, { threshold: 0.12, rootMargin: "0px 0px -4% 0px" });
    observer.observe(element);

    const move = (event) => {
      const bounds = element.getBoundingClientRect();
      const x = (event.clientX - bounds.left) / bounds.width;
      const y = (event.clientY - bounds.top) / bounds.height;
      cancelAnimationFrame(frame);
      frame = requestAnimationFrame(() => {
        element.style.setProperty("--tilt-x", `${(0.5 - y) * 16}deg`);
        element.style.setProperty("--tilt-y", `${(x - 0.5) * 16}deg`);
        element.style.setProperty("--glare-x", `${x * 100}%`);
        element.style.setProperty("--glare-y", `${y * 100}%`);
        element.dataset.hovered = "true";
      });
    };
    const leave = () => {
      cancelAnimationFrame(frame);
      frame = requestAnimationFrame(() => {
        element.style.setProperty("--tilt-x", "0deg");
        element.style.setProperty("--tilt-y", "0deg");
        element.dataset.hovered = "false";
      });
    };
    element.addEventListener("pointermove", move, { passive: true });
    element.addEventListener("pointerleave", leave);
    return () => {
      observer.disconnect();
      cancelAnimationFrame(frame);
      element.removeEventListener("pointermove", move);
      element.removeEventListener("pointerleave", leave);
    };
  }, [disabled, index]);

  const stackingStyle = stacked ? {
    top: `calc(clamp(4.75rem, 9vh, 6.25rem) + ${index * 0.75}rem)`,
    zIndex: 20 + index,
    "--stack-scale": 1 - Math.min(index, 8) * 0.012,
    "--stack-depth": `${-index * 5}px`,
  } : {};
  return <Element {...props} ref={ref} className={`reveal3d ${stacked ? "stacking-card" : ""} ${className}`} style={{ ...props.style, ...stackingStyle }}>
    {stacked ? <div className="stacking-card-content">{children}</div> : children}
  </Element>;
}
