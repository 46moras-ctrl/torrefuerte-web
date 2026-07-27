"use client";

import { useState } from "react";
import Link from "next/link";
import { WHATSAPP_NUMBER } from "@/lib/site";

/* Opciones (botones en vez de escribir) */
const INTERES = [
  "Apartamento nuevo",
  "Local comercial",
  "Inversión",
  "Asesoría / otro",
];
const PRESUPUESTO = [
  "Hasta $200M",
  "$200M – $350M",
  "$350M – $500M",
  "Más de $500M",
];
const COMPRA = [
  "Lo antes posible",
  "En 3 – 6 meses",
  "En 6 – 12 meses",
  "Solo estoy explorando",
];

const GOLD = "#e9c176";

function OptionButton({
  label,
  selected,
  onClick,
}: {
  label: string;
  selected: boolean;
  onClick: () => void;
}) {
  return (
    <button
      type="button"
      onClick={onClick}
      className="text-left px-5 py-4 transition-all duration-200 cursor-pointer"
      style={{
        fontFamily: "var(--font-raleway)",
        fontSize: "15px",
        border: `1px solid ${selected ? GOLD : "rgba(233,193,118,0.28)"}`,
        background: selected ? "rgba(233,193,118,0.14)" : "transparent",
        color: selected ? "#fff" : "rgba(245,240,232,0.85)",
      }}
    >
      {label}
    </button>
  );
}

