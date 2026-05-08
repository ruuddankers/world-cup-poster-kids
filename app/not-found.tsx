import Link from "next/link";

export default function NotFound() {
  return (
    <div
      className="min-h-screen flex flex-col items-center justify-center text-center px-6"
      style={{ background: "linear-gradient(135deg, #0d1117 0%, #0f2545 100%)" }}
    >
      <div className="text-6xl mb-6">⚽</div>
      <h1 className="text-white text-4xl font-black mb-3">Poster niet gevonden</h1>
      <p className="text-white/60 mb-8 max-w-sm">
        Deze poster bestaat niet of de link is verlopen. Maak een nieuwe poster!
      </p>
      <Link
        href="/maak"
        className="px-8 py-4 rounded-xl font-bold text-lg text-black"
        style={{ background: "#ffd60a" }}
      >
        Maak nieuwe poster
      </Link>
    </div>
  );
}
