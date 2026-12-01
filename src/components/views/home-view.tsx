"use client";

import {
  BookOpen,
  Layers,
  Gamepad2,
  BookText,
  ArrowRight,
  Flame,
  Trophy,
  Brain,
  Sparkles,
  TrendingUp,
  Headphones,
  MessageSquareQuote,
  PenLine,
  Image as ImageIcon,
  MessagesSquare,
  MousePointerClick,
  Footprints,
  Repeat,
  RefreshCw,
} from "lucide-react";
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Progress } from "@/components/ui/progress";
import { CASES, FLASHCARDS, SENTENCES } from "@/lib/russian-data";
import { useSrs } from "@/lib/store";
import { useHydratedStore } from "@/hooks/use-hydrated-store";
import { useLang, t } from "@/lib/i18n";
import { caseName, caseShort, pickSentence } from "@/lib/i18n-data";

type ViewId =
  | "home"
  | "theory"
  | "aspects"
  | "flashcards"
  | "reading"
  | "escucha"
  | "game-vocab"
  | "game-conjug"
  | "game-fill"
  | "game-order"
  | "game-case"
  | "game-question"
  | "game-match"
  | "game-aspect"
  | "game-listening"
  | "game-reading-comp"
  | "game-narrate"
  | "game-write"
  | "game-describe"
  | "game-dialogue"
  | "game-picture"
  | "game-motion"
  | "game-aspect-context"
  | "game-reflexive"
  | "chapter-practice";

interface Props {
  onNavigate: (v: ViewId, caseId?: string) => void;
}

