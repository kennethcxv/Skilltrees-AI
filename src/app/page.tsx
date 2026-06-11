import {
  Brain,
  CirclePlay,
  GitBranch,
  ListChecks,
  RefreshCcw,
  Trophy,
} from "lucide-react";
import Link from "next/link";
import { DemoButton } from "@/components/landing/demo-button";
import { HeroInput } from "@/components/landing/hero-input";
import { Logo } from "@/components/logo";
import { Button } from "@/components/ui/button";
import { getCurrentUser } from "@/lib/auth/server";

const LOOP = [
  {
    icon: CirclePlay,
    title: "Watch less passively",
    body: "Paste any video, article, or topic. We turn consumption into curriculum.",
  },
  {
    icon: GitBranch,
    title: "Learn through nodes",
    body: "A skill tree of bite-size lessons, sequenced from fundamentals to mastery.",
  },
  {
    icon: ListChecks,
    title: "Test yourself",
    body: "Quizzes, explain-it-back, and real challenges after every node.",
  },
  {
    icon: RefreshCcw,
    title: "Review what you forget",
    body: "Spaced-repetition flashcards resurface exactly what's slipping.",
  },
  {
    icon: Trophy,
    title: "Unlock mastery",
    body: "XP, streaks, and mastery scores that reflect what you can actually do.",
  },
];

export default async function LandingPage() {
  const user = await getCurrentUser();

  return (
    <main className="flex-1">
      {/* Nav */}
      <header className="mx-auto flex w-full max-w-6xl items-center justify-between px-5 py-5">
        <Link href="/" aria-label="Skilltree AI home">
          <Logo />
        </Link>
        <nav className="flex items-center gap-2">
          {user ? (
            <Link href="/dashboard">
              <Button variant="primary" size="md">
                Open dashboard
              </Button>
            </Link>
          ) : (
            <>
              <Link href="/login">
                <Button variant="ghost" size="md">
                  Sign in
                </Button>
              </Link>
              <Link href="/signup">
                <Button variant="outline" size="md">
                  Create account
                </Button>
              </Link>
            </>
          )}
        </nav>
      </header>

      {/* Hero */}
      <section className="mx-auto flex w-full max-w-6xl flex-col items-center px-5 pt-14 pb-10 text-center sm:pt-20">
        <div className="animate-rise">
          <span className="glass inline-flex items-center gap-2 rounded-full px-4 py-1.5 text-xs font-semibold text-muted">
            <span className="size-1.5 rounded-full bg-primary animate-glow-pulse" />
            Your personal learning engine
          </span>
        </div>
        <h1
          className="mt-6 max-w-3xl animate-rise text-4xl font-extrabold leading-[1.08] tracking-tight sm:text-6xl"
          style={{ animationDelay: "60ms" }}
        >
          Turn any video or topic into a{" "}
          <span className="text-gradient">skill tree.</span>
        </h1>
        <p
          className="mt-5 max-w-xl animate-rise text-base text-muted sm:text-lg"
          style={{ animationDelay: "120ms" }}
        >
          Paste a YouTube tutorial or type anything you're curious about.
          Skilltree AI builds you a Duolingo-style course — lessons, quizzes,
          flashcards, challenges, and review — so you actually remember it.
        </p>

        <div className="mt-9 w-full animate-rise" style={{ animationDelay: "180ms" }}>
          <div className="flex justify-center">
            <HeroInput />
          </div>
        </div>

        <div
          className="mt-8 flex animate-rise flex-col items-center gap-3 sm:flex-row"
          style={{ animationDelay: "240ms" }}
        >
          <Link href={user ? "/create" : "/signup"}>
            <Button size="lg" variant="outline">
              Create my first skill tree
            </Button>
          </Link>
          <DemoButton />
        </div>
      </section>

      {/* Learning loop */}
      <section className="mx-auto w-full max-w-6xl px-5 py-16">
        <h2 className="text-center text-2xl font-bold sm:text-3xl">
          Consumption is not learning.{" "}
          <span className="text-gradient">The loop is.</span>
        </h2>
        <p className="mx-auto mt-3 max-w-lg text-center text-sm text-muted">
          Every node in your tree runs the same science-backed loop — five
          steps that move knowledge from "watched it once" to "can use it cold".
        </p>
        <div className="mt-10 grid gap-4 sm:grid-cols-2 lg:grid-cols-5">
          {LOOP.map((step, i) => (
            <div
              key={step.title}
              className="glass group rounded-2xl p-5 transition-all hover:border-primary/30"
            >
              <div className="flex items-center justify-between">
                <span className="flex size-10 items-center justify-center rounded-xl bg-primary/10 text-primary">
                  <step.icon className="size-5" />
                </span>
                <span className="text-3xl font-black text-foreground/8 transition-colors group-hover:text-primary/20">
                  {i + 1}
                </span>
              </div>
              <h3 className="mt-4 text-sm font-bold">{step.title}</h3>
              <p className="mt-1.5 text-xs leading-relaxed text-muted">{step.body}</p>
            </div>
          ))}
        </div>
      </section>

      {/* Why not just ChatGPT */}
      <section className="mx-auto w-full max-w-6xl px-5 py-10">
        <div className="glass-strong grid gap-8 rounded-3xl p-8 sm:grid-cols-2 sm:p-12">
          <div>
            <h2 className="text-2xl font-bold">Not another chat window.</h2>
            <p className="mt-3 text-sm leading-relaxed text-muted">
              Chatbots answer questions and forget you. Skilltree AI builds a
              structure around your curiosity: locked nodes that earn their
              unlock, quizzes that catch what you missed, spaced review that
              fights the forgetting curve, and a mastery score that tells you
              the truth.
            </p>
            <div className="mt-6 flex items-center gap-3">
              <Brain className="size-5 text-secondary" />
              <p className="text-xs text-muted">
                An AI tutor that guides with hints — it makes you think, not
                copy-paste.
              </p>
            </div>
          </div>
          <ul className="space-y-3 text-sm">
            {[
              ["Structure", "8–12 node curriculum, sequenced like a game"],
              ["Progression", "XP, levels, streaks — earn the next unlock"],
              ["Memory", "Spaced repetition tuned to what you forget"],
              ["Proof", "Mastery scores from quizzes, teaching & challenges"],
            ].map(([k, v]) => (
              <li key={k} className="flex items-start gap-3">
                <span className="mt-0.5 flex size-5 shrink-0 items-center justify-center rounded-full bg-primary/15 text-[10px] font-bold text-primary">
                  ✓
                </span>
                <span>
                  <strong className="text-foreground">{k}.</strong>{" "}
                  <span className="text-muted">{v}</span>
                </span>
              </li>
            ))}
          </ul>
        </div>
      </section>

      {/* Footer */}
      <footer className="mx-auto flex w-full max-w-6xl flex-col items-center gap-3 px-5 py-12 text-center">
        <Logo compact />
        <p className="max-w-md text-xs leading-relaxed text-muted">
          Privacy-first: your learning data belongs to you — export it or
          delete it anytime. We never sell your data or train on it.
        </p>
        <p className="text-[11px] text-muted/60">
          © {new Date().getFullYear()} Skilltree AI
        </p>
      </footer>
    </main>
  );
}
