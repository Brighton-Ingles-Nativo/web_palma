"use client";

import { useEffect, useRef, useState } from "react";
import { Icon, type IconName } from "@/components/icon";

const changingIcons: IconName[] = ["pin", "waves", "field", "building"];

export function HomeStatement() {
  const sectionRef = useRef<HTMLElement>(null);
  const [activeIcon, setActiveIcon] = useState(0);

  useEffect(() => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;

    const section = sectionRef.current;
    if (!section) return;

    let intervalId: number | undefined;
    const observer = new IntersectionObserver(([entry]) => {
      if (entry.isIntersecting && intervalId === undefined) {
        intervalId = window.setInterval(() => {
          setActiveIcon((current) => (current + 1) % changingIcons.length);
        }, 1900);
      } else if (!entry.isIntersecting && intervalId !== undefined) {
        window.clearInterval(intervalId);
        intervalId = undefined;
      }
    }, { threshold: 0.35 });

    observer.observe(section);

    return () => {
      observer.disconnect();
      if (intervalId !== undefined) window.clearInterval(intervalId);
    };
  }, []);

  return (
    <section
      className="home-statement"
      ref={sectionRef}
      aria-labelledby="home-statement-title"
    >
      <div className="home-statement__inner">
        <h2 className="home-statement__title" id="home-statement-title">
          <span className="home-statement__line">
            Un lugar para empezar. Espacios
          </span>
          <span className="home-statement__line">
            <span className="home-statement__mark" aria-hidden="true" />{" "}
            para crecer. Una vida
          </span>
          <span className="home-statement__line">
            que construyes
            <span className="home-statement__icon-slot" aria-hidden="true">
              <Icon
                key={changingIcons[activeIcon]}
                className="home-statement__icon"
                name={changingIcons[activeIcon]}
              />
            </span>{" "}
            a tu manera.
          </span>
        </h2>
      </div>
    </section>
  );
}
