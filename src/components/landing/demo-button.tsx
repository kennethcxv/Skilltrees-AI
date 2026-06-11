"use client";

import { Play } from "lucide-react";
import { useRouter } from "next/navigation";
import { useState } from "react";
import { Button } from "@/components/ui/button";
import { Spinner } from "@/components/ui/spinner";

/** One-click demo: logs into the seeded demo account and opens the dashboard. */
export function DemoButton({ label = "View demo path" }: { label?: string }) {
  const router = useRouter();
  const [loading, setLoading] = useState(false);

  async function startDemo() {
    setLoading(true);
    try {
      const res = await fetch("/api/auth/demo", { method: "POST" });
      if (!res.ok) throw new Error();
      router.push("/dashboard");
      router.refresh();
    } catch {
      setLoading(false);
    }
  }

  return (
    <Button size="lg" variant="secondary" onClick={startDemo} disabled={loading}>
      {loading ? <Spinner /> : <Play className="size-4" />}
      {label}
    </Button>
  );
}
