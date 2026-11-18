import Link from "next/link";
import { Icon } from "@/components/icon";
import { whatsAppUrl } from "@/lib/data";

export function ContactPrompt({
  title = "Hablemos de tu próximo proyecto.",
  description = "Cuéntanos qué estás buscando y te ayudaremos a encontrar la información adecuada.",
}: {
  title?: string;
  description?: string;
}) {
  return (
    <section className="contact-prompt">
      <div className="contact-prompt__route" aria-hidden="true">
        <svg viewBox="0 0 650 120">
          <path d="M4 94c78-48 126-61 194-30 53 25 94 31 148-8 54-39 96-44 148-19 45 22 89 24 152-28" />
          <circle cx="4" cy="94" r="5" />
          <circle cx="646" cy="9" r="5" />
        </svg>
      </div>
      <div className="contact-prompt__inner page-wrap">
        <div>
          <h2>{title}</h2>
          <p>{description}</p>
        </div>
        <div className="contact-prompt__actions">
          <Link className="button button--orange" href="/contacto?motivo=cotizacion">
            Solicitar información <Icon name="arrow-up-right" />
          </Link>
          <a
            className="contact-prompt__whatsapp"
            href={whatsAppUrl}
            target="_blank"
            rel="noreferrer"
          >
            Escríbenos por WhatsApp <Icon name="arrow-up-right" />
          </a>
        </div>
      </div>
    </section>
  );
}