export function HomeView({ onNavigate }: Props) {
  const hydrated = useHydratedStore();
  const { stats, getDueCards } = useSrs();
  const { lang } = useLang();
  const dueCount = hydrated ? getDueCards(FLASHCARDS).length : FLASHCARDS.length;
  const knownCount = FLASHCARDS.length - dueCount;
  const progress = Math.round((knownCount / FLASHCARDS.length) * 100);

  const accuracy =
    stats.totalReviewed > 0
      ? Math.round((stats.correctCount / stats.totalReviewed) * 100)
      : 0;

  return (
    <div className="space-y-8">
      {/* Hero */}
      <section className="relative overflow-hidden rounded-2xl glass-elevated glow-soft-lg p-6 md:p-10 animate-slide-up">
        <div className="absolute inset-0 mesh-amber opacity-80 pointer-events-none" />
        <div className="absolute inset-0 grid-overlay opacity-30 pointer-events-none" />
        <div className="absolute -top-8 -right-6 text-[140px] font-serif leading-none text-amber-500/[0.06] pointer-events-none select-none animate-float">
          Ру
        </div>
        <div className="relative z-10 max-w-2xl">
          <Badge className="mb-4 btn-amber border-transparent hover:btn-amber tracking-label text-[10px] uppercase">
            <Sparkles className="h-3 w-3" /> {t("heroBadge", lang)}
          </Badge>
          <h1 className="font-serif text-3xl md:text-5xl font-bold mb-3 leading-[1.1] text-gradient-light">
            {t("appTitle", lang)}
          </h1>
          <p className="text-zinc-300 text-base md:text-lg leading-relaxed mb-6 max-w-xl">
            {t("heroDesc", lang)}
          </p>
          <div className="flex flex-wrap gap-3">
            <Button
              size="lg"
              className="btn-amber border-transparent hover:btn-amber gap-2"
              onClick={() => onNavigate("flashcards")}
            >
              <Layers className="h-4 w-4" />
              {t("startFlashcards", lang)} {dueCount > 0 && (
                <span className="ml-1 px-2 py-0.5 rounded-full bg-black/20 text-[11px] font-semibold">{dueCount} {t("pending", lang)}</span>
              )}
            </Button>
            <Button
              size="lg"
              variant="outline"
              className="glass border-white/15 text-zinc-100 hover:bg-white/[0.08] hover:text-amber-300 hover:border-amber-500/30 gap-2"
              onClick={() => onNavigate("theory")}
            >
              <BookOpen className="h-4 w-4" />
              {t("studyTheory", lang)}
            </Button>
          </div>
        </div>
      </section>

      {/* Stats - bento grid */}
      <section className="grid grid-cols-2 md:grid-cols-4 gap-3" suppressHydrationWarning>
        <StatCard icon={Flame} label={t("statStreak", lang)} value={`${hydrated ? stats.streak : 0}`} color="amber" delay="delay-50" />
        <StatCard icon={Trophy} label={t("statBestStreak", lang)} value={`${hydrated ? stats.bestStreak : 0}`} color="gold" delay="delay-100" />
        <StatCard icon={Brain} label={t("statReviewed", lang)} value={`${hydrated ? stats.totalReviewed : 0}`} color="emerald" delay="delay-150" />
        <StatCard icon={TrendingUp} label={t("statAccuracy", lang)} value={`${hydrated ? accuracy : 0}%`} color="blue" delay="delay-200" />
      </section>

      {/* Progreso SRS */}
      <Card className="glass-elevated border-white/[0.08] glow-soft animate-slide-up delay-100">
        <CardHeader>
          <CardTitle className="flex items-center gap-2 text-zinc-100">
            <Layers className="h-5 w-5 text-amber-400" /> {t("progressTitle", lang)}
          </CardTitle>
          <CardDescription className="text-zinc-400">
            <span className="font-semibold text-amber-300">{knownCount}</span> {t("of", lang)} {FLASHCARDS.length} {t("progressDesc", lang)} · {" "}
            <span className="font-semibold text-amber-300">{dueCount}</span> {t("todayDue", lang)}
          </CardDescription>
        </CardHeader>
        <CardContent>
          <Progress value={progress} className="h-2.5 progress-premium bg-white/[0.06]" />
          <div className="flex justify-between mt-2 text-xs text-zinc-500">
            <span>{t("start", lang)}</span>
            <span className="font-semibold text-amber-300">{progress}%</span>
            <span>{t("mastery", lang)}</span>
          </div>
        </CardContent>
      </Card>

      {/* Secciones - bento */}
      <section className="grid md:grid-cols-2 gap-3">
        <SectionCard
          icon={BookOpen}
          title={t("secTheoryTitle", lang)}
          description={t("secTheoryDesc", lang)}
          color="amber"
          onClick={() => onNavigate("theory")}
          items={CASES.map((c) => caseName(c, lang))}
        />
        <SectionCard
          icon={Sparkles}
          title={t("secAspectsTitle", lang)}
          description={t("secAspectsDesc", lang)}
          color="gold"
          onClick={() => onNavigate("aspects")}
          items={["НСВ — " + t("aspectsNSV", lang), "СВ — " + t("aspectsSV", lang)]}
        />
        <SectionCard
          icon={Layers}
          title={t("secFlashcardsTitle", lang)}
          description={t("secFlashcardsDesc", lang)}
          color="emerald"
          onClick={() => onNavigate("flashcards")}
          items={[
            `${FLASHCARDS.length} ${lang === "es" ? "tarjetas en total" : "cards total"}`,
            lang === "es" ? "Vocabulario por caso" : "Vocabulary by case",
            lang === "es" ? "Conjugaciones y frases" : "Conjugations and sentences",
          ]}
        />
        <SectionCard
          icon={BookText}
          title={t("secReadingTitle", lang)}
          description={t("secReadingDesc", lang)}
          color="blue"
          onClick={() => onNavigate("reading")}
          items={[
            lang === "es" ? "6 textos graduados" : "6 graded texts",
            lang === "es" ? "Vocabulario temático" : "Thematic vocabulary",
            lang === "es" ? "Frases traducidas" : "Translated sentences",
          ]}
        />
      </section>

      {/* Minijuegos - bento */}
      <section>
        <div className="flex items-end justify-between mb-4">
          <div>
            <h2 className="font-serif text-2xl md:text-3xl font-bold flex items-center gap-2 text-gradient-light">
              <Gamepad2 className="h-6 w-6 text-amber-400" />
              {t("gamesTitle", lang)}
            </h2>
            <p className="text-sm text-zinc-400 mt-1">{t("gamesDesc", lang)}</p>
          </div>
        </div>
        {/* Recorrido secuencial del Libro 2 —Featured */}
        <div
          role="button"
          tabIndex={0}
          onClick={() => onNavigate("chapter-practice")}
          onKeyDown={(e) => { if (e.key === "Enter" || e.key === " ") { e.preventDefault(); onNavigate("chapter-practice"); } }}
          className="group w-full mt-3 mb-1 rounded-xl p-4 border border-amber-500/25 bg-gradient-to-br from-amber-500/[0.12] to-amber-500/[0.03] hover:from-amber-500/[0.18] hover:to-amber-500/[0.05] transition-all text-left flex items-center gap-4 cursor-pointer"
        >
          <div className="flex-shrink-0 w-12 h-12 rounded-lg bg-amber-500/20 flex items-center justify-center">
            <BookOpen className="w-6 h-6 text-amber-300" />
          </div>
          <div className="flex-1 min-w-0">
            <div className="flex items-center gap-2 flex-wrap">
              <span className="font-bold text-zinc-100">{lang === "es" ? "Recorrido del Libro 2 — capítulo a capítulo" : "Book 2 walkthrough — chapter by chapter"}</span>
              <span className="text-[10px] px-1.5 py-0.5 rounded bg-amber-500/20 text-amber-300 border border-amber-500/30">A2 · secuencial</span>
            </div>
            <p className="text-xs text-zinc-400 mt-0.5">
              {lang === "es"
                ? "Cada Урок desarrolla sus ejercicios en etapas que se complementan: escucha → lee → reconoce → gramática → produce."
                : "Each lesson unfolds its exercises in complementary stages: listen → read → recognize → grammar → produce."}
            </p>
          </div>
          <ArrowRight className="w-5 h-5 text-amber-300 group-hover:translate-x-0.5 transition-transform flex-shrink-0" />
        </div>
        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-3">
          <GameTile id="game-aspect" label={t("gameAspect", lang)} desc={lang === "es" ? "Identifica la pareja aspectual del verbo" : "Identify the verb's aspectual partner"} icon={Sparkles} onNavigate={onNavigate} />
          <GameTile id="game-vocab" label={t("gameVocab", lang)} desc={lang === "es" ? "Identifica la forma correcta del sustantivo" : "Pick the correct noun form"} icon={Layers} onNavigate={onNavigate} />
          <GameTile id="game-conjug" label={t("gameConjug", lang)} desc={lang === "es" ? "Completa la conjugación de los verbos" : "Complete the verb conjugation"} icon={Sparkles} onNavigate={onNavigate} />
          <GameTile id="game-fill" label={t("gameFill", lang)} desc={lang === "es" ? "Elige la forma declinada correcta" : "Pick the correct declined form"} icon={BookText} onNavigate={onNavigate} />
          <GameTile id="game-order" label={t("gameOrder", lang)} desc={lang === "es" ? "Arrastra las palabras en orden" : "Drag words into order"} icon={BookOpen} onNavigate={onNavigate} />
          <GameTile id="game-case" label={t("gameCase", lang)} desc={lang === "es" ? "Identifica el caso gramatical" : "Identify the grammatical case"} icon={Brain} onNavigate={onNavigate} />
          <GameTile id="game-question" label={t("gameQuestion", lang)} desc={lang === "es" ? "¿Кто? ¿Что? ¿Кому? …" : "Кто? Что? Кому? …"} icon={Trophy} onNavigate={onNavigate} />
          <GameTile id="game-match" label={t("gameMatch", lang)} desc={lang === "es" ? "Empareja ruso y español" : "Match Russian and English"} icon={Layers} onNavigate={onNavigate} />
          <GameTile id="escucha" label={t("navEscucha", lang)} desc={lang === "es" ? "Audio ruso por niveles y contextos" : "Russian audio by level and context"} icon={Headphones} onNavigate={onNavigate} />
          <GameTile id="game-reading-comp" label={t("gameReadingComp", lang)} desc={lang === "es" ? "Ответьте — lee y responde" : "Read and answer"} icon={BookText} onNavigate={onNavigate} />
          <GameTile id="game-narrate" label={t("gameNarrate", lang)} desc={lang === "es" ? "Расскажите — parafrasea (anti-trampa)" : "Retell with paraphrase"} icon={MessageSquareQuote} onNavigate={onNavigate} />
          <GameTile id="game-write" label={t("gameWrite", lang)} desc={lang === "es" ? "Напишите — transforma la frase" : "Transform the sentence"} icon={PenLine} onNavigate={onNavigate} />
          <GameTile id="game-describe" label={t("gameDescribe", lang)} desc={lang === "es" ? "Опишите — describe paso a paso" : "Describe step by step"} icon={ImageIcon} onNavigate={onNavigate} />
          <GameTile id="game-dialogue" label={t("gameDialogue", lang)} desc={lang === "es" ? "Договорите — completa y juzga" : "Complete and judge"} icon={MessagesSquare} onNavigate={onNavigate} />
          <GameTile id="game-picture" label={t("gamePicture", lang)} desc={lang === "es" ? "Покажите — señala la imagen" : "Point to the picture"} icon={MousePointerClick} onNavigate={onNavigate} />
          <GameTile id="game-motion" label={t("gameMotion", lang)} desc={lang === "es" ? "идти/ехать vs ходить/ездить (Libro 2)" : "Motion verbs (Book 2)"} icon={Footprints} onNavigate={onNavigate} />
          <GameTile id="game-aspect-context" label={t("gameAspectContext", lang)} desc={lang === "es" ? "НСВ/СВ según contexto (Libro 2)" : "Aspect in context (Book 2)"} icon={Repeat} onNavigate={onNavigate} />
          <GameTile id="game-reflexive" label={t("gameReflexive", lang)} desc={lang === "es" ? "Verbos en -ся (Libro 2)" : "Reflexive verbs (Book 2)"} icon={RefreshCw} onNavigate={onNavigate} />
        </div>
      </section>

      {/* Frases destacadas */}
      <section>
        <h2 className="font-serif text-2xl md:text-3xl font-bold mb-4 flex items-center gap-2 text-gradient-light">
          <BookOpen className="h-6 w-6 text-amber-400" />
          {t("phrasesTitle", lang)}
        </h2>
        <div className="grid sm:grid-cols-2 gap-3">
          {SENTENCES.slice(0, 4).map((s) => {
            const caso = CASES.find((c) => c.id === s.caseUsed)!;
            return (
              <Card key={s.id} className="glass border-white/[0.08] lift-on-hover overflow-hidden">
                <CardContent className="p-4 relative">
                  <div className="absolute top-0 left-0 w-1 h-full bg-gradient-to-b from-amber-500/40 to-amber-500/0" />
                  <div className="flex items-start justify-between gap-2 mb-2">
                    <div className="font-serif text-lg leading-snug text-zinc-50">{s.ru}</div>
                    <Badge variant="outline" className="shrink-0 border-amber-500/30 bg-amber-500/10 text-amber-300">
                      {caseName(caso, lang)}
                    </Badge>
                  </div>
                  <p className="text-sm text-zinc-400 italic">{pickSentence(s, lang)}</p>
                  <p className="text-xs text-zinc-500 mt-2">
                    {lang === "es" ? "Responde a:" : "Answers:"} <span className="font-medium text-amber-300/90">{s.question}</span>
                  </p>
                </CardContent>
              </Card>
            );
          })}
        </div>
        <div className="mt-4 text-center">
          <Button variant="ghost" onClick={() => onNavigate("theory")} className="text-zinc-300 hover:text-amber-300 hover:bg-white/[0.05]">
            {t("viewTheory", lang)} <ArrowRight className="h-4 w-4 ml-1" />
          </Button>
        </div>
      </section>
    </div>
  );
}

