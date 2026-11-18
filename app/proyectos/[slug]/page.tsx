import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import { projects, whatsAppUrl } from "@/lib/data";
import { ContactPrompt } from "@/components/contact-prompt";
import { Icon } from "@/components/icon";

export function generateStaticParams() {
  return projects.map((project) => ({ slug: project.slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const project = projects.find((item) => item.slug === slug);

  return {
    title: project ? project.name : "Proyecto",
    description: project?.summary ?? "Explora los proyectos de Palma del Río.",
  };
}

export default async function ProjectDetailPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const project = projects.find((item) => item.slug === slug);
  if (!project) notFound();

  const mapSearch = encodeURIComponent(
    project.name + ", " + project.location + ", " + project.region + ", Perú",
  );
  const mapUrl = "https://www.google.com/maps/search/?api=1&query=" + mapSearch;

  return (
    <main className="inner-page project-detail">
      <div className="project-detail__intro page-wrap">
        <div className="project-detail__copy">
          <Link className="back-link" href="/proyectos">
            <Icon name="arrow-right" /> Todos los proyectos
          </Link>
          <h1>{project.name}</h1>
          <p className="project-detail__lead">{project.summary}</p>
          <div className="project-detail__location">
            <Icon name="pin" />
            <span>{project.location}, {project.region}</span>
            <span className="project-detail__separator">·</span>
            <span>{project.state === "delivered" ? "Proyecto entregado" : project.category}</span>
          </div>
          {!project.state && (
            <div className="project-detail__actions">
              <Link className="button button--violet" href="/contacto?motivo=cotizacion">
                Consultar información <Icon name="arrow-up-right" />
              </Link>
              <a href={whatsAppUrl} target="_blank" rel="noreferrer" className="text-link">
                WhatsApp <Icon name="arrow-up-right" />
              </a>
            </div>
          )}
        </div>
        <figure className={"project-detail__media project-detail__media--" + project.imageKind}>
          {project.image ? (
            <Image
              src={project.image}
              alt={project.imageAlt}
              fill
              priority
              sizes="(max-width: 800px) 100vw, 58vw"
            />
          ) : (
            <div className="project-detail__delivered-visual">
              <span>Sierra Dorada</span>
              <span>Proyecto entregado · Arequipa</span>
            </div>
          )}
          {project.imageCaption && <figcaption>{project.imageCaption}</figcaption>}
        </figure>
      </div>

      {project.state ? (
        <section className="delivered-note page-wrap">
          <Icon name="check" />
          <div>
            <h2>Proyecto entregado</h2>
            <p>
              La información pública disponible no incluye una ficha completa de
              cierre. Se mantiene el estado y no se presenta como oferta vigente.
            </p>
          </div>
        </section>
      ) : (
        <>
          <section className="project-overview page-wrap">
            <div className="project-overview__main">
              <h2>Conoce la propuesta.</h2>
              <p>{project.description}</p>
            </div>
            <aside className="project-overview__aside">
              <span>Ubicación</span>
              <strong>{project.location}</strong>
              <small>{project.region}, Perú</small>
              <a href={mapUrl} target="_blank" rel="noreferrer">
                Buscar esta zona en Google Maps <Icon name="arrow-up-right" />
              </a>
            </aside>
          </section>

          <section className="project-features page-wrap">
            <div className="section-heading section-heading--split">
              <h2>Espacios y características.</h2>
              <p>Consulta cada característica directamente con el equipo de Palma del Río.</p>
            </div>
            <ul className="feature-list">
              {project.features.map((feature) => (
                <li key={feature}>
                  <span><Icon name="check" /></span>
                  {feature}
                </li>
              ))}
            </ul>
          </section>

          {project.planImage && (
            <section className="project-plan page-wrap">
              <div className="section-heading section-heading--split">
                <h2>Plano del proyecto.</h2>
                <p>El plano se muestra como referencia visual. Consulta la versión vigente con un asesor.</p>
              </div>
              <a className="project-plan__image" href={project.planImage} target="_blank" rel="noreferrer">
                <Image
                  src={project.planImage}
                  alt={"Plano de distribución de " + project.name}
                  width={1200}
                  height={1600}
                />
                <span>Abrir plano <Icon name="arrow-up-right" /></span>
              </a>
            </section>
          )}

          {project.models && (
            <section className="project-models page-wrap" id="modelos">
              <div className="section-heading section-heading--split">
                <h2>Modelos vinculados.</h2>
                <p>Los nombres se conservan según la información publicada para este proyecto.</p>
              </div>
              <div className="model-name-list">
                {project.models.map((model) => (
                  <span key={model}>{model}</span>
                ))}
              </div>
            </section>
          )}
        </>
      )}
      <ContactPrompt
        title={
          project.state
            ? "¿Quieres conocer otros proyectos?"
            : "¿Quieres saber más de " + project.name + "?"
        }
        description="El equipo puede ayudarte con la disponibilidad y la información comercial vigente."
      />
    </main>
  );
}
