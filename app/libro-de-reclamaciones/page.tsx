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
        description="El formulario y su aviso legal deben conservar el flujo oficial vigente."
      />
      <section className="legal-document page-wrap">
        <p>
          El inventario describe el formulario actual, pero no contiene todo su
          texto legal ni los campos completos. Mientras se integra la versión
          revisada, puedes abrir el formulario vigente en el sitio actual.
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
