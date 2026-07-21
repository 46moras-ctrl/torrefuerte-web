"use client";

import { useState } from "react";
import { WHATSAPP_NUMBER } from "@/lib/site";

export default function ContactForm() {
  const [nombre, setNombre] = useState("");
  const [correo, setCorreo] = useState("");
  const [telefono, setTelefono] = useState("");
  const [interes, setInteres] = useState("");

  function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    const mensaje = [
      `Hola, soy ${nombre}.`,
      `Estoy interesado(a) en: ${interes}`,
      `Mi correo: ${correo}`,
      `Mi número: ${telefono}`,
    ].join("\n");
    window.open(
      `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(mensaje)}`,
      "_blank",
      "noopener,noreferrer"
    );
  }

  return (
    <form className="space-y-8 relative z-10" onSubmit={handleSubmit}>
      <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
        <div className="flex flex-col">
          <label
            className="font-label-sm text-label-sm uppercase tracking-widest text-on-surface-variant mb-2"
            htmlFor="nombre"
          >
            Nombre Completo
          </label>
          <input
            id="nombre"
            className="input-drafting w-full font-body-md"
            placeholder="Su nombre"
            type="text"
            required
            value={nombre}
            onChange={(e) => setNombre(e.target.value)}
          />
        </div>
        <div className="flex flex-col">
          <label
            className="font-label-sm text-label-sm uppercase tracking-widest text-on-surface-variant mb-2"
            htmlFor="correo"
          >
            Correo Electrónico
          </label>
          <input
            id="correo"
            className="input-drafting w-full font-body-md"
            placeholder="correo@ejemplo.com"
            type="email"
            required
            value={correo}
            onChange={(e) => setCorreo(e.target.value)}
          />
        </div>
      </div>
      <div className="flex flex-col">
        <label
          className="font-label-sm text-label-sm uppercase tracking-widest text-on-surface-variant mb-2"
          htmlFor="telefono"
        >
          Número de Contacto / WhatsApp
        </label>
        <input
          id="telefono"
          className="input-drafting w-full font-body-md"
          placeholder="+57 300 000 0000"
          type="tel"
          required
          value={telefono}
          onChange={(e) => setTelefono(e.target.value)}
        />
      </div>
      <div className="flex flex-col">
        <label
          className="font-label-sm text-label-sm uppercase tracking-widest text-on-surface-variant mb-2"
          htmlFor="interes"
        >
          ¿En qué está interesado?
        </label>
        <textarea
          id="interes"
          className="input-drafting w-full resize-none font-body-md"
          placeholder="Cuéntenos qué necesita: un proyecto nuevo, una reforma, una asesoría..."
          rows={4}
          required
          value={interes}
          onChange={(e) => setInteres(e.target.value)}
        ></textarea>
      </div>
      <button
        className="bg-primary text-deep-onyx font-title-md text-title-md px-8 py-4 w-full md:w-auto hover:bg-subtle-gold hover:text-white transition-colors duration-300 cursor-pointer"
        type="submit"
      >
        Enviar por WhatsApp
      </button>
    </form>
  );
}
