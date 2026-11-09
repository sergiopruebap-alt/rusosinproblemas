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
  | "game-vocab"
  | "game-conjug"
  | "game-fill"
  | "game-order"
  | "game-case"
  | "game-question"
  | "game-match"
  | "game-aspect";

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
      <section className="relative overflow-hidden rounded-2xl bg-gradient-to-br from-red-800 via-red-900 to-stone-900 p-6 md:p-10 text-white shadow-lg">
        <div className="absolute inset-0 opacity-10 pointer-events-none">
          <div className="absolute top-0 right-0 text-[120px] font-serif leading-none transform translate-x-6 -translate-y-6">
            Ру
          </div>
        </div>
        <div className="relative z-10 max-w-2xl">
          <Badge className="mb-3 bg-white/20 text-white border-0 hover:bg-white/30">
            {t("heroBadge", lang)}
          </Badge>
          <h1 className="font-serif text-3xl md:text-4xl font-bold mb-3 leading-tight">
            {t("appTitle", lang)}
          </h1>
          <p className="text-red-50/90 text-base md:text-lg leading-relaxed mb-6">
            {t("heroDesc", lang)}
          </p>
          <div className="flex flex-wrap gap-3">
            <Button
              size="lg"
              className="bg-white text-red-900 hover:bg-white/90"
              onClick={() => onNavigate("flashcards")}
            >
              <Layers className="h-4 w-4 mr-2" />
              {t("startFlashcards", lang)} {dueCount > 0 && `(${dueCount} ${t("pending", lang)})`}
            </Button>
            <Button
              size="lg"
              variant="outline"
              className="border-white/30 text-white hover:bg-white/10 hover:text-white"
              onClick={() => onNavigate("theory")}
            >
              <BookOpen className="h-4 w-4 mr-2" />
              {t("studyTheory", lang)}
            </Button>
          </div>
        </div>
      </section>

      {/* Stats */}
      <section className="grid grid-cols-2 md:grid-cols-4 gap-4" suppressHydrationWarning>
        <StatCard icon={Flame} label={t("statStreak", lang)} value={`${hydrated ? stats.streak : 0}`} color="orange" />
        <StatCard icon={Trophy} label={t("statBestStreak", lang)} value={`${hydrated ? stats.bestStreak : 0}`} color="amber" />
        <StatCard icon={Brain} label={t("statReviewed", lang)} value={`${hydrated ? stats.totalReviewed : 0}`} color="emerald" />
        <StatCard icon={TrendingUp} label={t("statAccuracy", lang)} value={`${hydrated ? accuracy : 0}%`} color="violet" />
      </section>

      {/* Progreso SRS */}
      <Card>
        <CardHeader>
          <CardTitle className="flex items-center gap-2">
            <Layers className="h-5 w-5" /> {t("progressTitle", lang)}
          </CardTitle>
          <CardDescription>
            {knownCount} {t("of", lang)} {FLASHCARDS.length} {t("progressDesc", lang)} ·{" "}
            {dueCount} {t("todayDue", lang)}
          </CardDescription>
        </CardHeader>
        <CardContent>
          <Progress value={progress} className="h-3" />
          <div className="flex justify-between mt-2 text-xs text-stone-500">
            <span>{t("start", lang)}</span>
            <span className="font-medium text-stone-700">{progress}%</span>
            <span>{t("mastery", lang)}</span>
          </div>
        </CardContent>
      </Card>

      {/* Secciones */}
      <section className="grid md:grid-cols-2 gap-4">
        <SectionCard
          icon={BookOpen}
          title={t("secTheoryTitle", lang)}
          description={t("secTheoryDesc", lang)}
          color="red"
          onClick={() => onNavigate("theory")}
          items={CASES.map((c) => caseName(c, lang))}
        />
        <SectionCard
          icon={Sparkles}
          title={t("secAspectsTitle", lang)}
          description={t("secAspectsDesc", lang)}
          color="amber"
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
          color="teal"
          onClick={() => onNavigate("reading")}
          items={[
            lang === "es" ? "6 textos graduados" : "6 graded texts",
            lang === "es" ? "Vocabulario temático" : "Thematic vocabulary",
            lang === "es" ? "Frases traducidas" : "Translated sentences",
          ]}
        />
      </section>

      {/* Minijuegos */}
      <section>
        <h2 className="font-serif text-2xl font-bold mb-1 flex items-center gap-2">
          <Gamepad2 className="h-6 w-6 text-red-700" />
          {t("gamesTitle", lang)}
        </h2>
        <p className="text-stone-600 mb-4">{t("gamesDesc", lang)}</p>
        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-3">
          <GameTile id="game-aspect" label={t("gameAspect", lang)} desc={lang === "es" ? "Identifica la pareja aspectual del verbo" : "Identify the verb's aspectual partner"} icon={Sparkles} onNavigate={onNavigate} />
          <GameTile id="game-vocab" label={t("gameVocab", lang)} desc={lang === "es" ? "Identifica la forma correcta del sustantivo" : "Pick the correct noun form"} icon={Layers} onNavigate={onNavigate} />
          <GameTile id="game-conjug" label={t("gameConjug", lang)} desc={lang === "es" ? "Completa la conjugación de los verbos" : "Complete the verb conjugation"} icon={Sparkles} onNavigate={onNavigate} />
          <GameTile id="game-fill" label={t("gameFill", lang)} desc={lang === "es" ? "Elige la forma declinada correcta" : "Pick the correct declined form"} icon={BookText} onNavigate={onNavigate} />
          <GameTile id="game-order" label={t("gameOrder", lang)} desc={lang === "es" ? "Arrastra las palabras en orden" : "Drag words into order"} icon={BookOpen} onNavigate={onNavigate} />
          <GameTile id="game-case" label={t("gameCase", lang)} desc={lang === "es" ? "Identifica el caso gramatical" : "Identify the grammatical case"} icon={Brain} onNavigate={onNavigate} />
          <GameTile id="game-question" label={t("gameQuestion", lang)} desc={lang === "es" ? "¿Кто? ¿Что? ¿Кому? …" : "Кто? Что? Кому? …"} icon={Trophy} onNavigate={onNavigate} />
          <GameTile id="game-match" label={t("gameMatch", lang)} desc={lang === "es" ? "Empareja ruso y español" : "Match Russian and English"} icon={Layers} onNavigate={onNavigate} />
        </div>
      </section>

      {/* Frases destacadas */}
      <section>
        <h2 className="font-serif text-2xl font-bold mb-4 flex items-center gap-2">
          <BookOpen className="h-6 w-6 text-red-700" />
          {t("phrasesTitle", lang)}
        </h2>
        <div className="grid sm:grid-cols-2 gap-3">
          {SENTENCES.slice(0, 4).map((s) => {
            const caso = CASES.find((c) => c.id === s.caseUsed)!;
            return (
              <Card key={s.id} className="overflow-hidden">
                <CardContent className="p-4">
                  <div className="flex items-start justify-between gap-2 mb-2">
                    <div className="font-serif text-lg leading-snug">{s.ru}</div>
                    <Badge variant="outline" className="shrink-0 text-red-700 border-red-200 bg-red-50">
                      {caseName(caso, lang)}
                    </Badge>
                  </div>
                  <p className="text-sm text-stone-600 italic">{pickSentence(s, lang)}</p>
                  <p className="text-xs text-stone-400 mt-2">
                    {lang === "es" ? "Responde a:" : "Answers:"} <span className="font-medium">{s.question}</span>
                  </p>
                </CardContent>
              </Card>
            );
          })}
        </div>
        <div className="mt-4 text-center">
          <Button variant="ghost" onClick={() => onNavigate("theory")}>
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
}: {
  icon: React.ElementType;
  label: string;
  value: string;
  color: string;
}) {
  const colorMap: Record<string, string> = {
    orange: "bg-orange-50 text-orange-700",
    amber: "bg-amber-50 text-amber-700",
    emerald: "bg-emerald-50 text-emerald-700",
    violet: "bg-violet-50 text-violet-700",
  };
  return (
    <Card>
      <CardContent className="p-4">
        <div className={`inline-flex h-8 w-8 items-center justify-center rounded-md mb-2 ${colorMap[color]}`}>
          <Icon className="h-4 w-4" />
        </div>
        <div className="text-2xl font-bold">{value}</div>
        <div className="text-xs text-stone-500">{label}</div>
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
    red: "bg-red-50 text-red-700",
    amber: "bg-amber-50 text-amber-700",
    emerald: "bg-emerald-50 text-emerald-700",
    teal: "bg-teal-50 text-teal-700",
  };
  return (
    <Card className="hover:shadow-md transition-shadow cursor-pointer group" onClick={onClick}>
      <CardHeader>
        <div className="flex items-start gap-3">
          <div className={`inline-flex h-10 w-10 items-center justify-center rounded-lg ${colorMap[color]}`}>
            <Icon className="h-5 w-5" />
          </div>
          <div className="flex-1">
            <CardTitle className="text-base group-hover:text-red-700 transition-colors">
              {title}
            </CardTitle>
            <CardDescription className="mt-1">{description}</CardDescription>
          </div>
        </div>
      </CardHeader>
      <CardContent>
        <div className="flex flex-wrap gap-1.5">
          {items.map((it) => (
            <Badge key={it} variant="secondary" className="text-xs font-normal">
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
      className="hover:shadow-md hover:border-red-200 transition-all cursor-pointer group"
      onClick={() => onNavigate(id)}
    >
      <CardContent className="p-4">
        <div className="flex items-start gap-3">
          <div className="inline-flex h-9 w-9 items-center justify-center rounded-md bg-stone-100 text-stone-700 group-hover:bg-red-50 group-hover:text-red-700 transition-colors">
            <Icon className="h-4 w-4" />
          </div>
          <div className="flex-1 min-w-0">
            <div className="font-medium text-sm">{label}</div>
            <div className="text-xs text-stone-500 mt-0.5">{desc}</div>
            {rec && rec.best > 0 && (
              <div className="text-xs text-amber-600 mt-1.5 font-medium">
                ★ {t("best", lang)}: {rec.best} · {rec.plays} {t("plays", lang)}
              </div>
            )}
          </div>
        </div>
      </CardContent>
    </Card>
  );
}
