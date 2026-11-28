import type { Metadata, Viewport } from "next";
import "mapbox-gl/dist/mapbox-gl.css";
import "./globals.css";
import { AppProviders } from "@/app/providers";
import { Header } from "@/components/layout/Header";
import { BottomNav } from "@/components/layout/BottomNav";
import { SideNav } from "@/components/layout/SideNav";
import { SiteFooter } from "@/components/layout/SiteFooter";
import { MascotWidget } from "@/components/layout/MascotWidget";

export const metadata: Metadata = {
  title: {
    default: "Guaiamu — Angra dos Reis & Ilha Grande",
    template: "%s · Guaiamu",
  },
  description:
    "Descubra praias, passeios de lancha, guias locais e roteiros náuticos em Angra dos Reis e Ilha Grande com quem vive a Costa Verde.",
  manifest: "/manifest.json",
  applicationName: "Guaiamu",
  appleWebApp: { capable: true, statusBarStyle: "default", title: "Guaiamu" },
};

export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1,
  maximumScale: 1,
  themeColor: "#0969DA",
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="pt-BR">
      <body>
        <AppProviders>
          <div className="min-h-screen bg-white md:bg-coastal-mist">
            <SideNav />
            <div className="md:pl-64">
              <div className="relative mx-auto min-h-screen w-full max-w-md bg-white shadow-[0_0_60px_rgba(16,31,89,0.12)] md:max-w-6xl md:bg-transparent md:shadow-none">
                <Header />
                <main className="min-h-[calc(100vh-9rem)] pb-[calc(5.5rem+var(--safe-bottom))] md:pb-0">{children}</main>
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
