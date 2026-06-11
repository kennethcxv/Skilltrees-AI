import Link from "next/link";
import { redirect } from "next/navigation";
import { Logo } from "@/components/logo";
import { getCurrentUser } from "@/lib/auth/server";

export default async function AuthLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  const user = await getCurrentUser();
  if (user) redirect("/dashboard");

  return (
    <main className="flex flex-1 flex-col items-center px-5 py-10">
      <Link href="/" className="mb-10">
        <Logo />
      </Link>
      <div className="glass-strong w-full max-w-md animate-rise rounded-3xl p-8">
        {children}
      </div>
    </main>
  );
}
