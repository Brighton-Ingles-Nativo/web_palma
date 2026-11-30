import Image from "next/image";
import Link from "next/link";
import { advances } from "@/lib/data";
import { AdvanceGallery } from "@/components/advance-gallery";
import { ContactPrompt } from "@/components/contact-prompt";
import { Icon } from "@/components/icon";
import "./works.css";

export const metadata = {
  title: "Avances de obra",
  description: "Conoce las obras de Illary y Puerto Madero y el proyecto entregado Sierra Dorada. Fotografías de los trabajos de Palma del Río.",
};

const workProjects = [
  {
    slug: "illary", name: "Illary", location: "San Antonio, Moquegua",
    title: "La infraestructura de un nuevo comienzo.",
    description: "Preparar el terreno, abrir paso a las redes e instalar los servicios. Acompaña los trabajos que dan forma a nuestro residencial en Moquegua.",
    activities: ["Preparación del terreno", "Redes de agua y alcantarillado", "Instalación de tuberías y buzones"],
  },
  {
    slug: "puerto-madero", name: "Puerto Madero", location: "Punta de Bombón, Arequipa",
    title: "Nuestra ciudad balneario toma forma.",
    description: "Desde el ingreso hasta el Club House, cada espacio es parte de una propuesta para vivir la playa. Recorre las fotografías de los trabajos en Puerto Madero.",
    activities: ["Pórtico de ingreso", "Club House y cerco perimétrico", "Nivelación y vías interiores"],
  },
];

export default function AdvancesPage() {
  return (
    <main className="work-page">
      <section className="work-hero" aria-labelledby="work-title">
        <Image src="/images/avances/madero-portico.webp" alt="Vista del ingreso a Puerto Madero junto al mar de Punta de Bombón" fill preload sizes="100vw" />
        <div className="work-hero__shade" />
        <div className="work-hero__copy page-wrap">
          <h1 id="work-title">Lo que imaginas,<br />toma forma.</h1>
          <p>Conoce de cerca las obras de nuestros proyectos. Terreno, infraestructura y espacios para tu próximo comienzo.</p>
          <a className="button button--orange" href="#illary">Ver las obras <Icon name="arrow-right" /></a>
        </div>
      </section>
      <nav className="work-project-nav page-wrap" aria-label="Proyectos con avances de obra">
        <span>Avances de obra</span>
        <a href="#illary">Illary <Icon name="arrow-right" /></a>
        <a href="#puerto-madero">Puerto Madero <Icon name="arrow-right" /></a>
        <a href="#sierra-dorada">Sierra Dorada <Icon name="arrow-right" /></a>
      </nav>
      {workProjects.map((project) => (
        <section className="work-project page-wrap" id={project.slug} key={project.slug} aria-labelledby={project.slug + "-heading"}>
          <div className="work-project__intro">
            <p className="work-project__location"><Icon name="pin" />{project.location}</p>
            <h2 id={project.slug + "-heading"}>{project.name}</h2>
            <h3>{project.title}</h3>
            <p>{project.description}</p>
            <ul>{project.activities.map((activity) => <li key={activity}><Icon name="check" />{activity}</li>)}</ul>
            <Link className="text-link" href={"/proyectos/" + project.slug}>Conocer el proyecto <Icon name="arrow-right" /></Link>
          </div>
          <AdvanceGallery entries={advances.filter((advance) => advance.projectSlug === project.slug)} />
        </section>
      ))}
      <section className="work-delivered" id="sierra-dorada" aria-labelledby="sierra-heading">
        <div className="work-delivered__inner page-wrap">
          <div className="work-delivered__image">
            <Image src="/images/avances/sierra-dorada-entrega.webp" alt="Vista aérea del proyecto entregado Sierra Dorada en Arequipa" fill sizes="(max-width: 800px) 100vw, 55vw" />
          </div>
          <div className="work-delivered__copy">
            <span><Icon name="check" />Proyecto entregado</span>
            <h2 id="sierra-heading">Sierra Dorada.</h2>
            <p>Un proyecto que ya forma parte de nuestra historia en Arequipa. Conoce Sierra Dorada y descubre otros lugares donde empezar tu próximo capítulo con Palma del Río.</p>
            <Link className="text-link" href="/proyectos/sierra-dorada">Conocer Sierra Dorada <Icon name="arrow-right" /></Link>
          </div>
        </div>
      </section>
      <ContactPrompt title="Conoce el proyecto también en persona." description="Conversa con un asesor sobre las obras y coordina una visita al proyecto que te interesa." />
    </main>
  );
}
