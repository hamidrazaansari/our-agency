"use client";

import { useEffect, useMemo, useState, type FormEvent } from "react";

type Row = {
  id: string;
  intent: string;
  services: string[];
  name: string;
  email: string;
  company: string;
  message: string;
  createdAt: string;
};
type Data = { admin: { name: string; email: string }; submissions: Row[] };

const fmt = new Intl.DateTimeFormat("en-IN", { dateStyle: "medium", timeStyle: "short" });

export function AdminApp() {
  const [state, setState] = useState<"loading" | "login" | "ready">("loading");
  const [data, setData] = useState<Data | null>(null);
  const [error, setError] = useState<string | null>(null);
  const [busy, setBusy] = useState(false);
  const [q, setQ] = useState("");
  const [open, setOpen] = useState<string | null>(null);

  async function load() {
    setError(null);
    const res = await fetch("/api/admin/submissions", { cache: "no-store" });
    if (res.status === 401) return setState("login");
    if (!res.ok) {
      setError("Could not load submissions.");
      return setState((s) => (s === "loading" ? "login" : s));
    }
    setData(await res.json());
    setState("ready");
  }

  useEffect(() => {
    // eslint-disable-next-line react-hooks/set-state-in-effect -- initial fetch on mount
    load();
  }, []);

  async function login(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const fd = new FormData(e.currentTarget);
    setBusy(true);
    setError(null);
    const res = await fetch("/api/auth/login", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ email: fd.get("email"), password: fd.get("password") }),
    });
    setBusy(false);
    if (!res.ok) {
      const d = (await res.json().catch(() => ({}))) as { error?: string };
      return setError(d.error || "Login failed");
    }
    await load();
  }

  async function logout() {
    await fetch("/api/auth/logout", { method: "POST" });
    setData(null);
    setState("login");
  }

  async function remove(id: string) {
    if (!confirm("Delete this submission? This cannot be undone.")) return;
    const res = await fetch(`/api/admin/submissions?id=${id}`, { method: "DELETE" });
    if (res.status === 401) return setState("login");
    if (res.ok) setData((d) => d && { ...d, submissions: d.submissions.filter((r) => r.id !== id) });
  }

  const rows = useMemo(() => {
    const all = data?.submissions ?? [];
    const t = q.trim().toLowerCase();
    if (!t) return all;
    return all.filter((r) =>
      [r.name, r.email, r.company, r.message, r.intent, r.services.join(" ")].join(" ").toLowerCase().includes(t),
    );
  }, [data, q]);

  function exportCsv() {
    const head = ["Date", "Type", "Name", "Email", "Company", "Services", "Message"];
    const esc = (v: string) => `"${v.replace(/"/g, '""')}"`;
    const lines = [head, ...rows.map((r) => [fmt.format(new Date(r.createdAt)), r.intent, r.name, r.email, r.company, r.services.join("; "), r.message])];
    const blob = new Blob(["﻿" + lines.map((l) => l.map(esc).join(",")).join("\n")], { type: "text/csv;charset=utf-8" });
    const a = document.createElement("a");
    a.href = URL.createObjectURL(blob);
    a.download = `submissions-${new Date().toISOString().slice(0, 10)}.csv`;
    a.click();
    URL.revokeObjectURL(a.href);
  }

  if (state === "loading") {
    return (
      <main className="adm adm-center">
        <p className="adm-dim">Loading…</p>
      </main>
    );
  }

  if (state === "login") {
    return (
      <main className="adm adm-center">
        <form className="adm-card adm-login" onSubmit={login}>
          {/* eslint-disable-next-line @next/next/no-img-element -- brand logo */}
          <img src="/logo.png" alt="makemybiznes" className="adm-logo" />
          <h1>Admin sign in</h1>
          <label>
            <span>Email</span>
            <input type="email" name="email" autoComplete="username" required autoFocus />
          </label>
          <label>
            <span>Password</span>
            <input type="password" name="password" autoComplete="current-password" required />
          </label>
          {error && <p className="adm-err" role="alert">{error}</p>}
          <button className="adm-btn" type="submit" disabled={busy}>
            {busy ? "Signing in…" : "Sign in"}
          </button>
        </form>
      </main>
    );
  }

  return (
    <main className="adm">
      <header className="adm-top">
        <div className="adm-brand">
          {/* eslint-disable-next-line @next/next/no-img-element -- brand logo */}
          <img src="/logo.png" alt="makemybiznes" className="adm-logo" />
          <span className="adm-tag">Admin</span>
        </div>
        <div className="adm-me">
          <span className="adm-dim">{data?.admin.name}</span>
          <button className="adm-btn ghost" onClick={logout}>Log out</button>
        </div>
      </header>

      <section className="adm-bar">
        <div>
          <h1>Form submissions</h1>
          <p className="adm-dim">
            {data?.submissions.length ?? 0} total{q && ` · ${rows.length} matching`}
          </p>
        </div>
        <div className="adm-tools">
          <input className="adm-search" placeholder="Search name, email, message…" value={q} onChange={(e) => setQ(e.target.value)} />
          <button className="adm-btn ghost" onClick={load}>Refresh</button>
          <button className="adm-btn" onClick={exportCsv} disabled={!rows.length}>Export CSV</button>
        </div>
      </section>

      {error && <p className="adm-err">{error}</p>}

      {rows.length === 0 ? (
        <div className="adm-card adm-empty">{q ? "Nothing matches your search." : "No submissions yet."}</div>
      ) : (
        <div className="adm-card adm-table-wrap">
          <table className="adm-table">
            <thead>
              <tr>
                <th>Date</th>
                <th>Type</th>
                <th>Name</th>
                <th>Email</th>
                <th>Company</th>
                <th>Message</th>
                <th />
              </tr>
            </thead>
            <tbody>
              {rows.map((r) => (
                <tr key={r.id} className={open === r.id ? "open" : undefined} onClick={() => setOpen(open === r.id ? null : r.id)}>
                  <td className="adm-nowrap adm-dim">{fmt.format(new Date(r.createdAt))}</td>
                  <td>
                    <span className={r.intent === "Question" ? "adm-pill q" : "adm-pill"}>{r.intent}</span>
                  </td>
                  <td className="adm-nowrap"><b>{r.name}</b></td>
                  <td>
                    <a href={`mailto:${r.email}`} onClick={(e) => e.stopPropagation()}>{r.email}</a>
                  </td>
                  <td>{r.company || <span className="adm-dim">—</span>}</td>
                  <td className="adm-msg">
                    {r.services.length > 0 && (
                      <div className="adm-svcs">
                        {r.services.map((s) => (
                          <span key={s}>{s}</span>
                        ))}
                      </div>
                    )}
                    <p>{r.message}</p>
                  </td>
                  <td>
                    <button
                      className="adm-del"
                      title="Delete"
                      aria-label={`Delete submission from ${r.name}`}
                      onClick={(e) => {
                        e.stopPropagation();
                        remove(r.id);
                      }}
                    >
                      ✕
                    </button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}
    </main>
  );
}
