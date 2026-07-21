import type { Metadata } from "next";
import { Italiana, Poiret_One, Raleway } from "next/font/google";
import "./globals.css";
import NavLogo from "@/components/NavLogo";
import SiteFooter from "@/components/SiteFooter";
import WhatsAppFab from "@/components/WhatsAppFab";
import IntroProvider from "@/components/IntroProvider";
import BackArrow from "@/components/BackArrow";

const italiana = Italiana({
  weight: "400",
  variable: "--font-italiana",
  subsets: ["latin"],
});

const poiretOne = Poiret_One({
  weight: "400",
  variable: "--font-poiret",
  subsets: ["latin"],
});

const raleway = Raleway({
  weight: ["300", "400"],
  variable: "--font-raleway",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: "Constructora Torre Fuerte",
  description: "Edificando Sueños con Firmeza",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="es"
      className={`${italiana.variable} ${poiretOne.variable} ${raleway.variable} h-full antialiased dark`}
    >
      <body className="min-h-full flex flex-col">
        <link
          rel="stylesheet"
          precedence="default"
          href="https://fonts.googleapis.com/css2?family=Material+Symbols+Outlined:opsz,wght,FILL,GRAD@20..48,100..700,0..1,-50..200&display=block"
        />
        <IntroProvider>
          <NavLogo />
          {children}
          <SiteFooter />
          <WhatsAppFab />
          <BackArrow />
        </IntroProvider>
      </body>
    </html>
  );
}
