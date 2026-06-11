import { Check, Lock, Play, Star } from "lucide-react";
import Link from "next/link";
import { ProgressRing } from "@/components/ui/progress";
import { cn } from "@/lib/utils";

export interface TreeNode {
  id: string;
  title: string;
  description: string;
  order: number;
  levelSection: string;
  sectionOrder: number;
  difficulty: string;
  xpReward: number;
  status: string;
  masteryScore: number;
  estimatedMinutes: number;
}

const ROW_H = 124;
const NODE = 76;
const OFFSETS = [0, -84, 0, 84]; // serpentine cycle

interface Pos {
  x: number;
  y: number;
}

function positionsFor(count: number, width: number): Pos[] {
  const cx = width / 2;
  return Array.from({ length: count }, (_, i) => ({
    x: cx + OFFSETS[i % OFFSETS.length],
    y: i * ROW_H + NODE / 2 + 8,
  }));
}

function connectorPath(a: Pos, b: Pos): string {
  const midY = (a.y + b.y) / 2;
  return `M ${a.x} ${a.y} C ${a.x} ${midY}, ${b.x} ${midY}, ${b.x} ${b.y}`;
}

/**
 * The skill tree map: sections of nodes laid out on a winding vertical
 * path, game-style. Server-rendered — nodes are links, no client JS needed.
 */
export function SkillTree({ pathId, nodes }: { pathId: string; nodes: TreeNode[] }) {
  const sections = new Map<string, TreeNode[]>();
  for (const n of [...nodes].sort((a, b) => a.order - b.order)) {
    const arr = sections.get(n.levelSection) ?? [];
    arr.push(n);
    sections.set(n.levelSection, arr);
  }

  const currentNode = [...nodes]
    .sort((a, b) => a.order - b.order)
    .find((n) => n.status === "in_progress" || n.status === "unlocked");

  const WIDTH = 320;
  let sectionIndex = 0;

  return (
    <div className="mx-auto w-full max-w-sm">
      {[...sections.entries()].map(([sectionTitle, sectionNodes]) => {
        const pos = positionsFor(sectionNodes.length, WIDTH);
        const height = sectionNodes.length * ROW_H + 16;
        const si = sectionIndex++;
        const sectionDone = sectionNodes.every((n) => n.status === "completed");

        return (
          <section key={sectionTitle} className="mb-2">
            {/* Section banner */}
            <div
              className={cn(
                "glass-strong relative z-10 mx-auto mb-6 flex max-w-xs items-center justify-between rounded-2xl px-5 py-3",
                sectionDone && "border-primary/30",
              )}
            >
              <div>
                <p className="text-[10px] font-bold uppercase tracking-widest text-muted">
                  Section {si + 1}
                </p>
                <h2 className="text-sm font-bold">{sectionTitle}</h2>
              </div>
              {sectionDone ? (
                <span className="flex size-8 items-center justify-center rounded-full bg-primary/15 text-primary">
                  <Check className="size-4" />
                </span>
              ) : (
                <span className="text-xs font-bold text-muted">
                  {sectionNodes.filter((n) => n.status === "completed").length}/
                  {sectionNodes.length}
                </span>
              )}
            </div>

            {/* Winding node path */}
            <div className="relative" style={{ height }}>
              <svg
                className="pointer-events-none absolute inset-0"
                width="100%"
                height={height}
                viewBox={`0 0 ${WIDTH} ${height}`}
                preserveAspectRatio="xMidYMin meet"
                aria-hidden
              >
                {sectionNodes.slice(0, -1).map((n, i) => {
                  const done =
                    n.status === "completed" &&
                    sectionNodes[i + 1].status !== "locked";
                  return (
                    <path
                      key={n.id}
                      d={connectorPath(pos[i], pos[i + 1])}
                      fill="none"
                      stroke={done ? "var(--primary)" : "rgba(231,236,245,0.12)"}
                      strokeWidth={3}
                      strokeDasharray={done ? undefined : "6 7"}
                      strokeLinecap="round"
                      opacity={done ? 0.55 : 1}
                    />
                  );
                })}
              </svg>

              {sectionNodes.map((node, i) => {
                const { x, y } = pos[i];
                const isCurrent = currentNode?.id === node.id;
                const locked = node.status === "locked";
                const completed = node.status === "completed";

                const circle = (
                  <div
                    className={cn(
                      "relative flex items-center justify-center rounded-full transition-transform",
                      !locked && "hover:scale-105",
                    )}
                    style={{ width: NODE, height: NODE }}
                  >
                    {completed ? (
                      <ProgressRing
                        value={node.masteryScore}
                        size={NODE}
                        stroke={5}
                        color={node.masteryScore >= 80 ? "var(--gold)" : "var(--primary)"}
                      >
                        <span
                          className={cn(
                            "flex size-[54px] items-center justify-center rounded-full",
                            node.masteryScore >= 80
                              ? "bg-gold/15 text-gold"
                              : "bg-primary/15 text-primary",
                          )}
                        >
                          {node.masteryScore >= 80 ? (
                            <Star className="size-6 fill-current" />
                          ) : (
                            <Check className="size-6" />
                          )}
                        </span>
                      </ProgressRing>
                    ) : (
                      <span
                        className={cn(
                          "flex items-center justify-center rounded-full border-2",
                          isCurrent
                            ? "size-full border-primary bg-primary/15 text-primary animate-glow-pulse"
                            : locked
                              ? "size-full border-edge bg-surface text-muted/50"
                              : "size-full border-secondary/60 bg-secondary/12 text-secondary",
                        )}
                      >
                        {locked ? <Lock className="size-5" /> : <Play className="size-6 ml-0.5" />}
                      </span>
                    )}
                  </div>
                );

                return (
                  <div
                    key={node.id}
                    className="absolute -translate-x-1/2"
                    style={{ left: x, top: y - NODE / 2 }}
                  >
                    {isCurrent && (
                      <span className="absolute -top-9 left-1/2 z-10 -translate-x-1/2 animate-float whitespace-nowrap rounded-lg bg-primary px-2.5 py-1 text-[10px] font-extrabold uppercase tracking-wider text-[#06281a] shadow-lg">
                        Start here
                        <span className="absolute left-1/2 top-full -translate-x-1/2 border-4 border-transparent border-t-primary" />
                      </span>
                    )}
                    {locked ? (
                      <div title="Complete the previous node to unlock" className="cursor-not-allowed">
                        {circle}
                      </div>
                    ) : (
                      <Link
                        href={`/paths/${pathId}/nodes/${node.id}`}
                        aria-label={`Open node: ${node.title}`}
                      >
                        {circle}
                      </Link>
                    )}
                    <div
                      className={cn(
                        "absolute left-1/2 top-full mt-1.5 w-36 -translate-x-1/2 text-center",
                        locked && "opacity-50",
                      )}
                    >
                      <p className="truncate text-xs font-bold leading-tight">{node.title}</p>
                      <p className="mt-0.5 text-[10px] text-muted">
                        {node.estimatedMinutes} min · +{node.xpReward} XP
                      </p>
                    </div>
                  </div>
                );
              })}
            </div>
          </section>
        );
      })}
    </div>
  );
}
