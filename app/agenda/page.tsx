"use client";

import React from "react";
import { getUser, signOut } from "@/lib/auth/simpleAuth";
import {
  addEvent,
  eventsForDate,
  removeEvent,
  CalendarEvent,
} from "@/lib/calendar/eventsStore";
import { downloadIcs, makeIcs } from "@/lib/ics/makeIcs";

function pad2(n: number) {
  return String(n).padStart(2, "0");
}

function sameDay(a: Date, b: Date) {
  return (
    a.getFullYear() === b.getFullYear() &&
    a.getMonth() === b.getMonth() &&
    a.getDate() === b.getDate()
  );
}

export default function AgendaPage() {
  const user = getUser();

  React.useEffect(() => {
    if (!user) {
      window.location.href = "/login";
    }
  }, [user]);

  const [selectedDate, setSelectedDate] = React.useState(new Date());
  const [title, setTitle] = React.useState("");

  if (!user) return null;

  const events = eventsForDate(selectedDate);

  function handleAdd() {
    if (!title.trim()) {
      alert("Digite um título");
      return;
    }

    addEvent({
      title: title.trim(),
      date: selectedDate,
    });

    setTitle("");
  }

  function handleExport() {
    const all = eventsForDate(selectedDate);
    if (!all.length) {
      alert("Sem eventos para exportar");
      return;
    }
    downloadIcs(makeIcs(all));
  }

  return (
    <main style={{ padding: 24 }}>
      <header
        style={{
          display: "flex",
          justifyContent: "space-between",
          marginBottom: 24,
        }}
      >
        <h1>Agenda Docente</h1>
        <button onClick={() => signOut()}>Sair</button>
      </header>

      <section style={{ marginBottom: 16 }}>
        <input
          type="date"
          value={`${selectedDate.getFullYear()}-${pad2(
            selectedDate.getMonth() + 1
          )}-${pad2(selectedDate.getDate())}`}
          onChange={(e) => setSelectedDate(new Date(e.target.value))}
        />
      </section>

      <section style={{ display: "flex", gap: 8, marginBottom: 16 }}>
        <input
          placeholder="Novo evento"
          value={title}
          onChange={(e) => setTitle(e.target.value)}
        />
        <button onClick={handleAdd}>Adicionar</button>
      </section>

      <ul>...<ul>
        {events.map((ev) => (
          <li key={ev.id} style={{ marginBottom: 6 }}>
            {ev.title}{" "}
            <button onClick={() => removeEvent(ev.id)}>X</button>
          </li>
        ))}
      </ul>

      <button style={{ marginTop: 16 }} onClick={handleExport}>
        Exportar .ics
      </button> ...>Exportar .ics</ button>
      return (
        <main>
          {/* todo o JSX fica dentro */}
        </main>
   );
  }
