import React from "react";
import { ArrowLeft, Instagram, Linkedin } from "lucide-react";
import logo from "../assets/kizuna-logo.png";
import FundaeTrainingSection from "../components/FundaeTrainingSection";

export default function FormacionPage({ lang, setLang, onBack }) {
  const labels = {
    ca: {
      backBtn: "Tornar a l'inici",
      breadcrumbHome: "Inici",
      breadcrumbCurrent: "Formació Bonificable (FUNDAE)"
    },
    es: {
      backBtn: "Volver al inicio",
      breadcrumbHome: "Inicio",
      breadcrumbCurrent: "Formación Bonificable (FUNDAE)"
    },
    en: {
      backBtn: "Back to Home",
      breadcrumbHome: "Home",
      breadcrumbCurrent: "FUNDAE Subsidized Training"
    }
  }[lang] || {
    backBtn: "Volver al inicio",
    breadcrumbHome: "Inicio",
    breadcrumbCurrent: "Formación Bonificable (FUNDAE)"
  };

  return (
    <div className="min-h-screen text-slate-100 font-sans pb-16">
      {/* Top Sticky Banner with Logo */}
      <header className="sticky top-4 z-50 mx-auto max-w-6xl px-4 select-none mb-6">
        <nav className="backdrop-blur-md bg-emerald-950/85 border border-white/15 rounded-2xl shadow-2xl px-4 sm:px-6 flex items-center justify-between h-16 transition-all">
          <div className="flex items-center gap-3">
            <button
              onClick={onBack}
              className="flex items-center gap-2 text-emerald-300 hover:text-white transition-colors group text-sm font-semibold cursor-pointer"
            >
              <ArrowLeft className="w-4 h-4 transition-transform group-hover:-translate-x-1" />
              <span>{labels.backBtn}</span>
            </button>
            <div className="hidden sm:block h-5 w-px bg-white/15" />
            <a
              href="/"
              onClick={onBack}
              className="hidden sm:flex items-center bg-white/95 px-2.5 py-1 rounded-xl shadow-sm hover:bg-white transition"
            >
              <img src={logo} alt="Kizuna Global" className="h-7 w-auto object-contain" />
            </a>
          </div>

          <div className="flex items-center gap-2 sm:gap-3">
            <div className="hidden md:flex items-center gap-1.5">
              <a
                href="https://www.instagram.com/associacio_kizuna_global/"
                target="_blank"
                rel="noopener noreferrer"
                aria-label="Instagram Kizuna Global"
                className="p-1.5 rounded-xl bg-white/5 hover:bg-pink-500/15 border border-white/10 text-pink-400 transition"
              >
                <Instagram className="w-4 h-4" />
              </a>
              <a
                href="https://www.linkedin.com/company/kizuna-global-iniciatives-socials/"
                target="_blank"
                rel="noopener noreferrer"
                aria-label="LinkedIn Kizuna Global"
                className="p-1.5 rounded-xl bg-white/5 hover:bg-blue-500/15 border border-white/10 text-blue-400 transition"
              >
                <Linkedin className="w-4 h-4" />
              </a>
            </div>

            <div className="flex items-center bg-black/40 p-1 rounded-xl border border-white/10 text-xs font-medium">
              <button
                onClick={() => setLang("ca")}
                className={`px-2.5 py-1 rounded-lg transition-all cursor-pointer ${
                  lang === "ca"
                    ? "bg-emerald-500 text-white font-bold shadow-md shadow-emerald-900/50"
                    : "text-emerald-200/80 hover:text-white hover:bg-white/5"
                }`}
              >
                Català
              </button>
              <button
                onClick={() => setLang("es")}
                className={`px-2.5 py-1 rounded-lg transition-all cursor-pointer ${
                  lang === "es"
                    ? "bg-emerald-500 text-white font-bold shadow-md shadow-emerald-900/50"
                    : "text-emerald-200/80 hover:text-white hover:bg-white/5"
                }`}
              >
                Castellano
              </button>
              <button
                onClick={() => setLang("en")}
                className={`px-2.5 py-1 rounded-lg transition-all cursor-pointer ${
                  lang === "en"
                    ? "bg-emerald-500 text-white font-bold shadow-md shadow-emerald-900/50"
                    : "text-emerald-200/80 hover:text-white hover:bg-white/5"
                }`}
              >
                English
              </button>
            </div>
          </div>
        </nav>
      </header>

      <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Breadcrumb */}
        <nav aria-label="Breadcrumb" className="text-xs text-emerald-300/70 flex items-center gap-2 pt-2 mb-4">
          <button onClick={onBack} className="hover:text-white transition-colors cursor-pointer">
            {labels.breadcrumbHome}
          </button>
          <span>/</span>
          <span className="text-emerald-400 font-medium">{labels.breadcrumbCurrent}</span>
        </nav>
      </main>

      <FundaeTrainingSection lang={lang} contactEmail="info@kizunaglobal.org" />

      <footer className="mt-12 pt-8 border-t border-white/10 text-center text-xs text-emerald-300/70 space-y-2 max-w-5xl mx-auto px-4">
        <p>
          © {new Date().getFullYear()} KIZUNA GLOBAL INICIATIVES SOCIALS · NIF G24875486 · REEF 9900034988
        </p>
      </footer>
    </div>
  );
}
