"use client";

import * as React from "react";
import { Copy, Linkedin, MessageCircle, Send, Twitter } from "lucide-react";
import { useApp } from "@/app/providers";
import { BottomSheet } from "@/components/ui/BottomSheet";
import { copyToClipboard, shareOrCopy, whatsappIntent } from "@/lib/share";
import { cn } from "@/lib/utils";

type ShareSheetProps = {
  open: boolean;
  onClose: () => void;
  title: string;
  url: string;
  text: string;
};

type ShareOption = {
  id: string;
  label: string;
  hint: string;
  icon: React.ElementType;
} & (
  | { href: string; onClick?: never }
  | { onClick: () => void; href?: never }
);

export function ShareSheet({ open, onClose, title, url, text }: ShareSheetProps) {
  const { showToast } = useApp();
  const [failed, setFailed] = React.useState(false);
  const [busy, setBusy] = React.useState(false);

  React.useEffect(() => {
    if (!open) {
      setFailed(false);
      setBusy(false);
    }
  }, [open]);

  const message = text.trim() || title;

  async function handleNativeShare() {
    if (busy) return;
    setBusy(true);
    setFailed(false);
    const result = await shareOrCopy({ title, text: message, url });
    setBusy(false);
    if (result === "shared" || result === "copied") {
      showToast(result === "shared" ? "História compartilhada!" : "Link copiado!");
      onClose();
      return;
    }
    setFailed(true);
  }

  async function handleCopy() {
    if (busy) return;
    setBusy(true);
    setFailed(false);
    const copied = await copyToClipboard(url);
    setBusy(false);
    if (copied) {
      showToast("Link copiado!");
      onClose();
      return;
    }
    setFailed(true);
  }

  const options: ShareOption[] = [
    {
      id: "copy",
      label: "Copiar link",
      hint: "Copie para colar onde quiser",
      icon: Copy,
      onClick: handleCopy,
    },
    {
      id: "whatsapp",
      label: "WhatsApp",
      hint: "Abrir WhatsApp com o link da página",
      icon: MessageCircle,
      href: whatsappIntent(message, url),
    },
    {
      id: "x",
      label: "X",
      hint: "Abrir X com o link da página",
      icon: Twitter,
      href: `https://twitter.com/intent/tweet?text=${encodeURIComponent(message)}&url=${encodeURIComponent(url)}`,
    },
    {
      id: "linkedin",
      label: "LinkedIn",
      hint: "Abrir LinkedIn com o link da página",
      icon: Linkedin,
      href: `https://www.linkedin.com/sharing/share-offsite/?url=${encodeURIComponent(url)}`,
    },
  ];

  return (
    <BottomSheet
      open={open}
      onClose={onClose}
      title="Compartilhar história"
      subtitle="Abra o serviço que você preferir para compartilhar o título e o link desta página."
    >
      <div className="space-y-3">
        <div className="rounded-card bg-coastal-mist p-3">
          <p className="line-clamp-2 font-display text-label-md font-bold text-deep-navy">{title}</p>
          <p className="mt-1 truncate text-label-sm text-deep-navy/65">{url}</p>
        </div>

        <button
          type="button"
          onClick={handleNativeShare}
          disabled={busy}
          className="guaiamu-primary flex w-full items-center justify-center gap-2 disabled:opacity-60"
        >
          <Send className="h-4 w-4" /> Abrir opções de compartilhamento
        </button>

        <div className="space-y-1" role="group" aria-label="Opções de compartilhamento">
          {options.map((option) => {
            const Icon = option.icon;
            const content = (
              <>
                <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-primary-soft text-guaiamu-blue">
                  <Icon className="h-5 w-5" />
                </span>
                <span className="min-w-0 flex-1">
                  <span className="block font-display text-label-md font-bold text-deep-navy">{option.label}</span>
                  <span className="block text-label-sm text-deep-navy/65">{option.hint}</span>
                </span>
              </>
            );
            const className = cn(
              "flex min-h-11 w-full items-center gap-3 rounded-2xl px-2 py-2 text-left transition hover:bg-coastal-mist",
              "focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-guaiamu-blue",
            );

            return option.href ? (
              <a
                key={option.id}
                href={option.href}
                target="_blank"
                rel="noopener noreferrer"
                onClick={onClose}
                className={className}
              >
                {content}
              </a>
            ) : (
              <button
                key={option.id}
                type="button"
                onClick={option.onClick}
                disabled={busy}
                className={cn(className, "disabled:opacity-60")}
              >
                {content}
              </button>
            );
          })}
        </div>

        <p aria-live="polite" className={cn("text-label-sm text-coral-ink", !failed && "sr-only")}>
          {failed
            ? "Não foi possível abrir o compartilhamento. Tente copiar o link manualmente ou usar outro aplicativo."
            : "Pronto para abrir o serviço escolhido."}
        </p>
      </div>
    </BottomSheet>
  );
}