export default function ContactForm() {
  const [step, setStep] = useState(1);
  const [interes, setInteres] = useState("");
  const [presupuesto, setPresupuesto] = useState("");
  const [compra, setCompra] = useState("");
  const [nombre, setNombre] = useState("");
  const [whatsapp, setWhatsapp] = useState("");
  const [consent, setConsent] = useState(false);

  const canNext1 = interes !== "";
  const canNext2 = presupuesto !== "" && compra !== "";
  const canSend = nombre.trim() !== "" && whatsapp.trim() !== "" && consent;

  function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    if (!canSend) return;
    const mensaje = [
      `Hola, soy ${nombre.trim()}.`,
      `Me interesa: ${interes}`,
      `Presupuesto: ${presupuesto}`,
      `Compra: ${compra}`,
      `Mi WhatsApp: ${whatsapp.trim()}`,
    ].join("\n");
    window.open(
      `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(mensaje)}`,
      "_blank",
      "noopener,noreferrer"
    );
  }

  const stepLabel =
    step === 1
      ? "¿Qué te interesa?"
      : step === 2
        ? "Presupuesto y momento de compra"
        : "Tus datos";

  return (
    <form className="relative z-10" onSubmit={handleSubmit}>
      {/* Progreso */}
      <div className="flex items-center gap-3 mb-8">
        {[1, 2, 3].map((n) => (
          <div
            key={n}
            className="h-1 flex-1 rounded-full transition-colors duration-300"
            style={{ background: n <= step ? GOLD : "rgba(233,193,118,0.2)" }}
          />
        ))}
      </div>
      <p
        className="mb-1"
        style={{
          fontFamily: "var(--font-raleway)",
          fontWeight: 300,
          fontSize: "12px",
          letterSpacing: "2px",
          textTransform: "uppercase",
          color: GOLD,
        }}
      >
        Paso {step} de 3
      </p>
      <h3
        className="mb-7"
        style={{
          fontFamily: "var(--font-italiana)",
          fontSize: "clamp(1.4rem, 2.4vw, 1.9rem)",
          color: "#fff",
        }}
      >
        {stepLabel}
      </h3>

      {/* Paso 1 */}
      {step === 1 && (
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
          {INTERES.map((o) => (
            <OptionButton
              key={o}
              label={o}
              selected={interes === o}
              onClick={() => setInteres(o)}
            />
          ))}
        </div>
      )}

      {/* Paso 2 */}
      {step === 2 && (
        <div className="space-y-7">
          <div>
            <p className="mb-3 text-[13px] tracking-wide text-[#f5f0e8]/70" style={{ fontFamily: "var(--font-raleway)" }}>
              Presupuesto aproximado
            </p>
            <div className="grid grid-cols-2 gap-3">
              {PRESUPUESTO.map((o) => (
                <OptionButton key={o} label={o} selected={presupuesto === o} onClick={() => setPresupuesto(o)} />
              ))}
            </div>
          </div>
          <div>
            <p className="mb-3 text-[13px] tracking-wide text-[#f5f0e8]/70" style={{ fontFamily: "var(--font-raleway)" }}>
              ¿Cuándo piensas comprar?
            </p>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
              {COMPRA.map((o) => (
                <OptionButton key={o} label={o} selected={compra === o} onClick={() => setCompra(o)} />
              ))}
            </div>
          </div>
        </div>
      )}

      {/* Paso 3 */}
      {step === 3 && (
        <div className="space-y-6">
          <div className="flex flex-col">
            <label className="mb-2 text-[12px] uppercase tracking-widest text-[#f5f0e8]/70" htmlFor="nombre" style={{ fontFamily: "var(--font-raleway)" }}>
              Nombre completo
            </label>
            <input
              id="nombre"
              type="text"
              required
              value={nombre}
              onChange={(e) => setNombre(e.target.value)}
              placeholder="Tu nombre"
              className="w-full bg-transparent border-b py-3 outline-none text-[#f5f0e8] placeholder:text-[#f5f0e8]/35 focus:border-[#e9c176] transition-colors"
              style={{ fontFamily: "var(--font-raleway)", fontSize: "16px", borderColor: "rgba(233,193,118,0.3)" }}
            />
          </div>
          <div className="flex flex-col">
            <label className="mb-2 text-[12px] uppercase tracking-widest text-[#f5f0e8]/70" htmlFor="whatsapp" style={{ fontFamily: "var(--font-raleway)" }}>
              WhatsApp
            </label>
            <input
              id="whatsapp"
              type="tel"
              required
              value={whatsapp}
              onChange={(e) => setWhatsapp(e.target.value)}
              placeholder="+57 300 000 0000"
              className="w-full bg-transparent border-b py-3 outline-none text-[#f5f0e8] placeholder:text-[#f5f0e8]/35 focus:border-[#e9c176] transition-colors"
              style={{ fontFamily: "var(--font-raleway)", fontSize: "16px", borderColor: "rgba(233,193,118,0.3)" }}
            />
          </div>

          {/* Casilla obligatoria de tratamiento de datos */}
          <label className="flex items-start gap-3 cursor-pointer select-none pt-1">
            <input
              type="checkbox"
              required
              checked={consent}
              onChange={(e) => setConsent(e.target.checked)}
              className="mt-1 h-4 w-4 flex-shrink-0 accent-[#e9c176] cursor-pointer"
            />
            <span className="text-[13px] leading-relaxed text-[#f5f0e8]/70" style={{ fontFamily: "var(--font-raleway)" }}>
              Autorizo el tratamiento de mis datos personales de acuerdo con la{" "}
              <Link href="/politica-de-datos" className="text-[#e9c176] underline underline-offset-2 hover:text-white">
                política de tratamiento de datos
              </Link>
              .
            </span>
          </label>
        </div>
      )}

      {/* Navegación */}
      <div className="flex items-center justify-between gap-4 mt-9">
        {step > 1 ? (
          <button
            type="button"
            onClick={() => setStep((s) => s - 1)}
            className="text-[12px] tracking-[0.2em] uppercase text-[#f5f0e8]/60 hover:text-[#e9c176] transition-colors cursor-pointer"
            style={{ fontFamily: "var(--font-raleway)" }}
          >
            ← Atrás
          </button>
        ) : (
          <span />
        )}

        {step < 3 ? (
          <button
            type="button"
            disabled={step === 1 ? !canNext1 : !canNext2}
            onClick={() => setStep((s) => s + 1)}
            className="px-9 py-3.5 text-[12px] tracking-[0.2em] uppercase transition-all duration-300 disabled:opacity-35 disabled:cursor-not-allowed cursor-pointer"
            style={{ fontFamily: "var(--font-raleway)", background: GOLD, color: "#0a0a0a" }}
          >
            Siguiente →
          </button>
        ) : (
          <button
            type="submit"
            disabled={!canSend}
            className="px-9 py-3.5 text-[12px] tracking-[0.2em] uppercase transition-all duration-300 disabled:opacity-35 disabled:cursor-not-allowed cursor-pointer flex items-center gap-2"
            style={{ fontFamily: "var(--font-raleway)", background: GOLD, color: "#0a0a0a" }}
          >
            Enviar por WhatsApp
          </button>
        )}
      </div>
    </form>
  );
}
