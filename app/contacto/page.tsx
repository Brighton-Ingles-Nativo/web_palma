import Link from "next/link";
import { ContactForm } from "@/components/contact-form";
import { Icon } from "@/components/icon";
import { PageHeading } from "@/components/section-title";
import { contact, whatsAppUrl } from "@/lib/data";

export const metadata = {
  title: "Contacto",
  description: "Contacta con Palma del Río y encuentra sus sedes en Arequipa y Moquegua.",
};

export default async function ContactPage({
  searchParams,
}: {
  searchParams?: Promise<{ motivo?: string | string[] }>;
}) {
  const params: { motivo?: string | string[] } = searchParams
    ? await searchParams
    : {};
  const reasonValue = Array.isArray(params.motivo) ? params.motivo[0] : params.motivo;
  const defaultReason =
    reasonValue === "cotizacion"
      ? "Cotización de proyecto"
      : reasonValue === "club-palma"
        ? "Club Palma"
        : "";

  return (
    <main className="inner-page contact-page">
      <PageHeading
        title="Hablemos de lo que estás buscando."
        description="Elige el motivo de consulta o encuentra la sede más cercana."
      />

      <section className="contact-main page-wrap">
        <div className="contact-main__info">
          <div className="contact-channel">
            <span className="contact-channel__icon"><Icon name="phone" /></span>
            <div>
              <h2>Informes y cotizaciones</h2>
              <a href={"tel:" + contact.mainPhoneLink}>{contact.mainPhone}</a>
            </div>
          </div>
          <div className="contact-channel">
            <span className="contact-channel__icon"><Icon name="phone" /></span>
            <div>
              <h2>Atención al cliente</h2>
              <a href={"tel:" + contact.customerPhoneLink}>{contact.customerPhone}</a>
            </div>
          </div>
          <div className="contact-channel">
            <span className="contact-channel__icon"><Icon name="phone" /></span>
            <div>
              <h2>Cobranzas</h2>
              <a href={"tel:" + contact.collectionsPhoneLink}>{contact.collectionsPhone}</a>
            </div>
          </div>
          <a className="button button--violet contact-whatsapp" href={whatsAppUrl} target="_blank" rel="noreferrer">
            Escribir por WhatsApp <Icon name="arrow-up-right" />
          </a>
        </div>
        <ContactForm defaultReason={defaultReason} />
      </section>

      <section className="offices-section page-wrap">
        <div className="section-heading section-heading--split">
          <h2>Encuéntranos en el sur.</h2>
          <p>Abre el mapa para buscar cada dirección y confirma directamente el horario de atención.</p>
        </div>
        <div className="office-list">
          {contact.locations.map((location) => {
            const mapUrl =
              "https://www.google.com/maps/search/?api=1&query=" +
              encodeURIComponent(location.mapQuery);
            return (
              <article className="office-item" key={location.name}>
                <span className="office-item__icon"><Icon name="pin" /></span>
                <div>
                  <h3>{location.name}</h3>
                  <p>{location.address}</p>
                  <a href={mapUrl} target="_blank" rel="noreferrer">
                    Buscar en Google Maps <Icon name="arrow-up-right" />
                  </a>
                </div>
              </article>
            );
          })}
        </div>
      </section>
      <div className="contact-legal page-wrap">
        Para conocer cómo usamos la información que nos compartes, consulta la{" "}
        <Link href="/politica-privacidad">Política de privacidad</Link>.
      </div>
    </main>
  );
}
