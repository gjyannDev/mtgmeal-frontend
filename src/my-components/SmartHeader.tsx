import { useScrollDirection } from "@/hooks/use-scroll-direction";
import { useEffect, useState } from "react";

export function SmartHeader({ children }: { children: React.ReactNode }) {
  const direction = useScrollDirection(6);
  const [show, setShow] = useState(true);
  const [shadow, setShadow] = useState(false);

  useEffect(() => {
    const onScroll = () => {
      const scrollY = window.scrollY;
      const isSticky = scrollY > 0;
      setShadow(isSticky);

      const hideThreshold = 80;
      if (direction === "up" && scrollY > hideThreshold) {
        setShow(false);
      } else {
        setShow(true);
      }
    };

    window.addEventListener("scroll", onScroll, { passive: true });
    // Run once on mount to set initial state correctly at top
    onScroll();
    return () => window.removeEventListener("scroll", onScroll);
  }, [direction]);

  return (
    <header
      className={`
        sticky top-0 z-50 bg-background transition-all duration-300
        ${show ? "translate-y-0" : "-translate-y-full"}
        ${shadow ? "shadow-xs" : "shadow-none"}
      `}
    >
      {children}
    </header>
  );
}
