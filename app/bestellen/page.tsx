"use client";

import { useState, Suspense } from "react";
import { useSearchParams } from "next/navigation";
import Link from "next/link";

const PRINT_OPTIONS = [
  {
    id: "a3",
    label: "A3 Poster",
    size: "297 × 420 mm",
    price: "€12,95",
    desc: "Ideaal formaat om op te hangen. Helder geprint op 170g glanzend papier.",
    popular: true,
  },
  {
    id: "a2",
    label: "A2 Poster",
    size: "420 × 594 mm",
    price: "€18,95",
    desc: "Groot formaat voor extra impact. Perfect voor in de huiskamer of slaapkamer.",
    popular: false,
  },
  {
    id: "a3-mat",
    label: "A3 Mat",
    size: "297 × 420 mm",
    price: "€13,95",
    desc: "Matte afwerking, geen reflectie. Ideaal bij kunstlicht.",
    popular: false,
  },
];

function OrderForm() {
  const searchParams = useSearchParams();
  const posterId = searchParams.get("poster") ?? "";

  const [format, setFormat] = useState("a3");
  const [quantity, setQuantity] = useState(1);
  const [form, setForm] = useState({
    naam: "",
    email: "",
    adres: "",
    postcode: "",
    stad: "",
  });
  const [submitted, setSubmitted] = useState(false);
  const [errors, setErrors] = useState<Record<string, string>>({});

  const selectedOption = PRINT_OPTIONS.find((o) => o.id === format)!;

  const validate = () => {
    const e: Record<string, string> = {};
    if (!form.naam.trim()) e.naam = "Verplicht";
    if (!form.email.trim() || !form.email.includes("@")) e.email = "Geldig e-mailadres vereist";
    if (!form.adres.trim()) e.adres = "Verplicht";
    if (!form.postcode.trim()) e.postcode = "Verplicht";
    if (!form.stad.trim()) e.stad = "Verplicht";
    return e;
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const errs = validate();
    if (Object.keys(errs).length > 0) {
      setErrors(errs);
      return;
    }
    // In production: send to print API / payment provider
    setSubmitted(true);
  };

  if (submitted) {
    return (
      <div className="min-h-screen flex items-center justify-center px-6" style={{ background: "#f8f9fa" }}>
        <div className="max-w-md w-full text-center bg-white rounded-2xl p-10 shadow-lg">
          <div className="text-6xl mb-6">🎉</div>
          <h1 className="text-3xl font-black mb-3" style={{ color: "#0f2545" }}>
            Bestelling ontvangen!
          </h1>
          <p className="text-gray-500 mb-2">
            We sturen je een bevestiging naar <strong>{form.email}</strong>.
          </p>
          <p className="text-gray-500 mb-8">
            Jouw {selectedOption.label} ({selectedOption.size}) wordt binnen 3–5 werkdagen bezorgd op{" "}
            <strong>{form.adres}, {form.postcode} {form.stad}</strong>.
          </p>
          <div className="flex flex-col gap-3">
            {posterId && (
              <Link
                href={`/poster/${posterId}`}
                className="w-full py-3 rounded-xl font-bold text-white transition-all hover:opacity-90"
                style={{ background: "#0f2545" }}
              >
                Terug naar mijn poster
              </Link>
            )}
            <Link
              href="/"
              className="w-full py-3 rounded-xl font-bold border border-gray-200 hover:bg-gray-50 transition-all"
            >
              Naar de homepage
            </Link>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen" style={{ background: "#f8f9fa" }}>
      {/* Nav */}
      <nav className="bg-white border-b border-gray-200 px-6 py-4">
        <div className="max-w-3xl mx-auto flex items-center justify-between">
          <Link
            href={posterId ? `/poster/${posterId}` : "/"}
            className="text-gray-500 hover:text-gray-900 flex items-center gap-2 text-sm font-medium transition-colors"
          >
            <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M10 19l-7-7m0 0l7-7m-7 7h18" />
            </svg>
            Terug
          </Link>
          <span className="text-sm font-bold" style={{ color: "#0f2545" }}>
            Poster bestellen
          </span>
          <div className="w-16" />
        </div>
      </nav>

      <div className="max-w-3xl mx-auto px-6 py-10">
        <div className="text-center mb-10">
          <h1 className="text-4xl font-black mb-3" style={{ color: "#0f2545" }}>
            Bestel jouw print
          </h1>
          <p className="text-gray-500 text-lg">
            Kies je formaat en vul je bezorgadres in
          </p>
        </div>

        <form onSubmit={handleSubmit} className="space-y-6">
          {/* Format selector */}
          <div className="bg-white rounded-2xl p-6 shadow-sm border border-gray-100">
            <h2 className="font-black text-lg mb-4" style={{ color: "#0f2545" }}>
              Formaat kiezen
            </h2>
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
              {PRINT_OPTIONS.map((opt) => (
                <button
                  key={opt.id}
                  type="button"
                  onClick={() => setFormat(opt.id)}
                  className={`relative text-left p-4 rounded-xl border-2 transition-all ${
                    format === opt.id
                      ? "border-blue-900 bg-blue-50"
                      : "border-gray-200 hover:border-gray-300"
                  }`}
                >
                  {opt.popular && (
                    <span
                      className="absolute -top-2 left-4 text-xs font-bold px-2 py-0.5 rounded-full text-black"
                      style={{ background: "#ffd60a" }}
                    >
                      Populair
                    </span>
                  )}
                  <div className="font-bold text-sm" style={{ color: "#0f2545" }}>{opt.label}</div>
                  <div className="text-gray-400 text-xs mb-2">{opt.size}</div>
                  <div className="text-gray-500 text-xs mb-3 leading-relaxed">{opt.desc}</div>
                  <div className="font-black text-lg" style={{ color: "#e63946" }}>{opt.price}</div>
                </button>
              ))}
            </div>
          </div>

          {/* Quantity */}
          <div className="bg-white rounded-2xl p-6 shadow-sm border border-gray-100">
            <h2 className="font-black text-lg mb-4" style={{ color: "#0f2545" }}>
              Aantal
            </h2>
            <div className="flex items-center gap-4">
              <button
                type="button"
                onClick={() => setQuantity((q) => Math.max(1, q - 1))}
                className="w-10 h-10 rounded-full border border-gray-200 flex items-center justify-center font-bold text-lg hover:bg-gray-50 transition-all"
              >
                −
              </button>
              <span className="text-2xl font-black w-8 text-center" style={{ color: "#0f2545" }}>
                {quantity}
              </span>
              <button
                type="button"
                onClick={() => setQuantity((q) => Math.min(10, q + 1))}
                className="w-10 h-10 rounded-full border border-gray-200 flex items-center justify-center font-bold text-lg hover:bg-gray-50 transition-all"
              >
                +
              </button>
              <span className="text-gray-500 text-sm ml-2">
                × {selectedOption.price} = <strong style={{ color: "#0f2545" }}>
                  €{(parseFloat(selectedOption.price.replace("€", "").replace(",", ".")) * quantity).toFixed(2).replace(".", ",")}
                </strong>
              </span>
            </div>
          </div>

          {/* Address */}
          <div className="bg-white rounded-2xl p-6 shadow-sm border border-gray-100">
            <h2 className="font-black text-lg mb-4" style={{ color: "#0f2545" }}>
              Bezorgadres
            </h2>
            <div className="space-y-4">
              {[
                { key: "naam", label: "Volledige naam", placeholder: "Jan Jansen", type: "text" },
                { key: "email", label: "E-mailadres (voor bevestiging)", placeholder: "jan@email.nl", type: "email" },
                { key: "adres", label: "Straat + huisnummer", placeholder: "Voetballaan 1", type: "text" },
              ].map((field) => (
                <div key={field.key}>
                  <label className="block text-sm font-bold text-gray-700 mb-1">{field.label}</label>
                  <input
                    type={field.type}
                    placeholder={field.placeholder}
                    value={form[field.key as keyof typeof form]}
                    onChange={(e) => {
                      setForm((f) => ({ ...f, [field.key]: e.target.value }));
                      setErrors((er) => ({ ...er, [field.key]: "" }));
                    }}
                    className={`w-full px-4 py-3 rounded-xl border text-sm outline-none transition-all ${
                      errors[field.key] ? "border-red-400 bg-red-50" : "border-gray-200 focus:border-blue-900"
                    }`}
                  />
                  {errors[field.key] && (
                    <p className="text-red-500 text-xs mt-1">{errors[field.key]}</p>
                  )}
                </div>
              ))}
              <div className="grid grid-cols-2 gap-4">
                {[
                  { key: "postcode", label: "Postcode", placeholder: "1234 AB" },
                  { key: "stad", label: "Stad", placeholder: "Amsterdam" },
                ].map((field) => (
                  <div key={field.key}>
                    <label className="block text-sm font-bold text-gray-700 mb-1">{field.label}</label>
                    <input
                      type="text"
                      placeholder={field.placeholder}
                      value={form[field.key as keyof typeof form]}
                      onChange={(e) => {
                        setForm((f) => ({ ...f, [field.key]: e.target.value }));
                        setErrors((er) => ({ ...er, [field.key]: "" }));
                      }}
                      className={`w-full px-4 py-3 rounded-xl border text-sm outline-none transition-all ${
                        errors[field.key] ? "border-red-400 bg-red-50" : "border-gray-200 focus:border-blue-900"
                      }`}
                    />
                    {errors[field.key] && (
                      <p className="text-red-500 text-xs mt-1">{errors[field.key]}</p>
                    )}
                  </div>
                ))}
              </div>
            </div>
          </div>

          {/* Order summary + submit */}
          <div className="bg-white rounded-2xl p-6 shadow-sm border border-gray-100">
            <h2 className="font-black text-lg mb-4" style={{ color: "#0f2545" }}>
              Overzicht
            </h2>
            <div className="space-y-2 mb-4">
              <div className="flex justify-between text-sm">
                <span className="text-gray-600">
                  {quantity}× {selectedOption.label} ({selectedOption.size})
                </span>
                <span className="font-bold">
                  €{(parseFloat(selectedOption.price.replace("€", "").replace(",", ".")) * quantity).toFixed(2).replace(".", ",")}
                </span>
              </div>
              <div className="flex justify-between text-sm">
                <span className="text-gray-600">Verzendkosten</span>
                <span className="font-bold text-green-600">Gratis</span>
              </div>
              <div className="border-t border-gray-100 pt-2 flex justify-between font-black text-lg">
                <span>Totaal</span>
                <span style={{ color: "#e63946" }}>
                  €{(parseFloat(selectedOption.price.replace("€", "").replace(",", ".")) * quantity).toFixed(2).replace(".", ",")}
                </span>
              </div>
            </div>
            <p className="text-gray-400 text-xs mb-4">
              Levering binnen 3–5 werkdagen. Betaling via iDEAL, Creditcard of PayPal na orderbevestiging.
            </p>
            <button
              type="submit"
              className="w-full py-4 rounded-xl font-black text-lg text-black transition-all hover:scale-[1.02] active:scale-[0.98]"
              style={{ background: "#ffd60a" }}
            >
              Bestelling plaatsen
            </button>
          </div>
        </form>
      </div>
    </div>
  );
}

export default function BestellenPage() {
  return (
    <Suspense fallback={
      <div className="min-h-screen flex items-center justify-center">
        <div className="text-gray-500">Laden...</div>
      </div>
    }>
      <OrderForm />
    </Suspense>
  );
}