function StatCard({
  icon: Icon,
  label,
  value,
  color,
  delay,
}: {
  icon: React.ElementType;
  label: string;
  value: string;
  color: string;
  delay?: string;
}) {
  const colorMap: Record<string, string> = {
    amber: "from-amber-500/20 to-amber-500/5 text-amber-300 border-amber-500/20",
    gold: "from-yellow-500/20 to-yellow-500/5 text-yellow-300 border-yellow-500/20",
    emerald: "from-emerald-500/20 to-emerald-500/5 text-emerald-300 border-emerald-500/20",
    blue: "from-blue-500/20 to-blue-500/5 text-blue-300 border-blue-500/20",
  };
  return (
    <Card className={`glass-elevated border-white/[0.08] lift-on-hover animate-slide-up ${delay ?? ""}`}>
      <CardContent className="p-4 relative overflow-hidden">
        <div className={`inline-flex h-10 w-10 items-center justify-center rounded-lg bg-gradient-to-br ${colorMap[color]} border backdrop-blur-sm mb-3`}>
          <Icon className="h-4 w-4" />
        </div>
        <div className="text-3xl font-bold text-gradient-light leading-none">{value}</div>
        <div className="text-[11px] tracking-label text-zinc-500 mt-1.5">{label}</div>
      </CardContent>
    </Card>
  );
}

