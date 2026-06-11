import { Flame, Zap } from "lucide-react";
import type { Metadata } from "next";
import Link from "next/link";
import { Badge } from "@/components/ui/badge";
import { Card, CardContent } from "@/components/ui/card";
import { ProgressBar, ProgressRing } from "@/components/ui/progress";
import { requireUser } from "@/lib/auth/server";
import { db } from "@/lib/db";
import { BADGES, type BadgeCode } from "@/lib/learning/achievements";
import { levelProgress } from "@/lib/learning/progression";
import { formatNumber } from "@/lib/utils";

export const metadata: Metadata = { title: "Profile" };

export default async function ProfilePage() {
  const user = await requireUser();

  const [paths, achievements, recentActivity] = await Promise.all([
    db.learningPath.findMany({
      where: { userId: user.id },
      include: { nodes: { select: { status: true } } },
      orderBy: { masteryScore: "desc" },
    }),
    db.achievement.findMany({ where: { userId: user.id }, orderBy: { unlockedAt: "asc" } }),
    db.userAnswer.findMany({
      where: { userId: user.id },
      orderBy: { createdAt: "desc" },
      take: 12,
      include: {
        node: { select: { title: true, path: { select: { emoji: true } } } },
      },
    }),
  ]);

  const lv = levelProgress(user.xp);
  const completedPaths = paths.filter((p) => p.status === "completed");
  const activePaths = paths.filter((p) => p.status === "active");
  const ranked = [...paths].filter((p) => p.masteryScore > 0);
  const strongest = ranked.slice(0, 3);
  const weakest = [...ranked].reverse().slice(0, 3).filter((p) => p.masteryScore < 70);
  const ownedCodes = new Set(achievements.map((a) => a.code));

  const KIND_ICON: Record<string, string> = {
    quiz: "📝",
    short: "📝",
    quiz_session: "📝",
    explain: "🗣️",
    challenge: "⚡",
  };

  return (
    <div className="mx-auto w-full max-w-4xl px-5 py-8">
      {/* Identity + level */}
      <Card raised>
        <CardContent className="flex flex-wrap items-center gap-6 p-6 sm:p-8">
          <ProgressRing value={lv.pct} size={88} stroke={6}>
            <div className="text-center">
              <p className="text-[10px] font-bold uppercase text-muted">Lvl</p>
              <p className="text-xl font-extrabold leading-none">{lv.level}</p>
            </div>
          </ProgressRing>
          <div className="min-w-0 flex-1">
            <h1 className="text-2xl font-extrabold tracking-tight">{user.name}</h1>
            <p className="text-sm text-muted">{user.email}</p>
            <div className="mt-3 flex flex-wrap gap-2">
              <Badge variant="gold">
                <Zap className="size-3" /> {formatNumber(user.xp)} XP
              </Badge>
              <Badge variant="danger">
                <Flame className="size-3" /> {user.streak}-day streak
              </Badge>
              <Badge variant="blue">
                {lv.needed - lv.current} XP to level {lv.level + 1}
              </Badge>
            </div>
            <ProgressBar value={lv.pct} className="mt-3 max-w-xs" />
          </div>
          <div className="grid grid-cols-2 gap-4 text-center">
            <div>
              <p className="text-2xl font-extrabold text-primary">{activePaths.length}</p>
              <p className="text-[11px] font-semibold uppercase tracking-wide text-muted">
                Active paths
              </p>
            </div>
            <div>
              <p className="text-2xl font-extrabold text-gold">{completedPaths.length}</p>
              <p className="text-[11px] font-semibold uppercase tracking-wide text-muted">
                Completed
              </p>
            </div>
          </div>
        </CardContent>
      </Card>

      {/* Badges */}
      <div className="mt-8">
        <h2 className="text-lg font-bold">Badges</h2>
        <div className="mt-4 grid grid-cols-2 gap-3 sm:grid-cols-3 lg:grid-cols-6">
          {(Object.entries(BADGES) as [BadgeCode, (typeof BADGES)[BadgeCode]][]).map(
            ([code, meta]) => {
              const owned = ownedCodes.has(code);
              return (
                <div
                  key={code}
                  className={
                    owned
                      ? "glass-strong rounded-2xl border-gold/30 p-4 text-center"
                      : "glass rounded-2xl p-4 text-center opacity-40 grayscale"
                  }
                  title={meta.description}
                >
                  <span className="text-2xl">{meta.icon}</span>
                  <p className="mt-2 text-[11px] font-bold leading-tight">{meta.name}</p>
                  <p className="mt-1 text-[10px] leading-snug text-muted">
                    {owned ? meta.description : "Locked"}
                  </p>
                </div>
              );
            },
          )}
        </div>
      </div>

      {/* Strongest / weakest */}
      <div className="mt-8 grid gap-4 sm:grid-cols-2">
        <Card>
          <CardContent className="p-5">
            <h2 className="text-sm font-bold text-primary">Strongest topics</h2>
            {strongest.length === 0 ? (
              <p className="mt-3 text-sm text-muted">Complete some nodes to find out.</p>
            ) : (
              <ul className="mt-3 space-y-3">
                {strongest.map((p) => (
                  <li key={p.id}>
                    <Link href={`/paths/${p.id}`} className="group flex items-center gap-3">
                      <span className="text-lg">{p.emoji}</span>
                      <div className="min-w-0 flex-1">
                        <p className="truncate text-sm font-semibold group-hover:text-primary">
                          {p.title}
                        </p>
                        <ProgressBar value={p.masteryScore} className="mt-1 h-1.5" />
                      </div>
                      <span className="text-xs font-bold text-muted">
                        {Math.round(p.masteryScore)}%
                      </span>
                    </Link>
                  </li>
                ))}
              </ul>
            )}
          </CardContent>
        </Card>
        <Card>
          <CardContent className="p-5">
            <h2 className="text-sm font-bold text-gold">Needs attention</h2>
            {weakest.length === 0 ? (
              <p className="mt-3 text-sm text-muted">
                Nothing flagged — keep stacking reviews.
              </p>
            ) : (
              <ul className="mt-3 space-y-3">
                {weakest.map((p) => (
                  <li key={p.id}>
                    <Link href={`/paths/${p.id}`} className="group flex items-center gap-3">
                      <span className="text-lg">{p.emoji}</span>
                      <div className="min-w-0 flex-1">
                        <p className="truncate text-sm font-semibold group-hover:text-gold">
                          {p.title}
                        </p>
                        <ProgressBar
                          value={p.masteryScore}
                          className="mt-1 h-1.5"
                          barClassName="from-gold to-gold"
                        />
                      </div>
                      <span className="text-xs font-bold text-muted">
                        {Math.round(p.masteryScore)}%
                      </span>
                    </Link>
                  </li>
                ))}
              </ul>
            )}
          </CardContent>
        </Card>
      </div>

      {/* History */}
      <div className="mt-8">
        <h2 className="text-lg font-bold">Learning history</h2>
        {recentActivity.length === 0 ? (
          <p className="mt-3 text-sm text-muted">
            Your quizzes, explanations and challenges will appear here.
          </p>
        ) : (
          <Card className="mt-4">
            <CardContent className="divide-y divide-edge p-0">
              {recentActivity.map((a) => (
                <div key={a.id} className="flex items-center justify-between gap-3 px-5 py-3">
                  <div className="flex min-w-0 items-center gap-3">
                    <span>{KIND_ICON[a.kind] ?? "📚"}</span>
                    <div className="min-w-0">
                      <p className="truncate text-sm font-medium">
                        {a.node ? `${a.node.path.emoji} ${a.node.title}` : "Practice"}
                      </p>
                      <p className="text-[11px] text-muted">
                        {a.kind.replace("_", " ")} ·{" "}
                        {new Date(a.createdAt).toLocaleDateString("en-US", {
                          month: "short",
                          day: "numeric",
                        })}
                      </p>
                    </div>
                  </div>
                  {a.score != null && (
                    <Badge variant={a.score >= 70 ? "green" : "default"}>
                      {Math.round(a.score)}%
                    </Badge>
                  )}
                </div>
              ))}
            </CardContent>
          </Card>
        )}
      </div>
    </div>
  );
}
