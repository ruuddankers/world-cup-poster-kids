import Link from "next/link";
import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "WK 2026 Poster | Maak jouw gepersonaliseerde voetbalschema",
  description:
    "Genereer gratis jouw persoonlijke WK 2026 speelschema poster met jouw naam en vlag. Bijhouden online of bestellen als print.",
};

export default function HomePage() {
  return (
    <main className="flex flex-col min-h-screen" style={{ background: "#f2ead8" }}>
      {/* HERO */}
      <section
        className="relative flex flex-col items-center justify-center min-h-screen overflow-hidden"
        style={{ background: "#2a1608" }}
      >
        {/* Dot texture overlay */}
        <div
          className="absolute inset-0 pointer-events-none"
          style={{
            backgroundImage: "radial-gradient(rgba(255,255,255,0.04) 1px, transparent 1px)",
            backgroundSize: "18px 18px",
          }}
        />

        {/* Floating flags — muted/sepia */}
        <div className="absolute inset-0 flex flex-wrap gap-10 items-center justify-center opacity-[0.07] pointer-events-none select-none overflow-hidden">
          {["🇳🇱","🇩🇪","🇫🇷","🇧🇷","🇦🇷","🇪🇸","🇵🇹","🇮🇹","🏴󠁧󠁢󠁥󠁮󠁧󠁿","🇧🇪","🇯🇵","🇺🇸","🇲🇽","🇦🇺","🇸🇳","🇳🇬","🇲🇦","🇰🇷"].map(
            (flag, i) => (
              <span
                key={i}
                className="text-5xl"
                style={{ transform: `rotate(${(i * 17) % 30 - 15}deg)` }}
              >
                {flag}
              </span>
            )
          )}
        </div>

        <div className="relative z-10 text-center px-6 max-w-4xl mx-auto">
          {/* Vintage badge pill */}
          <div
            className="inline-flex items-center gap-2 rounded-sm px-5 py-2 text-xs font-bold tracking-widest uppercase mb-10"
            style={{
              background: "rgba(201,132,10,0.15)",
              border: "1px solid rgba(201,132,10,0.4)",
              color: "#c9840a",
              letterSpacing: "0.15em",
            }}
          >
            <span
              style={{
                width: "6px",
                height: "6px",
                borderRadius: "50%",
                background: "#c9840a",
                display: "inline-block",
              }}
            />
            VS · Mexico · Canada · 11 jun – 19 jul 2026
          </div>

          {/* Main headline — Bebas Neue */}
          <h1
            className="font-display leading-none mb-6"
            style={{ fontSize: "clamp(4rem, 14vw, 10rem)", color: "#f2ead8" }}
          >
            <span className="block">MAAK JOUW</span>
            <span className="block" style={{ color: "#c9840a" }}>
              WK POSTER
            </span>
          </h1>

          {/* Decorative rule */}
          <div className="flex items-center gap-4 justify-center mb-8">
            <div style={{ flex: 1, maxWidth: "120px", height: "1px", background: "#c8b89a", opacity: 0.4 }} />
            <span style={{ color: "#c8b89a", opacity: 0.6, fontSize: "1rem" }}>★</span>
            <div style={{ flex: 1, maxWidth: "120px", height: "1px", background: "#c8b89a", opacity: 0.4 }} />
          </div>

          <p style={{ color: "rgba(242,234,216,0.6)", fontSize: "1.1rem", maxWidth: "520px", margin: "0 auto 2.5rem", lineHeight: 1.7 }}>
            Vul je naam in, kies je land en genereer een gepersonaliseerde
            speelschema poster. Volg alle 64 wedstrijden digitaal of bestel
            een A3 print om thuis op te hangen.
          </p>

          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Link
              href="/maak"
              className="font-display inline-flex items-center justify-center gap-3 px-10 py-4 text-xl transition-all hover:opacity-90 active:scale-95"
              style={{
                background: "#c9840a",
                color: "#1e130a",
                letterSpacing: "0.08em",
                borderRadius: "2px",
              }}
            >
              MAAK MIJN POSTER
              <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2.5}>
                <path strokeLinecap="round" strokeLinejoin="round" d="M13.5 4.5L21 12m0 0l-7.5 7.5M21 12H3" />
              </svg>
            </Link>
            <a
              href="#hoe-werkt-het"
              className="font-display inline-flex items-center justify-center gap-2 px-10 py-4 text-xl transition-all hover:opacity-80"
              style={{
                border: "1.5px solid rgba(200,184,154,0.35)",
                color: "rgba(242,234,216,0.7)",
                letterSpacing: "0.08em",
                borderRadius: "2px",
              }}
            >
              HOE WERKT HET?
            </a>
          </div>
        </div>

        <div className="absolute bottom-8 left-1/2 -translate-x-1/2 flex flex-col items-center gap-2 text-sm" style={{ color: "rgba(200,184,154,0.4)" }}>
          <span style={{ fontFamily: "var(--font-bebas), sans-serif", letterSpacing: "0.1em" }}>SCROLL</span>
          <svg className="w-4 h-4 animate-bounce" fill="none" viewBox="0 0 24 24" stroke="currentColor">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 9l-7 7-7-7" />
          </svg>
        </div>
      </section>

      {/* HOW IT WORKS */}
      <section
        id="hoe-werkt-het"
        className="py-24 px-6 retro-texture"
      >
        <div className="max-w-5xl mx-auto">
          <div className="text-center mb-16">
            <div
              className="font-display text-sm tracking-widest mb-3"
              style={{ color: "var(--amber)", letterSpacing: "0.2em" }}
            >
              ★ HOE HET WERKT ★
            </div>
            <h2
              className="font-display leading-none mb-4"
              style={{ fontSize: "clamp(2.5rem, 6vw, 4rem)", color: "var(--ink)" }}
            >
              ZO SIMPEL WERKT HET
            </h2>
            <p style={{ color: "var(--faded)", fontSize: "1rem", maxWidth: "420px", margin: "0 auto" }}>
              In drie stappen heb je jouw eigen unieke WK poster klaar
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {[
              { step: "01", icon: "✏️", title: "VULL JE NAAM IN", desc: "Typ je naam zodat de poster echt van jou is. Geen account nodig, geen e-mail vereist." },
              { step: "02", icon: "🌍", title: "KIES JE LAND", desc: "Selecteer het land waarvoor je juicht. De vlag verschijnt prominent op jouw poster." },
              { step: "03", icon: "🖨️", title: "GEBRUIK JE POSTER", desc: "Sla de unieke link op voor digitaal gebruik of bestel een A3 print om thuis bij te houden met een pen." },
            ].map((item) => (
              <div
                key={item.step}
                style={{
                  background: "var(--paper)",
                  border: "1.5px solid var(--border)",
                  borderRadius: "2px",
                  padding: "2rem",
                  position: "relative",
                }}
              >
                {/* Step number — big Bebas in corner */}
                <div
                  className="font-display"
                  style={{
                    fontSize: "4rem",
                    lineHeight: 1,
                    color: "rgba(120,80,40,0.1)",
                    position: "absolute",
                    top: "1rem",
                    right: "1.25rem",
                  }}
                >
                  {item.step}
                </div>
                <div className="text-4xl mb-4">{item.icon}</div>
                <h3
                  className="font-display mb-3"
                  style={{ fontSize: "1.4rem", color: "var(--ink)", letterSpacing: "0.05em" }}
                >
                  {item.title}
                </h3>
                <p style={{ color: "var(--faded)", lineHeight: 1.65, fontSize: "0.9rem" }}>
                  {item.desc}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* FEATURES */}
      <section
        className="py-24 px-6"
        style={{ background: "var(--burgundy)" }}
      >
        <div className="max-w-5xl mx-auto">
          <div className="text-center mb-16">
            <div
              className="font-display text-sm tracking-widest mb-3"
              style={{ color: "var(--amber)", letterSpacing: "0.2em" }}
            >
              ★ OVERZICHT ★
            </div>
            <h2
              className="font-display leading-none mb-4"
              style={{ fontSize: "clamp(2.5rem, 6vw, 4rem)", color: "var(--cream)" }}
            >
              ALLES IN ÉÉN POSTER
            </h2>
            <p style={{ color: "rgba(242,234,216,0.55)", fontSize: "1rem" }}>
              Jouw complete WK 2026 overzicht
            </p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
            {[
              { icon: "🏆", label: "12 groepen", desc: "Alle 48 deelnemende landen overzichtelijk gerangschikt" },
              { icon: "⚽", label: "72 groepsduels", desc: "Elk duel met datum en ruimte voor de uitslag" },
              { icon: "🗓️", label: "Volledig schema", desc: "Van groepsfase tot de grote finale op 19 juli" },
              { icon: "🖨️", label: "Print-ready", desc: "A3-formaat, klaar om op te hangen en bij te houden" },
            ].map((f) => (
              <div
                key={f.label}
                style={{
                  background: "rgba(242,234,216,0.06)",
                  border: "1px solid rgba(242,234,216,0.12)",
                  borderRadius: "2px",
                  padding: "1.5rem",
                  textAlign: "center",
                }}
              >
                <div className="text-3xl mb-3">{f.icon}</div>
                <div
                  className="font-display mb-2"
                  style={{ fontSize: "1.3rem", color: "var(--cream)", letterSpacing: "0.04em" }}
                >
                  {f.label}
                </div>
                <div style={{ color: "rgba(242,234,216,0.5)", fontSize: "0.85rem", lineHeight: 1.6 }}>
                  {f.desc}
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* POSTER PREVIEW MOCKUP */}
      <section className="py-24 px-6 retro-texture">
        <div className="max-w-5xl mx-auto text-center">
          <div
            className="font-display text-sm tracking-widest mb-3"
            style={{ color: "var(--amber)", letterSpacing: "0.2em" }}
          >
            ★ VOORBEELD ★
          </div>
          <h2
            className="font-display leading-none mb-4"
            style={{ fontSize: "clamp(2.5rem, 6vw, 4rem)", color: "var(--ink)" }}
          >
            ZO ZIET JOUW POSTER ERUIT
          </h2>
          <p style={{ color: "var(--faded)", fontSize: "1rem", marginBottom: "3rem" }}>
            Een retro, overzichtelijk design — perfect om bij te houden
          </p>

          {/* Poster mockup */}
          <div
            className="relative mx-auto shadow-2xl max-w-2xl overflow-hidden"
            style={{
              background: "var(--paper)",
              border: "2px solid var(--border)",
              borderRadius: "2px",
              aspectRatio: "3/4",
              boxShadow: "4px 4px 0 rgba(120,80,40,0.2)",
            }}
          >
            <div className="absolute inset-0 flex flex-col">
              {/* Mock poster header */}
              <div
                className="flex items-center justify-between px-6 py-4"
                style={{
                  background: "var(--burgundy)",
                  borderBottom: "3px solid var(--amber)",
                }}
              >
                <div>
                  <div
                    className="font-display"
                    style={{ color: "rgba(242,234,216,0.5)", fontSize: "0.65rem", letterSpacing: "0.2em" }}
                  >
                    JOUW NAAM
                  </div>
                  <div
                    className="font-display"
                    style={{ color: "var(--cream)", fontSize: "1.4rem", letterSpacing: "0.05em" }}
                  >
                    WK VOETBAL 2026
                  </div>
                </div>
                <div className="text-4xl">🌍</div>
              </div>

              {/* Mock groups grid */}
              <div className="flex-1 p-4 grid grid-cols-4 gap-1.5">
                {["A","B","C","D","E","F","G","H","I","J","K","L"].map((g) => (
                  <div
                    key={g}
                    style={{ border: "1px solid var(--border)", borderRadius: "1px", overflow: "hidden" }}
                  >
                    <div
                      className="font-display"
                      style={{
                        background: "var(--burgundy)",
                        color: "var(--cream)",
                        fontSize: "0.55rem",
                        padding: "1px 4px",
                        letterSpacing: "0.05em",
                        borderLeft: "2px solid var(--amber)",
                      }}
                    >
                      GROEP {g}
                    </div>
                    <div className="p-1">
                      {[1,2,3,4].map((t) => (
                        <div key={t} className="flex items-center gap-1 mb-0.5">
                          <div style={{ width: "7px", height: "7px", borderRadius: "50%", background: "var(--border)" }} />
                          <div style={{ height: "5px", background: "var(--border)", borderRadius: "1px", flex: 1, opacity: 0.6 }} />
                        </div>
                      ))}
                    </div>
                  </div>
                ))}
              </div>

              {/* Mock knockout */}
              <div className="px-4 pb-4">
                <div
                  style={{
                    background: "rgba(120,80,40,0.05)",
                    border: "1px solid var(--border)",
                    borderRadius: "1px",
                    padding: "6px",
                    display: "grid",
                    gridTemplateColumns: "repeat(6, 1fr)",
                    gap: "4px",
                  }}
                >
                  {["R32","R16","KF","HF","","FINALE"].map((r) => (
                    <div key={r} className="text-center">
                      <div
                        className="font-display"
                        style={{ fontSize: "0.45rem", color: "var(--faded)", letterSpacing: "0.05em" }}
                      >
                        {r}
                      </div>
                      <div className="mt-1 space-y-0.5">
                        {[1,2].map((i) => (
                          <div
                            key={i}
                            style={{ height: "5px", background: "var(--border)", borderRadius: "1px", opacity: 0.5 }}
                          />
                        ))}
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </div>

          <p style={{ marginTop: "1.5rem", color: "var(--faded)", fontSize: "0.85rem" }}>
            Jouw naam en gekozen land vlag verschijnen op de poster
          </p>
        </div>
      </section>

      {/* CTA */}
      <section
        className="py-24 px-6 text-center"
        style={{ background: "var(--dark)" }}
      >
        <div className="max-w-2xl mx-auto">
          {/* Decorative rule */}
          <div className="flex items-center gap-4 justify-center mb-8">
            <div style={{ flex: 1, maxWidth: "80px", height: "1px", background: "var(--amber)", opacity: 0.4 }} />
            <span style={{ color: "var(--amber)", opacity: 0.7 }}>★</span>
            <div style={{ flex: 1, maxWidth: "80px", height: "1px", background: "var(--amber)", opacity: 0.4 }} />
          </div>

          <h2
            className="font-display leading-none mb-4"
            style={{ fontSize: "clamp(3rem, 10vw, 6rem)", color: "var(--cream)" }}
          >
            KLAAR VOOR HET WK?
          </h2>
          <p style={{ color: "rgba(242,234,216,0.55)", fontSize: "1.05rem", marginBottom: "2.5rem", lineHeight: 1.6 }}>
            Genereer nu jouw unieke poster. Gratis, direct, gepersonaliseerd.
          </p>
          <Link
            href="/maak"
            className="font-display inline-flex items-center gap-3 px-12 py-5 text-2xl transition-all hover:opacity-90 active:scale-95"
            style={{
              background: "var(--amber)",
              color: "var(--ink)",
              letterSpacing: "0.08em",
              borderRadius: "2px",
            }}
          >
            START NU
            <svg className="w-6 h-6" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2.5}>
              <path strokeLinecap="round" strokeLinejoin="round" d="M13.5 4.5L21 12m0 0l-7.5 7.5M21 12H3" />
            </svg>
          </Link>
        </div>
      </section>

      {/* FOOTER */}
      <footer
        className="py-8 px-6 text-center text-sm"
        style={{
          background: "var(--dark)",
          borderTop: "1px solid rgba(200,184,154,0.15)",
          color: "rgba(200,184,154,0.35)",
        }}
      >
        <p>
          WK 2026 Poster · Niet gelieerd aan officiële voetbalinstanties ·{" "}
          <Link
            href="/maak"
            style={{ color: "rgba(200,184,154,0.5)", textDecoration: "underline" }}
          >
            Maak jouw poster
          </Link>
        </p>
      </footer>
    </main>
  );
}
