import Image from "next/image";
import Link from "next/link";
import { ContactPrompt } from "@/components/contact-prompt";
import { Icon } from "@/components/icon";
import { PageHeading, SectionTitle } from "@/components/section-title";

export const metadata = {
  title: "Nosotros",
  description: "Conoce Palma del Río y sus proyectos inmobiliarios en el sur.",
};

export default function AboutPage() {
  return (
    <main className="inner-page">
      <PageHeading
        title="Un sur diverso. Proyectos para descubrirlo."
        description="Palma del Río desarrolla proyectos inmobiliarios en Arequipa y Moquegua. Esta página reúne su portafolio y la información que ayuda a conocer cada lugar."
      />

      <section className="about-lead page-wrap">
        <div className="about-lead__image">
          <Image
            src="/images/empresa/equipo-palma.jpg"
            alt="Personas reunidas en torno a una mesa durante una reunión de trabajo"
            fill
            sizes="(max-width: 800px) 100vw, 55vw"
          />
          <span>Equipo · fotografía publicada en el sitio actual</span>
        </div>
        <div className="about-lead__copy">
          <h2>Conocer un lugar es parte de elegirlo.</h2>
          <p>
            El portafolio de Palma del Río reúne proyectos de playa, ciudad y
            campo. La nueva web presenta cada alternativa con su ubicación,
            recursos y características en una ficha propia.
          </p>
          <Link className="text-link" href="/proyectos">
            Explorar proyectos <Icon name="arrow-right" />
          </Link>
        </div>
      </section>

      <section className="territory-types page-wrap">
        <SectionTitle
          title="Tres maneras de vivir el territorio."
          description="Cada categoría conduce a proyectos y ubicaciones concretas del sur."
        />
        <div className="territory-type-list">
          <article>
            <Icon name="waves" />
            <div>
              <h3>Playa</h3>
              <p>Proyectos en Punta de Bombón, Arequipa.</p>
            </div>
            <Link href="/proyectos" aria-label="Explorar proyectos de playa">
              <Icon name="arrow-up-right" />
            </Link>
          </article>
          <article>
            <Icon name="building" />
            <div>
              <h3>Ciudad</h3>
              <p>Residencial Illary, en San Antonio, Moquegua.</p>
            </div>
            <Link href="/proyectos/illary" aria-label="Explorar Illary">
              <Icon name="arrow-up-right" />
            </Link>
          </article>
          <article>
            <Icon name="field" />
            <div>
              <h3>Campo</h3>
              <p>Hacienda La Ensenada, en Mejía / Deán Valdivia.</p>
            </div>
            <Link href="/proyectos/hacienda-la-ensenada" aria-label="Explorar Hacienda La Ensenada">
              <Icon name="arrow-up-right" />
            </Link>
          </article>
        </div>
      </section>

      <section className="about-principles">
        <div className="page-wrap about-principles__inner">
          <SectionTitle
            title="Los valores que están en la base."
            description="La página actual publica cinco valores; los conservamos en una lectura breve y clara."
          />
          <ul>
            <li><Icon name="check" /> Trabajo en equipo</li>
            <li><Icon name="check" /> Profesionalismo</li>
            <li><Icon name="check" /> Confianza</li>
            <li><Icon name="check" /> Disciplina</li>
            <li><Icon name="check" /> Integridad</li>
          </ul>
        </div>
      </section>
      <ContactPrompt title="Conoce los proyectos de Palma del Río." />
    </main>
  );
}
