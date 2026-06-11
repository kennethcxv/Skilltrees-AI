import type { Metadata } from "next";
import { Suspense } from "react";
import { CreatePathForm } from "@/components/create/create-path-form";

export const metadata: Metadata = { title: "Create a skill tree" };

export default function CreatePage() {
  return (
    <div className="mx-auto w-full max-w-2xl px-5 py-10">
      <h1 className="text-2xl font-extrabold tracking-tight sm:text-3xl">
        Plant a new skill tree
      </h1>
      <p className="mt-2 text-sm text-muted">
        Tell us what you want to learn and how you like to learn it. We'll
        design the curriculum.
      </p>
      <div className="glass mt-8 rounded-3xl p-6 sm:p-8">
        <Suspense>
          <CreatePathForm />
        </Suspense>
      </div>
    </div>
  );
}
