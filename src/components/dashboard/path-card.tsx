import { ChevronRight } from "lucide-react";
import Link from "next/link";
import { Badge } from "@/components/ui/badge";
import { ProgressBar } from "@/components/ui/progress";

export interface PathCardData {
  id: string;
  title: string;
  emoji: string;
  level: string;
  progress: number; // 0..1
  masteryScore: number;
  status: string;
  nodeCount: number;
  completedCount: number;
}

export function PathCard({ path }: { path: PathCardData }) {
  return (
    <Link
      href={`/paths/${path.id}`}
      className="glass group block rounded-2xl p-5 transition-all hover:border-primary/30 hover:bg-foreground/4"
    >
      <div className="flex items-start justify-between gap-3">
        <div className="flex items-center gap-3">
          <span className="flex size-11 items-center justify-center rounded-xl bg-foreground/6 text-xl">
            {path.emoji}
          </span>
          <div className="min-w-0">
            <h3 className="truncate font-bold leading-tight">{path.title}</h3>
            <p className="mt-0.5 text-xs capitalize text-muted">
              {path.level} · {path.completedCount}/{path.nodeCount} nodes
            </p>
          </div>
        </div>
        <ChevronRight className="size-5 shrink-0 text-muted transition-transform group-hover:translate-x-0.5 group-hover:text-primary" />
      </div>
      <div className="mt-4 flex items-center gap-3">
        <ProgressBar value={path.progress * 100} className="flex-1" />
        <span className="text-xs font-bold text-muted">
          {Math.round(path.progress * 100)}%
        </span>
      </div>
      <div className="mt-3 flex items-center gap-2">
        {path.status === "completed" ? (
          <Badge variant="gold">Completed 🏆</Badge>
        ) : (
          <Badge variant="green">Mastery {Math.round(path.masteryScore)}%</Badge>
        )}
      </div>
    </Link>
  );
}
