import Image from "next/image";
import Link from "next/link";
import { Suspense } from "react";
import { ContactForm } from "@/components/contact-form";
import { Icon } from "@/components/icon";
import { PageHeading } from "@/components/section-title";
import { contact, projects, whatsAppUrl } from "@/lib/data";
import "./contact.css";

export const metadata = {
  title: "Contacto",
  description: "Cotiza tu lote, agenda una visita o comunícate con nuestras oficinas en Arequipa, Punta de Bombón y Moquegua.",
};

type ContactPageProps = {
  searchParams?: Promise<{ motivo?: string | string[]; proyecto?: string | string[] }>;
};

async function InquiryForm({ searchParams }: ContactPageProps) {
  const params: { motivo?: string | string[]; proyecto?: string | string[] } = searchParams
    ? await searchParams
    : {};
  const reasonValue = Array.isArray(params.motivo) ? params.motivo[0] : params.motivo;
  const projectValue = Array.isArray(params.proyecto) ? params.proyecto[0] : params.proyecto;
  const project = projects.find((item) => item.slug === projectValue && !item.state);
  const defaultMessage = project
    ? "Me interesa " + project.name + ". Quisiera conocer los lotes disponibles, las opciones de compra y coordinar una visita."
    : "";
  const defaultReason =
    reasonValue === "cotizacion"
      ? "Cotización de proyecto"
      : reasonValue === "club-palma"
        ? "Club Palma"
        : "";

  return <ContactForm key={project?.slug ?? defaultReason} defaultReason={defaultReason} defaultMessage={defaultMessage} />;
}

export default function ContactPage({ searchParams }: ContactPageProps) {
  return (
    <main className="inner-page contact-page contact-refresh">
      <PageHeading
        title="Hablemos de tus próximos planes."
        description="Cotiza un lote, agenda una visita o resuelve tus consultas. Nuestro equipo está para acompañarte."
      />

      <section className="contact-main page-wrap" aria-label="Canales de atención y consulta">
        <div className="contact-main__info">
          <div className="contact-channel">
            <span className="contact-channel__icon"><Icon name="phone" /></span>
            <div>
              <h2>Informes y cotizaciones</h2>
              <p>Proyectos, disponibilidad y visitas.</p>
              <a href={"tel:" + contact.mainPhoneLink}>{contact.mainPhone}</a>
            </div>
          </div>
          <div className="contact-channel">
            <span className="contact-channel__icon"><Icon name="phone" /></span>
            <div>
              <h2>Atención al cliente</h2>
              <p>Orientación y acompañamiento después de tu compra.</p>
              <a href={"tel:" + contact.customerPhoneLink}>{contact.customerPhone}</a>
            </div>
          </div>
          <div className="contact-channel">
            <span className="contact-channel__icon"><Icon name="phone" /></span>
            <div>
              <h2>Cobranzas</h2>
              <p>Consultas sobre cuotas y pagos.</p>
              <a href={"tel:" + contact.collectionsPhoneLink}>{contact.collectionsPhone}</a>
            </div>
          </div>
          <div className="contact-channel contact-channel--email">
            <span className="contact-channel__icon"><Icon name="mail" /></span>
            <div>
              <h2>Escríbenos</h2>
              <a href={"mailto:" + contact.email}>{contact.email}</a>
            </div>
          </div>
          <a className="button button--violet contact-whatsapp" href={whatsAppUrl} target="_blank" rel="noreferrer">
            Conversar por WhatsApp <Icon name="arrow-up-right" />
          </a>
        </div>
        <Suspense fallback={<div className="contact-form contact-form--loading" aria-busy="true"><div className="form-intro"><h2>Cuéntanos qué necesitas.</h2><p>Preparando tu consulta…</p></div></div>}>
          <InquiryForm searchParams={searchParams} />
        </Suspense>
      </section>

      <section className="contact-offices page-wrap" aria-labelledby="offices-title">
        <div className="contact-offices__intro">
          <h2 id="offices-title">Estamos cerca de ti.</h2>
          <p>
            Te esperamos en Arequipa, Punta de Bombón y Moquegua. Coordina tu
            visita con nuestra central de informes: <a href={"tel:" + contact.mainPhoneLink}>{contact.mainPhone}</a>.
          </p>
        </div>
        <div className="contact-offices__grid">
          {contact.locations.map((location) => {
            const mapUrl =
              "https://www.google.com/maps/search/?api=1&query=" +
              encodeURIComponent(location.mapQuery);
            const visitUrl = whatsAppUrl + "?text=" + encodeURIComponent("Hola, quiero coordinar una visita a la oficina de " + location.name + ".");
            return (
              <article className="contact-office" key={location.name}>
                <div className="contact-office__image">
                  <Image src={location.image} alt={location.imageAlt} fill sizes="(max-width: 760px) 100vw, 33vw" />
                </div>
                <div className="contact-office__body">
                  <h3>{location.name}</h3>
                  <address><Icon name="pin" />{location.address}</address>
                  <p>{location.description}</p>
                  <div className="contact-office__actions">
                    <a className="text-link" href={mapUrl} target="_blank" rel="noreferrer">
                      Cómo llegar <Icon name="arrow-up-right" />
                    </a>
                    <a href={visitUrl} target="_blank" rel="noreferrer">Coordinar visita</a>
                  </div>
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
