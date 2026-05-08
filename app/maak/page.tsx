"use client";

import { useState, useCallback } from "react";
import { useRouter } from "next/navigation";
import { COUNTRIES } from "@/data/schedule";
import { encodePosterData } from "@/lib/poster";
import Link from "next/link";

const COUNTRY_LIST = Object.values(COUNTRIES).sort((a, b) =>
  a.name.localeCompare(b.name, "nl")
);

export default function MaakPage() {
  const router = useRouter();
  const [name, setName] = useState("");
  const [country, setCountry] = useState("");
  const [search, setSearch] = useState("");
  const [error, setError] = useState("");

  const filtered = COUNTRY_LIST.filter(
    (c) =>
      c.name.toLowerCase().includes(search.toLowerCase()) ||
      c.code.toLowerCase().includes(search.toLowerCase())
  );

  const handleSubmit = useCallback(
    (e: React.FormEvent) => {
      e.preventDefault();
      if (!name.trim()) {
        setError("Vul je naam in");
        return;
      }
      if (!country) {
        setError("Kies een land");
        return;
      }
      const id = encodePosterData({
        name: name.trim(),
        country,
        createdAt: Date.now(),
      });
      router.push(`/poster/${id}`);
    },
    [name, country, router]
  );

  const selectedCountry = country ? COUNTRIES[country] : null;

  return (
    <div
      className="min-h-screen flex flex-col retro-texture"
    >
      {/* Nav */}
      <nav
        className="px-6 py-4 flex items-center justify-between"
        style={{
          borderBottom: "1px solid var(--border)",
          background: "rgba(253,249,240,0.8)",
          backdropFilter: "blur(8px)",
        }}
      >
        <Link
          href="/"
          className="flex items-center gap-2 text-sm font-medium transition-colors hover:opacity-70"
          style={{ color: "var(--faded)" }}
        >
          <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M10 19l-7-7m0 0l7-7m-7 7h18" />
          </svg>
          Terug
        </Link>
        <div
          className="font-display text-sm tracking-widest"
          style={{ color: "var(--faded)", letterSpacing: "0.15em" }}
        >
          WK 2026 POSTER
        </div>
      </nav>

      {/* Form */}
      <div className="flex-1 flex items-center justify-center px-6 py-12">
        <div className="w-full max-w-lg">
          {/* Header */}
          <div className="text-center mb-10">
            <div
              className="font-display text-sm mb-3"
              style={{ color: "var(--amber)", letterSpacing: "0.2em" }}
            >
              ★ STAP 1 VAN 1 ★
            </div>
            <h1
              className="font-display leading-none mb-3"
              style={{ fontSize: "clamp(2.5rem, 8vw, 4.5rem)", color: "var(--ink)" }}
            >
              MAAK JOUW POSTER
            </h1>
            {/* Amber underline */}
            <div
              style={{
                width: "48px",
                height: "3px",
                background: "var(--amber)",
                margin: "0 auto 0.75rem",
                borderRadius: "1px",
              }}
            />
            <p style={{ color: "var(--faded)", fontSize: "0.95rem" }}>
              Vul je naam in en kies je land
            </p>
          </div>

          <form onSubmit={handleSubmit} className="space-y-5">
            {/* Name field */}
            <div
              style={{
                background: "var(--paper)",
                border: "1.5px solid var(--border)",
                borderRadius: "2px",
                padding: "1.5rem",
              }}
            >
              <label
                className="font-display block mb-3"
                style={{ color: "var(--faded)", fontSize: "0.75rem", letterSpacing: "0.2em" }}
              >
                JOUW NAAM
              </label>
              <input
                type="text"
                value={name}
                onChange={(e) => {
                  setName(e.target.value);
                  setError("");
                }}
                placeholder="bijv. Ruud van Nistelrooy"
                maxLength={40}
                style={{
                  width: "100%",
                  background: "transparent",
                  color: "var(--ink)",
                  fontSize: "1.25rem",
                  fontWeight: 700,
                  outline: "none",
                  borderBottom: "2px solid var(--border)",
                  paddingBottom: "0.5rem",
                  transition: "border-color 0.15s",
                  fontFamily: "var(--font-geist-sans), sans-serif",
                }}
                onFocus={(e) => { e.target.style.borderBottomColor = "var(--amber)"; }}
                onBlur={(e) => { e.target.style.borderBottomColor = "var(--border)"; }}
                autoFocus
              />
              <div
                className="mt-2 text-right text-xs"
                style={{ color: "var(--border)" }}
              >
                {name.length}/40
              </div>
            </div>

            {/* Country field */}
            <div
              style={{
                background: "var(--paper)",
                border: "1.5px solid var(--border)",
                borderRadius: "2px",
                padding: "1.5rem",
              }}
            >
              <label
                className="font-display block mb-3"
                style={{ color: "var(--faded)", fontSize: "0.75rem", letterSpacing: "0.2em" }}
              >
                JOUW LAND
              </label>

              {/* Selected country display */}
              {selectedCountry && (
                <div
                  className="flex items-center gap-3 mb-4 p-3"
                  style={{
                    background: "rgba(201,132,10,0.1)",
                    border: "1px solid rgba(201,132,10,0.3)",
                    borderRadius: "2px",
                  }}
                >
                  <span className="text-3xl">{selectedCountry.flag}</span>
                  <span
                    className="font-display"
                    style={{ color: "var(--ink)", fontSize: "1.2rem", letterSpacing: "0.04em" }}
                  >
                    {selectedCountry.name}
                  </span>
                  <button
                    type="button"
                    onClick={() => { setCountry(""); setSearch(""); }}
                    className="ml-auto transition-colors hover:opacity-50"
                    style={{ color: "var(--faded)" }}
                  >
                    <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
                    </svg>
                  </button>
                </div>
              )}

              {/* Search */}
              <div className="relative mb-3">
                <svg
                  className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4"
                  fill="none"
                  viewBox="0 0 24 24"
                  stroke="currentColor"
                  style={{ color: "var(--border)" }}
                >
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z" />
                </svg>
                <input
                  type="text"
                  value={search}
                  onChange={(e) => {
                    setSearch(e.target.value);
                    setError("");
                  }}
                  placeholder="Zoek land..."
                  style={{
                    width: "100%",
                    paddingLeft: "2.25rem",
                    paddingRight: "1rem",
                    paddingTop: "0.6rem",
                    paddingBottom: "0.6rem",
                    background: "rgba(120,80,40,0.06)",
                    border: "1px solid var(--border)",
                    borderRadius: "2px",
                    color: "var(--ink)",
                    fontSize: "0.875rem",
                    outline: "none",
                  }}
                />
              </div>

              {/* Country grid */}
              <div className="max-h-56 overflow-y-auto pr-1">
                {filtered.length === 0 && (
                  <p className="text-sm text-center py-4" style={{ color: "var(--faded)" }}>
                    Geen landen gevonden
                  </p>
                )}
                <div className="grid grid-cols-2 gap-1">
                  {filtered.map((c) => (
                    <button
                      key={c.code}
                      type="button"
                      onClick={() => {
                        setCountry(c.code);
                        setSearch("");
                        setError("");
                      }}
                      className="flex items-center gap-2 px-3 py-2.5 text-sm font-medium transition-all text-left"
                      style={{
                        borderRadius: "2px",
                        background: country === c.code ? "var(--amber)" : "transparent",
                        color: country === c.code ? "var(--ink)" : "var(--faded)",
                        border: country === c.code ? "none" : "none",
                      }}
                      onMouseEnter={(e) => {
                        if (country !== c.code) {
                          (e.currentTarget as HTMLButtonElement).style.background = "rgba(120,80,40,0.07)";
                        }
                      }}
                      onMouseLeave={(e) => {
                        if (country !== c.code) {
                          (e.currentTarget as HTMLButtonElement).style.background = "transparent";
                        }
                      }}
                    >
                      <span className="text-xl">{c.flag}</span>
                      <span className="truncate">{c.name}</span>
                    </button>
                  ))}
                </div>
              </div>
            </div>

            {/* Error */}
            {error && (
              <div
                className="flex items-center gap-2 text-sm px-4 py-3"
                style={{
                  background: "rgba(122,21,21,0.08)",
                  border: "1px solid rgba(122,21,21,0.2)",
                  borderRadius: "2px",
                  color: "var(--burgundy)",
                }}
              >
                <svg className="w-4 h-4 shrink-0" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 9v2m0 4h.01m-6.938 4h13.856c1.54 0 2.502-1.667 1.732-3L13.732 4c-.77-1.333-2.694-1.333-3.464 0L3.34 16c-.77 1.333.192 3 1.732 3z" />
                </svg>
                {error}
              </div>
            )}

            {/* Submit */}
            <button
              type="submit"
              disabled={!name.trim() || !country}
              className="font-display w-full py-5 text-2xl tracking-widest transition-all hover:opacity-90 active:scale-[0.98] disabled:opacity-30 disabled:cursor-not-allowed"
              style={{
                background: "var(--burgundy)",
                color: "var(--cream)",
                borderRadius: "2px",
                letterSpacing: "0.08em",
              }}
            >
              {name && selectedCountry
                ? `MAAK POSTER VOOR ${selectedCountry.flag} ${name.toUpperCase()}`
                : "GENEREER MIJN POSTER"}
            </button>
          </form>
        </div>
      </div>
    </div>
  );
}
