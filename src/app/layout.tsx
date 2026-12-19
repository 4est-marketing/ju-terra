import type { Metadata } from "next";
import Script from "next/script";
import { Cormorant_Garamond, Jost } from "next/font/google";
import "./globals.css";

const cormorant = Cormorant_Garamond({
  variable: "--font-display",
  subsets: ["latin", "latin-ext"],
  weight: ["300", "400", "500", "600"],
  style: ["normal", "italic"],
});

const jost = Jost({
  variable: "--font-body",
  subsets: ["latin", "latin-ext"],
  weight: ["300", "400", "500", "600"],
});

export const metadata: Metadata = {
  title: "Yoga Facial com Ju Terra · Permita-se",
  description:
    "Pratique Yoga Facial ao vivo toda semana com Juliana Terra, em encontros de 30 minutos. Mais leveza, mais presença e um rosto mais solto, sem procedimentos invasivos.",
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html lang="pt-BR" className={`${cormorant.variable} ${jost.variable} h-full antialiased`}>
      <body className="min-h-full flex flex-col bg-marfim text-cacau">
        {children}
        {/* Google Tag Manager (GTM-M5T47GKJ) — vale para todas as páginas */}
        <Script id="gtm-init" strategy="afterInteractive">
          {`window.dataLayer = window.dataLayer || [];
function gtag(){dataLayer.push(arguments);}
gtag('js', new Date());
dataLayer.push({'gtm.start': new Date().getTime(), event: 'gtm.js'});`}
        </Script>
        <Script src="https://www.googletagmanager.com/gtm.js?id=GTM-M5T47GKJ" strategy="afterInteractive" />
        {/* Rastreamento 4est (WhatsApp e formulários) — vale para todas as páginas */}
        <Script
          src="https://wa.4est.com.br/t.js"
          data-project="0d5f5b70-c448-4856-b37a-ea6cb1aba698"
          data-forms="1"
          strategy="afterInteractive"
        />
      </body>
    </html>
  );
}
