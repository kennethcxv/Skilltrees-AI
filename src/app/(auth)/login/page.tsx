import type { Metadata } from "next";
import Link from "next/link";
import { Suspense } from "react";
import { AuthForm } from "@/components/auth/auth-form";
import { DemoButton } from "@/components/landing/demo-button";

export const metadata: Metadata = { title: "Sign in" };

export default function LoginPage() {
  return (
    <>
      <h1 className="text-2xl font-bold">Welcome back</h1>
      <p className="mt-1 text-sm text-muted">
        Your streak missed you. Pick up where you left off.
      </p>
      <div className="mt-6">
        <Suspense>
          <AuthForm mode="login" />
        </Suspense>
      </div>
      <div className="mt-4 flex justify-center">
        <DemoButton label="Just exploring? Try the demo" />
      </div>
      <p className="mt-6 text-center text-sm text-muted">
        New here?{" "}
        <Link href="/signup" className="font-semibold text-primary hover:underline">
          Create an account
        </Link>
      </p>
    </>
  );
}
