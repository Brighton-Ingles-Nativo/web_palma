import { PageHeading } from "@/components/section-title";
import { Icon } from "@/components/icon";

export const metadata = {
  title: "Política de privacidad",
  description: "Consulta la política de privacidad vigente de Palma del Río.",
};

export default function PrivacyPage() {
  return (
    <main className="inner-page legal-page">
      <PageHeading
        title="Política de privacidad."
        description="La política vigente debe conservar su texto legal aprobado durante la migración al nuevo sitio."
      />
      <section className="legal-document page-wrap">
        <p>
          El inventario recibido confirma que existe una política de privacidad
          en el sitio actual, pero no contiene su texto completo. Para evitar
          sustituirla por contenido incompleto, consulta la versión vigente
          mientras se incorpora su copia aprobada.
        </p>
        <a
          className="button button--violet"
          href="https://palmadelrioinmobiliaria.com/politica-privacidad/"
          target="_blank"
          rel="noreferrer"
        >
          Abrir política vigente <Icon name="arrow-up-right" />
        </a>
      </section>
    </main>
  );
}
