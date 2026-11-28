import Image from "next/image";
import Link from "next/link";
import { ContactPrompt } from "@/components/contact-prompt";
import { Icon } from "@/components/icon";
import "./about.css";

export const metadata = {
  title: "Nosotros",
  description: "Somos Palma del Río: desarrollo, inversión y gestión inmobiliaria en el sur del Perú, con el respaldo de PDR Holding.",
};

const values = [
  { name: "Trabajo en equipo", text: "Unimos distintas especialidades para acompañar cada proyecto con una mirada integral." },
  { name: "Profesionalismo", text: "Ponemos conocimiento, criterio y atención en cada decisión y en cada consulta." },
  { name: "Confianza", text: "Escuchamos tus planes y te orientamos con información clara para que puedas elegir." },
  { name: "Disciplina", text: "Trabajamos con orden y constancia en el desarrollo de nuestros proyectos." },
  { name: "Integridad", text: "Actuamos con respeto y responsabilidad en la relación con clientes y colaboradores." },
];

const groupCompanies = [
  { image: "/images/empresa/holding-1.webp", name: "PDR Holding" },
  { image: "/images/empresa/holding-2.webp", name: "Palma del Río Inmobiliaria" },
  { image: "/images/empresa/holding-3.webp", name: "Brighton Inglés Nativo" },
  { image: "/images/empresa/holding-4.webp", name: "Grecia 200, centro comercial y financiero" },
  { image: "/images/empresa/holding-5.webp", name: "Lubren Editorial" },
];

export default function AboutPage() {
  return (
    <main className="inner-page company-page">
      <section className="company-hero page-wrap" aria-labelledby="company-title">
        <div className="company-hero__copy">
          <h1 id="company-title">Tus planes merecen un buen lugar.</h1>
          <p>
            Somos Palma del Río. Desarrollamos proyectos inmobiliarios en el sur
            del Perú y te acompañamos a encontrar el espacio donde quieres
            construir tu próxima historia.
          </p>
          <Link className="button button--orange" href="/proyectos">
            Conoce nuestros proyectos <Icon name="arrow-right" />
          </Link>
        </div>
        <div className="company-hero__image">
          <Image
            src="/images/empresa/palma-equipo-original.webp"
            alt="Equipo de Palma del Río revisando planos de un proyecto"
            fill
            preload
            sizes="(max-width: 800px) 100vw, 55vw"
          />
        </div>
      </section>

      <section className="company-intro page-wrap" aria-labelledby="company-intro-title">
        <h2 id="company-intro-title">Desarrollamos lugares para vivir, disfrutar e invertir.</h2>
        <div>
          <p>
            Nos especializamos en desarrollo, inversión y gestión de propiedades.
            Integramos experiencia inmobiliaria, diseño y construcción para dar
            forma a proyectos con identidad propia.
          </p>
          <p>
            Desde la costa de Arequipa hasta la ciudad de Moquegua, acercamos
            alternativas de playa, ciudad, campo y comercio a quienes buscan un
            hogar, un lugar de descanso o un nuevo espacio para sus negocios.
          </p>
        </div>
      </section>

      <section className="company-purpose page-wrap" aria-label="Misión y visión de Palma del Río">
        <article>
          <h2>Nuestra misión</h2>
          <p>
            Desarrollar proyectos inmobiliarios integrales, con calidad y atención
            cercana, que ayuden a más personas a encontrar un lugar para sus planes.
          </p>
        </article>
        <article>
          <h2>Nuestra visión</h2>
          <p>
            Ser una inmobiliaria que aporte valor al país a través de mejores
            espacios para vivir, respondiendo a las necesidades de vivienda y a
            las nuevas formas de habitar.
          </p>
        </article>
      </section>

      <section className="company-values page-wrap" aria-labelledby="company-values-title">
        <div className="company-values__intro">
          <h2 id="company-values-title">Lo que nos mueve, todos los días.</h2>
          <p>Nuestros valores se viven en la forma de trabajar y de acompañarte.</p>
        </div>
        <ul>
          {values.map((value) => (
            <li key={value.name}>
              <Icon name="check" />
              <div><h3>{value.name}</h3><p>{value.text}</p></div>
            </li>
          ))}
        </ul>
      </section>

      <section className="company-story" aria-labelledby="company-story-title">
        <div className="company-story__inner page-wrap">
          <div className="company-story__image">
            <Image
              src="/images/empresa/rosa-sanchez.webp"
              alt="Rosa Sánchez junto a su acompañante durante una visita a Palma del Río"
              fill
              sizes="(max-width: 700px) 100vw, 35vw"
            />
          </div>
          <div className="company-story__copy">
            <h2 id="company-story-title">La confianza se construye contigo.</h2>
            <blockquote>
              <p>“Nos guiaron en cada etapa de la negociación con paciencia, dedicación y siempre dispuestos a responder nuestras dudas.”</p>
              <footer><strong>Rosa Sánchez</strong><span>Cliente de Palma del Río · Arequipa</span></footer>
            </blockquote>
          </div>
        </div>
      </section>

      <section className="company-group page-wrap" aria-labelledby="company-group-title">
        <div>
          <h2 id="company-group-title">Somos parte de PDR Holding.</h2>
          <p>Un grupo empresarial que conecta distintas experiencias y especialidades.</p>
        </div>
        <div className="company-group__logos">
          {groupCompanies.map((company) => (
            <div key={company.name}>
              <Image src={company.image} alt={company.name} width={280} height={92} sizes="(max-width: 700px) 40vw, 16vw" />
            </div>
          ))}
        </div>
      </section>
      <ContactPrompt
        title="Hagamos espacio para tus planes."
        description="Conoce nuestros proyectos y conversa con el equipo sobre el lugar que estás buscando."
      />
    </main>
  );
}