function SectionCard({
  icon: Icon,
  title,
  description,
  color,
  onClick,
  items,
}: {
  icon: React.ElementType;
  title: string;
  description: string;
  color: string;
  onClick: () => void;
  items: string[];
}) {
  const colorMap: Record<string, string> = {
    amber: "from-amber-500/25 to-amber-500/5 text-amber-300 border-amber-500/25",
    gold: "from-yellow-500/25 to-yellow-500/5 text-yellow-300 border-yellow-500/25",
    emerald: "from-emerald-500/25 to-emerald-500/5 text-emerald-300 border-emerald-500/25",
    blue: "from-blue-500/25 to-blue-500/5 text-blue-300 border-blue-500/25",
  };
  return (
    <Card className="glass-elevated border-white/[0.08] lift-on-hover cursor-pointer group" onClick={onClick}>
      <CardHeader>
        <div className="flex items-start gap-3">
          <div className={`inline-flex h-11 w-11 items-center justify-center rounded-xl bg-gradient-to-br ${colorMap[color]} border backdrop-blur-sm`}>
            <Icon className="h-5 w-5" />
          </div>
          <div className="flex-1">
            <CardTitle className="text-base text-zinc-100 group-hover:text-amber-300 transition-colors">
              {title}
            </CardTitle>
            <CardDescription className="mt-1 text-zinc-400">{description}</CardDescription>
          </div>
        </div>
      </CardHeader>
      <CardContent>
        <div className="flex flex-wrap gap-1.5">
          {items.map((it) => (
            <Badge key={it} variant="secondary" className="text-xs font-normal bg-white/[0.04] text-zinc-400 border border-white/[0.06] hover:text-zinc-200">
              {it}
            </Badge>
          ))}
        </div>
      </CardContent>
    </Card>
  );
}

