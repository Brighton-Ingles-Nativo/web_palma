"use client";

import { useMemo, useState } from "react";
import type { Project, ProjectCategory, ProjectRegion } from "@/lib/data";
import { Icon } from "@/components/icon";
import { ProjectCard } from "@/components/project-card";

type RegionFilter = "Todo el sur" | ProjectRegion;
type CategoryFilter = "Todos" | ProjectCategory;

const categories: CategoryFilter[] = ["Todos", "Playa", "Ciudad", "Campo", "Comercial"];

export function ProjectExplorer({
  projects,
  heading = "Encuentra tu próximo lugar.",
  description = "Elige entre playa, ciudad, campo y espacios comerciales en Arequipa y Moquegua.",
  compact = false,
}: {
  projects: Project[];
  heading?: string;
  description?: string;
  compact?: boolean;
}) {
  const [region, setRegion] = useState<RegionFilter>("Todo el sur");
  const [category, setCategory] = useState<CategoryFilter>("Todos");

  const visibleProjects = useMemo(
    () =>
      projects.filter((project) => {
        const matchesRegion = region === "Todo el sur" || project.region === region;
        const matchesCategory =
          category === "Todos" || project.category === category;
        return matchesRegion && matchesCategory;
      }),
    [category, projects, region],
  );

  return (
    <section
      className={"explorer-section" + (compact ? " explorer-section--compact" : "")}
      aria-labelledby="explorer-heading"
    >
      <div className="page-wrap">
        <div className="section-heading section-heading--split pt-8">
          <h2 id="explorer-heading">{heading}</h2>
          <p>{description}</p>
        </div>

        <div className="explorer-layout">
          <aside className="territory-panel" aria-label="Ubicación de los proyectos">
            <div className="territory-panel__top">
              <span>Explora el sur</span>
              <Icon name="compass" />
            </div>
            <div className="territory-diagram">
              <svg viewBox="0 0 260 310" role="img" aria-labelledby="territory-title">
                <title id="territory-title">Conexión de proyectos en Arequipa y Moquegua</title>
                <path
                  className="territory-diagram__route"
                  d="M142 20 C88 62 166 96 102 134 S158 198 92 238 S116 270 61 294"
                />
                <circle className="territory-diagram__dot" cx="142" cy="20" r="6" />
                <circle className="territory-diagram__dot" cx="102" cy="134" r="6" />
                <circle className="territory-diagram__dot" cx="92" cy="238" r="6" />
                <circle
                  className="territory-diagram__dot territory-diagram__dot--moquegua"
                  cx="61"
                  cy="294"
                  r="6"
                />
              </svg>
              <button
                type="button"
                className={
                  "territory-label territory-label--arequipa" +
                  (region === "Arequipa" ? " is-selected" : "")
                }
                onClick={() =>
                  setRegion(region === "Arequipa" ? "Todo el sur" : "Arequipa")
                }
                aria-pressed={region === "Arequipa"}
              >
                <span>Arequipa</span>
                <small>Punta de Bombón · Mejía</small>
              </button>
              <button
                type="button"
                className={
                  "territory-label territory-label--moquegua" +
                  (region === "Moquegua" ? " is-selected" : "")
                }
                onClick={() =>
                  setRegion(region === "Moquegua" ? "Todo el sur" : "Moquegua")
                }
                aria-pressed={region === "Moquegua"}
              >
                <span>Moquegua</span>
                <small>San Antonio</small>
              </button>
            </div>
            <p className="territory-panel__note">Diagrama de zonas · no está a escala</p>
            <button
              className="text-link territory-panel__reset"
              type="button"
              onClick={() => {
                setRegion("Todo el sur");
                setCategory("Todos");
              }}
              aria-pressed={region === "Todo el sur"}
            >
              Ver todos los proyectos <Icon name="arrow-right" />
            </button>
          </aside>

          <div className="explorer-results">
            <div className="filter-toolbar">
              <div className="filter-group" role="group" aria-label="Filtrar por tipo de proyecto">
                {categories.map((item) => (
                  <button
                    className={"filter-chip" + (category === item ? " is-selected" : "")}
                    key={item}
                    onClick={() => setCategory(item)}
                    type="button"
                    aria-pressed={category === item}
                  >
                    {item}
                  </button>
                ))}
              </div>
              <span className="filter-count" aria-live="polite">
                {visibleProjects.length}{" "}
                {visibleProjects.length === 1 ? "proyecto" : "proyectos"}
              </span>
            </div>

            {visibleProjects.length > 0 ? (
              <div className="project-grid project-grid--explorer">
                {visibleProjects.map((project, index) => (
                  <ProjectCard
                    key={project.slug}
                    project={project}
                    variant={compact && index === 0 ? "feature" : "default"}
                  />
                ))}
              </div>
            ) : (
              <div className="empty-state">
                <Icon name="compass" />
                <p>No encontramos proyectos con estos filtros.</p>
                <button
                  className="text-link"
                  type="button"
                  onClick={() => {
                    setRegion("Todo el sur");
                    setCategory("Todos");
                  }}
                >
                  Limpiar filtros <Icon name="arrow-right" />
                </button>
              </div>
            )}
          </div>
        </div>
      </div>
    </section>
  );
}
