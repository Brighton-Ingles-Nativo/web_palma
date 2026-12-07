import Image from "next/image";
import Link from "next/link";
import { contact } from "@/lib/data";
import { Icon } from "@/components/icon";

export function SiteFooter() {
  return (
    <>
      <footer className="site-footer">
        <div className="site-footer__main page-wrap">
          <div className="site-footer__brand">
            <Link href="/" aria-label="Palma del Río, inicio">
              <Image
                src="/images/marca/palma-del-rio-logo-light.png"
                alt="Palma del Río Inmobiliaria"
                width={226}
                height={53}
              />
            </Link>
            <p>Proyectos inmobiliarios en el sur del Perú.</p>
          </div>

          <div className="site-footer__column">
            <h2>Explora</h2>
            <Link href="/proyectos">Proyectos</Link>
            <Link href="/avances-de-obra">Avances de obra</Link>
            <Link href="/nosotros">Nosotros</Link>
            <Link href="/club-palma">Club Palma</Link>
          </div>

          <div className="site-footer__column">
            <h2>Atención</h2>
            <a href={"tel:" + contact.mainPhoneLink}>
              <Icon name="phone" /> {contact.mainPhone}
            </a>
            <a href={"mailto:" + contact.email}>
              <Icon name="mail" /> {contact.email}
            </a>
            <Link href="/contacto">Ver sedes y canales</Link>
          </div>
          <div className="site-footer__column site-footer__column--quality">
            <h2>Calidad</h2>
            <a
              href="https://palmadelrioinmobiliaria.com/wp-content/uploads/2025/10/PDR-OB-GG-01-Objetivos-de-SGC-para-la-web1.pdf"
              target="_blank"
              rel="noreferrer"
            >
              Objetivos del sistema de gestión
            </a>
            <a
              href="https://palmadelrioinmobiliaria.com/wp-content/uploads/2025/10/PDR-PO-GG-01-Politica-de-calidad-PDR-v11.pdf"
              target="_blank"
              rel="noreferrer"
            >
              Política de calidad
            </a>
          </div>
        </div>

        <div className="site-footer__bottom page-wrap">
          <span>Palma del Río Inmobiliaria</span>
          <div>
            <Link href="/politica-privacidad">Política de privacidad</Link>
            <Link href="/libro-de-reclamaciones">Libro de reclamaciones</Link>
          </div>
        </div>
      </footer>

      {/* <div className="site-footer-marquee" aria-hidden="true">
        <div className="site-footer-marquee__track">
          {[0, 1].map((group) => (
            <div className="site-footer-marquee__group" key={group}>
              {[0, 1].map((item) => (
                <span className="site-footer-marquee__word" key={item}>
                  PALMA DEL RIO
                </span>
              ))}
            </div>
          ))}
        </div>
      </div> */}
    </>
  );
}
