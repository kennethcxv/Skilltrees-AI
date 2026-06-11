import type { Metadata } from "next";
import Link from "next/link";
import { Suspense } from "react";
import { AuthForm } from "@/components/auth/auth-form";
import { DemoButton } from "@/components/landing/demo-button";

export const metadata: Metadata = { title: "Create account" };

export default function SignupPage() {
  return (
    <>
      <h1 className="text-2xl font-bold">Plant your first tree</h1>
      <p className="mt-1 text-sm text-muted">
        Free forever for your first paths. Your progress, XP and streak — saved.
      </p>
      <div className="mt-6">
        <Suspense>
          <AuthForm mode="signup" />
        </Suspense>
      </div>
      <div className="mt-4 flex justify-center">
        <DemoButton label="Just exploring? Try the demo" />
      </div>
      <p className="mt-6 text-center text-sm text-muted">
        Already have an account?{" "}
        <Link href="/login" className="font-semibold text-primary hover:underline">
          Sign in
        </Link>
      </p>
      <p className="mt-4 text-center text-[11px] leading-relaxed text-muted/70">
        Privacy-first: your learning data is yours. Export or delete it anytime
        from Settings.
      </p>
    </>
  );
}
