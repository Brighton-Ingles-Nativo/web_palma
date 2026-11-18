import Image from "next/image";
import Link from "next/link";
import type { Project } from "@/lib/data";
import { Icon } from "@/components/icon";

export function ProjectCard({
  project,
  variant = "default",
}: {
  project: Project;
  variant?: "default" | "feature" | "compact";
}) {
  return (
    <article className={"project-card project-card--" + variant}>
      <Link className="project-card__link" href={"/proyectos/" + project.slug}>
        <div className={"project-card__media project-card__media--" + project.imageKind}>
          {project.image ? (
            <Image
              src={project.image}
              alt={project.imageAlt}
              fill
              sizes={
                variant === "feature"
                  ? "(max-width: 760px) 100vw, 58vw"
                  : "(max-width: 760px) 100vw, 34vw"
              }
              className="project-card__image"
            />
          ) : (
            <div className="project-card__empty-media" aria-hidden="true">
              <Icon name="compass" />
              <span>Proyecto entregado</span>
            </div>
          )}
          {project.category && (
            <span className="project-card__type">{project.category}</span>
          )}
          {project.imageCaption && (
            <span className="project-card__caption">{project.imageCaption}</span>
          )}
          <span className="project-card__arrow" aria-hidden="true">
            <Icon name="arrow-up-right" />
          </span>
        </div>
        <div className="project-card__body">
          <div className="project-card__location">
            <Icon name="pin" />
            <span>
              {project.location}, {project.region}
            </span>
          </div>
          <div className="project-card__title-row">
            <h3>{project.name}</h3>
            <span className="project-card__state">
              {project.state === "delivered" ? "Entregado" : "Consultar disponibilidad"}
            </span>
          </div>
          <p>{project.summary}</p>
        </div>
      </Link>
    </article>
  );
}
