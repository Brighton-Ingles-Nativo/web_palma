import Link from "next/link";
import { ContactPrompt } from "@/components/contact-prompt";
import { Icon } from "@/components/icon";
import { PageHeading } from "@/components/section-title";
import { whatsAppUrl } from "@/lib/data";

export const metadata = {
  title: "Club Palma",
  description: "Información del programa de referidos Club Palma.",
};

export default function ClubPalmaPage() {
  return (
    <main className="inner-page club-page">
      <PageHeading
        title="Club Palma: un programa para recomendar."
        description="Club Palma es el programa de referidos de Palma del Río. Sus requisitos, beneficios y vigencia se deben leer con condiciones claras."
      />

      <section className="club-intro page-wrap">
        <div className="club-intro__copy">
          <h2>Recomendar debe ser sencillo y transparente.</h2>
          <p>
            La web actual presenta requisitos, beneficios y renovación anual,
            pero contiene versiones distintas sobre la cantidad de referidos.
            Los beneficios publicados aparecen abajo como información por
            validar, no como una oferta vigente confirmada.
          </p>
          <a className="button button--orange" href={whatsAppUrl} target="_blank" rel="noreferrer">
            Consultar condiciones vigentes <Icon name="arrow-up-right" />
          </a>
        </div>
        <div className="club-conditions">
          <h3>La página explicará:</h3>
          <ul>
            <li><Icon name="check" /> Quién puede participar</li>
            <li><Icon name="check" /> Cómo registrar a un referido</li>
            <li><Icon name="check" /> Beneficios y sus condiciones</li>
            <li><Icon name="check" /> Vigencia y renovación</li>
          </ul>
          <p>Información completa en texto, accesible y sin depender de banners.</p>
        </div>
      </section>

      <section className="club-benefits page-wrap">
        <div className="section-heading section-heading--split">
          <h2>Beneficios publicados actualmente.</h2>
          <p>
            El sitio actual los comunica; sus condiciones, vigencia y mecánica
            requieren confirmación antes de publicarlos como oferta vigente.
          </p>
        </div>
        <div className="club-benefits__list">
          <article>
            <strong>S/ 500</strong>
            <div>
              <h3>Vale para supermercado</h3>
              <p>El material actual lo relaciona con la compra de un referido.</p>
            </div>
            <span>Condición por confirmar</span>
          </article>
          <article>
            <strong>Viajes</strong>
            <div>
              <h3>Sorteos para socios</h3>
              <p>La página menciona sorteos de viajes.</p>
            </div>
            <span>Vigencia por confirmar</span>
          </article>
          <article>
            <strong>Fiestas</strong>
            <div>
              <h3>Sorteo navideño</h3>
              <p>El material actual menciona electrodomésticos.</p>
            </div>
            <span>Vigencia por confirmar</span>
          </article>
          <article>
            <strong>5 %</strong>
            <div>
              <h3>Descuento en proyectos</h3>
              <p>El beneficio aparece vinculado a la membresía.</p>
            </div>
            <span>Condiciones por confirmar</span>
          </article>
        </div>
      </section>

      <section className="club-rules page-wrap">
        <div>
          <h2>Requisitos y pasos, en texto claro.</h2>
          <p>
            La página actual menciona ser mayor de edad, residir en Perú, referir
            personas interesadas y enviar sus datos por WhatsApp. La cantidad
            varía entre Inicio y Club Palma: una sección indica tres referidos y
            otra dos. La renovación anual también requiere validación.
          </p>
        </div>
        <a className="button button--violet" href={whatsAppUrl} target="_blank" rel="noreferrer">
          Consultar requisitos actuales <Icon name="arrow-up-right" />
        </a>
      </section>

      <section className="club-separation page-wrap">
        <div>
          <h2>Club Palma no es el club de amenidades de Illary.</h2>
          <p>
            El primero es un programa de referidos; el segundo reúne espacios
            recreativos propios del proyecto residencial de Moquegua.
          </p>
        </div>
        <Link className="text-link" href="/proyectos/illary">
          Conocer Illary <Icon name="arrow-right" />
        </Link>
      </section>
      <ContactPrompt title="¿Tienes dudas sobre Club Palma?" />
    </main>
  );
}
