"use client";

import { useState, useEffect, useCallback } from "react";
import Link from "next/link";
import { GROUPS, GROUP_MATCHES, KNOCKOUT_ROUNDS, COUNTRIES } from "@/data/schedule";
import type { PosterData, Scores } from "@/lib/poster";
import { scoresKey } from "@/lib/poster";

interface Props {
  posterId: string;
  posterData: PosterData;
}

export default function PosterClient({ posterId, posterData }: Props) {
  const [scores, setScores] = useState<Scores>({});
  const [copied, setCopied] = useState(false);
  const country = COUNTRIES[posterData.country];

  useEffect(() => {
    try {
      const saved = localStorage.getItem(scoresKey(posterId));
      if (saved) setScores(JSON.parse(saved));
    } catch {}
  }, [posterId]);

  useEffect(() => {
    try {
      localStorage.setItem(scoresKey(posterId), JSON.stringify(scores));
    } catch {}
  }, [posterId, scores]);

  const updateScore = useCallback(
    (matchId: string, side: "home" | "away", value: string) => {
      setScores((prev) => ({
        ...prev,
        [matchId]: {
          ...prev[matchId],
          home: prev[matchId]?.home ?? "",
          away: prev[matchId]?.away ?? "",
          [side]: value.replace(/[^0-9]/g, "").slice(0, 2),
        },
      }));
    },
    []
  );

  const copyLink = useCallback(async () => {
    await navigator.clipboard.writeText(window.location.href);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  }, []);

  const completedMatches = Object.values(scores).filter(
    (s) => s.home !== "" && s.away !== ""
  ).length;
  const totalGroupMatches = GROUP_MATCHES.length;

  return (
    <div className="min-h-screen retro-texture">
      {/* Top bar */}
      <header
        className="no-print sticky top-0 z-50"
        style={{
          background: "rgba(253,249,240,0.92)",
          backdropFilter: "blur(10px)",
          borderBottom: "1.5px solid var(--border)",
        }}
      >
        <div className="max-w-screen-xl mx-auto px-4 py-3 flex items-center justify-between gap-4">
          <div className="flex items-center gap-3">
            <Link
              href="/"
              className="transition-opacity hover:opacity-50"
              style={{ color: "var(--faded)" }}
            >
              <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M10 19l-7-7m0 0l7-7m-7 7h18" />
              </svg>
            </Link>
            <div>
              <div className="font-display text-sm" style={{ color: "var(--ink)", letterSpacing: "0.05em" }}>
                {country?.flag} {posterData.name.toUpperCase()}
              </div>
              <div className="text-xs" style={{ color: "var(--faded)" }}>
                {completedMatches}/{totalGroupMatches} groepsduels ingevuld
              </div>
            </div>
          </div>
          <div className="flex items-center gap-2">
            <button
              onClick={copyLink}
              className="flex items-center gap-2 px-4 py-2 text-sm font-medium transition-all hover:opacity-70"
              style={{
                background: "transparent",
                border: "1.5px solid var(--border)",
                color: "var(--faded)",
                borderRadius: "2px",
              }}
            >
              {copied ? (
                <>
                  <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor" style={{ color: "var(--amber)" }}>
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                  </svg>
                  Gekopieerd!
                </>
              ) : (
                <>
                  <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M8 5H6a2 2 0 00-2 2v12a2 2 0 002 2h10a2 2 0 002-2v-1M8 5a2 2 0 002 2h2a2 2 0 002-2M8 5a2 2 0 012-2h2a2 2 0 012 2m0 0h2a2 2 0 012 2v3m2 4H10m0 0l3-3m-3 3l3 3" />
                  </svg>
                  Link kopiëren
                </>
              )}
            </button>
            <Link
              href={`/poster/${posterId}/print`}
              className="font-display flex items-center gap-2 px-4 py-2 text-sm transition-all hover:opacity-90"
              style={{
                background: "var(--burgundy)",
                color: "var(--cream)",
                borderRadius: "2px",
                letterSpacing: "0.06em",
              }}
            >
              <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 17h2a2 2 0 002-2v-4a2 2 0 00-2-2H5a2 2 0 00-2 2v4a2 2 0 002 2h2m2 4h6a2 2 0 002-2v-4a2 2 0 00-2-2H9a2 2 0 00-2 2v4a2 2 0 002 2zm8-12V5a2 2 0 00-2-2H9a2 2 0 00-2 2v4h10z" />
              </svg>
              PRINT / BESTELLEN
            </Link>
          </div>
        </div>
      </header>

      {/* Poster area */}
      <div className="max-w-screen-xl mx-auto px-4 py-8">
        {/* Poster hero */}
        <div
          className="relative overflow-hidden mb-6"
          style={{
            background: "var(--burgundy)",
            border: "2px solid var(--dark)",
            borderRadius: "2px",
            boxShadow: "3px 3px 0 rgba(42,22,8,0.3)",
          }}
        >
          {/* Dot texture on hero */}
          <div
            className="absolute inset-0 pointer-events-none"
            style={{
              backgroundImage: "radial-gradient(rgba(255,255,255,0.04) 1px, transparent 1px)",
              backgroundSize: "18px 18px",
            }}
          />
          {/* Gold bottom border accent */}
          <div
            style={{
              position: "absolute",
              bottom: 0,
              left: 0,
              right: 0,
              height: "4px",
              background: "var(--amber)",
            }}
          />

          <div className="relative flex items-center justify-between p-6 sm:p-8">
            <div>
              <div
                className="font-display text-xs mb-3"
                style={{ color: "rgba(242,234,216,0.45)", letterSpacing: "0.2em" }}
              >
                WK VOETBAL 2026 · SPEELSCHEMA POSTER
              </div>
              <h1
                className="font-display leading-none mb-3"
                style={{
                  fontSize: "clamp(2.2rem, 5vw, 4rem)",
                  color: "var(--cream)",
                  letterSpacing: "0.03em",
                }}
              >
                {posterData.name.toUpperCase()}
              </h1>
              {/* Amber rule */}
              <div
                style={{
                  width: "48px",
                  height: "3px",
                  background: "var(--amber)",
                  borderRadius: "1px",
                  marginBottom: "10px",
                }}
              />
              <div
                className="text-sm"
                style={{ color: "rgba(242,234,216,0.45)", letterSpacing: "0.05em" }}
              >
                VS, Mexico &amp; Canada · 11 jun – 19 jul 2026
              </div>
            </div>
            <div className="text-right shrink-0 ml-6">
              <div style={{ fontSize: "4.5rem", lineHeight: 1 }}>{country?.flag ?? "🌍"}</div>
              <div
                className="font-display text-sm mt-2"
                style={{ color: "rgba(242,234,216,0.55)", letterSpacing: "0.05em" }}
              >
                {(country?.name ?? "Onbekend").toUpperCase()}
              </div>
            </div>
          </div>
        </div>

        {/* Progress bar */}
        <div
          className="rounded-sm p-4 mb-6 no-print"
          style={{
            background: "var(--paper)",
            border: "1.5px solid var(--border)",
          }}
        >
          <div className="flex justify-between mb-2">
            <span className="text-sm font-medium" style={{ color: "var(--faded)" }}>
              Voortgang groepsfase
            </span>
            <span
              className="font-display text-sm"
              style={{ color: "var(--amber)", letterSpacing: "0.05em" }}
            >
              {completedMatches} / {totalGroupMatches}
            </span>
          </div>
          <div
            className="h-2 rounded-sm overflow-hidden"
            style={{ background: "rgba(120,80,40,0.12)" }}
          >
            <div
              className="h-full rounded-sm transition-all duration-500"
              style={{
                width: `${(completedMatches / totalGroupMatches) * 100}%`,
                background: "linear-gradient(90deg, var(--burgundy), var(--amber))",
              }}
            />
          </div>
        </div>

        {/* Section label */}
        <div className="flex items-center gap-4 mb-4">
          <h2
            className="font-display text-xl"
            style={{ color: "var(--ink)", letterSpacing: "0.05em" }}
          >
            ⚽ GROEPSFASE
          </h2>
          <div style={{ flex: 1, height: "1px", background: "var(--border)" }} />
        </div>

        {/* Groups grid */}
        <div className="mb-8">
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-4">
            {GROUPS.map((group) => {
              const groupMatches = GROUP_MATCHES.filter((m) => m.group === group.id);
              return (
                <div
                  key={group.id}
                  className="group-card overflow-hidden"
                  style={{
                    background: "var(--paper)",
                    border: "1.5px solid var(--border)",
                    borderRadius: "2px",
                  }}
                >
                  {/* Group header — burgundy with amber left rule */}
                  <div
                    className="px-3 py-2 flex items-center justify-between"
                    style={{
                      background: "var(--burgundy)",
                      borderLeft: "4px solid var(--amber)",
                    }}
                  >
                    <span
                      className="font-display text-sm"
                      style={{ color: "var(--cream)", letterSpacing: "0.08em" }}
                    >
                      GROEP {group.id}
                    </span>
                    <div className="flex gap-1">
                      {group.teams.map((t) => (
                        <span key={t.code} className="text-sm">{t.flag}</span>
                      ))}
                    </div>
                  </div>

                  {/* Standings table */}
                  <div className="p-2">
                    <table className="w-full text-xs">
                      <thead>
                        <tr className="font-bold" style={{ color: "var(--border)" }}>
                          <th className="text-left py-1 pl-1 w-full" style={{ fontFamily: "var(--font-bebas), sans-serif", letterSpacing: "0.05em" }}>TEAM</th>
                          <th className="text-center px-1" style={{ fontFamily: "var(--font-bebas), sans-serif" }}>W</th>
                          <th className="text-center px-1" style={{ fontFamily: "var(--font-bebas), sans-serif" }}>G</th>
                          <th className="text-center px-1" style={{ fontFamily: "var(--font-bebas), sans-serif" }}>V</th>
                          <th className="text-center px-1" style={{ fontFamily: "var(--font-bebas), sans-serif" }}>+/-</th>
                          <th className="text-center px-1" style={{ fontFamily: "var(--font-bebas), sans-serif" }}>PTS</th>
                        </tr>
                      </thead>
                      <tbody>
                        {group.teams.map((team, idx) => {
                          let w = 0, d = 0, l = 0, gf = 0, ga = 0;
                          groupMatches.forEach((m) => {
                            const s = scores[m.id];
                            if (!s || s.home === "" || s.away === "") return;
                            const isHome = m.homeTeam === team.code;
                            const isAway = m.awayTeam === team.code;
                            if (!isHome && !isAway) return;
                            const homeGoals = parseInt(s.home) || 0;
                            const awayGoals = parseInt(s.away) || 0;
                            const teamGoals = isHome ? homeGoals : awayGoals;
                            const oppGoals = isHome ? awayGoals : homeGoals;
                            gf += teamGoals;
                            ga += oppGoals;
                            if (teamGoals > oppGoals) w++;
                            else if (teamGoals === oppGoals) d++;
                            else l++;
                          });
                          const pts = w * 3 + d;
                          const diff = gf - ga;
                          const played = w + d + l;

                          // Row highlight: top-2 get warm tints
                          let rowBg = "transparent";
                          if (idx === 0) rowBg = "rgba(201,132,10,0.1)";
                          else if (idx === 1) rowBg = "rgba(184,76,38,0.07)";

                          return (
                            <tr
                              key={team.code}
                              style={{
                                background: rowBg,
                                borderTop: "1px solid rgba(200,184,154,0.3)",
                              }}
                            >
                              <td className="py-1.5 pl-1">
                                <span className="mr-1">{team.flag}</span>
                                <span
                                  className="text-xs font-semibold"
                                  style={{ color: idx < 2 ? "var(--ink)" : "var(--faded)" }}
                                >
                                  {team.code}
                                </span>
                              </td>
                              <td className="text-center px-1" style={{ color: "var(--faded)" }}>
                                {played > 0 ? w : "–"}
                              </td>
                              <td className="text-center px-1" style={{ color: "var(--faded)" }}>
                                {played > 0 ? d : "–"}
                              </td>
                              <td className="text-center px-1" style={{ color: "var(--faded)" }}>
                                {played > 0 ? l : "–"}
                              </td>
                              <td className="text-center px-1 text-xs" style={{ color: "var(--border)" }}>
                                {played > 0 ? (diff >= 0 ? `+${diff}` : diff) : "–"}
                              </td>
                              <td
                                className="text-center px-1 font-black"
                                style={{
                                  color: pts > 0 ? "var(--amber)" : "var(--border)",
                                  fontFamily: "var(--font-bebas), sans-serif",
                                  fontSize: "0.9rem",
                                }}
                              >
                                {played > 0 ? pts : "–"}
                              </td>
                            </tr>
                          );
                        })}
                      </tbody>
                    </table>
                  </div>

                  {/* Match results */}
                  <div
                    className="p-2 space-y-1"
                    style={{ borderTop: "1px solid rgba(200,184,154,0.35)" }}
                  >
                    {groupMatches.map((match) => {
                      const home = COUNTRIES[match.homeTeam];
                      const away = COUNTRIES[match.awayTeam];
                      const s = scores[match.id];
                      const hasHome = s?.home !== "" && s?.home !== undefined;
                      const hasAway = s?.away !== "" && s?.away !== undefined;
                      return (
                        <div key={match.id} className="flex items-center gap-1 text-xs">
                          <span
                            className="w-10 shrink-0"
                            style={{ color: "var(--border)", fontSize: "0.6rem" }}
                          >
                            {match.date}
                          </span>
                          <span className="shrink-0">{home?.flag}</span>
                          <span className="shrink-0 font-medium" style={{ color: "var(--faded)" }}>
                            {match.homeTeam}
                          </span>
                          <input
                            type="text"
                            inputMode="numeric"
                            value={s?.home ?? ""}
                            onChange={(e) => updateScore(match.id, "home", e.target.value)}
                            className="score-cell w-6 shrink-0"
                            style={{
                              borderBottomColor: hasHome ? "var(--amber)" : "var(--border)",
                              color: hasHome ? "var(--amber)" : "var(--ink)",
                            }}
                            placeholder="·"
                            aria-label={`${match.homeTeam} score`}
                          />
                          <span className="shrink-0" style={{ color: "var(--border)" }}>:</span>
                          <input
                            type="text"
                            inputMode="numeric"
                            value={s?.away ?? ""}
                            onChange={(e) => updateScore(match.id, "away", e.target.value)}
                            className="score-cell w-6 shrink-0"
                            style={{
                              borderBottomColor: hasAway ? "var(--amber)" : "var(--border)",
                              color: hasAway ? "var(--amber)" : "var(--ink)",
                            }}
                            placeholder="·"
                            aria-label={`${match.awayTeam} score`}
                          />
                          <span className="shrink-0 font-medium" style={{ color: "var(--faded)" }}>
                            {match.awayTeam}
                          </span>
                          <span className="shrink-0">{away?.flag}</span>
                        </div>
                      );
                    })}
                  </div>
                </div>
              );
            })}
          </div>
        </div>

        {/* Section label */}
        <div className="flex items-center gap-4 mb-4">
          <h2
            className="font-display text-xl"
            style={{ color: "var(--ink)", letterSpacing: "0.05em" }}
          >
            🏆 KNOCK-OUTFASE
          </h2>
          <div style={{ flex: 1, height: "1px", background: "var(--border)" }} />
        </div>

        {/* Knockout rounds */}
        <div className="mb-8">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
            {KNOCKOUT_ROUNDS.map((round) => (
              <div
                key={round.round}
                className="group-card overflow-hidden"
                style={{
                  background: "var(--paper)",
                  border: round.round === "final"
                    ? "2px solid var(--amber)"
                    : "1.5px solid var(--border)",
                  borderRadius: "2px",
                  boxShadow: round.round === "final"
                    ? "2px 2px 0 rgba(201,132,10,0.3)"
                    : "none",
                }}
              >
                <div
                  className="px-3 py-2 flex items-center justify-between"
                  style={{
                    background: round.round === "final" ? "var(--amber)" : "var(--burgundy)",
                    borderLeft: round.round !== "final" ? "4px solid var(--amber)" : "none",
                  }}
                >
                  <span
                    className="font-display text-sm"
                    style={{
                      color: round.round === "final" ? "var(--ink)" : "var(--cream)",
                      letterSpacing: "0.08em",
                    }}
                  >
                    {round.label.toUpperCase()}
                  </span>
                  <span
                    className="text-xs"
                    style={{
                      color: round.round === "final"
                        ? "rgba(30,19,10,0.55)"
                        : "rgba(242,234,216,0.45)",
                    }}
                  >
                    {round.date}
                  </span>
                </div>
                <div className="p-3 space-y-1.5">
                  {round.slots.map((slot) => {
                    const s = scores[slot.id];
                    const hasHome = s?.home !== "" && s?.home !== undefined;
                    const hasAway = s?.away !== "" && s?.away !== undefined;
                    return (
                      <div key={slot.id} className="flex items-center gap-2 text-xs">
                        <span
                          className="flex-1 min-w-0 truncate"
                          style={{ color: "var(--faded)" }}
                        >
                          {slot.label}
                        </span>
                        <div className="flex items-center gap-1 shrink-0">
                          <input
                            type="text"
                            inputMode="numeric"
                            value={s?.home ?? ""}
                            onChange={(e) => updateScore(slot.id, "home", e.target.value)}
                            className="score-cell w-6"
                            style={{
                              borderBottomColor: hasHome ? "var(--amber)" : "var(--border)",
                              color: hasHome ? "var(--amber)" : "var(--ink)",
                            }}
                            placeholder="·"
                          />
                          <span style={{ color: "var(--border)" }}>:</span>
                          <input
                            type="text"
                            inputMode="numeric"
                            value={s?.away ?? ""}
                            onChange={(e) => updateScore(slot.id, "away", e.target.value)}
                            className="score-cell w-6"
                            style={{
                              borderBottomColor: hasAway ? "var(--amber)" : "var(--border)",
                              color: hasAway ? "var(--amber)" : "var(--ink)",
                            }}
                            placeholder="·"
                          />
                        </div>
                      </div>
                    );
                  })}
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Print/order CTA */}
        <div
          className="no-print p-6 text-center"
          style={{
            background: "var(--dark)",
            borderRadius: "2px",
            border: "2px solid var(--dark)",
          }}
        >
          {/* Stars decoration */}
          <div className="flex items-center gap-4 justify-center mb-4">
            <div style={{ flex: 1, maxWidth: "60px", height: "1px", background: "var(--amber)", opacity: 0.4 }} />
            <span style={{ color: "var(--amber)", opacity: 0.7 }}>★</span>
            <div style={{ flex: 1, maxWidth: "60px", height: "1px", background: "var(--amber)", opacity: 0.4 }} />
          </div>

          <h3
            className="font-display mb-2"
            style={{ fontSize: "2rem", color: "var(--cream)", letterSpacing: "0.05em" }}
          >
            WIL JE HEM OPHANGEN?
          </h3>
          <p className="mb-6" style={{ color: "rgba(242,234,216,0.55)", fontSize: "0.9rem" }}>
            Bestel een prachtige A3 print en gebruik een pen om de uitslagen bij te houden
          </p>
          <div className="flex flex-col sm:flex-row gap-3 justify-center">
            <Link
              href={`/poster/${posterId}/print`}
              className="font-display inline-flex items-center justify-center gap-2 px-6 py-3 text-lg transition-all hover:opacity-90"
              style={{
                background: "var(--cream)",
                color: "var(--ink)",
                borderRadius: "2px",
                letterSpacing: "0.06em",
              }}
            >
              <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 17h2a2 2 0 002-2v-4a2 2 0 00-2-2H5a2 2 0 00-2 2v4a2 2 0 002 2h2m2 4h6a2 2 0 002-2v-4a2 2 0 00-2-2H9a2 2 0 00-2 2v4a2 2 0 002 2zm8-12V5a2 2 0 00-2-2H9a2 2 0 00-2 2v4h10z" />
              </svg>
              PRINTVERSIE BEKIJKEN
            </Link>
            <Link
              href={`/bestellen?poster=${posterId}`}
              className="font-display inline-flex items-center justify-center gap-2 px-6 py-3 text-lg transition-all hover:opacity-90"
              style={{
                background: "var(--amber)",
                color: "var(--ink)",
                borderRadius: "2px",
                letterSpacing: "0.06em",
              }}
            >
              <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 3h2l.4 2M7 13h10l4-8H5.4M7 13L5.4 5M7 13l-2.293 2.293c-.63.63-.184 1.707.707 1.707H17m0 0a2 2 0 100 4 2 2 0 000-4zm-8 2a2 2 0 11-4 0 2 2 0 014 0z" />
              </svg>
              BESTEL ALS A3 PRINT
            </Link>
          </div>
        </div>
      </div>
    </div>
  );
}
