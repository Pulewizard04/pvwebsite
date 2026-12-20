import { useEffect, useState, type RefObject } from "react";

export function useProjectScrollController(stackRef: RefObject<HTMLElement | null>, projectCount: number, enabled = true) {
  const [activeIndex, setActiveIndex] = useState(0);

  useEffect(() => {
    const root = document.documentElement;
    const reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)");
    const touchInput = window.matchMedia("(pointer: coarse)");

    const update = () => {
      const stack = stackRef.current;
      if (!stack || projectCount < 1) {
        root.classList.remove("project-stack-snap");
        return;
      }

      const rect = stack.getBoundingClientRect();
      const height = Math.max(window.innerHeight, 1);
      const index = Math.max(0, Math.min(projectCount - 1, Math.floor((-rect.top + 2) / height)));
      setActiveIndex(index);

      const stackIsActive = rect.top <= 2 && rect.bottom > 2;
      const shouldSnap = enabled && !reduceMotion.matches && !touchInput.matches && stackIsActive;
      root.classList.toggle("project-stack-snap", shouldSnap);
    };

    update();
    window.addEventListener("scroll", update, { passive: true });
    window.addEventListener("resize", update);
    reduceMotion.addEventListener("change", update);
    touchInput.addEventListener("change", update);

    return () => {
      root.classList.remove("project-stack-snap");
      window.removeEventListener("scroll", update);
      window.removeEventListener("resize", update);
      reduceMotion.removeEventListener("change", update);
      touchInput.removeEventListener("change", update);
    };
  }, [enabled, projectCount, stackRef]);

  return activeIndex;
}
