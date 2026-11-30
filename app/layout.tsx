import type { Metadata, Viewport } from "next";
import "mapbox-gl/dist/mapbox-gl.css";
import "./globals.css";
import { AppProviders } from "@/app/providers";
import { Header } from "@/components/layout/Header";
import { BottomNav } from "@/components/layout/BottomNav";
import { SideNav } from "@/components/layout/SideNav";
import { SiteFooter } from "@/components/layout/SiteFooter";
import { MascotWidget } from "@/components/layout/MascotWidget";
import { assetPath, siteUrl } from "@/lib/routeParams";

const siteTitle = "Guaiamu — Angra dos Reis & Ilha Grande";
const siteDescription =
  "Descubra praias, passeios de lancha, guias locais e roteiros náuticos em Angra dos Reis e Ilha Grande com quem vive a Costa Verde.";
const socialImage = "/images/24-image.jpg";
const socialImageAlt = "Ilhas e praias da Costa Verde vistas do mar em Angra dos Reis";

// Atenção aos WPs de páginas: com o template abaixo, títulos filhos já finalizados
// em "· Guaiamu" ficariam duplicados. Use `title: { absolute: "..." }` ou um
// título curto (sem o sufixo) nas Páginas/rotas filhas.
export const metadata: Metadata = {
  metadataBase: new URL(siteUrl()),
  title: {
    default: siteTitle,
    template: "%s · Guaiamu",
  },
  description: siteDescription,
  applicationName: "Guaiamu",
  manifest: assetPath("/manifest.json"),
  icons: { icon: assetPath("/images/01-guaiamu-crab-logo.jpg") },
  appleWebApp: { capable: true, statusBarStyle: "default", title: "Guaiamu" },
  // Sem canonical global: cada rota deve declarar o próprio (evita herança para "/").
  openGraph: {
    type: "website",
    locale: "pt_BR",
    url: "/",
    siteName: "Guaiamu",
    title: siteTitle,
    description: siteDescription,
    images: [{ url: socialImage, alt: socialImageAlt }],
  },
  twitter: {
    card: "summary_large_image",
    title: siteTitle,
    description: siteDescription,
    images: [{ url: socialImage, alt: socialImageAlt }],
  },
};

export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1,
  // Sem maximumScale/user-scalable=no: WCAG 1.4.4 exige zoom de até 200%.
  themeColor: "#0969DA",
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="pt-BR">
      <head>
        <meta name="referrer" content="strict-origin-when-cross-origin" />
        {process.env.STATIC_EXPORT === "1" ? (
          // O Pages não permite headers customizados; frame-ancestors é ignorado em meta.
          <meta
            httpEquiv="Content-Security-Policy"
            content="default-src 'self'; script-src 'self' 'unsafe-inline' 'unsafe-eval' https://maps.googleapis.com; style-src 'self' 'unsafe-inline' https://fonts.googleapis.com; font-src 'self' data: https://fonts.gstatic.com; img-src 'self' data: blob: https:; connect-src 'self' https:; worker-src 'self' blob:; base-uri 'self'; form-action 'self'"
          />
        ) : null}
      </head>
      <body>
        <a
          href="#conteudo"
          className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-[100] focus:rounded-full focus:bg-guaiamu-blue focus:px-5 focus:py-3 focus:text-label-md focus:font-bold focus:text-white focus:shadow-float focus:outline-none focus:ring-2 focus:ring-white/70"
        >
          Pular para o conteúdo
        </a>
        <AppProviders>
          <div className="min-h-screen bg-white md:bg-coastal-mist">
            <SideNav />
            <div className="md:pl-64">
              <div className="relative mx-auto min-h-screen w-full max-w-md bg-white shadow-[0_0_60px_rgba(16,31,89,0.12)] md:max-w-6xl md:bg-transparent md:shadow-none">
                <Header />
                <main
                  id="conteudo"
                  tabIndex={-1}
                  className="min-h-[calc(100vh-9rem)] pb-[calc(5.5rem+var(--safe-bottom))] focus:outline-none md:pb-0"
                >
                  {children}
                </main>
                <SiteFooter />
                <MascotWidget />
                <BottomNav />
              </div>
            </div>
          </div>
        </AppProviders>
      </body>
    </html>
  );
}
