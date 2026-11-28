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
        description="Conoce cómo protegemos tus datos personales y los canales para ejercer tus derechos."
      />
      <section className="legal-document page-wrap">
        <p>
          Consulta nuestra política de tratamiento de datos personales para
          conocer los fines de su uso, las medidas de protección y los canales
          de atención relacionados con tu información.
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
