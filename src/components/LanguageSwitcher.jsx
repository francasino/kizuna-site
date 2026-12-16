import { Globe2 } from "lucide-react";

const LANGUAGES = [
  { code: "ca", short: "CAT", full: "Català" },
  { code: "es", short: "ES", full: "Castellano" },
  { code: "en", short: "EN", full: "English" },
];

/**
 * High-contrast, mobile-friendly language selector pill bar.
 */
export default function LanguageSwitcher({ lang, setLang, accent = "emerald" }) {
  const isBlue = accent === "blue";
  const borderClass = isBlue ? "border-blue-400/40" : "border-emerald-400/40";
  const iconClass = isBlue ? "text-blue-300" : "text-emerald-300";
  const activeClass = isBlue
    ? "bg-blue-400 text-slate-950 font-extrabold shadow-sm"
    : "bg-emerald-400 text-emerald-950 font-extrabold shadow-sm";

  return (
    <div
      role="group"
      aria-label="Language selector"
      className={`flex items-center gap-0.5 sm:gap-1 bg-slate-950/85 p-1 rounded-xl border ${borderClass} shadow-lg shrink-0`}
    >
      <Globe2 className={`w-4 h-4 ${iconClass} ml-1.5 mr-0.5 shrink-0`} aria-hidden="true" />
      {LANGUAGES.map((item) => {
        const isActive = lang === item.code;
        return (
          <button
            key={item.code}
            type="button"
            onClick={() => setLang(item.code)}
            aria-label={item.full}
            aria-pressed={isActive}
            title={item.full}
            className={`px-2 sm:px-2.5 py-1.5 rounded-lg text-xs leading-none transition-all cursor-pointer whitespace-nowrap ${
              isActive
                ? activeClass
                : "text-white/90 hover:text-white hover:bg-white/15 font-semibold"
            }`}
          >
            <span className="sm:hidden">{item.short}</span>
            <span className="hidden sm:inline">{item.full}</span>
          </button>
        );
      })}
    </div>
  );
}
