import Image from "next/image";
import Link from "next/link";
import { activeProjects, advances } from "@/lib/data";
import { ContactPrompt } from "@/components/contact-prompt";
import { Icon } from "@/components/icon";
import { ProjectCard } from "@/components/project-card";
import { ProjectExplorer } from "@/components/project-explorer";
import { SectionTitle } from "@/components/section-title";

export default function Home() {
  const featuredProjects = ["puerto-madero", "puerto-palmeras", "illary"]
    .map((slug) => activeProjects.find((project) => project.slug === slug))
    .filter((project) => project !== undefined);

  return (
    <main>
      <section className="home-hero" aria-labelledby="home-title">
        <Image
          className="home-hero__image"
          src="/images/proyectos/modelo-vivienda-playa.png"
          alt="Render referencial de una vivienda de playa con terraza y piscina"
          fill
          priority
          sizes="100vw"
        />
        <div className="home-hero__veil" />
        <div className="home-hero__content page-wrap">
          <div className="home-hero__copy">
            <span className="home-hero__location">
              <Icon name="pin" /> Arequipa · Moquegua
            </span>
            <h1 id="home-title">
              El sur tiene
              <br />
              un lugar para ti.
            </h1>
            <p>
              Proyectos de playa, ciudad y campo para explorar con calma y elegir con
              información.
            </p>
            <div className="home-hero__actions">
              <Link className="button button--orange" href="/proyectos">
                Ver proyectos <Icon name="arrow-right" />
              </Link>
              <Link className="hero-secondary-link" href="/contacto">
                Hablar con un asesor
              </Link>
            </div>
          </div>
          <div className="home-hero__photo-credit">Modelo de playa · render referencial</div>
        </div>
        <a className="home-hero__scroll" href="#proyectos" aria-label="Bajar a proyectos">
          <span>Explorar</span>
          <span className="home-hero__scroll-line" />
        </a>
      </section>

      <section className="featured-projects page-wrap">
        <div className="featured-projects__heading">
          <SectionTitle
            id="featured-projects-title"
            title="Proyectos para empezar a explorar."
            description="Playa, ciudad y campo en Arequipa y Moquegua. Revisa primero estas opciones y compara el catálogo completo."
          />
          <Link className="text-link" href="/proyectos">
            Ver todos los proyectos <Icon name="arrow-right" />
          </Link>
        </div>
        <div className="featured-projects__grid" id="proyectos">
          {featuredProjects.map((project) => (
            <ProjectCard key={project.slug} project={project} />
          ))}
        </div>
      </section>

      <ProjectExplorer
        projects={activeProjects}
        heading="Encuentra un proyecto por zona y tipo."
        description="Los proyectos siguen visibles sin filtros. Usa el diagrama y las categorías para acotar la búsqueda."
      />

      <section className="advances-section">
        <div className="page-wrap">
          <div className="section-heading section-heading--split">
            <h2>Un registro del proyecto.</h2>
            <p>
              El material disponible no incluye fecha ni etapa confirmadas. Se
              muestran solo los registros que pueden atribuirse a un proyecto.
            </p>
          </div>
          <div className="advance-strip">
            {advances.map((advance) => (
              <article className="advance-card" key={advance.image}>
                <div className="advance-card__image">
                  <Image
                    src={advance.image}
                    alt={advance.imageAlt}
                    fill
                    sizes="(max-width: 700px) 100vw, 50vw"
                  />
                </div>
                <div className="advance-card__meta">
                  <span>{advance.project}</span>
                  <span>{advance.date ?? "Fecha por confirmar"}</span>
                </div>
                <h3>{advance.title}</h3>
              </article>
            ))}
            <Link className="advance-card advance-card--more" href="/avances-de-obra">
              <span>Consulta los registros disponibles</span>
              <Icon name="arrow-up-right" />
            </Link>
          </div>
        </div>
      </section>

      <section className="quality-section">
        <div className="quality-section__inner page-wrap">
          <SectionTitle
            title="Calidad que puedes consultar."
            description="La documentación corporativa disponible se abre directamente para que revises su contenido completo."
          />
          <div className="quality-section__links">
            <a
              href="https://palmadelrioinmobiliaria.com/wp-content/uploads/2025/10/PDR-OB-GG-01-Objetivos-de-SGC-para-la-web1.pdf"
              target="_blank"
              rel="noreferrer"
            >
              <span>Objetivos del sistema de gestión</span>
              <Icon name="arrow-up-right" />
            </a>
            <a
              href="https://palmadelrioinmobiliaria.com/wp-content/uploads/2025/10/PDR-PO-GG-01-Politica-de-calidad-PDR-v11.pdf"
              target="_blank"
              rel="noreferrer"
            >
              <span>Política de calidad</span>
              <Icon name="arrow-up-right" />
            </a>
          </div>
        </div>
      </section>

      <section className="project-knowledge page-wrap">
        <div className="project-knowledge__intro">
          <SectionTitle
            title="Explora cada proyecto desde lo concreto."
            description="La ubicación, los planos y los modelos aparecen junto al proyecto al que pertenecen."
          />
          <Link className="text-link" href="/proyectos">
            Ir al catálogo completo <Icon name="arrow-right" />
          </Link>
        </div>
        <div className="knowledge-steps">
          <Link className="knowledge-step" href="/proyectos">
            <span className="knowledge-step__icon"><Icon name="compass" /></span>
            <div>
              <h3>Empieza por la zona</h3>
              <p>Arequipa y Moquegua, con el lugar de cada proyecto indicado.</p>
            </div>
            <Icon name="arrow-up-right" />
          </Link>
          <Link className="knowledge-step" href="/proyectos">
            <span className="knowledge-step__icon"><Icon name="document" /></span>
            <div>
              <h3>Revisa sus recursos</h3>
              <p>Planos y documentos agrupados dentro de la ficha correspondiente.</p>
            </div>
            <Icon name="arrow-up-right" />
          </Link>
          <Link className="knowledge-step" href="/proyectos">
            <span className="knowledge-step__icon"><Icon name="building" /></span>
            <div>
              <h3>Conoce los modelos</h3>
              <p>Viviendas vinculadas a los proyectos donde están disponibles.</p>
            </div>
            <Icon name="arrow-up-right" />
          </Link>
        </div>
      </section>

      <section className="models-section">
        <div className="models-section__inner page-wrap">
          <div className="models-section__copy">
            <SectionTitle
              title="Imagina cómo puede sentirse."
              description="Los modelos de vivienda acompañan a cada proyecto; los renders se identifican como imágenes referenciales."
            />
            <div className="model-projects">
              <Link href="/proyectos/puerto-madero">
                <span>Proyectos de playa</span>
                <strong>Waikiki · Tulum · Tayrona</strong>
                <Icon name="arrow-up-right" />
              </Link>
              <Link href="/proyectos/illary">
                <span>Residencial Illary</span>
                <strong>Explora sus modelos de vivienda</strong>
                <Icon name="arrow-up-right" />
              </Link>
            </div>
          </div>
          <figure className="models-section__visual">
            <Image
              src="/images/proyectos/modelo-vivienda-playa-alt.png"
              alt="Render referencial de una vivienda de playa contemporánea, con terraza y piscina"
              fill
              sizes="(max-width: 800px) 100vw, 48vw"
            />
            <figcaption>Render de vivienda · imagen referencial</figcaption>
          </figure>
        </div>
      </section>

      <section className="programs-section page-wrap">
        <SectionTitle
          title="Dos programas, con propósitos distintos."
          description="Club Palma y el club de amenidades de Illary no son lo mismo. Cada uno tiene su espacio y sus condiciones."
        />
        <div className="programs-grid">
          <article className="program-panel program-panel--referrals">
            <h3>Club Palma</h3>
            <p>
              Programa de referidos. Consulta sus requisitos, beneficios y
              condiciones vigentes.
            </p>
            <Link className="text-link" href="/club-palma">
              Conocer Club Palma <Icon name="arrow-right" />
            </Link>
          </article>
          <article className="program-panel program-panel--illary">
            <h3>Club de amenidades de Illary</h3>
            <p>
              Un conjunto de espacios recreativos que forma parte de la propuesta
              del proyecto.
            </p>
            <Link className="text-link" href="/proyectos/illary">
              Ver Illary <Icon name="arrow-right" />
            </Link>
          </article>
        </div>
      </section>

      <ContactPrompt />
    </main>
  );
}
