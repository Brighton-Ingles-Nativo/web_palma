"use client";

import Image from "next/image";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { useState } from "react";
import { Icon } from "@/components/icon";

const links = [
  { label: "Inicio", href: "/" },
  { label: "Proyectos", href: "/proyectos" },
  { label: "Avances", href: "/avances-de-obra" },
  { label: "Nosotros", href: "/nosotros" },
  { label: "Club Palma", href: "/club-palma" },
  { label: "Contacto", href: "/contacto" },
];

export function SiteHeader() {
  const pathname = usePathname();
  const [menuOpen, setMenuOpen] = useState(false);

  return (
    <header className="site-header">
      <div className="site-header__inner">
        <Link
          className="brand-lockup"
          href="/"
          aria-label="Palma del Río, inicio"
          onClick={() => setMenuOpen(false)}
        >
          <Image
            src="/images/marca/palma-del-rio-logo-light.png"
            alt=""
            width={226}
            height={53}
            priority
          />
        </Link>

        <button
          className="menu-toggle"
          type="button"
          aria-label={menuOpen ? "Cerrar menú" : "Abrir menú"}
          aria-expanded={menuOpen}
          aria-controls="site-navigation"
          onClick={() => setMenuOpen((open) => !open)}
        >
          <Icon name={menuOpen ? "close" : "menu"} />
        </button>

        <nav
          className={"site-navigation" + (menuOpen ? " site-navigation--open" : "")}
          id="site-navigation"
          aria-label="Navegación principal"
        >
          {links.map((link) => {
            const active =
              link.href === "/"
                ? pathname === "/"
                : pathname.startsWith(link.href);

            return (
              <Link
                className={"site-navigation__link" + (active ? " is-active" : "")}
                href={link.href}
                key={link.href}
                aria-current={active ? "page" : undefined}
                onClick={() => setMenuOpen(false)}
              >
                {link.label}
              </Link>
            );
          })}
          <Link
            className="button button--orange site-navigation__quote"
            href="/contacto?motivo=cotizacion"
            onClick={() => setMenuOpen(false)}
          >
            Cotizar <Icon name="arrow-up-right" />
          </Link>
        </nav>
      </div>
    </header>
  );
}
