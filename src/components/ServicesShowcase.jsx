import React, { useState, useEffect, useRef, useMemo } from "react";
import { motion, AnimatePresence } from "framer-motion";
import {
  ChevronLeft,
  ChevronRight,
  Sparkles,
  Search,
  Grid,
  Play,
  Pause,
  ArrowUpRight,
  X,
  Mail,
  Compass,
  MapPin,
  CheckCircle2
} from "lucide-react";
import { eventServices, serviceCategories } from "../data/eventsServices";

// Vite dynamic eager glob to import all service images
const serviceImageModules = import.meta.glob("../assets/events-services/*.jpg", {
  eager: true,
  import: "default"
});

export const getServiceImage = (id) => {
  const key = `../assets/events-services/${String(id).padStart(2, "0")}.jpg`;
  return serviceImageModules[key] || "";
};

export default function ServicesShowcase({
  lang = "es",
  id = "services-catalogue",
  contactEmail = "esther.creus@kizunaglobal.org"
}) {
  const [activeCategory, setActiveCategory] = useState("all");
  const [searchQuery, setSearchQuery] = useState("");
  const [viewMode, setViewMode] = useState("carousel"); // "carousel" | "grid"
  const [selectedService, setSelectedService] = useState(null);
  const [isPlaying, setIsPlaying] = useState(true);
  const trackRef = useRef(null);

  // Translations dictionary
  const ui = {
    es: {
      eyebrow: "KIZUNA GLOBAL EVENTS · COSTA DAURADA · PENEDÈS · TERRES DE L'EBRE",
      title: "Experiencias, Espacios y Alojamientos Especiales",
      subtitle:
        "Programas para empresas y grupos. Propuestas a medida para compartir el territorio.",
      searchPlaceholder: "Buscar experiencias, espacios, viñedos, motor, actividades...",
      viewCarousel: "Carrusel",
      viewGrid: "Ver todos",
      proposalsCount: "propuestas",
      detailsBtn: "Ver detalles",
      requestBtn: "Solicitar propuesta",
      note: "Servicios y espacios sujetos a propuesta, disponibilidad y condiciones del entorno.",
      territory: "Costa Daurada · Penedès · Terres de l'Ebre",
      close: "Cerrar",
      prev: "Anterior",
      next: "Siguiente",
      modalIntro: "Propuesta privada para empresas y grupos",
      modalCta: "Contactar para solicitar esta propuesta",
      modalEmailSubject: "Solicitud de propuesta: ",
      all: "Todas"
    },
    ca: {
      eyebrow: "KIZUNA GLOBAL EVENTS · COSTA DAURADA · PENEDÈS · TERRES DE L'EBRE",
      title: "Experiències, Espais i Allotjaments Especials",
      subtitle:
        "Programes per a empreses i grups. Propostes a mida per compartir el territori.",
      searchPlaceholder: "Cercar experiències, espais, vinyes, motor, activitats...",
      viewCarousel: "Carrusel",
      viewGrid: "Veure tots",
      proposalsCount: "propostes",
      detailsBtn: "Veure detalls",
      requestBtn: "Sol·licitar proposta",
      note: "Serveis i espais subjectes a proposta, disponibilitat i condicions de l'entorn.",
      territory: "Costa Daurada · Penedès · Terres de l'Ebre",
      close: "Tancar",
      prev: "Anterior",
      next: "Següent",
      modalIntro: "Proposta privada per a empreses i grups",
      modalCta: "Contactar per sol·licitar aquesta proposta",
      modalEmailSubject: "Sol·licitud de proposta: ",
      all: "Totes"
    },
    en: {
      eyebrow: "KIZUNA GLOBAL EVENTS · COSTA DAURADA · PENEDÈS · TERRES DE L'EBRE",
      title: "Experiences, Venues & Special Accommodation",
      subtitle:
        "Tailored programmes for companies and groups to discover and share the territory.",
      searchPlaceholder: "Search experiences, venues, vineyards, motor, activities...",
      viewCarousel: "Carousel",
      viewGrid: "View all",
      proposalsCount: "proposals",
      detailsBtn: "View details",
      requestBtn: "Request proposal",
      note: "Services and spaces subject to custom proposal, availability and environmental conditions.",
      territory: "Costa Daurada · Penedès · Terres de l'Ebre",
      close: "Close",
      prev: "Previous",
      next: "Next",
      modalIntro: "Private proposal for companies and groups",
      modalCta: "Contact to request this proposal",
      modalEmailSubject: "Proposal request: ",
      all: "All"
    }
  }[lang] || ui.es;

  // Filtered services based on category and search
  const filteredServices = useMemo(() => {
    return eventServices.filter((s) => {
      const matchCat = activeCategory === "all" || s.cat === activeCategory;
      const q = searchQuery.toLowerCase().trim();
      const matchSearch =
        !q ||
        s.title.toLowerCase().includes(q) ||
        s.tag.toLowerCase().includes(q) ||
        s.desc.toLowerCase().includes(q) ||
        (s.highlight && s.highlight.toLowerCase().includes(q));
      return matchCat && matchSearch;
    });
  }, [activeCategory, searchQuery]);

  // Autoplay functionality for carousel
  useEffect(() => {
    if (!isPlaying || viewMode !== "carousel") return;
    const interval = setInterval(() => {
      scrollCarousel(1);
    }, 4500);
    return () => clearInterval(interval);
  }, [isPlaying, viewMode, filteredServices.length]);

  const scrollCarousel = (direction) => {
    if (!trackRef.current) return;
    const track = trackRef.current;
    const cardWidth = 360 + 20; // width + gap
    const maxScroll = track.scrollWidth - track.clientWidth;
    let nextScroll = track.scrollLeft + direction * cardWidth;

    if (nextScroll >= maxScroll - 10) {
      nextScroll = 0; // Loop back
    } else if (nextScroll < 0) {
      nextScroll = maxScroll;
    }

    track.scrollTo({
      left: nextScroll,
      behavior: "smooth"
    });
  };

  // Keyboard navigation for modal
  useEffect(() => {
    const handleKeyDown = (e) => {
      if (!selectedService) return;
      if (e.key === "Escape") setSelectedService(null);
      if (e.key === "ArrowLeft") handleModalNav(-1);
      if (e.key === "ArrowRight") handleModalNav(1);
    };
    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, [selectedService, filteredServices]);

  const handleModalNav = (direction) => {
    if (!selectedService) return;
    const curIdx = filteredServices.findIndex((s) => s.id === selectedService.id);
    if (curIdx === -1) return;
    const nextIdx =
      (curIdx + direction + filteredServices.length) % filteredServices.length;
    setSelectedService(filteredServices[nextIdx]);
  };

  return (
    <section
      id={id}
      className="relative scroll-mt-24 py-16 sm:py-20 overflow-hidden bg-slate-950/60 backdrop-blur-xl border border-blue-500/30 rounded-3xl shadow-2xl"
      aria-label="Kizuna Global Events Catalog"
    >
      {/* Ambient background glow */}
      <div className="absolute top-1/4 left-1/2 -translate-x-1/2 w-[800px] h-[400px] bg-gradient-to-r from-emerald-500/10 via-blue-500/10 to-amber-500/10 rounded-full blur-[140px] pointer-events-none" />

      <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto">
          <motion.div
            initial={{ opacity: 0, y: 15 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-amber-400/10 border border-amber-400/30 text-amber-300 text-xs uppercase tracking-widest font-bold mb-4 shadow-sm"
          >
            <Sparkles className="w-3.5 h-3.5" />
            <span>{ui.eyebrow}</span>
          </motion.div>

          <motion.h2
            initial={{ opacity: 0, y: 15 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: 0.1 }}
            className="font-serif text-3xl sm:text-5xl font-bold text-white tracking-tight leading-tight"
          >
            {ui.title}
          </motion.h2>

          <motion.p
            initial={{ opacity: 0, y: 15 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: 0.2 }}
            className="mt-4 text-base sm:text-lg text-slate-300/90 leading-relaxed font-light"
          >
            {ui.subtitle}
          </motion.p>
        </div>

        {/* Top Interactive Controls Toolbar */}
        <div className="mt-12 space-y-4">
          {/* Category Filter Pills */}
          <div className="flex items-center gap-2 overflow-x-auto pb-2 scrollbar-none">
            {serviceCategories.map((cat) => {
              const count =
                cat.id === "all"
                  ? eventServices.length
                  : eventServices.filter((s) => s.cat === cat.id).length;
              const isActive = activeCategory === cat.id;

              return (
                <button
                  key={cat.id}
                  onClick={() => {
                    setActiveCategory(cat.id);
                    if (trackRef.current) trackRef.current.scrollTo({ left: 0, behavior: "smooth" });
                  }}
                  className={`shrink-0 flex items-center gap-2 px-4 py-2 rounded-xl text-xs sm:text-sm font-semibold transition-all duration-200 cursor-pointer ${
                    isActive
                      ? "bg-amber-400 text-slate-950 shadow-lg shadow-amber-400/20 font-bold scale-[1.02]"
                      : "bg-white/[0.05] hover:bg-white/[0.1] text-slate-300 hover:text-white border border-white/10"
                  }`}
                >
                  <span>{cat.label[lang] || cat.label.es}</span>
                  <span
                    className={`text-[11px] px-1.5 py-0.5 rounded-full font-mono ${
                      isActive
                        ? "bg-slate-950/20 text-slate-950 font-bold"
                        : "bg-white/10 text-slate-400"
                    }`}
                  >
                    {count}
                  </span>
                </button>
              );
            })}
          </div>

          {/* Search Bar & View Mode Toggle */}
          <div className="flex flex-col sm:flex-row gap-3 items-stretch sm:items-center justify-between pt-2">
            {/* Search Input */}
            <div className="relative flex-1 max-w-md">
              <Search className="absolute left-3.5 top-1/2 -translate-y-1/2 w-4 h-4 text-slate-400" />
              <input
                type="text"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                placeholder={ui.searchPlaceholder}
                className="w-full bg-white/[0.05] border border-white/15 focus:border-amber-400/60 rounded-xl pl-10 pr-4 py-2.5 text-xs sm:text-sm text-white placeholder-slate-400 focus:outline-none focus:ring-1 focus:ring-amber-400/40 transition-all"
              />
              {searchQuery && (
                <button
                  onClick={() => setSearchQuery("")}
                  className="absolute right-3 top-1/2 -translate-y-1/2 text-slate-400 hover:text-white"
                >
                  <X className="w-3.5 h-3.5" />
                </button>
              )}
            </div>

            {/* View Mode & Carousel Nav Buttons */}
            <div className="flex items-center gap-2 justify-between sm:justify-end">
              <span className="text-xs font-mono text-slate-400">
                {filteredServices.length} {ui.proposalsCount}
              </span>

              {/* View Mode Switcher */}
              <div className="flex items-center bg-black/40 border border-white/10 rounded-xl p-1 text-xs font-medium">
                <button
                  onClick={() => setViewMode("carousel")}
                  className={`flex items-center gap-1.5 px-3 py-1.5 rounded-lg transition-all cursor-pointer ${
                    viewMode === "carousel"
                      ? "bg-white/15 text-white shadow-sm font-semibold"
                      : "text-slate-400 hover:text-white"
                  }`}
                  title={ui.viewCarousel}
                >
                  <Compass className="w-3.5 h-3.5" />
                  <span className="hidden sm:inline">{ui.viewCarousel}</span>
                </button>
                <button
                  onClick={() => setViewMode("grid")}
                  className={`flex items-center gap-1.5 px-3 py-1.5 rounded-lg transition-all cursor-pointer ${
                    viewMode === "grid"
                      ? "bg-white/15 text-white shadow-sm font-semibold"
                      : "text-slate-400 hover:text-white"
                  }`}
                  title={ui.viewGrid}
                >
                  <Grid className="w-3.5 h-3.5" />
                  <span className="hidden sm:inline">{ui.viewGrid}</span>
                </button>
              </div>

              {/* Carousel Arrows (only in carousel view) */}
              {viewMode === "carousel" && (
                <div className="flex items-center gap-1.5 pl-1">
                  <button
                    onClick={() => setIsPlaying(!isPlaying)}
                    className="p-2 rounded-xl bg-white/[0.05] hover:bg-white/[0.1] border border-white/10 text-slate-300 hover:text-white transition cursor-pointer"
                    title={isPlaying ? "Pausar reproducción" : "Reproducir carrusel"}
                    aria-label={isPlaying ? "Pausar" : "Reproducir"}
                  >
                    {isPlaying ? <Pause className="w-4 h-4" /> : <Play className="w-4 h-4" />}
                  </button>
                  <button
                    onClick={() => scrollCarousel(-1)}
                    className="p-2 rounded-xl bg-white/[0.05] hover:bg-white/[0.1] border border-white/10 text-slate-300 hover:text-white transition cursor-pointer"
                    aria-label={ui.prev}
                  >
                    <ChevronLeft className="w-4 h-4" />
                  </button>
                  <button
                    onClick={() => scrollCarousel(1)}
                    className="p-2 rounded-xl bg-white/[0.05] hover:bg-white/[0.1] border border-white/10 text-slate-300 hover:text-white transition cursor-pointer"
                    aria-label={ui.next}
                  >
                    <ChevronRight className="w-4 h-4" />
                  </button>
                </div>
              )}
            </div>
          </div>
        </div>

        {/* Content Display: Carousel OR Grid */}
        <div
          className="mt-8"
          onMouseEnter={() => setIsPlaying(false)}
          onMouseLeave={() => setIsPlaying(true)}
        >
          {filteredServices.length === 0 ? (
            <div className="py-16 text-center text-slate-400 rounded-2xl bg-white/[0.02] border border-white/10">
              <Search className="w-8 h-8 mx-auto mb-3 opacity-40" />
              <p className="text-base font-medium">No s'han trobat serveis / No se encontraron servicios</p>
              <button
                onClick={() => {
                  setSearchQuery("");
                  setActiveCategory("all");
                }}
                className="mt-4 px-4 py-2 rounded-xl bg-white/10 hover:bg-white/20 text-xs font-semibold text-white transition"
              >
                Reiniciar filtres
              </button>
            </div>
          ) : viewMode === "carousel" ? (
            /* ───────── CAROUSEL VIEW ───────── */
            <div
              ref={trackRef}
              className="flex gap-6 overflow-x-auto pb-6 pt-2 snap-x snap-mandatory scroll-smooth [scrollbar-width:none] [&::-webkit-scrollbar]:hidden"
            >
              {filteredServices.map((service) => (
                <ServiceCard
                  key={service.id}
                  service={service}
                  ui={ui}
                  contactEmail={contactEmail}
                  onSelect={() => setSelectedService(service)}
                  isCarouselItem
                />
              ))}
            </div>
          ) : (
            /* ───────── GRID VIEW ───────── */
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6 pt-2">
              {filteredServices.map((service) => (
                <ServiceCard
                  key={service.id}
                  service={service}
                  ui={ui}
                  contactEmail={contactEmail}
                  onSelect={() => setSelectedService(service)}
                />
              ))}
            </div>
          )}
        </div>

        {/* Section Footer Callout */}
        <div className="mt-8 pt-6 border-t border-white/10 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs text-slate-400">
          <p className="italic text-center sm:text-left">{ui.note}</p>
          <div className="flex items-center gap-2 text-amber-300 font-medium">
            <MapPin className="w-4 h-4 text-amber-400 shrink-0" />
            <span>{ui.territory}</span>
          </div>
        </div>
      </div>

      {/* ───────── FULL DETAIL MODAL ───────── */}
      <AnimatePresence>
        {selectedService && (
          <div className="fixed inset-0 z-[120] flex items-center justify-center p-4 sm:p-6 overflow-y-auto">
            {/* Backdrop */}
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={() => setSelectedService(null)}
              className="fixed inset-0 bg-black/85 backdrop-blur-md"
            />

            {/* Modal Dialog Card */}
            <motion.div
              initial={{ opacity: 0, scale: 0.95, y: 20 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.95, y: 20 }}
              transition={{ duration: 0.25 }}
              className="relative w-full max-w-3xl bg-neutral-900 border border-white/20 rounded-3xl shadow-2xl overflow-hidden z-10 flex flex-col my-auto max-h-[90vh]"
            >
              {/* Modal Image Header */}
              <div className="relative h-64 sm:h-80 w-full overflow-hidden shrink-0 bg-black">
                <img
                  src={getServiceImage(selectedService.id)}
                  alt={selectedService.title}
                  className="w-full h-full object-cover"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-neutral-900 via-neutral-900/30 to-black/40" />

                {/* Close Button */}
                <button
                  onClick={() => setSelectedService(null)}
                  className="absolute top-4 right-4 p-2.5 rounded-full bg-black/60 hover:bg-black/90 text-white transition-all border border-white/20 cursor-pointer shadow-lg"
                  aria-label={ui.close}
                >
                  <X className="w-5 h-5" />
                </button>

                {/* Modal Navigation Arrows */}
                <button
                  onClick={() => handleModalNav(-1)}
                  className="absolute left-4 top-1/2 -translate-y-1/2 p-2.5 rounded-full bg-black/60 hover:bg-black/90 text-white transition-all border border-white/20 cursor-pointer shadow-lg"
                  aria-label={ui.prev}
                >
                  <ChevronLeft className="w-5 h-5" />
                </button>
                <button
                  onClick={() => handleModalNav(1)}
                  className="absolute right-4 top-1/2 -translate-y-1/2 p-2.5 rounded-full bg-black/60 hover:bg-black/90 text-white transition-all border border-white/20 cursor-pointer shadow-lg"
                  aria-label={ui.next}
                >
                  <ChevronRight className="w-5 h-5" />
                </button>

                {/* Tags on Image */}
                <div className="absolute bottom-4 left-6 right-6 flex items-center justify-between gap-2">
                  <span className="px-3 py-1 rounded-xl bg-amber-400 text-slate-950 font-mono font-bold text-xs shadow-md">
                    #{String(selectedService.id).padStart(2, "0")}
                  </span>
                  <span className="px-3 py-1 rounded-xl bg-black/60 backdrop-blur-md border border-white/20 text-white text-xs font-semibold uppercase tracking-wider">
                    {selectedService.tag}
                  </span>
                </div>
              </div>

              {/* Modal Body */}
              <div className="p-6 sm:p-8 overflow-y-auto space-y-6">
                <div>
                  <p className="text-xs uppercase tracking-widest text-amber-400 font-bold mb-1">
                    {ui.modalIntro}
                  </p>
                  <h3 className="text-2xl sm:text-3xl font-serif font-bold text-white tracking-tight">
                    {selectedService.title}
                  </h3>
                </div>

                <p className="text-base text-slate-200/90 leading-relaxed font-light">
                  {selectedService.desc}
                </p>

                {/* Highlight Callout */}
                <div className="p-4 rounded-2xl bg-amber-400/10 border border-amber-400/30 flex items-start gap-3">
                  <CheckCircle2 className="w-5 h-5 text-amber-400 shrink-0 mt-0.5" />
                  <p className="text-sm font-semibold text-amber-200 leading-snug">
                    {selectedService.highlight}
                  </p>
                </div>

                {/* Territory note */}
                <div className="flex items-center gap-2 text-xs text-slate-400">
                  <MapPin className="w-4 h-4 text-slate-400" />
                  <span>{ui.territory}</span>
                </div>

                {/* Action Buttons */}
                <div className="pt-4 border-t border-white/10 flex flex-col sm:flex-row gap-3 items-stretch sm:items-center justify-end">
                  <button
                    onClick={() => setSelectedService(null)}
                    className="px-5 py-2.5 rounded-xl bg-white/5 hover:bg-white/10 text-slate-300 hover:text-white text-sm font-medium transition cursor-pointer"
                  >
                    {ui.close}
                  </button>
                  <a
                    href={`mailto:${contactEmail}?subject=${encodeURIComponent(
                      ui.modalEmailSubject + selectedService.title
                    )}&body=${encodeURIComponent(
                      `Hola Kizuna Global,\n\nEstem interessats a rebre més informació i una proposta personalitzada sobre el servei:\n\n- Servei: #${String(
                        selectedService.id
                      ).padStart(2, "0")} - ${selectedService.title}\n- Categoria: ${
                        selectedService.tag
                      }\n\nAgrairíem que ens contactéssiu per coordinar dates i disponibilitat.\n\nGràcies!`
                    )}`}
                    className="inline-flex items-center justify-center gap-2 px-6 py-3 rounded-xl bg-amber-400 hover:bg-amber-300 text-slate-950 font-bold text-sm transition-all shadow-lg shadow-amber-400/25 cursor-pointer hover:scale-[1.02]"
                  >
                    <Mail className="w-4 h-4" />
                    <span>{ui.modalCta}</span>
                  </a>
                </div>
              </div>
            </motion.div>
          </div>
        )}
      </AnimatePresence>
    </section>
  );
}

// ───────── Individual Service Card Component ─────────
function ServiceCard({
  service,
  ui,
  onSelect,
  contactEmail = "esther.creus@kizunaglobal.org",
  isCarouselItem = false
}) {
  const imageSrc = getServiceImage(service.id);

  return (
    <motion.article
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-20px" }}
      transition={{ duration: 0.4 }}
      className={`group rounded-3xl overflow-hidden bg-white/[0.04] backdrop-blur-md border border-white/10 hover:border-amber-400/50 shadow-xl hover:shadow-2xl hover:shadow-amber-500/10 flex flex-col transition-all duration-300 hover:-translate-y-1 ${
        isCarouselItem
          ? "snap-start shrink-0 w-[85vw] sm:w-[350px] lg:w-[370px]"
          : "w-full"
      }`}
    >
      {/* Card Image */}
      <div className="relative h-52 sm:h-56 w-full overflow-hidden bg-slate-950">
        <img
          src={imageSrc}
          alt={service.title}
          loading="lazy"
          className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-neutral-950/90 via-neutral-950/20 to-transparent" />

        {/* Number Badge */}
        <span className="absolute top-3.5 left-3.5 px-2.5 py-1 rounded-lg bg-black/70 backdrop-blur-md border border-white/15 text-[11px] font-mono font-bold text-amber-300">
          #{String(service.id).padStart(2, "0")}
        </span>

        {/* Tag on Image */}
        <span className="absolute bottom-3 left-3.5 right-3.5 text-xs uppercase tracking-wider font-bold text-white/95 drop-shadow line-clamp-1">
          {service.tag}
        </span>
      </div>

      {/* Card Body */}
      <div className="p-5 sm:p-6 flex flex-col flex-1 justify-between gap-4">
        <div>
          <h3 className="text-xl font-serif font-bold text-white tracking-tight group-hover:text-amber-300 transition-colors line-clamp-2">
            {service.title}
          </h3>

          <p className="mt-2.5 text-sm leading-relaxed text-slate-300/80 line-clamp-3 font-light">
            {service.desc}
          </p>
        </div>

        <div>
          {/* Highlight snippet */}
          <div className="pt-3 border-t border-white/10">
            <p className="text-xs font-semibold text-amber-200/90 line-clamp-2 leading-relaxed">
              {service.highlight}
            </p>
          </div>

          {/* Action trigger */}
          <div className="mt-4 flex items-center justify-between pt-2">
            <button
              onClick={onSelect}
              className="inline-flex items-center gap-1.5 text-xs sm:text-sm font-bold text-amber-400 hover:text-amber-300 transition-colors cursor-pointer"
            >
              <span>{ui.detailsBtn}</span>
              <ArrowUpRight className="w-4 h-4 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
            </button>

            <a
              href={`mailto:${contactEmail}?subject=${encodeURIComponent(
                ui.modalEmailSubject + service.title
              )}`}
              className="p-2 rounded-xl bg-white/5 hover:bg-amber-400/20 hover:text-amber-300 text-slate-300 transition cursor-pointer"
              title={ui.requestBtn}
              aria-label={ui.requestBtn}
            >
              <Mail className="w-4 h-4" />
            </a>
          </div>
        </div>
      </div>
    </motion.article>
  );
}
