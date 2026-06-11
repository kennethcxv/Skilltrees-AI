import { AppNav } from "@/components/nav/app-nav";
import { requireUser } from "@/lib/auth/server";
import { db } from "@/lib/db";
import { levelFromXp } from "@/lib/learning/progression";

export default async function AppLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  const user = await requireUser();
  const reviewDue = await db.flashcard.count({
    where: { path: { userId: user.id }, nextReviewAt: { lte: new Date() } },
  });

  return (
    <div className="flex min-h-screen w-full">
      <AppNav
        xp={user.xp}
        streak={user.streak}
        level={levelFromXp(user.xp)}
        reviewDue={reviewDue}
      />
      <main className="min-w-0 flex-1 pb-24 sm:pb-8">{children}</main>
    </div>
  );
}
