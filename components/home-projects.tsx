"use client";

import Image from "next/image";
import Link from "next/link";
import { useEffect, useRef, useState } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { Icon } from "@/components/icon";
import type { Project } from "@/lib/data";

export function HomeProjects({ projects }: { projects: Project[] }) {
  const stepRefs = useRef<Array<HTMLLIElement | null>>([]);
  const [activeIndex, setActiveIndex] = useState(0);
  const activeProject = projects[activeIndex] ?? projects[0];

  useEffect(() => {
    gsap.registerPlugin(ScrollTrigger);

    const triggers: ScrollTrigger[] = [];
    stepRefs.current.forEach((step, index) => {
      if (!step) return;

      triggers.push(ScrollTrigger.create({
        trigger: step,
        start: "top top",
        onEnter: () => setActiveIndex(index),
        onEnterBack: () => setActiveIndex(index),
      }));
    });

    return () => triggers.forEach((trigger) => trigger.kill());
  }, [projects.length]);

  if (!activeProject) return null;

  const count = String(projects.length).padStart(2, "0");
  const activeNumber = String(activeIndex + 1).padStart(2, "0");

  return (
    <section className="home-projects" id="proyectos" aria-labelledby="home-projects-title">
      <div
        className="home-projects__track"
        style={{ height: `${(projects.length + 1) * 100}svh` }}
      >
        <div className="home-projects__stage">
          <div className="home-projects__visuals" aria-hidden="true">
            {projects.map((project, index) => (
              <div
                className={`home-projects__visual${index === activeIndex ? " home-projects__visual--active" : ""}`}
                key={project.slug}
              >
                <Image
                  src={project.detailImage ?? project.image}
                  alt=""
                  fill
                  sizes="100vw"
                />
              </div>
            ))}
          </div>

          <div className="home-projects__content">
            <div className="home-projects__topline">
              <p>Un lugar para cada plan de vida.</p>
              <span>{activeNumber} <i /> {count}</span>
            </div>

            <div className="home-projects__bottom">
              <article className="home-projects__copy" key={activeProject.slug}>
                <p className="home-projects__meta">
                  {activeProject.category ?? "Proyecto"} · {activeProject.location}, {activeProject.region}
                </p>
                <h2 id="home-projects-title">{activeProject.name}</h2>
                <p className="home-projects__summary">
                  {activeProject.storyTitle ?? activeProject.summary}
                </p>
                <Link className="home-projects__link" href={`/proyectos/${activeProject.slug}`}>
                  Conocer {activeProject.name}
                  <Icon name="arrow-up-right" />
                </Link>
              </article>

              <ol className="home-projects__progress" aria-label="Progreso de proyectos">
                {projects.map((project, index) => (
                  <li
                    aria-current={index === activeIndex ? "step" : undefined}
                    className={index === activeIndex ? "home-projects__progress-item home-projects__progress-item--active" : "home-projects__progress-item"}
                    key={project.slug}
                  >
                    <span className="home-projects__progress-index">{String(index + 1).padStart(2, "0")}</span>
                    <span className="home-projects__progress-line" />
                    <span className="home-projects__progress-name">{project.name}</span>
                  </li>
                ))}
              </ol>

            </div>
          </div>
        </div>

        <ol className="home-projects__steps" aria-hidden="true">
          {projects.map((project, index) => (
            <li
              className="home-projects__step"
              key={project.slug}
              ref={(element) => { stepRefs.current[index] = element; }}
              style={{ top: `${index * 100}svh` }}
            />
          ))}
        </ol>
      </div>
    </section>
  );
}
