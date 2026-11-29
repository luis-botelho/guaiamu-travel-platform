"use client";

import * as React from "react";
import Link from "next/link";
import { ArrowLeft, Info, MessageCircle, Search, Send } from "lucide-react";
import { CREATORS, IMG, LOCAL_AUTHOR, getCreator, getGuide, getPackage, getPost, normalizeLocalPost } from "@/lib/data";
import { useApp } from "@/app/providers";
import { GuaiamuMascot } from "@/components/mascot/GuaiamuMascot";
import { cn } from "@/lib/utils";

const STORAGE_KEY = "guaiamu.messages.v1";

type ChatMessage = {
  id: string;
  sender: "user" | "partner";
  text: string;
  time: string;
};

type Conversation = {
  id: string;
  partnerId: string;
  name: string;
  role: string;
  avatar: string;
  profileHref: string;
  verified: boolean;
  demo?: boolean;
  unread: number;
  time: string;
  context?: { label: string; href: string };
  messages: ChatMessage[];
};

type Partner = Pick<Conversation, "partnerId" | "name" | "role" | "avatar" | "profileHref" | "verified">;

type ResolvedContext = {
  conversationId: string;
  partner: Partner;
  draft: string;
  context: { label: string; href: string };
};

const FALLBACK_AVATAR = IMG.avatar;
const SEED_CONVERSATION_IDS: Record<string, string> = {
  "capitao-renan": "conv-renan",
  "mariana-biologa": "conv-mariana",
};

const INITIAL_CONVERSATIONS: Conversation[] = [
  {
    id: "conv-renan",
    partnerId: "capitao-renan",
    name: "Capitão Renan Silva",
    role: "Guia ilustrativo · exemplo neste navegador",
    avatar: IMG.captainRenan,
    profileHref: "/guide/capitao-renan",
    verified: false,
    demo: true,
    unread: 1,
    time: "10:42",
    messages: [
      {
        id: "m1",
        sender: "partner",
        text: "Exemplo: olá! Vi que você montou o roteiro para Lagoa Azul. A previsão para sábado está excelente: vento fraco e mar bem calmo.",
        time: "10:40",
      },
      {
        id: "m2",
        sender: "partner",
        text: "Exemplo: se tiver crianças no grupo, separo coletes infantis ilustrativos antes do embarque às 09h30.",
        time: "10:42",
      },
    ],
  },
  {
    id: "conv-mariana",
    partnerId: "mariana-biologa",
    name: "Mariana · Bióloga Marinha",
    role: "Condutora ambiental · exemplo neste navegador",
    avatar: IMG.guideMariana,
    profileHref: "/guide/mariana-biologa",
    verified: false,
    demo: true,
    unread: 0,
    time: "Exemplo",
    messages: [
      { id: "m3", sender: "user", text: "Precisamos de lanterna para a trilha do nascer do sol?", time: "18:15" },
      {
        id: "m4",
        sender: "partner",
        text: "Levo duas lanternas extras, mas uma de cabeça deixa as mãos livres para a subida até o Pico do Papagaio.",
        time: "18:22",
      },
    ],
  },
];

function paramValue(value?: string | string[] | null): string | null {
  const raw = Array.isArray(value) ? value[0] : value;
  return raw?.trim() ? raw.trim() : null;
}

function shortName(name: string): string {
  return name.split("·")[0].trim();
}

function conversationIdFor(partnerId: string): string {
  return SEED_CONVERSATION_IDS[partnerId] ?? `ctx-${partnerId}`;
}

type UnknownRecord = Record<string, unknown>;

function isRecord(value: unknown): value is UnknownRecord {
  return typeof value === "object" && value !== null && !Array.isArray(value);
}

function validString(value: unknown): value is string {
  return typeof value === "string" && value.trim().length > 0;
}

