import Image from "next/image";
import Link from "next/link";
import { Icon } from "@/components/icon";
import { whatsAppUrl } from "@/lib/data";
import "./club.css";

export const metadata = {
  title: "Club Palma | Recomienda y disfruta más",
  description:
    "Únete gratis a Club Palma. Recomienda los proyectos de Palma del Río y accede a recompensas, sorteos y descuentos para socios.",
};

const registrationUrl =
  "https://docs.google.com/forms/d/e/1FAIpQLSc_nDKiW6TPJLsmnpppNkyHRdMH4yElebHS6f08zCml45nPlQ/viewform?usp=header";
const referralUrl = whatsAppUrl + "?text=" + encodeURIComponent("Hola, quiero participar en Club Palma y registrar a mis referidos.");
const steps = [
  { title: "Conecta con tus amigos", description: "Piensa en dos amigos o conocidos que estén buscando un lote o quieran invertir en un proyecto inmobiliario." },
  { title: "Regístrate en el club", description: "Completa el formulario de inscripción o escríbenos por WhatsApp. Nuestro equipo te orientará para registrar a tus referidos." },
  { title: "Comparte los beneficios", description: "Acompaña a tus referidos a conocer nuestros proyectos y accede a las recompensas y campañas del club según sus condiciones." },
];

export default function ClubPalmaPage() {
  return (
    <main className="inner-page club-experience">
      <section className="club-feature" aria-labelledby="club-title">
        <div className="club-feature__inner page-wrap">
          <div className="club-feature__copy">
            <h1 id="club-title">Recomienda y<br />disfruta más.</h1>
            <p>En Club Palma, compartir una buena oportunidad tiene recompensa. Únete gratis y descubre todo lo que puedes disfrutar.</p>
            <div className="club-feature__actions">
              <a className="button club-feature__join" href={registrationUrl} target="_blank" rel="noreferrer">Quiero ser parte <Icon name="arrow-up-right" /></a>
              <a className="club-feature__explore" href="#beneficios">Conocer beneficios <Icon name="arrow-right" /></a>
            </div>
            <div className="club-feature__membership"><Icon name="check" /> Club Palma · Membresía gratuita</div>
          </div>
          <figure className="club-feature__visual">
            <Image src="/images/club-palma/beneficio-supermercado.webp" alt="Imagen promocional de Club Palma con una mujer que sostiene billetes en un centro comercial" fill preload sizes="(max-width: 760px) 100vw, 46vw" />
            <figcaption className="club-feature__reward"><span>Un vale de supermercado de</span><strong>S/ 500</strong><span>por la compra de tu referido*</span></figcaption>
          </figure>
        </div>
      </section>

      <section className="club-rewards page-wrap" id="beneficios" aria-labelledby="club-benefits-title">
        <div className="club-rewards__intro">
          <h2 id="club-benefits-title">Buenas recomendaciones.<br />Grandes motivos para celebrar.</h2>
          <p>Un programa que reconoce a quienes nos recomiendan. Descubre los beneficios de pertenecer a Club Palma.</p>
        </div>
        <div className="club-rewards__grid">
          <article className="club-reward club-reward--voucher">
            <div><span className="club-reward__amount">S/ 500</span><h3>Un vale para ti.</h3><p>Si uno de tus referidos compra con Palma del Río, puedes recibir un vale para los principales supermercados de tu ciudad.*</p></div>
            <a className="text-link" href={referralUrl} target="_blank" rel="noreferrer">Registrar un referido <Icon name="arrow-up-right" /></a>
          </article>
          <article className="club-reward club-reward--travel">
            <div className="club-reward__travel-art" aria-hidden="true"><Image src="/images/club-palma/regalos-club-palma.webp" alt="" fill sizes="(max-width: 760px) 100vw, 44vw" /></div>
            <div className="club-reward__travel-copy"><Icon name="compass" /><h3>Tu próximo viaje<br />podría empezar aquí.</h3><p>Participa en los sorteos de viajes que el club organiza para sus socios.*</p></div>
          </article>
          <article className="club-reward club-reward--discount">
            <span className="club-reward__amount">5<span>%</span></span>
            <div><h3>Más razones para dar el siguiente paso.</h3><p>Accede al descuento para socios en los proyectos participantes de Palma del Río.*</p></div>
          </article>
          <article className="club-reward club-reward--holiday">
            <div><h3>Una Navidad<br />con más sorpresas.</h3><p>Forma parte del sorteo navideño de electrodomésticos y celebra con Club Palma.*</p></div>
            <a className="text-link" href={referralUrl} target="_blank" rel="noreferrer">Consultar campañas <Icon name="arrow-up-right" /></a>
          </article>
        </div>
        <p className="club-rewards__terms">*Los beneficios están sujetos a las condiciones de cada campaña, la validación de la compra del referido y la vigencia de la membresía. Consulta con el equipo del club los proyectos participantes, fechas y mecánica de los sorteos antes de inscribirte. Imágenes referenciales.</p>
      </section>

      <section className="club-journey" aria-labelledby="club-steps-title">
        <div className="page-wrap club-journey__inner">
          <div className="club-journey__heading">
            <h2 id="club-steps-title">Empieza por alguien<br />que conoces.</h2>
            <p>Para participar, debes ser mayor de edad, residir en Perú y recomendar al menos a dos personas interesadas en invertir.</p>
            <a className="text-link" href={registrationUrl} target="_blank" rel="noreferrer">Completar mi inscripción <Icon name="arrow-up-right" /></a>
          </div>
          <ol className="club-journey__steps">{steps.map((step) => <li key={step.title}><h3>{step.title}</h3><p>{step.description}</p></li>)}</ol>
        </div>
      </section>

      <section className="club-questions page-wrap" aria-labelledby="club-faq-title">
        <h2 id="club-faq-title">Antes de unirte.</h2>
        <div className="club-questions__list">
          <details><summary>¿La membresía tiene algún costo?<Icon name="arrow-right" /></summary><p>La inscripción a Club Palma es gratuita. Regístrate y comparte los datos de tus referidos con nuestro equipo para iniciar tu participación.</p></details>
          <details><summary>¿Cómo registro a mis referidos?<Icon name="arrow-right" /></summary><p>Escríbenos al WhatsApp 980 918 018. El equipo te ayudará con tu registro y te explicará cómo presentar a las personas interesadas en nuestros proyectos.</p></details>
          <details><summary>¿Cómo renuevo mi membresía?<Icon name="arrow-right" /></summary><p>La membresía se renueva cada año al incorporar a dos amigos o conocidos interesados en invertir. Coordina la actualización de tus referidos con el equipo del club.</p></details>
          <details><summary>¿Club Palma incluye acceso al club de Illary?<Icon name="arrow-right" /></summary><p>Club Palma es nuestro programa de referidos. Las amenidades de Illary pertenecen al proyecto residencial y tienen sus propias condiciones de acceso. <Link href="/proyectos/illary">Conoce las amenidades de Illary.</Link></p></details>
        </div>
      </section>

      <section className="club-invitation"><div className="club-invitation__inner page-wrap"><h2>Las buenas oportunidades<br />se comparten.</h2><a className="button button--orange" href={registrationUrl} target="_blank" rel="noreferrer">Unirme a Club Palma <Icon name="arrow-up-right" /></a></div></section>
    </main>
  );
}
