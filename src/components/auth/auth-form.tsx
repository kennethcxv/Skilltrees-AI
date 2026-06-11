"use client";

import { useRouter, useSearchParams } from "next/navigation";
import { useState } from "react";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { z } from "zod";
import { Button } from "@/components/ui/button";
import { FieldError, Input, Label } from "@/components/ui/input";
import { Spinner } from "@/components/ui/spinner";
import { loginSchema, signupSchema } from "@/lib/validation/inputs";

type Mode = "login" | "signup";
type SignupValues = z.infer<typeof signupSchema>;
type LoginValues = z.infer<typeof loginSchema>;

export function AuthForm({ mode }: { mode: Mode }) {
  const router = useRouter();
  const search = useSearchParams();
  const next = search.get("next") ?? "/dashboard";
  const [serverError, setServerError] = useState<string | null>(null);
  const [submitting, setSubmitting] = useState(false);

  const schema = mode === "signup" ? signupSchema : loginSchema;
  const form = useForm<SignupValues | LoginValues>({
    resolver: zodResolver(schema as never),
    defaultValues: mode === "signup" ? { name: "", email: "", password: "" } : { email: "", password: "" },
  });

  async function onSubmit(values: SignupValues | LoginValues) {
    setServerError(null);
    setSubmitting(true);
    try {
      const res = await fetch(`/api/auth/${mode}`, {
        method: "POST",
        headers: { "content-type": "application/json" },
        body: JSON.stringify(values),
      });
      const data = await res.json();
      if (!res.ok) {
        setServerError(data.error ?? "Something went wrong");
        return;
      }
      router.push(next);
      router.refresh();
    } catch {
      setServerError("Network error — try again");
    } finally {
      setSubmitting(false);
    }
  }

  const errors = form.formState.errors as Record<string, { message?: string } | undefined>;

  return (
    <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-4">
      {mode === "signup" && (
        <div>
          <Label htmlFor="name">Name</Label>
          <Input id="name" placeholder="Ada Lovelace" autoComplete="name" {...form.register("name" as never)} />
          <FieldError message={errors.name?.message} />
        </div>
      )}
      <div>
        <Label htmlFor="email">Email</Label>
        <Input
          id="email"
          type="email"
          placeholder="you@example.com"
          autoComplete="email"
          {...form.register("email" as never)}
        />
        <FieldError message={errors.email?.message} />
      </div>
      <div>
        <Label htmlFor="password">Password</Label>
        <Input
          id="password"
          type="password"
          placeholder={mode === "signup" ? "At least 8 characters" : "Your password"}
          autoComplete={mode === "signup" ? "new-password" : "current-password"}
          {...form.register("password" as never)}
        />
        <FieldError message={errors.password?.message} />
      </div>

      {serverError && (
        <p className="rounded-xl border border-danger/30 bg-danger/10 px-4 py-2.5 text-sm text-danger">
          {serverError}
        </p>
      )}

      <Button type="submit" size="lg" className="w-full" disabled={submitting}>
        {submitting ? <Spinner className="border-t-[#06281a]" /> : null}
        {mode === "signup" ? "Create my account" : "Sign in"}
      </Button>
    </form>
  );
}