/** Restaura apenas mensagens completas; qualquer campo ausente descarta a conversa. */
function parseMessage(value: unknown): ChatMessage | null {
  if (!isRecord(value)) return null;
  const { id, sender, text, time } = value;
  if (!validString(id) || !validString(text) || !validString(time)) return null;
  if (sender !== "user" && sender !== "partner") return null;
  return { id, sender, text, time };
}

/** Valida a estrutura salva antes de substituir as conversas de demonstração. */
function parseConversation(value: unknown): Conversation | null {
  if (!isRecord(value)) return null;
  const { id, partnerId, name, role, avatar, profileHref, unread, time, context, messages } = value;
  if (![id, partnerId, name, role, avatar, profileHref, time].every(validString)) return null;
  if (typeof unread !== "number" || !Number.isFinite(unread) || unread < 0) return null;
  if (!Array.isArray(messages)) return null;

  const parsedMessages = messages.map(parseMessage);
  if (parsedMessages.some((message) => message === null)) return null;

  let parsedContext: Conversation["context"];
  if (context !== undefined) {
    if (!isRecord(context) || !validString(context.label) || !validString(context.href)) return null;
    parsedContext = { label: context.label, href: context.href };
  }

  return {
    id: id as string,
    partnerId: partnerId as string,
    name: name as string,
    role: role as string,
    avatar: avatar as string,
    profileHref: profileHref as string,
    // Tudo nesta tela é demonstração: nunca restaura selo de verificação.
    verified: false,
    demo: true,
    unread,
    time: time as string,
    context: parsedContext,
    messages: parsedMessages as ChatMessage[],
  };
}

function unknownPartner(rawId: string, role: string): Partner {
  return {
    partnerId: `contato-${rawId}`,
    name: "Contato da comunidade",
    role,
    avatar: FALLBACK_AVATAR,
    profileHref: "/community",
    verified: false,
  };
}

function partnerFromCreator(creator: NonNullable<ReturnType<typeof getCreator>>): Partner {
  return {
    partnerId: creator.guideId ?? creator.id,
    name: creator.name,
    role: `${creator.kind} · ${creator.location} · exemplo`,
    avatar: creator.avatar,
    profileHref: creator.kind === "guia" && creator.guideId ? `/guide/${creator.guideId}` : `/business/${creator.id}`,
    verified: false,
  };
}

