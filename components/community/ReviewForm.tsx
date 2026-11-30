"use client";

import * as React from "react";
import { Send, Star } from "lucide-react";
import { useApp } from "@/app/providers";
import { BottomSheet } from "@/components/ui/BottomSheet";
import { Button } from "@/components/ui/Button";
import { IMG } from "@/lib/data";
import type { Review, ReviewCriterion } from "@/lib/types";
import { cn } from "@/lib/utils";

const CRITERIA: Array<{ id: ReviewCriterion; label: string }> = [
  { id: "pontualidade", label: "Pontualidade" },
  { id: "seguranca", label: "Segurança" },
  { id: "comunicacao", label: "Comunicação" },
  { id: "experiencia", label: "Experiência" },
  { id: "atendimento", label: "Atendimento" },
  { id: "localizacao", label: "Localização" },
];

export function ReviewForm({
  open,
  onClose,
  targetId,
  targetType,
  targetName,
}: {
  open: boolean;
  onClose: () => void;
  targetId: string;
  targetType: Review["targetType"];
  targetName: string;
}) {
  const { addReview, showToast } = useApp();
  const [rating, setRating] = React.useState(0);
  const [criteria, setCriteria] = React.useState<Partial<Record<ReviewCriterion, number>>>({});
  const [text, setText] = React.useState("");
  const [consent, setConsent] = React.useState(false);

  function submit(event: React.FormEvent) {
    event.preventDefault();
    if (rating === 0) {
      showToast("Selecione uma nota geral antes de publicar.");
      return;
    }
    if (!consent) {
      showToast("Confirme que deseja publicar como “Você”.");
      return;
    }
    if (text.trim().length < 8) {
      showToast("Escreva um pouco mais sobre sua experiência.");
      return;
    }

    addReview({
      id: `review-${Date.now()}`,
      targetId,
      targetType,
      author: "Você",
      avatar: IMG.avatar,
      rating,
      criteria,
      text: text.trim(),
      date: new Date().toISOString().slice(0, 10),
      helpful: 0,
      verifiedPurchase: false,
    });

    setRating(0);
    setCriteria({});
    setText("");
    setConsent(false);
    onClose();
  }

  return (
    <BottomSheet
      open={open}
      onClose={onClose}
      title={`Avaliar ${targetName}`}
      subtitle="Avaliação de exemplo desta demonstração. Sua nota ajuda outros viajantes e a comunidade local."
    >
      <form onSubmit={submit} className="space-y-4">
        <div>
          <p className="text-label-md font-bold text-deep-navy">Nota geral</p>
          <div className="mt-2 flex gap-1" role="group" aria-label="Nota geral">
            {[1, 2, 3, 4, 5].map((value) => (
              <button
                key={value}
                type="button"
                aria-label={`${value} estrela${value > 1 ? "s" : ""}`}
                aria-pressed={value <= rating}
                onClick={() => setRating(value)}
                className="flex h-11 w-11 items-center justify-center rounded-full transition hover:bg-coastal-mist"
              >
                <Star
                  className={cn("h-7 w-7", value <= rating ? "fill-coral-ink text-coral-ink" : "text-deep-navy/65")}
                  aria-hidden="true"
                />
              </button>
            ))}
          </div>
          <p role="status" aria-live="polite" className="mt-1 text-label-sm text-deep-navy/70">
            {rating === 0 ? "Escolha uma nota de 1 a 5 estrelas." : `Nota selecionada: ${rating} de 5.`}
          </p>
        </div>

        <div>
          <p className="text-label-md font-bold text-deep-navy">O que se destacou?</p>
          <div className="mt-2 flex flex-wrap gap-2">
            {CRITERIA.map((criterion) => {
              const value = criteria[criterion.id] ?? 0;
              return (
                <button
                  key={criterion.id}
                  type="button"
                  aria-pressed={value > 0}
                  aria-label={`${criterion.label}: ${value} de 5. Toque para ${value >= 5 ? "zerar" : "aumentar"}.`}
                  onClick={() =>
                    setCriteria((current) => ({ ...current, [criterion.id]: value >= 5 ? 0 : value + 1 }))
                  }
                  className={cn(
                    "guaiamu-chip min-h-11 border text-label-sm",
                    value > 0 ? "border-guaiamu-blue bg-primary-soft text-guaiamu-blue" : "border-coastal-line bg-white text-deep-navy/70",
                  )}
                >
                  {criterion.label} {value > 0 ? `· ${value}/5` : ""}
                </button>
              );
            })}
          </div>
          <p className="mt-1 text-label-sm text-deep-navy/70">Toque para subir de 1 a 5; toque de novo para zerar.</p>
        </div>

        <label className="block" htmlFor="review-text">
          <span className="text-label-md font-bold text-deep-navy">Conte como foi</span>
          <textarea
            id="review-text"
            value={text}
            onChange={(event) => setText(event.target.value)}
            rows={4}
            placeholder="O que você gostaria que outro viajante soubesse antes de ir?"
            className="guaiamu-input mt-2 h-auto !py-3"
          />
        </label>

        <div className="rounded-xl bg-coastal-mist p-3">
          <label htmlFor="review-consent" className="flex items-start gap-3 text-body-sm text-deep-navy/70">
            <input
              id="review-consent"
              type="checkbox"
              checked={consent}
              onChange={(event) => setConsent(event.target.checked)}
              className="mt-0.5 h-5 w-5 shrink-0 accent-guaiamu-blue"
            />
            <span>Concordo em publicar esta avaliação de exemplo com o nome “Você”.</span>
          </label>
          <p className="mt-2 text-label-sm text-deep-navy/70">
            Nesta demonstração não há venda nem confirmação de pedido.
          </p>
        </div>

        <Button type="submit" fullWidth disabled={!consent}>
          Publicar avaliação <Send className="h-4 w-4" aria-hidden="true" />
        </Button>
      </form>
    </BottomSheet>
  );
}
