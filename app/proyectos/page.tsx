import Link from "next/link";
import { activeProjects, deliveredProjects } from "@/lib/data";
import { ProjectCard } from "@/components/project-card";
import { ProjectExplorer } from "@/components/project-explorer";
import { PageHeading, SectionTitle } from "@/components/section-title";
import { Icon } from "@/components/icon";
import { ContactPrompt } from "@/components/contact-prompt";
import "./projects.css";

export const metadata = {
  title: "Proyectos",
  description: "Explora los proyectos de Palma del Río en Arequipa y Moquegua.",
};

export default function ProjectsPage() {
  return (
    <main className="inner-page projects-catalog">
      <PageHeading
        title="Tu próximo proyecto empieza en el sur."
        description="Una casa cerca del mar, un hogar en la ciudad, un refugio en el campo o un espacio para tu negocio. Encuentra el lugar que va contigo."
      />
      <ProjectExplorer
        projects={activeProjects}
        heading="¿Dónde quieres dar el siguiente paso?"
        description="Descubre nuestros proyectos en Arequipa y Moquegua. Elige la zona y el tipo de lote que estás buscando."
      />

      <section className="delivered-section page-wrap">
        <div className="delivered-section__heading">
          <SectionTitle
            title="Proyectos entregados."
            description="Sierra Dorada forma parte de nuestro recorrido en Arequipa: un proyecto entregado que sigue contando nuestra historia."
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
