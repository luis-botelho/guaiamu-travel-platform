import Link from "next/link";
import { Anchor, Heart, ShieldCheck } from "lucide-react";
import { GuaiamuMascot } from "@/components/mascot/GuaiamuMascot";

const LINKS = [
  { href: "/map", label: "Mapa náutico" },
  { href: "/transport", label: "Travessias" },
  { href: "/community", label: "Histórias da comunidade" },
  { href: "/packages", label: "Pacotes" },
  { href: "/guide/capitao-renan", label: "Guias do caderno" },
  { href: "/business/claim", label: "Sou operador" },
];

export function SiteFooter() {
  return (
    <footer className="mt-8 hidden border-t border-deep-navy/10 bg-warm-sand/60 px-8 py-8 md:block">
      <div className="flex items-start gap-8">
        <GuaiamuMascot pose="relaxing" size={96} animate label="Guaiamu descansando após a navegação" className="shrink-0" />
        <div className="min-w-0 flex-1">
          <p className="font-display text-headline-sm font-bold text-deep-navy">Feito para quem ama a Baía da Ilha Grande.</p>
          <p className="mt-1 max-w-2xl text-body-sm leading-relaxed text-deep-navy/70">
            Guaiamu reúne guias locais, passeios anotados pela comunidade e informação náutica ilustrativa para você explorar a Baía da Ilha Grande com respeito à natureza e sabor de caiçara.
          </p>
          <nav aria-label="Rodapé" className="mt-5 flex flex-wrap gap-x-6 gap-y-2">
            {LINKS.map((link) => (
              <Link key={link.href} href={link.href} className="text-label-md font-bold text-guaiamu-blue hover:underline">
                {link.label}
              </Link>
            ))}
          </nav>
        </div>
        <div className="shrink-0 space-y-2 text-label-sm text-deep-navy/70">
          <p className="flex items-center gap-2"><ShieldCheck className="h-4 w-4 text-green-ink" /> Cadastur: exemplos não validados</p>
          <p className="flex items-center gap-2"><Anchor className="h-4 w-4 text-guaiamu-blue" /> Embarcações ilustrativas</p>
          <p className="flex items-center gap-2"><Heart className="h-4 w-4 text-coral-ink" /> Turismo consciente</p>
        </div>
      </div>
      <p className="mt-6 border-t border-deep-navy/10 pt-4 text-label-sm text-deep-navy/70">
        © {new Date().getFullYear()} Guaiamu · Angra dos Reis, Rio de Janeiro.
      </p>
      <p className="mt-2 text-label-sm text-deep-navy">
        Demonstração pública — dados de exemplo; não há reserva, pagamento nem verificação oficial.
      </p>
      <nav aria-label="Informações legais" className="mt-2 flex flex-wrap gap-x-6 gap-y-1">
        <Link href="/privacy" className="text-label-sm font-bold text-guaiamu-blue hover:underline">
          Privacidade
        </Link>
        <Link href="/terms" className="text-label-sm font-bold text-guaiamu-blue hover:underline">
          Termos de uso
        </Link>
      </nav>
    </footer>
  );
}
