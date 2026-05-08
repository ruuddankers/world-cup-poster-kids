"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { GROUPS, GROUP_MATCHES, KNOCKOUT_ROUNDS, COUNTRIES } from "@/data/schedule";
import type { PosterData, Scores } from "@/lib/poster";
import { scoresKey } from "@/lib/poster";

interface Props {
  posterId: string;
  posterData: PosterData;
}

export default function PrintPosterClient({ posterId, posterData }: Props) {
  const [scores, setScores] = useState<Scores>({});
  const country = COUNTRIES[posterData.country];

  useEffect(() => {
    try {
      const saved = localStorage.getItem(scoresKey(posterId));
      if (saved) setScores(JSON.parse(saved));
    } catch {}
  }, [posterId]);

  return (
    <>
      {/* Print controls - hidden on actual print */}
      <div
        className="no-print flex items-center justify-between gap-4 px-6 py-4"
        style={{ background: "#2a1608", color: "#f2ead8" }}
      >
        <div className="flex items-center gap-4">
          <Link
            href={`/poster/${posterId}`}
            className="flex items-center gap-2 text-sm transition-opacity hover:opacity-60"
            style={{ color: "rgba(242,234,216,0.6)" }}
          >
            <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M10 19l-7-7m0 0l7-7m-7 7h18" />
            </svg>
            Terug naar poster
          </Link>
          <div style={{ color: "rgba(242,234,216,0.2)" }}>|</div>
          <span
            className="text-sm"
            style={{ color: "rgba(242,234,216,0.4)", fontFamily: "var(--font-bebas), sans-serif", letterSpacing: "0.1em" }}
          >
            PRINTVERSIE — A3 STAAND AANBEVOLEN
          </span>
        </div>
        <div className="flex gap-3">
          <Link
            href={`/bestellen?poster=${posterId}`}
            className="px-4 py-2 text-sm font-bold transition-all hover:opacity-90"
            style={{
              background: "#c9840a",
              color: "#1e130a",
              borderRadius: "2px",
              fontFamily: "var(--font-bebas), sans-serif",
              letterSpacing: "0.08em",
            }}
          >
            BESTELLEN ALS A3 PRINT
          </Link>
          <button
            onClick={() => window.print()}
            className="flex items-center gap-2 px-4 py-2 text-sm font-bold transition-all hover:opacity-70"
            style={{
              border: "1px solid rgba(242,234,216,0.2)",
              color: "rgba(242,234,216,0.8)",
              borderRadius: "2px",
              background: "transparent",
              fontFamily: "var(--font-bebas), sans-serif",
              letterSpacing: "0.08em",
            }}
          >
            <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 17h2a2 2 0 002-2v-4a2 2 0 00-2-2H5a2 2 0 00-2 2v4a2 2 0 002 2h2m2 4h6a2 2 0 002-2v-4a2 2 0 00-2-2H9a2 2 0 00-2 2v4a2 2 0 002 2zm8-12V5a2 2 0 00-2-2H9a2 2 0 00-2 2v4h10z" />
            </svg>
            AFDRUKKEN
          </button>
        </div>
      </div>

      {/* A3 Poster — printed version */}
      <div
        id="print-poster"
        className="mx-auto my-8 shadow-2xl"
        style={{
          width: "297mm",
          minHeight: "420mm",
          fontFamily: "Arial, Helvetica, sans-serif",
          fontSize: "8pt",
          padding: "8mm",
          boxSizing: "border-box",
          background: "#f2ead8",
          backgroundImage: "radial-gradient(rgba(120,80,40,0.08) 1px, transparent 1px)",
          backgroundSize: "14px 14px",
        }}
      >
        {/* POSTER HEADER */}
        <div
          style={{
            background: "#7a1515",
            color: "#f2ead8",
            borderRadius: "2px",
            padding: "5mm 8mm",
            marginBottom: "5mm",
            display: "flex",
            alignItems: "center",
            justifyContent: "space-between",
            borderLeft: "6mm solid #c9840a",
            borderBottom: "3px solid #c9840a",
          }}
        >
          <div>
            <div
              style={{
                fontSize: "6pt",
                opacity: 0.5,
                letterSpacing: "4px",
                textTransform: "uppercase",
                marginBottom: "1.5mm",
                fontFamily: "Arial, sans-serif",
              }}
            >
              WK VOETBAL 2026 · VS, Mexico &amp; Canada · 11 juni – 19 juli
            </div>
            <div
              style={{
                fontSize: "28pt",
                fontWeight: 900,
                letterSpacing: "1px",
                lineHeight: 1,
                textTransform: "uppercase",
                marginBottom: "2mm",
              }}
            >
              {posterData.name}
            </div>
            {/* Amber rule under name */}
            <div
              style={{
                width: "18mm",
                height: "2px",
                background: "#c9840a",
                borderRadius: "1px",
                marginBottom: "2mm",
              }}
            />
            <div style={{ fontSize: "7pt", opacity: 0.45 }}>
              Persoonlijk speelschema · wk2026poster.nl
            </div>
          </div>
          <div style={{ textAlign: "right" }}>
            <div style={{ fontSize: "44pt", lineHeight: 1 }}>{country?.flag ?? "🌍"}</div>
            <div
              style={{
                fontSize: "8pt",
                opacity: 0.65,
                marginTop: "1.5mm",
                fontWeight: "bold",
                letterSpacing: "0.5px",
                textTransform: "uppercase",
              }}
            >
              {country?.name}
            </div>
          </div>
        </div>

        {/* GROUPS SECTION LABEL */}
        <div
          style={{
            display: "flex",
            alignItems: "center",
            gap: "3mm",
            marginBottom: "3mm",
          }}
        >
          <div
            style={{
              fontSize: "8pt",
              fontWeight: 900,
              letterSpacing: "4px",
              textTransform: "uppercase",
              color: "#7a1515",
              whiteSpace: "nowrap",
            }}
          >
            ⚽ GROEPSFASE
          </div>
          <div style={{ flex: 1, height: "1.5px", background: "#c8b89a" }} />
        </div>

        {/* GROUPS GRID */}
        <div
          style={{
            display: "grid",
            gridTemplateColumns: "repeat(4, 1fr)",
            gap: "3mm",
            marginBottom: "5mm",
          }}
        >
          {GROUPS.map((group) => {
            const groupMatches = GROUP_MATCHES.filter((m) => m.group === group.id);
            return (
              <div
                key={group.id}
                style={{
                  border: "1.5px solid #c8b89a",
                  borderRadius: "2px",
                  overflow: "hidden",
                  breakInside: "avoid",
                  background: "#fdf9f0",
                }}
              >
                {/* Group header */}
                <div
                  style={{
                    background: "#7a1515",
                    color: "#f2ead8",
                    padding: "1.5mm 2mm",
                    display: "flex",
                    alignItems: "center",
                    justifyContent: "space-between",
                    borderLeft: "3.5px solid #c9840a",
                  }}
                >
                  <span
                    style={{
                      fontWeight: 900,
                      fontSize: "8.5pt",
                      letterSpacing: "1.5px",
                      textTransform: "uppercase",
                    }}
                  >
                    GROEP {group.id}
                  </span>
                  <span style={{ fontSize: "10pt" }}>
                    {group.teams.map((t) => t.flag).join(" ")}
                  </span>
                </div>

                {/* Standings table */}
                <div style={{ padding: "1.5mm 2mm" }}>
                  <table
                    style={{ width: "100%", borderCollapse: "collapse", fontSize: "7pt" }}
                  >
                    <thead>
                      <tr style={{ color: "#c8b89a" }}>
                        <th style={{ textAlign: "left", paddingBottom: "1mm", fontWeight: 700 }}>Team</th>
                        <th style={{ textAlign: "center", width: "8mm", fontWeight: 700 }}>W</th>
                        <th style={{ textAlign: "center", width: "8mm", fontWeight: 700 }}>G</th>
                        <th style={{ textAlign: "center", width: "8mm", fontWeight: 700 }}>V</th>
                        <th style={{ textAlign: "center", width: "10mm", fontWeight: 700 }}>+/-</th>
                        <th style={{ textAlign: "center", width: "8mm", fontWeight: 700 }}>Pts</th>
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
                          const hg = parseInt(s.home) || 0;
                          const ag = parseInt(s.away) || 0;
                          const tg = isHome ? hg : ag;
                          const og = isHome ? ag : hg;
                          gf += tg;
                          ga += og;
                          if (tg > og) w++;
                          else if (tg === og) d++;
                          else l++;
                        });
                        const pts = w * 3 + d;
                        const diff = gf - ga;
                        const played = w + d + l;

                        // Top-2 rows: light warm tint
                        const rowBg =
                          idx === 0
                            ? "#fef3c7"
                            : idx === 1
                            ? "#fef9ee"
                            : idx % 2 === 0
                            ? "#fdf9f0"
                            : "#f7f1e4";

                        return (
                          <tr
                            key={team.code}
                            style={{
                              borderTop: idx > 0 ? "0.5px solid #e8ddc8" : "none",
                              fontWeight: idx < 2 ? 700 : 400,
                              background: rowBg,
                            }}
                          >
                            <td style={{ padding: "1mm 0" }}>
                              <span style={{ marginRight: "1mm" }}>{team.flag}</span>
                              <span style={{ color: "#1e130a" }}>{team.code}</span>
                            </td>
                            <td style={{ textAlign: "center", color: "#7a6a56" }}>
                              {played > 0 ? w : "_"}
                            </td>
                            <td style={{ textAlign: "center", color: "#7a6a56" }}>
                              {played > 0 ? d : "_"}
                            </td>
                            <td style={{ textAlign: "center", color: "#7a6a56" }}>
                              {played > 0 ? l : "_"}
                            </td>
                            <td style={{ textAlign: "center", color: "#c8b89a", fontSize: "6pt" }}>
                              {played > 0 ? (diff >= 0 ? `+${diff}` : diff) : "___"}
                            </td>
                            <td
                              style={{
                                textAlign: "center",
                                fontWeight: 900,
                                color: pts > 0 ? "#c9840a" : "#c8b89a",
                              }}
                            >
                              {played > 0 ? pts : "_"}
                            </td>
                          </tr>
                        );
                      })}
                    </tbody>
                  </table>
                </div>

                {/* Match results */}
                <div
                  style={{
                    borderTop: "1px solid #e8ddc8",
                    padding: "1.5mm 2mm",
                    background: "#f7f1e4",
                  }}
                >
                  {groupMatches.map((match) => {
                    const home = COUNTRIES[match.homeTeam];
                    const away = COUNTRIES[match.awayTeam];
                    const s = scores[match.id];
                    const homeScore = s?.home || "_";
                    const awayScore = s?.away || "_";
                    const hasScore = s?.home && s?.away;
                    return (
                      <div
                        key={match.id}
                        style={{
                          display: "flex",
                          alignItems: "center",
                          gap: "1mm",
                          marginBottom: "0.5mm",
                          fontSize: "7pt",
                        }}
                      >
                        <span style={{ color: "#c8b89a", width: "10mm", fontSize: "6pt" }}>
                          {match.date}
                        </span>
                        <span style={{ fontSize: "9pt" }}>{home?.flag}</span>
                        <span style={{ color: "#3d2b1f", width: "7mm", fontWeight: 600 }}>
                          {match.homeTeam}
                        </span>
                        <span
                          style={{
                            fontWeight: 900,
                            width: "5mm",
                            textAlign: "center",
                            borderBottom: "1.5px solid #3d2b1f",
                            color: hasScore ? "#7a1515" : "#7a6a56",
                          }}
                        >
                          {homeScore}
                        </span>
                        <span style={{ color: "#c8b89a" }}>:</span>
                        <span
                          style={{
                            fontWeight: 900,
                            width: "5mm",
                            textAlign: "center",
                            borderBottom: "1.5px solid #3d2b1f",
                            color: hasScore ? "#7a1515" : "#7a6a56",
                          }}
                        >
                          {awayScore}
                        </span>
                        <span style={{ color: "#3d2b1f", width: "7mm", fontWeight: 600 }}>
                          {match.awayTeam}
                        </span>
                        <span style={{ fontSize: "9pt" }}>{away?.flag}</span>
                      </div>
                    );
                  })}
                </div>
              </div>
            );
          })}
        </div>

        {/* KNOCKOUT SECTION LABEL */}
        <div
          style={{
            display: "flex",
            alignItems: "center",
            gap: "3mm",
            marginBottom: "3mm",
          }}
        >
          <div
            style={{
              fontSize: "8pt",
              fontWeight: 900,
              letterSpacing: "4px",
              textTransform: "uppercase",
              color: "#7a1515",
              whiteSpace: "nowrap",
            }}
          >
            🏆 KNOCK-OUTFASE
          </div>
          <div style={{ flex: 1, height: "1.5px", background: "#c8b89a" }} />
        </div>

        {/* KNOCKOUT ROUNDS */}
        <div
          style={{
            display: "grid",
            gridTemplateColumns: "repeat(6, 1fr)",
            gap: "3mm",
          }}
        >
          {KNOCKOUT_ROUNDS.map((round) => (
            <div
              key={round.round}
              style={{
                border:
                  round.round === "final"
                    ? "2px solid #c9840a"
                    : "1.5px solid #c8b89a",
                borderRadius: "2px",
                overflow: "hidden",
                background: "#fdf9f0",
                boxShadow:
                  round.round === "final"
                    ? "2px 2px 0 rgba(201,132,10,0.25)"
                    : "none",
              }}
            >
              <div
                style={{
                  background: round.round === "final" ? "#c9840a" : "#7a1515",
                  color: round.round === "final" ? "#1e130a" : "#f2ead8",
                  padding: "1.5mm 2.5mm",
                  borderLeft:
                    round.round !== "final" ? "3px solid #c9840a" : "none",
                }}
              >
                <div
                  style={{
                    fontWeight: 900,
                    fontSize: round.round === "final" ? "8pt" : "7pt",
                    letterSpacing: "0.5px",
                    textTransform: "uppercase",
                  }}
                >
                  {round.label}
                </div>
                <div
                  style={{
                    fontSize: "6pt",
                    opacity: 0.55,
                    marginTop: "0.5mm",
                  }}
                >
                  {round.date}
                </div>
              </div>
              <div style={{ padding: "1.5mm 2mm" }}>
                {round.slots.map((slot) => {
                  const s = scores[slot.id];
                  const homeScore = s?.home || "_";
                  const awayScore = s?.away || "_";
                  const hasScore = s?.home && s?.away;
                  return (
                    <div
                      key={slot.id}
                      style={{
                        display: "flex",
                        alignItems: "center",
                        gap: "1mm",
                        marginBottom: "1mm",
                        fontSize: "6.5pt",
                        paddingBottom: "1mm",
                        borderBottom: "0.5px solid #e8ddc8",
                      }}
                    >
                      <span
                        style={{
                          flex: 1,
                          color: "#7a6a56",
                          overflow: "hidden",
                          textOverflow: "ellipsis",
                          whiteSpace: "nowrap",
                        }}
                      >
                        {slot.label}
                      </span>
                      <span
                        style={{
                          fontWeight: 900,
                          borderBottom: "1.5px solid #3d2b1f",
                          width: "4mm",
                          textAlign: "center",
                          color: hasScore ? "#7a1515" : "#c8b89a",
                        }}
                      >
                        {homeScore}
                      </span>
                      <span style={{ color: "#c8b89a" }}>:</span>
                      <span
                        style={{
                          fontWeight: 900,
                          borderBottom: "1.5px solid #3d2b1f",
                          width: "4mm",
                          textAlign: "center",
                          color: hasScore ? "#7a1515" : "#c8b89a",
                        }}
                      >
                        {awayScore}
                      </span>
                    </div>
                  );
                })}
              </div>
            </div>
          ))}
        </div>

        {/* Footer */}
        <div
          style={{
            marginTop: "5mm",
            paddingTop: "3mm",
            borderTop: "1px solid #c8b89a",
            display: "flex",
            justifyContent: "space-between",
            alignItems: "center",
            color: "#c8b89a",
            fontSize: "6pt",
          }}
        >
          <span>WK Voetbal 2026 · Persoonlijk speelschema</span>
          {/* Center decorative rule */}
          <span style={{ letterSpacing: "3px", opacity: 0.6 }}>★ ★ ★</span>
          <span style={{ textAlign: "right" }}>
            {posterData.name} {country?.flag} · Niet gelieerd aan officiële voetbalinstanties
          </span>
        </div>
      </div>
    </>
  );
}
