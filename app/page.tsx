import Image from "next/image";
import Link from "next/link";
import { activeProjects, advances } from "@/lib/data";
import { ContactPrompt } from "@/components/contact-prompt";
import { Icon } from "@/components/icon";
import { ProjectCard } from "@/components/project-card";
import { ProjectExplorer } from "@/components/project-explorer";
import { SectionTitle } from "@/components/section-title";

export default function Home() {
  const featuredProjects = ["puerto-madero", "hacienda-la-ensenada", "illary"]
    .map((slug) => activeProjects.find((project) => project.slug === slug))
    .filter((project) => project !== undefined);
  const featuredAdvances = ["madero-portico.webp", "illary-tuberias.webp"]
    .map((image) => advances.find((advance) => advance.image.endsWith(image)))
    .filter((advance) => advance !== undefined);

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
              Lotes de playa, ciudad, campo y comerciales para vivir o invertir en
              Arequipa y Moquegua.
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
            title="Un lugar para cada plan de vida."
            description="Tu casa cerca del mar, un nuevo comienzo en la ciudad o una escapada al campo. Descubre los proyectos de Palma del Río."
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
        heading="¿Dónde empieza tu próximo capítulo?"
        description="Encuentra tu lote en Arequipa o Moquegua. Playa, ciudad, campo y espacios comerciales para hacer realidad tus planes."
      />

      <section className="advances-section">
        <div className="page-wrap">
          <div className="section-heading section-heading--split">
            <h2>Tus planes toman forma.</h2>
            <p>
              Acompaña las obras de Illary y Puerto Madero: accesos, redes de
              servicios y espacios de encuentro para una nueva forma de vivir.
            </p>
          </div>
          <div className="advance-strip">
            {featuredAdvances.map((advance) => (
              <Link className="advance-card" key={advance.image} href={"/avances-de-obra#" + advance.projectSlug}>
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
                  <span>{advance.activity}</span>
                </div>
                <h3>{advance.title}</h3>
              </Link>
            ))}
            <Link className="advance-card advance-card--more" href="/avances-de-obra">
              <span>Recorre los avances de obra</span>
              <Icon name="arrow-up-right" />
            </Link>
          </div>
        </div>
      </section>

      <section className="quality-section">
        <div className="quality-section__inner page-wrap">
          <SectionTitle
            title="Comprometidos con hacer las cosas bien."
            description="La calidad guía nuestro trabajo y la relación con nuestros clientes. Conoce los compromisos de nuestro sistema de gestión."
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
            title="El primer paso empieza contigo."
            description="Te acompañamos a encontrar un proyecto que conecte con tu forma de vivir, tus planes y el lugar que imaginas."
          />
          <Link className="text-link" href="/proyectos">
            Ir al catálogo completo <Icon name="arrow-right" />
          </Link>
        </div>
        <div className="knowledge-steps">
          <Link className="knowledge-step" href="/proyectos">
            <span className="knowledge-step__icon"><Icon name="compass" /></span>
            <div>
              <h3>Elige tu entorno</h3>
              <p>El mar de Punta de Bombón, el campo de Mejía o la ciudad de Moquegua.</p>
            </div>
            <Icon name="arrow-up-right" />
          </Link>
          <Link className="knowledge-step" href="/proyectos">
            <span className="knowledge-step__icon"><Icon name="document" /></span>
            <div>
              <h3>Conoce tu próximo lote</h3>
              <p>Revisa su ubicación, distribución y espacios. Resuelve tus dudas con un asesor.</p>
            </div>
            <Icon name="arrow-up-right" />
          </Link>
          <Link className="knowledge-step" href="/proyectos">
            <span className="knowledge-step__icon"><Icon name="building" /></span>
            <div>
              <h3>Imagina tu casa</h3>
              <p>Descubre modelos pensados para disfrutar la playa, el campo y la vida en ciudad.</p>
            </div>
            <Icon name="arrow-up-right" />
          </Link>
        </div>
      </section>

      <section className="models-section">
        <div className="models-section__inner page-wrap">
          <div className="models-section__copy">
            <SectionTitle
              title="Dale forma a tu manera de vivir."
              description="Espacios para reunirte, descansar y disfrutar. Inspírate con los modelos de vivienda de nuestros proyectos."
            />
            <div className="model-projects">
              <Link href="/proyectos/puerto-madero">
                <span>Proyectos de playa</span>
                <strong>Waikiki · Tulum · Tayrona</strong>
                <Icon name="arrow-up-right" />
              </Link>
              <Link href="/proyectos/illary">
                <span>Residencial Illary</span>
                <strong>Killary · Mayu · Suyai y más</strong>
                <Icon name="arrow-up-right" />
              </Link>
              <Link href="/proyectos/hacienda-la-ensenada">
                <span>Hacienda La Ensenada</span>
                <strong>Hyggie · Fika · Lagom</strong>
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
          title="Más momentos para compartir."
          description="Recomienda con Club Palma o descubre los espacios de encuentro de Illary. Dos formas de acercarte a la comunidad de Palma del Río."
        />
        <div className="programs-grid">
          <article className="program-panel program-panel--referrals">
            <h3>Club Palma</h3>
            <p>
              Comparte tu recomendación y accede a premios, sorteos y beneficios
              por ser parte de nuestro programa de referidos.
            </p>
            <Link className="text-link" href="/club-palma">
              Conocer Club Palma <Icon name="arrow-right" />
            </Link>
          </article>
          <article className="program-panel program-panel--illary">
            <h3>Club de amenidades de Illary</h3>
            <p>
              Green Valley reúne piscina tipo playa, parrillas, gimnasio y
              espacios para disfrutar en familia en nuestro residencial de Moquegua.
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
