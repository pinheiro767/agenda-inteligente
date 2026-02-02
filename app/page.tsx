"use client";

import React from "react";
import { signIn, getUser } from "@/lib/auth/simpleAuth";

export default function LoginPage() {
  const [email, setEmail] = React.useState("");
  const [msg, setMsg] = React.useState<string | null>(null);

  React.useEffect(() => {
    const u = getUser();
    if (u) window.location.href = "/agenda";
  }, []);

  function onSubmit(e: React.FormEvent) {
    e.preventDefault();
    const cleaned = email.trim().toLowerCase();

    if (!cleaned || !cleaned.includes("@")) {
      setMsg("Digite um e-mail válido.");
      return;
    }

    signIn(cleaned);
    window.location.href = "/agenda";
  }

  return (
    <main style={{ padding: 24, maxWidth: 520, margin: "0 auto" }}>
      <h1 style={{ marginTop: 0 }}>Login</h1>
      <p style={{ marginTop: 6, opacity: 0.85 }}>
        Login simples (local) só para destravar a agenda.
      </p>

      <form onSubmit={onSubmit} style={{ marginTop: 16, display: "grid", gap: 10 }}>
        <label style={{ fontSize: 14 }}>
          Seu e-mail
          <input
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            placeholder="ex: claudia@uem.br"
            style={{
              width: "100%",
              padding: 10,
              borderRadius: 10,
              border: "1px solid #ddd",
              marginTop: 6,
            }}
          />
        </label>

        {msg && (
          <div style={{ padding: 10, borderRadius: 10, border: "1px solid #f1c", color: "#a0005a" }}>
            {msg}
          </div>
        )}

        <button
          type="submit"
          style={{
            padding: "10px 12px",
            borderRadius: 10,
            border: "1px solid #111",
            background: "#111",
            color: "#fff",
            cursor: "pointer",
          }}
        >
          Entrar
        </button>

        <a href="/" style={{ fontSize: 14 }}>
          Voltar para Home
        </a>
      </form>
    </main>
  );
}
