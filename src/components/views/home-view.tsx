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
            Aprende ruso jugando
          </Badge>
          <h1 className="font-serif text-3xl md:text-4xl font-bold mb-3 leading-tight">
            Русский без проблем
          </h1>
          <p className="text-red-50/90 text-base md:text-lg leading-relaxed mb-6">
            Domina los <strong>6 casos rusos</strong> y los aspectos verbales{" "}
            <strong>НСВ / СВ</strong> con flashcards inteligentes de repetición
            espaciada, minijuegos y textos con traducción al español.
          </p>
          <div className="flex flex-wrap gap-3">
            <Button
              size="lg"
              className="bg-white text-red-900 hover:bg-white/90"
              onClick={() => onNavigate("flashcards")}
            >
              <Layers className="h-4 w-4 mr-2" />
              Empezar flashcards {dueCount > 0 && `(${dueCount} pendientes)`}
            </Button>
            <Button
              size="lg"
              variant="outline"
              className="border-white/30 text-white hover:bg-white/10 hover:text-white"
              onClick={() => onNavigate("theory")}
            >
              <BookOpen className="h-4 w-4 mr-2" />
              Estudiar teoría
            </Button>
          </div>
        </div>
      </section>

      {/* Stats */}
      <section className="grid grid-cols-2 md:grid-cols-4 gap-4" suppressHydrationWarning>
        <StatCard icon={Flame} label="Racha actual" value={`${hydrated ? stats.streak : 0}`} color="orange" />
        <StatCard icon={Trophy} label="Mejor racha" value={`${hydrated ? stats.bestStreak : 0}`} color="amber" />
        <StatCard icon={Brain} label="Tarjetas repasadas" value={`${hydrated ? stats.totalReviewed : 0}`} color="emerald" />
        <StatCard icon={TrendingUp} label="Precisión" value={`${hydrated ? accuracy : 0}%`} color="violet" />
      </section>

      {/* Progreso SRS */}
      <Card>
        <CardHeader>
          <CardTitle className="flex items-center gap-2">
            <Layers className="h-5 w-5" /> Tu progreso de memorización
          </CardTitle>
          <CardDescription>
            {knownCount} de {FLASHCARDS.length} tarjetas aprendidas ·{" "}
            {dueCount} pendientes de repasar hoy
          </CardDescription>
        </CardHeader>
        <CardContent>
          <Progress value={progress} className="h-3" />
          <div className="flex justify-between mt-2 text-xs text-stone-500">
            <span>Inicio</span>
            <span className="font-medium text-stone-700">{progress}%</span>
            <span>Maestría</span>
          </div>
        </CardContent>
      </Card>

      {/* Secciones */}
      <section className="grid md:grid-cols-2 gap-4">
        <SectionCard
          icon={BookOpen}
          title="Teoría de los 6 casos"
          description="Explicación clara de cada caso ruso con sus preguntas, terminaciones, verbos detonantes y ejemplos resaltados en rojo."
          color="red"
          onClick={() => onNavigate("theory")}
          items={CASES.map((c) => c.nameEs)}
        />
        <SectionCard
          icon={Sparkles}
          title="Aspectos verbales НСВ / СВ"
          description="Aprende la diferencia entre el aspecto imperfectivo y perfectivo, cómo se forman y cuándo se usan."
          color="amber"
          onClick={() => onNavigate("aspects")}
          items={["НСВ — Imperfectivo", "СВ — Perfectivo", "Formación de pares"]}
        />
        <SectionCard
          icon={Layers}
          title="Flashcards inteligentes (SRS)"
          description="Sistema de repetición espaciada tipo Anki: la app decide cuándo volver a preguntarte cada tarjeta según tu memoria."
          color="emerald"
          onClick={() => onNavigate("flashcards")}
          items={[
            `${FLASHCARDS.length} tarjetas en total`,
            "Vocabulario por caso",
            "Conjugaciones y frases",
          ]}
        />
        <SectionCard
          icon={BookText}
          title="Lectura con vocabulario"
          description="Textos cortos en ruso con traducción al español frase por frase y listas de vocabulario temático."
          color="teal"
          onClick={() => onNavigate("reading")}
          items={["3 textos graduados", "Vocabulario temático", "Frases traducidas"]}
        />
      </section>

      {/* Minijuegos */}
      <section>
        <h2 className="font-serif text-2xl font-bold mb-1 flex items-center gap-2">
          <Gamepad2 className="h-6 w-6 text-red-700" />
          Minijuegos
        </h2>
        <p className="text-stone-600 mb-4">
          Practica lo aprendido con 8 minijuegos diferentes. Tu mejor
          puntuación se guarda automáticamente.
        </p>
        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-3">
          <GameTile id="game-aspect" label="Pares НСВ/СВ" desc="Identifica la pareja aspectual del verbo" icon={Sparkles} onNavigate={onNavigate} />
          <GameTile id="game-vocab" label="Vocabulario por caso" desc="Identifica la forma correcta del sustantivo" icon={Layers} onNavigate={onNavigate} />
          <GameTile id="game-conjug" label="Conjugaciones" desc="Completa la conjugación de los verbos" icon={Sparkles} onNavigate={onNavigate} />
          <GameTile id="game-fill" label="Completar oraciones" desc="Elige la forma declinada correcta" icon={BookText} onNavigate={onNavigate} />
          <GameTile id="game-order" label="Ordenar oraciones" desc="Arrastra las palabras en orden" icon={BookOpen} onNavigate={onNavigate} />
          <GameTile id="game-case" label="¿Qué caso es?" desc="Identifica el caso gramatical" icon={Brain} onNavigate={onNavigate} />
          <GameTile id="game-question" label="¿A qué pregunta?" desc="¿Кто? ¿Что? ¿Кому? …" icon={Trophy} onNavigate={onNavigate} />
          <GameTile id="game-match" label="Relacionar palabras" desc="Empareja ruso y español" icon={Layers} onNavigate={onNavigate} />
        </div>
      </section>

      {/* Frases destacadas */}
      <section>
        <h2 className="font-serif text-2xl font-bold mb-4 flex items-center gap-2">
          <BookOpen className="h-6 w-6 text-red-700" />
          Frases para empezar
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
                      {caso.nameEs}
                    </Badge>
                  </div>
                  <p className="text-sm text-stone-600 italic">{s.es}</p>
                  <p className="text-xs text-stone-400 mt-2">
                    Responde a: <span className="font-medium">{s.question}</span>
                  </p>
                </CardContent>
              </Card>
            );
          })}
        </div>
        <div className="mt-4 text-center">
          <Button variant="ghost" onClick={() => onNavigate("theory")}>
            Ver teoría completa <ArrowRight className="h-4 w-4 ml-1" />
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
                ★ Mejor: {rec.best} · {rec.plays} jugadas
              </div>
            )}
          </div>
        </div>
      </CardContent>
    </Card>
  );
}
