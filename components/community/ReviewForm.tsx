"use client";

import * as React from "react";
import { Send, Star } from "lucide-react";
import { useApp } from "@/app/providers";
import { BottomSheet } from "@/components/ui/BottomSheet";
import { Button } from "@/components/ui/Button";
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
  const [rating, setRating] = React.useState(5);
  const [criteria, setCriteria] = React.useState<Partial<Record<ReviewCriterion, number>>>({});
  const [text, setText] = React.useState("");

  function submit(event: React.FormEvent) {
    event.preventDefault();
    if (text.trim().length < 8) {
      showToast("Escreva um pouco mais sobre sua experiência.");
      return;
    }

    addReview({
      id: `review-${Date.now()}`,
      targetId,
      targetType,
      author: "Você",
      avatar: "/images/02-profile.jpg",
      rating,
      criteria,
      text: text.trim(),
      date: new Date().toISOString().slice(0, 10),
      helpful: 0,
      verifiedPurchase: true,
    });

    setRating(5);
    setCriteria({});
    setText("");
    onClose();
  }

  return (
    <BottomSheet
      open={open}
      onClose={onClose}
      title={`Avaliar ${targetName}`}
      subtitle="Sua nota ajuda outros viajantes e a comunidade local."
    >
      <form onSubmit={submit} className="space-y-4">
        <div>
          <p className="font-display text-label-md font-bold text-deep-navy">Nota geral</p>
          <div className="mt-2 flex gap-1" role="group" aria-label="Nota geral">
            {[1, 2, 3, 4, 5].map((value) => (
              <button
                key={value}
                type="button"
                aria-label={`${value} estrela${value > 1 ? "s" : ""}`}
                onClick={() => setRating(value)}
                className="flex h-11 w-11 items-center justify-center rounded-full transition hover:bg-coastal-mist"
              >
                <Star className={cn("h-7 w-7", value <= rating ? "fill-coral text-coral" : "text-deep-navy/20")} />
              </button>
            ))}
          </div>
        </div>

        <div>
          <p className="font-display text-label-md font-bold text-deep-navy">O que se destacou?</p>
          <div className="mt-2 flex flex-wrap gap-2">
            {CRITERIA.map((criterion) => {
              const value = criteria[criterion.id] ?? 0;
              return (
                <button
                  key={criterion.id}
                  type="button"
                  onClick={() =>
                    setCriteria((current) => ({ ...current, [criterion.id]: value >= 5 ? 0 : value + 1 }))
                  }
                  className={cn(
                    "guaiamu-chip border text-label-sm",
                    value > 0 ? "border-guaiamu-blue bg-primary-soft text-guaiamu-blue" : "border-coastal-line bg-white text-deep-navy/60",
                  )}
                >
                  {criterion.label} {value > 0 ? `· ${value}/5` : ""}
                </button>
              );
            })}
          </div>
          <p className="mt-1 text-label-sm text-deep-navy/45">Toque para subir de 1 a 5; toque de novo para zerar.</p>
        </div>

        <label className="block">
          <span className="font-display text-label-md font-bold text-deep-navy">Conte como foi</span>
          <textarea
            value={text}
            onChange={(event) => setText(event.target.value)}
            rows={4}
            placeholder="O que você gostaria que outro viajante soubesse antes de ir?"
            className="guaiamu-input mt-2 h-auto !py-3"
          />
        </label>

        <Button type="submit" fullWidth>
          Publicar avaliação <Send className="h-4 w-4" />
        </Button>
      </form>
    </BottomSheet>
  );
}
