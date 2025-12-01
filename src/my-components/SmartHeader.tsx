import { useScrollDirection } from "@/hooks/use-scroll-direction";
import { useEffect, useState } from "react";

export function SmartHeader({ children }: { children: React.ReactNode }) {
  const direction = useScrollDirection(6);
  const [show, setShow] = useState(true);
  const [shadow, setShadow] = useState(false);

  useEffect(() => {
    const scrollY = window.scrollY;

    // hide when scrolling down past 80px
    if (direction === "down" && scrollY > 80) {
      setShow(false);
      setShadow(false); // NO SHADOW when hiding
    } else {
      setShow(true);

      // Shadow only when scrolling UP AND not at top
      setShadow(scrollY > 20 && direction === "up");
    }
  }, [direction]);

  return (
    <header
      className={`
        sticky top-0 z-50 bg-background transition-all duration-300
        ${show ? "translate-y-0" : "-translate-y-full"}
        ${!shadow == false ? "shadow-xs" : "shadow-none"}
      `}
    >
      {children}
    </header>
  );
}
