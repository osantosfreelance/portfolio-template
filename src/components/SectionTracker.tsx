"use client";

import { useEffect, useRef } from "react";
import { trackEvent } from "@/lib/analytics";

interface SectionTrackerProps {
  sectionName: string;
  children: React.ReactNode;
}

export default function SectionTracker({ sectionName, children }: SectionTrackerProps) {
  const ref = useRef<HTMLDivElement>(null);
  const fired = useRef(false);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;

    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting && !fired.current) {
          fired.current = true;
          trackEvent("section_view", { section_name: sectionName });
        }
      },
      { threshold: 0.5 }
    );

    observer.observe(el);
    return () => observer.disconnect();
  }, [sectionName]);

  return <div ref={ref}>{children}</div>;
}
