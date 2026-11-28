import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import { projects, whatsAppUrl } from "@/lib/data";
import { ContactPrompt } from "@/components/contact-prompt";
import { ProjectCard } from "@/components/project-card";
import { Icon } from "@/components/icon";
import "../projects.css";

export function generateStaticParams() {
  return projects.map((project) => ({ slug: project.slug }));
}

export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const project = projects.find((item) => item.slug === slug);
  return {
    title: project ? project.name : "Proyecto",
    description: project?.summary ?? "Explora los proyectos de Palma del Río.",
  };
}

export default async function ProjectDetailPage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const project = projects.find((item) => item.slug === slug);
  if (!project) notFound();

  const mapSearch = encodeURIComponent(`${project.name}, ${project.location}, ${project.region}, Perú`);
  const mapUrl = "https://www.google.com/maps/search/?api=1&query=" + mapSearch;
  const projectWhatsApp = whatsAppUrl + "?text=" + encodeURIComponent("Hola, quiero conocer más sobre " + project.name + " y coordinar una visita.");
  const relatedProjects = projects.filter((item) => item.slug !== project.slug && !item.state).slice(0, 3);
  const documents = project.resources?.filter((item) => item.kind === "document") ?? [];
  const experiences = project.resources?.filter((item) => item.kind !== "document") ?? [];

  return (
    <main className="inner-page project-detail project-content">
      <div className="project-detail__intro page-wrap">
        <div className="project-detail__copy">
          <Link className="back-link" href="/proyectos"><Icon name="arrow-right" /> Todos los proyectos</Link>
          <h1>{project.name}</h1>
          <p className="project-detail__lead">{project.summary}</p>
          <div className="project-detail__location">
            <Icon name="pin" />
            <span>{project.location}, {project.region}</span>
            <span className="project-detail__separator">·</span>
            <span>{project.state === "delivered" ? "Proyecto entregado" : project.category === "Comercial" ? "Lotes comerciales" : "Lotes de " + project.category?.toLowerCase()}</span>
          </div>
          <div className="project-detail__actions">
            {project.state === "delivered" ? (
              <Link className="button button--violet" href="/proyectos">Encontrar mi próximo lote <Icon name="arrow-right" /></Link>
            ) : (
              <>
                <Link className="button button--violet" href={"/contacto?motivo=cotizacion&proyecto=" + project.slug}>Cotizar mi lote <Icon name="arrow-up-right" /></Link>
                <a href={projectWhatsApp} target="_blank" rel="noreferrer" className="text-link">Agendar una visita <Icon name="arrow-up-right" /></a>
              </>
            )}
          </div>
        </div>
        <figure className={"project-detail__media project-detail__media--" + (project.detailImageKind ?? project.imageKind)}>
          <Image src={project.detailImage ?? project.image} alt={project.detailImageAlt ?? project.imageAlt} fill preload sizes="(max-width: 800px) 100vw, 58vw" />
          {(project.detailImageCaption ?? project.imageCaption) && <figcaption>{project.detailImageCaption ?? project.imageCaption}</figcaption>}
        </figure>
      </div>

      <section className="project-overview page-wrap" aria-labelledby="project-story">
        <div className="project-overview__main">
          <h2 id="project-story">{project.storyTitle ?? "Un lugar para tu próximo proyecto."}</h2>
          <p>{project.description}</p>
          {project.lifestyle && <p>{project.lifestyle}</p>}
        </div>
        <aside className="project-overview__aside">
          <span>{project.state === "delivered" ? "Estado del proyecto" : "Tu próximo destino"}</span>
          <strong>{project.state === "delivered" ? "Entregado" : project.location}</strong>
          <small>{project.state === "delivered" ? "Sin lotes disponibles" : project.region + ", Perú"}</small>
          {!project.state && <a href={mapUrl} target="_blank" rel="noreferrer">Explorar la zona en Google Maps <Icon name="arrow-up-right" /></a>}
        </aside>
      </section>

      <section className="project-features page-wrap" aria-labelledby="project-spaces">
        <div className="section-heading">
          <h2 id="project-spaces">{project.state ? "Parte de nuestro recorrido." : project.category === "Comercial" ? "Un espacio para emprender." : "Más espacios para disfrutar."}</h2>
          <p>{project.state ? "Sierra Dorada representa una etapa cumplida de Palma del Río en Arequipa." : project.category === "Comercial" ? "Conoce una alternativa comercial en el litoral arequipeño." : "Conoce las características que hacen diferente a " + project.name + "."}</p>
        </div>
        <ul className="feature-list">
          {project.features.map((feature) => <li key={feature}><span><Icon name="check" /></span>{feature}</li>)}
        </ul>
      </section>

      {experiences.length > 0 && (
        <section className="project-experiences page-wrap" aria-labelledby="project-explore">
          <div className="section-heading">
            <h2 id="project-explore">Acércate a tu próximo lugar.</h2>
            <p>Recorre los espacios y revisa la distribución del proyecto antes de tu visita.</p>
          </div>
          <div className="project-resource-list">
            {experiences.map((resource) => (
              <a href={resource.href} target="_blank" rel="noreferrer" key={resource.href}>
                <Icon name={resource.kind === "tour" ? "compass" : "document"} />
                <div><h3>{resource.title}</h3><p>{resource.description}</p></div>
                <Icon name="arrow-up-right" />
              </a>
            ))}
          </div>
        </section>
      )}

      {project.planImage && (
        <section className="project-plan page-wrap" aria-labelledby="project-plan-title">
          <div className="section-heading">
            <h2 id="project-plan-title">Conoce la distribución.</h2>
            <p>Ubica los lotes, las vías y los espacios comunes de {project.name}.</p>
          </div>
          <a className="project-plan__image" href={project.planImage} target="_blank" rel="noreferrer">
            <Image src={project.planImage} alt={"Plano de distribución de " + project.name} width={1200} height={1600} />
            <span>Ampliar plano <Icon name="arrow-up-right" /></span>
          </a>
        </section>
      )}

      {project.modelGallery && (
        <section className="project-models page-wrap" id="modelos" aria-labelledby="project-model-title">
          <div className="section-heading">
            <h2 id="project-model-title">Imagina tu casa aquí.</h2>
            <p>Descubre los modelos de vivienda de {project.name} y encuentra la inspiración para tu próximo hogar.</p>
          </div>
          <div className="project-model-gallery">
            {project.modelGallery.map((model) => (
              <article key={model.name}>
                <div className="project-model-gallery__image"><Image src={model.image} alt={"Render del modelo de vivienda " + model.name} fill sizes="(max-width: 600px) 100vw, (max-width: 1000px) 50vw, 33vw" /></div>
                <h3>{model.name}</h3>
                <p>{model.description}</p>
              </article>
            ))}
          </div>
          <p className="project-image-note">Renders referenciales de los modelos de vivienda. Consulta sus características con nuestro equipo.</p>
        </section>
      )}

      {documents.length > 0 && (
        <section className="project-documents page-wrap" aria-labelledby="project-documents-title">
          <div className="section-heading">
            <h2 id="project-documents-title">Información para decidir con confianza.</h2>
            <p>Consulta la documentación de {project.name}. Nuestro equipo te acompaña a resolver tus dudas.</p>
          </div>
          <div className="project-resource-list">
            {documents.map((resource) => (
              <a href={resource.href} target="_blank" rel="noreferrer" key={resource.href}>
                <Icon name="document" />
                <div><h3>{resource.title}</h3><p>{resource.description}</p></div>
                <Icon name="arrow-up-right" />
              </a>
            ))}
          </div>
        </section>
      )}

      <section className="project-related page-wrap" aria-labelledby="related-projects-title">
        <div className="section-heading"><h2 id="related-projects-title">Hay más lugares por descubrir.</h2><p>Explora otras formas de vivir e invertir con Palma del Río.</p></div>
        <div className="project-related__grid">{relatedProjects.map((item) => <ProjectCard project={item} key={item.slug} />)}</div>
      </section>
      <ContactPrompt title={project.state ? "Encuentra el lugar de tu siguiente proyecto." : "Da el siguiente paso en " + project.name + "."} description={project.state ? "Conoce nuestros proyectos de playa, ciudad, campo y comercio y encuentra una nueva alternativa para ti." : "Conversa con un asesor sobre lotes, disponibilidad, financiamiento y visitas al proyecto."} />
    </main>
  );
}
