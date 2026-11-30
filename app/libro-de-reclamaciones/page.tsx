import { PageHeading } from "@/components/section-title";
import { Icon } from "@/components/icon";

export const metadata = {
  title: "Libro de reclamaciones",
  description: "Accede al libro de reclamaciones vigente de Palma del Río.",
};

export default function ComplaintsPage() {
  return (
    <main className="inner-page legal-page">
      <PageHeading
        title="Libro de reclamaciones."
        description="Tu experiencia nos importa. Registra aquí una queja o un reclamo sobre nuestros productos y servicios."
      />
      <section className="legal-document page-wrap">
        <p>
          Accede al formulario de nuestro Libro de Reclamaciones y comparte los
          datos de tu caso. La información que nos brindes nos ayudará a atender
          tu solicitud por el canal correspondiente.
        </p>
        <a
          className="button button--violet"
          href="https://palmadelrioinmobiliaria.com/libro-de-reclamaciones/"
          target="_blank"
          rel="noreferrer"
        >
          Abrir libro de reclamaciones <Icon name="arrow-up-right" />
        </a>
      </section>
    </main>
  );
}
