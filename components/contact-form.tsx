"use client";

import { type FormEvent, useState } from "react";
import { contact } from "@/lib/data";
import { Icon } from "@/components/icon";

const inquiryTypes = [
  "Cotización de proyecto",
  "Atención al cliente",
  "Cobranzas",
  "Club Palma",
  "Otra consulta",
];

export function ContactForm({ defaultReason = "", defaultMessage = "" }: { defaultReason?: string; defaultMessage?: string }) {
  const [openedEmail, setOpenedEmail] = useState(false);

  function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const formData = new FormData(event.currentTarget);
    const name = String(formData.get("name") ?? "");
    const email = String(formData.get("email") ?? "");
    const phone = String(formData.get("phone") ?? "");
    const reason = String(formData.get("reason") ?? "");
    const message = String(formData.get("message") ?? "");
    const subject = encodeURIComponent("Consulta web: " + reason);
    const body = encodeURIComponent(
      "Nombre: " + name + "\nCorreo: " + email + "\nTeléfono: " + phone + "\nMotivo: " + reason + "\n\n" + message,
    );
    window.location.href = "mailto:" + contact.email + "?subject=" + subject + "&body=" + body;
    setOpenedEmail(true);
  }

  return (
    <form className="contact-form" onSubmit={handleSubmit}>
      <div className="form-intro">
        <h2>Cuéntanos qué necesitas.</h2>
        <p>Al continuar, se abrirá tu aplicación de correo con la consulta preparada.</p>
      </div>
      <div className="form-grid">
        <label>
          <span>Nombre</span>
          <input autoComplete="name" name="name" required />
        </label>
        <label>
          <span>Correo electrónico</span>
          <input autoComplete="email" name="email" type="email" required />
        </label>
        <label>
          <span>Teléfono</span>
          <input autoComplete="tel" name="phone" type="tel" />
        </label>
        <label>
          <span>Motivo de consulta</span>
          <select name="reason" defaultValue={defaultReason} required>
            <option value="">Selecciona una opción</option>
            {inquiryTypes.map((type) => (
              <option key={type} value={type}>{type}</option>
            ))}
          </select>
        </label>
        <label className="form-grid__wide">
          <span>Mensaje</span>
          <textarea name="message" rows={4} defaultValue={defaultMessage} required />
        </label>
      </div>
      <label className="form-consent">
        <input type="checkbox" required />
        <span>
          Acepto que Palma del Río use estos datos para responder a mi consulta.
          Revisa la <a href="/politica-privacidad">Política de privacidad</a>.
        </span>
      </label>
      <button className="button button--violet" type="submit">
        Preparar correo <Icon name="arrow-up-right" />
      </button>
      {openedEmail && (
        <p className="form-status" role="status">
          Si tu aplicación de correo no se abrió, escribe a {contact.email}.
        </p>
      )}
    </form>
  );
}
