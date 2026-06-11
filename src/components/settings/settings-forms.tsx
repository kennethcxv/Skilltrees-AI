"use client";

import { Download, RotateCcw, Trash2 } from "lucide-react";
import { useRouter } from "next/navigation";
import { useState } from "react";
import { Button } from "@/components/ui/button";
import { Input, Label } from "@/components/ui/input";
import { Spinner } from "@/components/ui/spinner";

export function ProfileForm({ initialName }: { initialName: string }) {
  const router = useRouter();
  const [name, setName] = useState(initialName);
  const [saving, setSaving] = useState(false);
  const [saved, setSaved] = useState(false);

  async function save() {
    setSaving(true);
    setSaved(false);
    try {
      const res = await fetch("/api/account", {
        method: "PATCH",
        headers: { "content-type": "application/json" },
        body: JSON.stringify({ name }),
      });
      if (res.ok) {
        setSaved(true);
        router.refresh();
      }
    } finally {
      setSaving(false);
    }
  }

  return (
    <div className="flex items-end gap-3">
      <div className="flex-1">
        <Label htmlFor="name">Display name</Label>
        <Input id="name" value={name} onChange={(e) => setName(e.target.value)} maxLength={60} />
      </div>
      <Button onClick={save} disabled={saving || name.trim().length === 0}>
        {saving ? <Spinner className="border-t-[#06281a]" /> : null}
        {saved ? "Saved ✓" : "Save"}
      </Button>
    </div>
  );
}

export function ExportButton() {
  return (
    <a href="/api/account/export" download>
      <Button variant="secondary">
        <Download className="size-4" /> Export my data (JSON)
      </Button>
    </a>
  );
}

export function ResetDemoButton() {
  const router = useRouter();
  const [busy, setBusy] = useState(false);
  const [confirming, setConfirming] = useState(false);

  async function reset() {
    setBusy(true);
    try {
      const res = await fetch("/api/account/reset-demo", { method: "POST" });
      if (res.ok) {
        router.push("/dashboard");
        router.refresh();
      }
    } finally {
      setBusy(false);
      setConfirming(false);
    }
  }

  if (!confirming) {
    return (
      <Button variant="outline" onClick={() => setConfirming(true)}>
        <RotateCcw className="size-4" /> Reset demo data
      </Button>
    );
  }
  return (
    <div className="flex flex-wrap items-center gap-2">
      <span className="text-xs text-muted">Wipe and re-seed everything?</span>
      <Button variant="danger" size="sm" onClick={reset} disabled={busy}>
        {busy ? <Spinner /> : null} Yes, reset
      </Button>
      <Button variant="ghost" size="sm" onClick={() => setConfirming(false)}>
        Cancel
      </Button>
    </div>
  );
}

export function DeletePathButton({ pathId, title }: { pathId: string; title: string }) {
  const router = useRouter();
  const [busy, setBusy] = useState(false);
  const [confirming, setConfirming] = useState(false);

  async function remove() {
    setBusy(true);
    try {
      const res = await fetch(`/api/paths/${pathId}`, { method: "DELETE" });
      if (res.ok) router.refresh();
    } finally {
      setBusy(false);
    }
  }

  if (!confirming) {
    return (
      <Button
        variant="ghost"
        size="sm"
        onClick={() => setConfirming(true)}
        aria-label={`Delete ${title}`}
      >
        <Trash2 className="size-4 text-danger" />
      </Button>
    );
  }
  return (
    <div className="flex items-center gap-1.5">
      <Button variant="danger" size="sm" onClick={remove} disabled={busy}>
        {busy ? <Spinner /> : "Delete"}
      </Button>
      <Button variant="ghost" size="sm" onClick={() => setConfirming(false)}>
        Keep
      </Button>
    </div>
  );
}
