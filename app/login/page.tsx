"use client";

import React, { useState } from "react";
import { useRouter } from "next/navigation";
import { signIn } from "@/lib/auth/simpleAuth";

export default function LoginPage() {
  const router = useRouter();
  const [email, setEmail] = useState("");
  const [error, setError] = useState<string | null>(null);
  const [loading, setLoading] = useState(false);

  function handleSubmit(e: React.FormEvent) {
    e.preventDefault();

    if (loading) return; // evita duplo clique
    setError(null);

    const v = email.trim();
    if (!v) {
      setError("Digite seu e-mail");
      return;
    }

    setLoading(true);

    // login local
    signIn(v);

    // pequeno delay para garantir que o localStorage foi escrito
    setTimeout(() => {
      router.replace("/agenda");
    }, 100);
  }

  return (
    <main style={{ maxWidth: 520, margin: "40px auto", padding: 16 }}>
      <h1 style={{ fontSize: 40, marginBottom: 6 }}>Login</h1>
      <p style={{ opacity: 0.8, marginBottom: 18 }}>
        Login simples (local) só para destravar a agenda.
      </p>

      <form onSubmit={handleSubmit} style={{ display: "grid", gap: 12 }}>
        <input
          value={email}
          onChange={(e) => setEmail(e.target.value)}
          placeholder="ex: claudia@uem.br"
          style={{
            padding: 12,
            borderRadius: 10,
            border: "1px solid #ccc",
            fontSize: 16,
          }}
        />

        {error && <div style={{ color: "crimson" }}>{error}</div>}

        <button
          type="submit"
          disabled={loading}
          style={{
            padding: 12,
            borderRadius: 10,
            border: "1px solid #222",
            fontSize: 16,
            cursor: loading ? "not-allowed" : "pointer",
          }}
        >
          {loading ? "Entrando..." : "Entrar"}
        </button>

        <a href="/">Voltar para Home</a>
      </form>
    </main>
  );
}
