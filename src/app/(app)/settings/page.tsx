import { ShieldCheck } from "lucide-react";
import type { Metadata } from "next";
import {
  DeletePathButton,
  ExportButton,
  ProfileForm,
  ResetDemoButton,
} from "@/components/settings/settings-forms";
import { Badge } from "@/components/ui/badge";
import { Card, CardContent } from "@/components/ui/card";
import { providerStatus } from "@/lib/ai/provider";
import { requireUser } from "@/lib/auth/server";
import { db } from "@/lib/db";

export const metadata: Metadata = { title: "Settings" };

export default async function SettingsPage() {
  const user = await requireUser();
  const paths = await db.learningPath.findMany({
    where: { userId: user.id },
    orderBy: { createdAt: "desc" },
    select: { id: true, title: true, emoji: true, status: true },
  });
  const ai = providerStatus();

  return (
    <div className="mx-auto w-full max-w-2xl px-5 py-8">
      <h1 className="text-2xl font-extrabold tracking-tight sm:text-3xl">Settings</h1>

      {/* Profile */}
      <Card className="mt-6">
        <CardContent className="p-6">
          <h2 className="text-sm font-bold">Profile</h2>
          <p className="mt-1 text-xs text-muted">{user.email}</p>
          <div className="mt-4">
            <ProfileForm initialName={user.name} />
          </div>
        </CardContent>
      </Card>

      {/* AI provider status */}
      <Card className="mt-4">
        <CardContent className="p-6">
          <div className="flex items-center justify-between">
            <h2 className="text-sm font-bold">AI engine</h2>
            <Badge variant={ai.live ? "green" : "blue"}>
              {ai.live ? `● live · ${ai.name}` : "● offline mode"}
            </Badge>
          </div>
          <p className="mt-2 text-xs leading-relaxed text-muted">{ai.detail}</p>
        </CardContent>
      </Card>

      {/* Paths management */}
      <Card className="mt-4">
        <CardContent className="p-6">
          <h2 className="text-sm font-bold">Your skill trees</h2>
          {paths.length === 0 ? (
            <p className="mt-2 text-xs text-muted">No paths yet.</p>
          ) : (
            <ul className="mt-3 divide-y divide-edge">
              {paths.map((p) => (
                <li key={p.id} className="flex items-center justify-between gap-3 py-2.5">
                  <span className="min-w-0 truncate text-sm">
                    {p.emoji} {p.title}
                    {p.status === "completed" && (
                      <span className="ml-2 text-xs text-gold">✓ done</span>
                    )}
                  </span>
                  <DeletePathButton pathId={p.id} title={p.title} />
                </li>
              ))}
            </ul>
          )}
          <p className="mt-3 text-[11px] text-muted">
            Deleting a path permanently removes its nodes, cards, and history.
          </p>
        </CardContent>
      </Card>

      {/* Data & privacy */}
      <Card className="mt-4">
        <CardContent className="p-6">
          <div className="flex items-center gap-2">
            <ShieldCheck className="size-4 text-primary" />
            <h2 className="text-sm font-bold">Your data, your rules</h2>
          </div>
          <p className="mt-2 text-xs leading-relaxed text-muted">
            Everything you learn here belongs to you. Export the lot as JSON
            anytime. We don't sell your data, share it, or train models on it.
            Learner answers are sent to the AI provider only to be graded —
            nothing more.
          </p>
          <div className="mt-4 flex flex-wrap gap-3">
            <ExportButton />
            {user.isDemo && <ResetDemoButton />}
          </div>
          {user.isDemo && (
            <p className="mt-3 text-[11px] text-muted">
              You're on the shared demo account — reset restores the original
              seeded state.
            </p>
          )}
        </CardContent>
      </Card>

      {/* Plan (freemium copy, no payments in MVP) */}
      <Card className="mt-4">
        <CardContent className="p-6">
          <div className="flex items-center justify-between">
            <h2 className="text-sm font-bold">Plan</h2>
            <Badge>Free · early access</Badge>
          </div>
          <p className="mt-2 text-xs leading-relaxed text-muted">
            Everything is free during early access. Pro — unlimited paths,
            priority generation, and advanced tutor — is coming soon.
          </p>
        </CardContent>
      </Card>
    </div>
  );
}
