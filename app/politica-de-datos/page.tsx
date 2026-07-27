import type { Metadata } from "next";
import { pageMetadata } from "@/lib/seo";
import { WHATSAPP_DISPLAY } from "@/lib/site";

export const metadata: Metadata = pageMetadata({
  title: "Política de tratamiento de datos",
  description:
    "Política de tratamiento de datos personales de Constructora Torre Fuerte conforme a la Ley 1581 de 2012 (Colombia).",
  path: "/politica-de-datos",
});

export default function PoliticaDatos() {
  return (
    <main className="min-h-screen bg-[#0a0a0a] pt-[130px] md:pt-[160px] pb-24 px-6 md:px-0">
      <div className="max-w-2xl mx-auto">
        <h1
          style={{
            fontFamily: "var(--font-italiana)",
            fontSize: "clamp(2rem, 4vw, 3rem)",
            color: "#f5f0e8",
            lineHeight: 1.1,
            marginBottom: "10px",
          }}
        >
          Política de tratamiento de datos
        </h1>
        <p className="text-[#e9c176] text-[12px] tracking-[2px] uppercase mb-10" style={{ fontFamily: "var(--font-raleway)" }}>
          Constructora Torre Fuerte · Ley 1581 de 2012
        </p>

        <div
          className="space-y-6"
          style={{
            fontFamily: "var(--font-raleway)",
            fontWeight: 300,
            fontSize: "15px",
            lineHeight: 1.9,
            color: "#c9c4bb",
          }}
        >
          <p>
            En cumplimiento de la Ley 1581 de 2012 y el Decreto 1377 de 2013 de la
            República de Colombia, Constructora Torre Fuerte informa a los usuarios
            la presente política de tratamiento de datos personales.
          </p>
          <div>
            <p className="text-[#f5f0e8] mb-2">1. Responsable</p>
            <p>
              Constructora Torre Fuerte, con domicilio en Copacabana, Antioquia, es
              responsable del tratamiento de los datos personales recolectados a
              través de este sitio web y de sus canales de contacto.
            </p>
          </div>
          <div>
            <p className="text-[#f5f0e8] mb-2">2. Finalidad</p>
            <p>
              Los datos (nombre y número de WhatsApp) se usan únicamente para
              responder solicitudes, brindar información comercial de nuestros
              proyectos y dar seguimiento a la asesoría solicitada.
            </p>
          </div>
          <div>
            <p className="text-[#f5f0e8] mb-2">3. Derechos del titular</p>
            <p>
              Como titular puedes conocer, actualizar, rectificar y solicitar la
              supresión de tus datos, así como revocar la autorización otorgada,
              escribiéndonos a nuestro WhatsApp {WHATSAPP_DISPLAY}.
            </p>
          </div>
          <div>
            <p className="text-[#f5f0e8] mb-2">4. Autorización</p>
            <p>
              Al aceptar esta política y enviar tus datos, autorizas de manera
              previa, expresa e informada el tratamiento descrito.
            </p>
          </div>
          <p className="text-[#8a8578] text-[13px] pt-4">
            Este es un texto de referencia. Antes de la publicación final, revísalo
            con tu asesor jurídico.
          </p>
        </div>
      </div>
    </main>
  );
}
