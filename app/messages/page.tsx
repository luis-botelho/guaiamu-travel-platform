"use client";

import * as React from "react";
import Link from "next/link";
import { ArrowLeft, MessageCircle, Search, Send, ShieldCheck } from "lucide-react";
import { useApp } from "@/app/providers";
import { GUIDES } from "@/lib/data";
import { GuaiamuMascot } from "@/components/mascot/GuaiamuMascot";
import { cn } from "@/lib/utils";

type ChatMessage = {
  id: string;
  sender: "user" | "guide";
  text: string;
  time: string;
};

type Conversation = {
  id: string;
  guideId: string;
  name: string;
  role: string;
  avatar: string;
  unread: number;
  time: string;
  messages: ChatMessage[];
};

const INITIAL_CONVERSATIONS: Conversation[] = [
  {
    id: "conv-renan",
    guideId: "capitao-renan",
    name: "Capitão Renan Silva",
    role: "Guia Cadastur · Lancha Guaiamu Blue",
    avatar: GUIDES[0]?.image ?? "/images/06-capitao-renan-silva.jpg",
    unread: 1,
    time: "10:42",
    messages: [
      {
        id: "m1",
        sender: "guide",
        text: "Olá! Vi que você montou o roteiro para Lagoa Azul. A previsão para sábado está excelente: vento fraco e mar bem calmo.",
        time: "10:40",
      },
      {
        id: "m2",
        sender: "guide",
        text: "Se tiver crianças no grupo, já separo os coletes infantis homologados antes do embarque às 09h30.",
        time: "10:42",
      },
    ],
  },
  {
    id: "conv-mariana",
    guideId: "mariana-biologa",
    name: "Mariana · Bióloga Marinha",
    role: "Condutora ambiental · Ilha Grande",
    avatar: GUIDES.find((guide) => guide.id === "mariana-biologa")?.image ?? "/images/20-portrait-of-a-brazilian-female-marine-biologist.jpg",
    unread: 0,
    time: "Ontem",
    messages: [
      { id: "m3", sender: "user", text: "Precisamos de lanterna para a trilha do nascer do sol?", time: "18:15" },
      {
        id: "m4",
        sender: "guide",
        text: "Levo duas lanternas extras, mas uma de cabeça deixa as mãos livres para a subida até o Pico do Papagaio.",
        time: "18:22",
      },
    ],
  },
];