export default function MessagesPage() {
  const { showToast, myPackages, myPosts } = useApp();
  const [conversations, setConversations] = React.useState<Conversation[]>(INITIAL_CONVERSATIONS);
  const [activeId, setActiveId] = React.useState<string | null>("conv-renan");
  const [draft, setDraft] = React.useState("");
  const [query, setQuery] = React.useState("");
  const [mobileThread, setMobileThread] = React.useState(false);
  const [hydrated, setHydrated] = React.useState(false);
  const [routeParams, setRouteParams] = React.useState<{
    guide: string | null;
    creator: string | null;
    package: string | null;
    post: string | null;
  }>({ guide: null, creator: null, package: null, post: null });

  const listRef = React.useRef<HTMLElement>(null);
  const threadRef = React.useRef<HTMLElement>(null);
  const messageListRef = React.useRef<HTMLDivElement>(null);

  const guideParam = paramValue(routeParams.guide);
  const creatorParam = paramValue(routeParams.creator);
  const packageParam = paramValue(routeParams.package);
  const postParam = paramValue(routeParams.post);

  const resolved = React.useMemo<ResolvedContext | null>(() => {
    if (guideParam) {
      let guide = getGuide(guideParam);
      if (!guide) {
        const creator = getCreator(guideParam) ?? CREATORS.find((item) => item.guideId === guideParam);
        if (creator?.guideId) guide = getGuide(creator.guideId);
      }
      const partner: Partner = guide
        ? {
            partnerId: guide.id,
            name: guide.name,
            role: `Guia ilustrativo · ${guide.specialty} · exemplo`,
            avatar: guide.image,
            profileHref: `/guide/${guide.id}`,
            verified: false,
          }
        : unknownPartner(guideParam, "Guia informado pela URL, não encontrado no catálogo local");
      return {
        conversationId: conversationIdFor(partner.partnerId),
        partner,
        draft: `Olá, ${shortName(partner.name)}! Gostaria de tirar uma dúvida sobre horários e condições do mar.`,
        context: {
          label: guide ? `Guia · ${guide.name}` : `Guia · ${guideParam} (não catalogado)`,
          href: guide ? `/guide/${guide.id}` : "/community",
        },
      };
    }

    if (creatorParam) {
      const creator =
        getCreator(creatorParam) ?? CREATORS.find((item) => item.guideId === creatorParam) ?? undefined;
      const partner = creator
        ? partnerFromCreator(creator)
        : unknownPartner(creatorParam, "Negócio informado pela URL, não encontrado no catálogo local");
      return {
        conversationId: conversationIdFor(partner.partnerId),
        partner,
        draft: `Olá, ${shortName(partner.name)}! Gostaria de saber mais sobre o que vocês oferecem por aqui.`,
        context: {
          label: creator ? `${creator.kind} · ${creator.name}` : `Contato · ${creatorParam} (não catalogado)`,
          href: partner.profileHref,
        },
      };
    }

    if (packageParam) {
      const publishedPackage = getPackage(packageParam);
      const pkg = publishedPackage ?? myPackages.find((item) => item.id === packageParam);
      const creator = pkg ? getCreator(pkg.creatorId) ?? CREATORS.find((item) => item.id === pkg.creatorId) : undefined;
      const partner: Partner = creator
        ? partnerFromCreator(creator)
        : unknownPartner(packageParam, "Guia do pacote, não identificado no catálogo local");
      return {
        conversationId: conversationIdFor(partner.partnerId),
        partner,
        draft: `Olá, ${shortName(partner.name)}! Tenho interesse no pacote "${pkg?.title ?? packageParam}". Pode me contar mais detalhes?`,
        context: {
          label: pkg ? `Pacote · ${pkg.title}` : `Pacote · ${packageParam} (não catalogado)`,
          href: publishedPackage ? `/packages#${publishedPackage.id}` : "/packages",
        },
      };
    }

    if (postParam) {
      const publishedPost = getPost(postParam);
      // Posts locais são normalizados pela origem do storage, nunca pela autoria persistida.
      const localPost = publishedPost
        ? undefined
        : myPosts.map(normalizeLocalPost).find((item) => item !== null && item.id === postParam) ?? undefined;
      const post = publishedPost ?? localPost;
      const isLocalPost = post?.authorId === LOCAL_AUTHOR.id;
      const creator =
        post && !isLocalPost
          ? getCreator(post.authorId) ?? CREATORS.find((item) => item.id === post.authorId)
          : undefined;
      const partner: Partner = creator
        ? partnerFromCreator(creator)
        : isLocalPost
          ? {
              partnerId: LOCAL_AUTHOR.id,
              name: LOCAL_AUTHOR.name,
              role: "Autor local · história salva neste navegador (exemplo)",
              avatar: LOCAL_AUTHOR.avatar,
              profileHref: "/community",
              verified: false,
            }
          : post
            ? {
                partnerId: post.authorId,
                name: post.authorName,
                role: `${post.authorKind} · autor da história (exemplo)`,
                avatar: post.authorAvatar || FALLBACK_AVATAR,
                profileHref: "/community",
                verified: false,
              }
            : unknownPartner(postParam, "Autor informado pela URL, não encontrado no catálogo local");
      return {
        conversationId: conversationIdFor(partner.partnerId),
        partner,
        draft: `Olá, ${shortName(partner.name)}! Li sua história "${post?.title ?? postParam}" e gostaria de conversar sobre o roteiro.`,
        context: {
          label: post ? `História · ${post.title}` : `História · ${postParam} (não catalogada)`,
          href: publishedPost ? `/post/${publishedPost.id}` : "/community",
        },
      };
    }

    return null;
  }, [guideParam, creatorParam, packageParam, postParam, myPackages, myPosts]);

  React.useEffect(() => {
    try {
      const raw = localStorage.getItem(STORAGE_KEY);
      if (raw) {
        const parsed: unknown = JSON.parse(raw);
        if (Array.isArray(parsed)) {
          const restored = parsed
            .map(parseConversation)
            .filter((item): item is Conversation => item !== null);
          // Dados corrompidos são descartados; as conversas de exemplo permanecem.
          if (restored.length > 0) setConversations(restored);
        }
      }
    } catch {
      // Mantém as conversas de demonstração se o armazenamento estiver indisponível.
    }
    // A vitrine estática não tem searchParams no servidor; lê a URL após a hidratação.
    const search = new URLSearchParams(window.location.search);
    setRouteParams({
      guide: search.get("guide"),
      creator: search.get("creator"),
      package: search.get("package"),
      post: search.get("post"),
    });
    setHydrated(true);
  }, []);

  React.useEffect(() => {
    if (!hydrated || !resolved) return;
    const { conversationId, partner, draft: prefilled, context } = resolved;

    setConversations((current) => {
      const existing = current.find((item) => item.id === conversationId);
      if (existing) {
        return current.map((item) =>
          item.id === conversationId ? { ...item, ...partner, context, unread: 0 } : item,
        );
      }
      return [
        {
          id: conversationId,
          ...partner,
          unread: 0,
          time: "Agora",
          context,
          messages: [],
        },
        ...current,
      ];
    });
    setActiveId(conversationId);
    setDraft(prefilled);
    setMobileThread(true);
  }, [hydrated, resolved]);

  React.useEffect(() => {
    if (!hydrated) return;
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(conversations));
    } catch {
      // A prévia continua funcionando mesmo sem persistência.
    }
  }, [conversations, hydrated]);

  const active = conversations.find((conversation) => conversation.id === activeId) ?? null;
  const filtered = conversations.filter((conversation) =>
    conversation.name.toLowerCase().includes(query.toLowerCase()),
  );

  React.useEffect(() => {
    const element = messageListRef.current;
    if (element) element.scrollTop = element.scrollHeight;
  }, [activeId, active?.messages.length]);

  React.useEffect(() => {
    if (!mobileThread || !activeId) return;
    const frame = window.requestAnimationFrame(() => {
      threadRef.current?.focus({ preventScroll: true });
    });
    return () => window.cancelAnimationFrame(frame);
  }, [mobileThread, activeId]);

  function openConversation(id: string) {
    setActiveId(id);
    setMobileThread(true);
    setConversations((current) =>
      current.map((item) => (item.id === id ? { ...item, unread: 0 } : item)),
    );
  }

  function sendMessage(event: React.FormEvent) {
    event.preventDefault();
    const text = draft.trim();
    if (!text || !activeId) return;

    const time = new Date().toLocaleTimeString("pt-BR", { hour: "2-digit", minute: "2-digit" });
    setConversations((current) =>
      current.map((conversation) =>
        conversation.id === activeId
          ? {
              ...conversation,
              time: "Agora",
              messages: [
                ...conversation.messages,
                {
                  id: `m-${Date.now()}-${Math.random().toString(36).slice(2, 7)}`,
                  sender: "user" as const,
                  text,
                  time,
                },
              ],
            }
          : conversation,
      ),
    );
    setDraft("");
    showToast("Mensagem registrada nesta prévia de demonstração — nada foi enviado.");
  }

  return (
    <div className="px-4 pb-6 pt-4 md:px-8 md:pt-6">
      <div className="flex items-end justify-between gap-3">
        <div>
          <span className="guaiamu-kicker">Conversas da comunidade</span>
          <h1 className="mt-1 font-display text-headline-lg font-extrabold text-deep-navy md:text-headline-hero">
            Mensagens
          </h1>
          <p className="mt-1 max-w-xl text-body-sm text-deep-navy/65">
            Prévia de demonstração: as conversas ficam somente neste navegador. Nenhuma mensagem é enviada a guias,
            negócios ou à equipe Guaiamu.
          </p>
        </div>
        <GuaiamuMascot
          pose="welcome"
          size={72}
          animate
          label="Guaiamu dando boas-vindas"
          className="hidden shrink-0 md:block"
        />
      </div>

      <div className="mt-5 grid gap-4 lg:grid-cols-12">
        <section
          ref={listRef}
          tabIndex={-1}
          className={cn(
            "overflow-hidden rounded-card bg-white shadow-card ring-1 ring-deep-navy/5 focus-visible:outline focus-visible:outline-2 focus-visible:outline-guaiamu-blue lg:col-span-4",
            mobileThread && "hidden lg:block",
          )}
          aria-label="Conversas salvas nesta demonstração"
        >
          <label className="flex items-center gap-2 border-b border-coastal-line px-4 py-3">
            <Search className="h-4 w-4 text-guaiamu-blue" />
            <span className="sr-only">Buscar conversa</span>
            <input
              value={query}
              onChange={(event) => setQuery(event.target.value)}
              placeholder="Buscar contato..."
              className="w-full bg-transparent text-body-sm outline-none placeholder:text-deep-navy/65"
            />
          </label>
          <p className="flex items-center gap-1.5 bg-coastal-mist/60 px-4 py-2 text-label-sm text-deep-navy/65">
            <Info className="h-3.5 w-3.5 shrink-0 text-guaiamu-blue" />
            Demonstração local · nada é enviado
          </p>
          <div className="divide-y divide-coastal-line">
            {filtered.map((conversation) => (
              <button
                key={conversation.id}
                onClick={() => openConversation(conversation.id)}
                className={cn(
                  "flex w-full items-center gap-3 px-4 py-3 text-left transition",
                  activeId === conversation.id ? "bg-primary-soft" : "hover:bg-coastal-mist",
                )}
              >
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img
                  src={conversation.avatar}
                  alt={conversation.name}
                  className="h-12 w-12 shrink-0 rounded-full object-cover"
                />
                <span className="min-w-0 flex-1">
                  <span className="flex items-center gap-1.5">
                    <span className="truncate font-display text-label-lg font-bold text-deep-navy">
                      {conversation.name}
                    </span>
                    {conversation.demo ? (
                      <span className="shrink-0 rounded-full bg-coastal-mist px-2 py-0.5 text-[10px] font-bold text-deep-navy/65">
                        Demo
                      </span>
                    ) : null}
                    {conversation.unread > 0 ? <span className="h-2 w-2 shrink-0 rounded-full bg-coral" /> : null}
                  </span>
                  <span className="block truncate text-label-sm text-deep-navy/65">{conversation.role}</span>
                  <span className="mt-0.5 block truncate text-label-sm text-deep-navy/65">
                    {conversation.messages[conversation.messages.length - 1]?.text ?? "Conversa nova — comece por aqui"}
                  </span>
                </span>
                <span className="shrink-0 self-start pt-1 text-label-sm text-deep-navy/65">{conversation.time}</span>
              </button>
            ))}
            {filtered.length === 0 ? (
              <p className="px-4 py-6 text-center text-body-sm text-deep-navy/65">
                Nenhuma conversa encontrada para “{query}”.
              </p>
            ) : null}
          </div>
        </section>

        <section
          ref={threadRef}
          tabIndex={-1}
          className={cn(
            "flex min-h-[36rem] flex-col overflow-hidden rounded-card bg-white shadow-card ring-1 ring-deep-navy/5 focus-visible:outline focus-visible:outline-2 focus-visible:outline-guaiamu-blue lg:col-span-8",
            !mobileThread && "hidden lg:flex",
          )}
          aria-label={active ? `Conversa com ${active.name}` : "Conversa selecionada"}
        >
          {active ? (
            <>
              <header className="flex items-center gap-3 border-b border-coastal-line px-4 py-3">
                <button
                  onClick={() => {
                    setMobileThread(false);
                    window.requestAnimationFrame(() => listRef.current?.focus({ preventScroll: true }));
                  }}
                  className="flex h-11 w-11 items-center justify-center rounded-full text-deep-navy hover:bg-coastal-mist lg:hidden"
                  aria-label="Voltar às conversas"
                >
                  <ArrowLeft className="h-5 w-5" />
                </button>
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img src={active.avatar} alt={active.name} className="h-11 w-11 rounded-full object-cover" />
                <div className="min-w-0 flex-1">
                  <Link
                    href={active.profileHref}
                    className="block truncate font-display text-label-lg font-bold text-deep-navy hover:underline"
                  >
                    {active.name}
                  </Link>
                  <p className="flex flex-wrap items-center gap-1 text-label-sm text-green-ink">
                    <Info className="h-3 w-3" />
                    Perfil ilustrativo · sem verificação oficial
                    <span className="text-deep-navy/65">· prévia de demonstração, sem envio</span>
                  </p>
                </div>
                <Link href={active.profileHref} className="guaiamu-secondary !h-11 !px-3 !text-label-sm">
                  {active.profileHref === "/community" ? "Ver comunidade" : "Ver perfil"}
                </Link>
              </header>

              {active.context ? (
                <div className="flex items-center gap-2 border-b border-coastal-line bg-primary-soft px-4 py-2 text-label-sm text-deep-navy/70">
                  <Info className="h-3.5 w-3.5 shrink-0 text-guaiamu-blue" />
                  <span className="min-w-0 truncate">Contexto: {active.context.label}</span>
                  <Link href={active.context.href} className="ml-auto shrink-0 font-bold text-guaiamu-blue hover:underline">
                    Ver origem
                  </Link>
                </div>
              ) : null}

              <div
                ref={messageListRef}
                role="log"
                aria-live="polite"
                aria-relevant="additions text"
                aria-label={`Mensagens da conversa com ${active.name}`}
                tabIndex={0}
                className="flex-1 space-y-3 overflow-y-auto bg-coastal-mist/60 px-4 py-5 focus-visible:outline focus-visible:outline-2 focus-visible:outline-guaiamu-blue"
              >
                {active.messages.length === 0 ? (
                  <p className="mx-auto max-w-sm rounded-2xl bg-white px-4 py-3 text-center text-body-sm text-deep-navy/65 shadow-sm">
                    Conversa criada a partir de um link da comunidade. Escreva a primeira mensagem desta prévia local.
                  </p>
                ) : null}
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
                      <p
                        className={cn(
                          "mt-1 text-[10px]",
                          message.sender === "user" ? "text-white/70" : "text-deep-navy/65",
                        )}
                      >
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
                  placeholder="Escreva sua mensagem (prévia local)..."
                  aria-label="Mensagem da demonstração"
                  className="guaiamu-input !h-11 flex-1"
                />
                <button
                  type="submit"
                  className="guaiamu-primary !h-11 !w-11 !px-0"
                  aria-label="Registrar mensagem na demonstração"
                >
                  <Send className="h-4 w-4" />
                </button>
              </form>
            </>
          ) : (
            <div className="flex flex-1 flex-col items-center justify-center gap-3 p-8 text-center">
              <GuaiamuMascot pose="confused" size={96} label="Guaiamu procurando conversas" />
              <p className="font-display text-label-lg font-bold text-deep-navy">Escolha uma conversa para começar.</p>
              <p className="max-w-xs text-body-sm text-deep-navy/65">
                As conversas desta tela são uma prévia de demonstração guardada só neste navegador.
              </p>
              <Link href="/community" className="guaiamu-secondary mt-2">
                Conhecer a comunidade <MessageCircle className="h-4 w-4" />
              </Link>
            </div>
          )}
        </section>
      </div>
    </div>
  );
}
