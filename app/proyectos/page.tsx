import Link from "next/link";
import { activeProjects, deliveredProjects } from "@/lib/data";
import { ProjectCard } from "@/components/project-card";
import { ProjectExplorer } from "@/components/project-explorer";
import { PageHeading, SectionTitle } from "@/components/section-title";
import { Icon } from "@/components/icon";
import { ContactPrompt } from "@/components/contact-prompt";

export const metadata = {
  title: "Proyectos",
  description: "Explora los proyectos de Palma del Río en Arequipa y Moquegua.",
};

export default function ProjectsPage() {
  return (
    <main className="inner-page">
      <PageHeading
        title="Proyectos para distintas formas de vivir el sur."
        description="Compara ubicación, tipo y recursos disponibles. Los datos comerciales que tienen versiones distintas en la web actual no se muestran hasta unificarlos."
      />
      <ProjectExplorer
        projects={activeProjects}
        heading="Explora el catálogo."
        description="Empieza con todos los proyectos y filtra por departamento o tipo."
      />

      <section className="delivered-section page-wrap">
        <div className="delivered-section__heading">
          <SectionTitle
            title="Proyectos entregados."
            description="Se presentan aparte para distinguirlos de la oferta que se consulta."
          />
          <Link className="text-link" href="/avances-de-obra">
            Ver avances de obra <Icon name="arrow-right" />
          </Link>
        </div>
        <div className="project-grid project-grid--delivered">
          {deliveredProjects.map((project) => (
            <ProjectCard key={project.slug} project={project} variant="compact" />
          ))}
        </div>
      </section>
      <ContactPrompt
        title="¿Quieres comparar un proyecto?"
        description="Conversa con el equipo para consultar disponibilidad y condiciones comerciales vigentes."
      />
    </main>
  );
}
