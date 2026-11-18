import Image from "next/image";
import Link from "next/link";
import { advances } from "@/lib/data";
import { ContactPrompt } from "@/components/contact-prompt";
import { Icon } from "@/components/icon";
import { PageHeading } from "@/components/section-title";

export const metadata = {
  title: "Avances de obra",
  description: "Registros visuales de los proyectos de Palma del Río.",
};

export default function AdvancesPage() {
  return (
    <main className="inner-page">
      <PageHeading
        title="Registros visuales de los proyectos."
        description="El inventario local incluye material de Puerto Palmeras, pero faltan fechas y etapas confirmadas para presentarlo como una línea de avance."
      />
      <section className="timeline-section page-wrap">
        <div className="timeline-intro">
          <p>
            El material recibido incluye fotografías de Puerto Palmeras, pero no
            trae fechas ni etapas asociadas. No se asignan porcentajes ni estados
            de avance sin ese dato.
          </p>
          <Link className="text-link" href="/proyectos/puerto-palmeras">
            Ver Puerto Palmeras <Icon name="arrow-right" />
          </Link>
        </div>
        <div className="timeline-list">
          {advances.map((advance) => (
            <article className="timeline-entry" key={advance.image}>
              <div className="timeline-entry__date">
                <Icon name="calendar" />
                <span>{advance.date ?? "Fecha por confirmar"}</span>
              </div>
              <div className="timeline-entry__image">
                <Image
                  src={advance.image}
                  alt={advance.imageAlt}
                  fill
                  sizes="(max-width: 760px) 100vw, 52vw"
                />
                <span>Fotografía de proyecto</span>
              </div>
              <div className="timeline-entry__body">
                <span>{advance.project}</span>
                <h2>{advance.title}</h2>
                <p>{advance.description}</p>
                <Link href="/proyectos/puerto-palmeras" className="text-link">
                  Ver proyecto <Icon name="arrow-right" />
                </Link>
              </div>
            </article>
          ))}
        </div>
      </section>
      <ContactPrompt
        title="¿Buscas información de un proyecto?"
        description="Escríbenos para consultar la etapa y los registros más recientes disponibles."
      />
    </main>
  );
}
