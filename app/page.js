"use client";
import { useMemo, useState } from "react";
import "./globals.css";
import { ALL_MATCHES, GROUPS, VENUES, TOURNAMENT, teamsList } from "./data/fixtures";

const STAGES = ["All", "Group", "Round of 32", "Round of 16", "Quarter-final", "Semi-final", "Third place", "Final"];

function formatDay(iso) {
  const d = new Date(iso + "T12:00:00");
  return d.toLocaleDateString(undefined, { weekday: "long", month: "long", day: "numeric" });
}

export default function Page() {
  const [team, setTeam] = useState("Colombia");
  const [stage, setStage] = useState("All");
  const [query, setQuery] = useState("");

  const teams = useMemo(() => ["All teams", ...teamsList()], []);

  const filtered = useMemo(() => {
    return ALL_MATCHES.filter((m) => {
      if (team !== "All teams" && m.home !== team && m.away !== team) return false;
      if (stage !== "All" && !m.stage.startsWith(stage)) return false;
      if (query) {
        const q = query.toLowerCase();
        if (![m.home, m.away, m.venue, m.stage, m.label || ""].some((s) => String(s).toLowerCase().includes(q))) return false;
      }
      return true;
    });
  }, [team, stage, query]);

  const byDay = useMemo(() => {
    const map = new Map();
    for (const m of filtered) {
      if (!map.has(m.date)) map.set(m.date, []);
      map.get(m.date).push(m);
    }
    return Array.from(map.entries()).sort((a, b) => a[0].localeCompare(b[0]));
  }, [filtered]);

  const colombiaGroup = Object.entries(GROUPS).find(([, t]) => t.includes("Colombia"));

  return (
    <>
      <header className="header">
        <div style={{ maxWidth: 1100, margin: "0 auto" }}>
          <h1><span className="flag-strip" />{TOURNAMENT.name}</h1>
          <div className="sub">
            {TOURNAMENT.startDate} → {TOURNAMENT.endDate} · {TOURNAMENT.hosts.join(" · ")} · 48 teams · 104 matches
          </div>
        </div>
      </header>

      <main className="container">
        {colombiaGroup && (
          <div className="notice">
            🇨🇴 Colombia is in <strong>Group {colombiaGroup[0]}</strong> with {colombiaGroup[1].filter((t) => t !== "Colombia").join(", ")}.
          </div>
        )}

        <div className="controls">
          <label>Team
            <br />
            <select value={team} onChange={(e) => setTeam(e.target.value)}>
              {teams.map((t) => <option key={t} value={t}>{t}</option>)}
            </select>
          </label>
          <label>Stage
            <br />
            <select value={stage} onChange={(e) => setStage(e.target.value)}>
              {STAGES.map((s) => <option key={s} value={s}>{s}</option>)}
            </select>
          </label>
          <label>Search
            <br />
            <input placeholder="team, venue, round…" value={query} onChange={(e) => setQuery(e.target.value)} />
          </label>
          <button className="chip active" onClick={() => { setTeam("Colombia"); setStage("All"); setQuery(""); }}>
            Reset to Colombia 🇨🇴
          </button>
        </div>

        {byDay.length === 0 && (
          <div className="notice">No matches match these filters.</div>
        )}

        {byDay.map(([day, matches]) => (
          <div key={day} className="day-group">
            <div className="day-header">{formatDay(day)}</div>
            {matches.map((m) => {
              const v = VENUES[m.venue] || { name: m.venue, city: "", country: "" };
              const isCol = m.home === "Colombia" || m.away === "Colombia";
              return (
                <div key={m.id} className={"match" + (isCol ? " colombia" : "")}>
                  <div>
                    <div className="time">{m.time}</div>
                    <div className="stage">{m.stage}</div>
                  </div>
                  <div className="teams">
                    <strong>{m.home}</strong>
                    <span className="versus">vs</span>
                    <strong>{m.away}</strong>
                    {m.label && m.home === "TBD" && (
                      <div className="stage" style={{ marginTop: 4 }}>{m.label}</div>
                    )}
                  </div>
                  <div className="venue">{v.name}<br />{v.city}{v.country ? `, ${v.country}` : ""}</div>
                </div>
              );
            })}
          </div>
        ))}

        <div className="footer">
          Built for fun. Edit <code>app/data/fixtures.js</code> to update teams, dates, times, or venues.
        </div>
      </main>
    </>
  );
}