export default function MessagesPage() {
  const { showToast } = useApp();
  const [conversations, setConversations] = React.useState(INITIAL_CONVERSATIONS);
  const [activeId, setActiveId] = React.useState<string | null>("conv-renan");
  const [draft, setDraft] = React.useState("");
  const [query, setQuery] = React.useState("");
  const [mobileThread, setMobileThread] = React.useState(false);

  const active = conversations.find((conversation) => conversation.id === activeId) ?? null;
  const filtered = conversations.filter((conversation) =>
    conversation.name.toLowerCase().includes(query.toLowerCase()),
  );

  function sendMessage(event: React.FormEvent) {
    event.preventDefault();
    const text = draft.trim();
    if (!text || !activeId) return;

    setConversations((current) =>
      current.map((conversation) =>
        conversation.id === activeId
          ? {
              ...conversation,
              time: "Agora",
              messages: [
                ...conversation.messages,
                { id: `m-${Date.now()}`, sender: "user" as const, text, time: "Agora" },
              ],
            }
          : conversation,
      ),
    );
    setDraft("");
    showToast("Mensagem enviada ao guia.");
  }

  return (
    <div className="px-4 pb-6 pt-4 md:px-8 md:pt-6">
      <div className="flex items-end justify-between gap-3">
        <div>
          <span className="guaiamu-kicker">Conversas da comunidade</span>
          <h1 className="mt-1 font-display text-headline-lg font-extrabold text-deep-navy md:text-headline-hero">Mensagens</h1>
          <p className="mt-1 max-w-xl text-body-sm text-deep-navy/60">
            Combine horários, tire dúvidas de maré e receba dicas de quem navega na Baía da Ilha Grande.
          </p>
        </div>
        <GuaiamuMascot pose="welcome" size={72} animate label="Guaiamu dando boas-vindas" className="hidden shrink-0 md:block" />
      </div>

      <div className="mt-5 grid gap-4 lg:grid-cols-12">
        <section
          className={cn(
            "overflow-hidden rounded-card bg-white shadow-card ring-1 ring-deep-navy/5 lg:col-span-4",
            mobileThread && "hidden lg:block",
          )}
          aria-label="Conversas"
        >
          <label className="flex items-center gap-2 border-b border-coastal-line px-4 py-3">
            <Search className="h-4 w-4 text-guaiamu-blue" />
            <span className="sr-only">Buscar conversa</span>
            <input
              value={query}
              onChange={(event) => setQuery(event.target.value)}
              placeholder="Buscar guia..."
              className="w-full bg-transparent text-body-sm outline-none placeholder:text-deep-navy/40"
            />
          </label>
          <div className="divide-y divide-coastal-line">
            {filtered.map((conversation) => (
              <button
                key={conversation.id}
                onClick={() => {
                  setActiveId(conversation.id);
                  setMobileThread(true);
                  setConversations((current) =>
                    current.map((item) => (item.id === conversation.id ? { ...item, unread: 0 } : item)),
                  );
                }}
                className={cn(
                  "flex w-full items-center gap-3 px-4 py-3 text-left transition",
                  activeId === conversation.id ? "bg-primary-soft" : "hover:bg-coastal-mist",
                )}
              >
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img src={conversation.avatar} alt={conversation.name} className="h-12 w-12 shrink-0 rounded-full object-cover" />
                <span className="min-w-0 flex-1">
                  <span className="flex items-center gap-1.5">
                    <span className="truncate font-display text-label-lg font-bold text-deep-navy">{conversation.name}</span>
                    {conversation.unread > 0 ? <span className="h-2 w-2 shrink-0 rounded-full bg-coral" /> : null}
                  </span>
                  <span className="block truncate text-label-sm text-deep-navy/55">{conversation.role}</span>
                  <span className="mt-0.5 block truncate text-label-sm text-deep-navy/40">
                    {conversation.messages[conversation.messages.length - 1]?.text}
                  </span>
                </span>
                <span className="shrink-0 self-start pt-1 text-label-sm text-deep-navy/40">{conversation.time}</span>
              </button>
            ))}
          </div>
        </section>

        <section
          className={cn(
            "flex min-h-[36rem] flex-col overflow-hidden rounded-card bg-white shadow-card ring-1 ring-deep-navy/5 lg:col-span-8",
            !mobileThread && "hidden lg:flex",
          )}
          aria-label="Conversa selecionada"
        >
          {active ? (
            <>
              <header className="flex items-center gap-3 border-b border-coastal-line px-4 py-3">
                <button
                  onClick={() => setMobileThread(false)}
                  className="flex h-9 w-9 items-center justify-center rounded-full text-deep-navy hover:bg-coastal-mist lg:hidden"
                  aria-label="Voltar às conversas"
                >
                  <ArrowLeft className="h-5 w-5" />
                </button>
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img src={active.avatar} alt={active.name} className="h-11 w-11 rounded-full object-cover" />
                <div className="min-w-0 flex-1">
                  <Link href={`/guide/${active.guideId}`} className="block truncate font-display text-label-lg font-bold text-deep-navy hover:underline">
                    {active.name}
                  </Link>
                  <p className="flex items-center gap-1 text-label-sm text-mangrove-green">
                    <ShieldCheck className="h-3 w-3" /> Guia verificado · responde em até 1h
                  </p>
                </div>
                <Link href={`/guide/${active.guideId}`} className="guaiamu-secondary !h-9 !px-3 !text-label-sm">
                  Ver perfil
                </Link>
              </header>

              <div className="flex-1 space-y-3 overflow-y-auto bg-coastal-mist/60 px-4 py-5">
                {active.messages.map((message) => (
                  <div
                    key={message.id}
                    className={cn("flex", message.sender === "user" ? "justify-end" : "justify-start")}
                  >
                    <div
                      className={cn(
                        "max-w-[82%] rounded-2xl px-4 py-2.5 text-body-sm leading-relaxed shadow-sm",
                        message.sender === "user"
                          ? "rounded-br-sm bg-guaiamu-blue text-white"
                          : "rounded-bl-sm bg-white text-deep-navy ring-1 ring-deep-navy/5",
                      )}
                    >
                      <p>{message.text}</p>
                      <p className={cn("mt-1 text-[10px]", message.sender === "user" ? "text-white/70" : "text-deep-navy/40")}>
                        {message.time}
                      </p>
                    </div>
                  </div>
                ))}
              </div>

              <form onSubmit={sendMessage} className="flex items-center gap-2 border-t border-coastal-line bg-white px-4 py-3">
                <GuaiamuMascot pose="navigator" size={36} label="Guaiamu navegador" className="hidden shrink-0 sm:block" />
                <input
                  value={draft}
                  onChange={(event) => setDraft(event.target.value)}
                  placeholder="Escreva sua mensagem..."
                  aria-label="Mensagem"
                  className="guaiamu-input !h-11 flex-1"
                />
                <button type="submit" className="guaiamu-primary !h-11 !w-11 !px-0" aria-label="Enviar mensagem">
                  <Send className="h-4 w-4" />
                </button>
              </form>
            </>
          ) : (
            <div className="flex flex-1 flex-col items-center justify-center gap-3 p-8 text-center">
              <GuaiamuMascot pose="confused" size={96} label="Guaiamu procurando conversas" />
              <p className="font-display text-label-lg font-bold text-deep-navy">Escolha uma conversa para começar.</p>
              <Link href="/guide/capitao-renan" className="guaiamu-secondary mt-2">
                Conhecer guias <MessageCircle className="h-4 w-4" />
              </Link>
            </div>
          )}
        </section>
      </div>
    </div>
  );
}