function GameTile({
  id,
  label,
  desc,
  icon: Icon,
  onNavigate,
}: {
  id: ViewId;
  label: string;
  desc: string;
  icon: React.ElementType;
  onNavigate: (v: ViewId) => void;
}) {
  const { gameRecords } = useSrs();
  const hydrated = useHydratedStore();
  const { lang } = useLang();
  const rec = hydrated ? gameRecords[id.replace("game-", "")] : undefined;
  return (
    <Card
      className="glass border-white/[0.06] lift-on-hover cursor-pointer group overflow-hidden"
      onClick={() => onNavigate(id)}
    >
      <CardContent className="p-4 relative">
        <div className="absolute top-0 right-0 w-24 h-24 bg-gradient-to-bl from-amber-500/10 to-transparent rounded-bl-full opacity-0 group-hover:opacity-100 transition-opacity pointer-events-none" />
        <div className="flex items-start gap-3 relative">
          <div className="inline-flex h-10 w-10 items-center justify-center rounded-lg bg-white/[0.04] border border-white/[0.06] text-zinc-300 group-hover:bg-amber-500/15 group-hover:text-amber-300 group-hover:border-amber-500/25 transition-all">
            <Icon className="h-4 w-4" />
          </div>
          <div className="flex-1 min-w-0">
            <div className="font-medium text-sm text-zinc-100 group-hover:text-amber-300 transition-colors">{label}</div>
            <div className="text-xs text-zinc-500 mt-0.5">{desc}</div>
            {rec && rec.best > 0 && (
              <div className="text-xs text-amber-400/90 mt-1.5 font-medium flex items-center gap-1">
                <Trophy className="h-3 w-3" /> {t("best", lang)}: {rec.best} · {rec.plays} {t("plays", lang)}
              </div>
            )}
          </div>
        </div>
      </CardContent>
    </Card>
  );
}
