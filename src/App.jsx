import { useEffect, useMemo, useState } from "react";
import { motion, useScroll, useTransform } from "framer-motion";
import {
  ChevronLeft,
  ChevronRight,
  GraduationCap,
  HeartHandshake,
  Building2,
  Users,
  Globe2,
  Handshake,
  Star,
  Newspaper,
  PiggyBank,
  Download,
  CalendarCheck,
  Instagram,
  Linkedin,
  Sparkles,
  ShieldCheck,
  Award,
  ExternalLink,
  Scale,
  BookOpen,
  Menu,
  X
} from "lucide-react";

import logo from "./assets/kizuna-logo.png";
import bg from "./assets/bg.png";
import img1 from "./assets/ela1.jpeg";
import img2 from "./assets/ela2.jpeg";
import img3 from "./assets/ela3.jpeg";
import img4 from "./assets/mont1.jpeg";
import img5 from "./assets/consell1.jpg";
import img6 from "./assets/consell2.jpg";
import diputacioLogo from "./assets/diputacio_tarragona.svg";
import ProjecteAbsentisme2026 from "./pages/ProjecteAbsentisme2026";
import EventsPage from "./pages/EventsPage";
import TransparencyPage from "./pages/TransparencyPage";
import FormacionPage from "./pages/FormacionPage";
import LibroPrdPage from "./pages/LibroPrdPage";
import LanguageSwitcher from "./components/LanguageSwitcher";

const DRIVE_API_KEY = import.meta.env.VITE_GDRIVE_API_KEY;
const DRIVE_FOLDER_ID = import.meta.env.VITE_GDRIVE_FOLDER_ID;
const DRIVE_LOGOS_FOLDER_ID = import.meta.env.VITE_GDRIVE_LOGOS_FOLDER_ID;

const fallbackImages = [bg, logo, img1, img2, img3, img4, img5, img6]; 

const isVertical = (w, h) => h > w;

// ───────── Helpers ─────────
const LogoMark = ({ className = "w-8 h-8" }) => (
  <svg viewBox="0 0 100 100" className={className} aria-hidden>
    <circle cx="50" cy="50" r="48" fill="none" stroke="currentColor" strokeWidth="4" />
    <path
      d="M50 20c10 10 15 20 15 30s-5 20-15 30c-10-10-15-20-15-30s5-20 15-30zm0 0c8 6 17 10 30 10-6 10-12 14-20 18m-20-28c-8 6-17 10-30 10 6 10 12 14 20 18"
      fill="none"
      stroke="currentColor"
      strokeWidth="4"
      strokeLinecap="round"
      strokeLinejoin="round"
    />
  </svg>
);

const Section = ({ id, eyebrow, title, children, className = "bg-white/[0.03] backdrop-blur-md border-b border-white/10" }) => (
  <section id={id} className={`scroll-mt-24 py-16 sm:py-24 ${className}`} aria-labelledby={`${id}-title`}>
    <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, margin: "-100px" }}
        transition={{ duration: 0.8, ease: "easeOut" }}
      >
        <p className="text-xs uppercase tracking-widest text-emerald-400 font-bold">{eyebrow}</p>
        <h2 id={`${id}-title`} className="mt-2 text-3xl sm:text-4xl font-serif font-bold text-white tracking-tight">
          {title}
        </h2>
      </motion.div>
      <div className="mt-10">{children}</div>
    </div>
  </section>
);

const NavLink = ({ href, children }) => (
  <a
    href={href}
    className="px-3.5 py-2 rounded-xl text-emerald-100/80 hover:text-white hover:bg-white/10 transition-colors text-xs font-semibold"
  >
    {children}
  </a>
);

const CatalanFlag = () => (
  <span
    aria-label="Catalan"
    title="Català"
    className="inline-block w-5 h-3 rounded-sm shadow ring-1 ring-black/10"
    style={{
      background: "repeating-linear-gradient(to right, #f6c400 0 6px, #d7263d 6px 12px)",
    }}
  />
);

const ProjectCard = ({
  title,
  description,
  link,
  linkText,
  icon: Icon,
  isExternal = true,
  onClick,
  index = 0,
  badge,
  accent = "emerald"
}) => {
  const accents = {
    blue: {
      halo: "from-blue-400/50 via-cyan-400/20 to-emerald-400/50",
      frontBg: "from-slate-900 via-blue-950 to-emerald-950",
      ring: "ring-blue-400/40 group-hover:ring-blue-300/80",
      iconWrap: "bg-blue-500/20 border-blue-400/40 text-blue-300 shadow-[0_0_25px_rgba(59,130,246,0.45)]",
      badge: "bg-blue-500/20 border-blue-400/40 text-blue-200",
      cta: "bg-blue-500 hover:bg-blue-600 text-white shadow-blue-500/30 ring-blue-400/40"
    },
    emerald: {
      halo: "from-emerald-400/55 via-teal-300/25 to-lime-400/50",
      frontBg: "from-emerald-900 via-emerald-950 to-teal-950",
      ring: "ring-emerald-400/45 group-hover:ring-emerald-300/85",
      iconWrap: "bg-emerald-500/20 border-emerald-400/45 text-emerald-300 shadow-[0_0_25px_rgba(16,185,129,0.45)]",
      badge: "bg-emerald-500/20 border-emerald-400/40 text-emerald-200",
      cta: "bg-emerald-500 hover:bg-emerald-600 text-white shadow-emerald-500/30 ring-emerald-400/40"
    },
    teal: {
      halo: "from-teal-400/55 via-cyan-300/20 to-emerald-400/50",
      frontBg: "from-teal-900 via-emerald-950 to-slate-950",
      ring: "ring-teal-400/40 group-hover:ring-teal-300/80",
      iconWrap: "bg-teal-500/20 border-teal-400/40 text-teal-300 shadow-[0_0_25px_rgba(20,184,166,0.45)]",
      badge: "bg-teal-500/20 border-teal-400/40 text-teal-200",
      cta: "bg-teal-500 hover:bg-teal-600 text-white shadow-teal-500/30 ring-teal-400/40"
    }
  };

  const theme = accents[accent] || accents.emerald;

  return (
    <div className="flex flex-col items-center gap-6 w-64 sm:w-72">
      {/* Spinning Entrance Medallion Card (Non-turnable on click) */}
      <a
        href={link}
        target={isExternal && link !== "#" ? "_blank" : undefined}
        rel={isExternal && link !== "#" ? "noopener noreferrer" : undefined}
        onClick={(e) => {
          if (onClick) {
            onClick(e);
          } else if (link === "#") {
            e.preventDefault();
          }
        }}
        className="group relative w-64 h-64 sm:w-72 sm:h-72 [perspective:1200px] block"
      >
        {/* Animated Glowing Orbital Ring */}
        <motion.div
          animate={{ rotate: 360 }}
          transition={{ duration: 16 + index * 3, repeat: Infinity, ease: "linear" }}
          className={`pointer-events-none absolute -inset-2.5 rounded-full bg-gradient-to-tr ${theme.halo} opacity-55 group-hover:opacity-95 blur-md transition-opacity duration-500`}
        />
        <motion.div
          animate={{ rotate: -360 }}
          transition={{ duration: 24 + index * 4, repeat: Infinity, ease: "linear" }}
          className="pointer-events-none absolute -inset-2 rounded-full border border-dashed border-emerald-300/35 group-hover:border-emerald-200/70 transition-colors duration-300"
        />

        {/* Entrance 360-degree 3D Spin Wrapper */}
        <motion.div
          initial={{ opacity: 0, y: 60, scale: 0.7, rotateY: -360 }}
          whileInView={{ opacity: 1, y: 0, scale: 1, rotateY: 0 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{
            duration: 1.2,
            delay: index * 0.22,
            ease: [0.22, 1, 0.36, 1]
          }}
          whileHover={{ scale: 1.05, y: -6 }}
          className="relative w-full h-full"
          style={{ transformStyle: "preserve-3d" }}
        >
          <div
            className={`absolute inset-0 w-full h-full rounded-full flex flex-col items-center justify-center p-7 bg-gradient-to-br ${theme.frontBg} text-white shadow-[0_25px_60px_rgba(0,0,0,0.6)] ring-2 ${theme.ring} text-center select-none overflow-hidden transition-all duration-300`}
          >
            {/* Subtle glass shine */}
            <div className="pointer-events-none absolute -top-12 -left-12 w-36 h-36 rounded-full bg-white/10 blur-2xl" />

            {badge && (
              <span className={`mb-2.5 px-2.5 py-0.5 rounded-full border text-[10px] uppercase tracking-widest font-bold ${theme.badge}`}>
                {badge}
              </span>
            )}

            <div className={`p-3 rounded-2xl border mb-2.5 transition-transform duration-300 group-hover:scale-110 ${theme.iconWrap}`}>
              <Icon className="w-7 h-7 sm:w-8 sm:h-8" />
            </div>

            <h4 className="font-serif font-bold text-base sm:text-lg leading-snug px-2 text-white drop-shadow">
              {title}
            </h4>

            <p className="mt-2 text-xs leading-relaxed text-emerald-100/85 line-clamp-3 px-2">
              {description}
            </p>
          </div>
        </motion.div>
      </a>

      {/* Direct Link Button Below Card */}
      <motion.a
        href={link}
        target={isExternal && link !== "#" ? "_blank" : undefined}
        rel={isExternal && link !== "#" ? "noopener noreferrer" : undefined}
        onClick={(e) => {
          if (onClick) {
            onClick(e);
          } else if (link === "#") {
            e.preventDefault();
          }
        }}
        initial={{ opacity: 0, y: 15 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, amount: 0.2 }}
        transition={{ duration: 0.6, delay: index * 0.22 + 0.35 }}
        className={`inline-flex items-center justify-center gap-2 rounded-full px-6 py-2.5 text-sm font-bold tracking-wide shadow-lg ring-1 transition-all duration-300 hover:-translate-y-0.5 hover:scale-105 cursor-pointer group ${theme.cta}`}
      >
        <span>{linkText}</span>
        <ChevronRight className="w-4 h-4 transition-transform group-hover:translate-x-1" />
      </motion.a>
    </div>
  );
};

const getRouteFromUrl = () => {
  if (typeof window === "undefined") return "home";
  const pathname = window.location.pathname.replace(/\/$/, "");
  const hash = window.location.hash.replace(/^#\/?/, "");
  if (
    pathname.endsWith("projecte_absentisme_diputacio_2026") ||
    hash.startsWith("projecte_absentisme_diputacio_2026")
  ) {
    return "projecte_absentisme_diputacio_2026";
  }
  if (
    pathname.endsWith("events") ||
    hash.startsWith("events")
  ) {
    return "events";
  }
  if (
    pathname.endsWith("transparencia") ||
    hash.startsWith("transparencia")
  ) {
    return "transparencia";
  }
  if (
    pathname.endsWith("formacion") ||
    hash.startsWith("formacion")
  ) {
    return "formacion";
  }
  if (
    pathname.endsWith("libro_prd") ||
    hash.startsWith("libro_prd")
  ) {
    return "libro_prd";
  }
  return "home";
};

// ───────── Main component ─────────
export default function App() {
  const [lang, setLang] = useState("es");
  const [images, setImages] = useState(fallbackImages);
  const [index, setIndex] = useState(0);
  const [logos, setLogos] = useState([]);
  
  // Estado para el banner de cookies
  const [showCookieBanner, setShowCookieBanner] = useState(false);
  const [currentRoute, setCurrentRoute] = useState(getRouteFromUrl);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  const [isMobile, setIsMobile] = useState(false);

  useEffect(() => {
    const handleUrlChange = () => {
      setCurrentRoute(getRouteFromUrl());
    };
    window.addEventListener("popstate", handleUrlChange);
    window.addEventListener("hashchange", handleUrlChange);
    return () => {
      window.removeEventListener("popstate", handleUrlChange);
      window.removeEventListener("hashchange", handleUrlChange);
    };
  }, []);

  const navigateTo = (route, e) => {
    if (e) e.preventDefault();
    if (route === "home") {
      window.history.pushState({}, "", "/");
      setCurrentRoute("home");
      window.scrollTo({ top: 0, behavior: "smooth" });
    } else if (route === "projecte_absentisme_diputacio_2026") {
      window.history.pushState({}, "", "/projecte_absentisme_diputacio_2026/");
      setCurrentRoute("projecte_absentisme_diputacio_2026");
      window.scrollTo({ top: 0, behavior: "smooth" });
    } else if (route === "events") {
      window.history.pushState({}, "", "/events/");
      setCurrentRoute("events");
      window.scrollTo({ top: 0, behavior: "smooth" });
    } else if (route === "transparencia") {
      window.history.pushState({}, "", "/transparencia/");
      setCurrentRoute("transparencia");
      window.scrollTo({ top: 0, behavior: "smooth" });
    } else if (route === "formacion") {
      window.history.pushState({}, "", "/formacion/");
      setCurrentRoute("formacion");
      window.scrollTo({ top: 0, behavior: "smooth" });
    } else if (route === "libro_prd") {
      window.history.pushState({}, "", "/libro_prd/");
      setCurrentRoute("libro_prd");
      window.scrollTo({ top: 0, behavior: "smooth" });
    }
  };

  useEffect(() => {
    document.documentElement.lang = lang;

    const seoByRoute = {
      home: {
        canonical: "https://kizunaglobal.org/",
        title: {
          es: "Kizuna Global | Educación, Salud Mental, Igualdad e IA Ética",
          ca: "Kizuna Global | Educació, Salut Mental, Igualtat i IA Ètica",
          en: "Kizuna Global | Education, Mental Health, Equality & Ethical AI"
        }[lang],
        description: {
          es: "Kizuna Global Iniciatives Socials es una asociación sin ánimo de lucro con sede en Tarragona que impulsa la educación inclusiva, la salud mental, la igualdad, la resiliencia digital y la IA ética, alineada con la Agenda 2030.",
          ca: "Kizuna Global Iniciatives Socials és una associació sense ànim de lucre amb seu a Tarragona que impulsa l'educació inclusiva, la salut mental, la igualtat, la resiliència digital i la IA ètica, alineada amb l'Agenda 2030.",
          en: "Kizuna Global Iniciatives Socials is a non-profit association based in Tarragona driving inclusive education, mental health, equality, digital resilience, and ethical AI aligned with the UN 2030 Agenda."
        }[lang]
      },
      events: {
        canonical: "https://kizunaglobal.org/events/",
        title: {
          es: "Kizuna Global Events S.L. | Experiencias, Espacios, Congresos y Agencia de Viajes",
          ca: "Kizuna Global Events S.L. | Experiències, Espais, Congressos i Agència de Viatges",
          en: "Kizuna Global Events S.L. | Experiences, Venues, Congresses & Travel Agency"
        }[lang],
        description: {
          es: "KIZUNA GLOBAL EVENTS S.L. (NIF B05598248): sociedad mercantil independiente dedicada a la organización integral de eventos, congresos, agencia de viajes y 59 experiencias en Costa Daurada, Penedès y Terres de l'Ebre.",
          ca: "KIZUNA GLOBAL EVENTS S.L. (NIF B05598248): societat mercantil independent dedicada a l'organització integral d'esdeveniments, congressos, agència de viatges i 59 experiències a la Costa Daurada, el Penedès i les Terres de l'Ebre.",
          en: "KIZUNA GLOBAL EVENTS S.L. (Tax ID B05598248): independent mercantile company offering end-to-end event management, congress logistics, travel agency services, and 59 curated experiences across Costa Daurada, Penedès, and Terres de l'Ebre."
        }[lang]
      },
      transparencia: {
        canonical: "https://kizunaglobal.org/transparencia/",
        title: {
          es: "Portal de Transparencia (Llei 19/2014) | Kizuna Global Iniciatives Socials",
          ca: "Portal de Transparència (Llei 19/2014) | Kizuna Global Iniciatives Socials",
          en: "Transparency Portal (Law 19/2014) | Kizuna Global Iniciatives Socials"
        }[lang],
        description: {
          es: "Portal de Transparencia de KIZUNA GLOBAL INICIATIVES SOCIALS (NIF G24875486): identificación jurídica, registro REEF 9900034988, gobernanza no retribuida, estatutos, subvenciones y código ético.",
          ca: "Portal de Transparència de KIZUNA GLOBAL INICIATIVES SOCIALS (NIF G24875486): identificació jurídica, registre REEF 9900034988, governança no retribuïda, estatuts, subvencions i codi ètic.",
          en: "Transparency Portal of KIZUNA GLOBAL INICIATIVES SOCIALS (Tax ID G24875486): legal registration, REEF code 9900034988, unpaid governance, statutes, public grants, and code of ethics."
        }[lang]
      },
      formacion: {
        canonical: "https://kizunaglobal.org/formacion/",
        title: {
          es: "Formación Corporativa Bonificable (FUNDAE · REEF 9900034988) | Kizuna Global",
          ca: "Formació Corporativa Bonificable (FUNDAE · REEF 9900034988) | Kizuna Global",
          en: "FUNDAE Subsidized Corporate Training (REEF 9900034988) | Kizuna Global"
        }[lang],
        description: {
          es: "Entidad inscrita en el Registro Estatal de Entidades de Formación (REEF - SEPE/FUNDAE) con código 9900034988. Formación bonificable en ciberseguridad, IA ética, RGPD/EU AI Act y bienestar laboral.",
          ca: "Entitat inscrita al Registre Estatal d'Entitats de Formació (REEF - SEPE/FUNDAE) amb codi 9900034988. Formació bonificable en ciberseguretat, IA ètica, RGPD/EU AI Act i benestar laboral.",
          en: "Entity registered in Spain's REEF - SEPE/FUNDAE under code 9900034988. Subsidized corporate training in cybersecurity, ethical AI, GDPR/EU AI Act compliance, and workplace well-being."
        }[lang]
      },
      libro_prd: {
        canonical: "https://kizunaglobal.org/libro_prd/",
        title: {
          es: "La mente humana en el tablero digital · Lector Online | Kizuna Global",
          ca: "La mente humana en el tablero digital · Lector Online | Kizuna Global",
          en: "La mente humana en el tablero digital · Online Reader | Kizuna Global"
        }[lang],
        description: {
          es: "Lee online el libro 'La mente humana en el tablero digital' del Dr. Fran Casino: cómo construir el Cortafuegos Humano frente al cibercrimen, la presión regulatoria y el secuestro algorítmico.",
          ca: "Llegeix online el llibre 'La mente humana en el tablero digital' del Dr. Fran Casino: com construir el Tallafocs Humà davant el cibercrim, la pressió regulatòria i el segrest algorítmic.",
          en: "Read 'La mente humana en el tablero digital' by Dr. Fran Casino online: building the Human Firewall against cybercrime, regulatory pressure, and algorithmic hijacking."
        }[lang]
      },
      projecte_absentisme_diputacio_2026: {
        canonical: "https://kizunaglobal.org/projecte_absentisme_diputacio_2026/",
        title: {
          es: "Radiografía Prevención Absentismo 2026 | Kizuna Global & Diputació de Tarragona",
          ca: "Radiografia Prevenció Absentisme 2026 | Kizuna Global i Diputació de Tarragona",
          en: "Absenteeism Prevention Radiography 2026 | Kizuna Global & Diputació de Tarragona"
        }[lang],
        description: {
          es: "Radiografía territorial sobre salud psicosocial, presentismo y bajas laborales en el Camp de Tarragona y Cataluña, impulsada por Kizuna Global Iniciatives Socials con el apoyo de la Diputació de Tarragona.",
          ca: "Radiografia territorial sobre salut psicosocial, presentisme i baixes laborals al Camp de Tarragona i Catalunya, impulsada per Kizuna Global Iniciatives Socials amb el suport de la Diputació de Tarragona.",
          en: "Territorial radiography on psychosocial health, presenteeism, and sick leave in Camp de Tarragona and Catalonia, led by Kizuna Global Iniciatives Socials with the support of Diputació de Tarragona."
        }[lang]
      }
    };

    const meta = seoByRoute[currentRoute] || seoByRoute.home;
    document.title = meta.title;

    let canonicalEl = document.querySelector('link[rel="canonical"]');
    if (!canonicalEl) {
      canonicalEl = document.createElement("link");
      canonicalEl.setAttribute("rel", "canonical");
      document.head.appendChild(canonicalEl);
    }
    canonicalEl.setAttribute("href", meta.canonical);

    const descEl = document.querySelector('meta[name="description"]');
    if (descEl) descEl.setAttribute("content", meta.description);
  }, [currentRoute, lang]);

  const handleContactSubmit = (e) => {
    e.preventDefault();
    const formData = new FormData(e.currentTarget);
    const name = formData.get("name") || "";
    const email = formData.get("email") || "";
    const subject = formData.get("subject") || "Contacto Kizuna Global";
    const message = formData.get("message") || "";
    
    const body = `Nombre: ${name}\nEmail: ${email}\n\nMensaje:\n${message}`;
    window.location.href = `mailto:info@kizunaglobal.org?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;
  };

  useEffect(() => {
    const handleResize = () => {
      setIsMobile(window.innerWidth < 640);
    };
    handleResize();
    window.addEventListener("resize", handleResize);
    return () => window.removeEventListener("resize", handleResize);
  }, []);

  const { scrollY } = useScroll();
  const rotatePlanet = useTransform(scrollY, [0, 4000], [0, 360]);
  const rotatePlanetInverse = useTransform(scrollY, [0, 4000], [360, 0]);

  useEffect(() => {
    const cacheKey = "drive_logos_cache_v1";
    const cacheTtlMs = 60 * 60 * 1000;

    const loadLogos = async () => {
      if (!DRIVE_API_KEY || !DRIVE_LOGOS_FOLDER_ID) return;
      try {
        const cached = JSON.parse(localStorage.getItem(cacheKey) || "null");
        if (cached?.ts && Array.isArray(cached.logos) && Date.now() - cached.ts < cacheTtlMs) {
          setLogos(cached.logos);
          return;
        }
      } catch {}

      try {
        const q = encodeURIComponent(
          `'${DRIVE_LOGOS_FOLDER_ID}' in parents and (mimeType contains 'image/') and trashed = false`
        );
        const fields = encodeURIComponent("files(id,name,createdTime,mimeType,thumbnailLink)");
        const url =
          `https://www.googleapis.com/drive/v3/files?q=${q}&fields=${fields}&orderBy=name&pageSize=200&supportsAllDrives=true&includeItemsFromAllDrives=true&key=${DRIVE_API_KEY}`;

        const res = await fetch(url);
        if (!res.ok) throw new Error(`Drive API error ${res.status}`);
        const data = await res.json();

        const items = (data.files || []).map((f) => ({
          name: f.name || "Partner logo",
          url: f.thumbnailLink
            ? f.thumbnailLink.replace(/=s\d+$/, "=s1000")
            : `https://drive.google.com/thumbnail?id=${f.id}&sz=w1000`,
        }));

        setLogos(items);
        localStorage.setItem(cacheKey, JSON.stringify({ ts: Date.now(), logos: items }));
      } catch (e) {
        console.warn("Logo load failed:", e);
        setLogos([]); 
      }
    };

    loadLogos();
  }, []);

  useEffect(() => {
    const cacheKey = "drive_images_cache_v1";
    const cacheTtlMs = 10 * 60 * 1000;

    const load = async () => {
      if (!DRIVE_API_KEY || !DRIVE_FOLDER_ID) return;
      try {
        const cached = JSON.parse(localStorage.getItem(cacheKey) || "null");
        if (cached?.ts && Array.isArray(cached.images) && Date.now() - cached.ts < cacheTtlMs) {
          if (cached.images.length) {
            setImages(cached.images);
            setIndex(0);
          }
          return;
        }
      } catch {}

      try {
        const q = encodeURIComponent(
          `'${DRIVE_FOLDER_ID}' in parents and (mimeType contains 'image/') and trashed = false`
        );
        const fields = encodeURIComponent("files(id,name,createdTime,mimeType,thumbnailLink)");
        const url = `https://www.googleapis.com/drive/v3/files?q=${q}&fields=${fields}&orderBy=createdTime desc&pageSize=100&key=${DRIVE_API_KEY}`;

        const res = await fetch(url);
        if (!res.ok) throw new Error(`Drive API error ${res.status}`);
        const data = await res.json();

        const driveUrls = (data.files || []).map((f) => {
          if (f.thumbnailLink) {
            return f.thumbnailLink.replace(/=s\d+$/, "=s2000");
          }
          return `https://drive.google.com/thumbnail?id=${f.id}&sz=w2000`;
        });

        if (driveUrls.length > 0) {
          setImages(driveUrls);
          setIndex(0);
          localStorage.setItem(cacheKey, JSON.stringify({ ts: Date.now(), images: driveUrls }));
        } else {
          setImages(fallbackImages);
        }
      } catch (e) {
        console.warn("Drive load failed:", e);
        setImages(fallbackImages);
      }
    };

    load();
  }, []);

  useEffect(() => {
    if (!images.length) return;
    const interval = setInterval(() => {
      setIndex((i) => (i + 1) % images.length);
    }, 3500);
    return () => clearInterval(interval);
  }, [images]);

  useEffect(() => {
    const n = (navigator.language || "es").slice(0, 2);
    if (n === "en") setLang("en");
    else if (n === "ca") setLang("ca");
    else setLang("es");

    const cookiesAccepted = localStorage.getItem("kizuna_cookies_accepted");
    if (!cookiesAccepted) {
      setShowCookieBanner(true);
    }
  }, []);

  const handleAcceptCookies = () => {
    localStorage.setItem("kizuna_cookies_accepted", "true");
    setShowCookieBanner(false);
  };

  // ───────── Translations ─────────
  const t = useMemo(
    () =>
      ({
        es: {
          about: "Quiénes somos",
          areas: "Áreas de acción",
          eu: "Cooperación EU",
          partners: "Alianzas",
          ods: "Agenda 2030",
          team: "Equipo",
          join: "Súmate",
          news: "Noticias",
          participate: "Participa",
          eventsBtn: "EVENTOS",
          explore: "Explorar áreas",
          collaborate: "Colabora",
          send: "Enviar",
          heroTitle: "Impulsamos una sociedad resiliente, avanzada y abierta",
          heroLead:
            "Educación, salud mental, igualdad e inteligencia artificial ética al servicio del bienestar integral y la innovación responsable.",
          carouselTitle: "Nuestra labor en imágenes",
          carouselLead: "Una muestra visual de nuestros proyectos y alianzas internacionales",
          aboutP1:
            "KIZUNA GLOBAL nace en España como asociación sin ánimo de lucro con vocación nacional e internacional. Trabajamos para el desarrollo social, educativo, tecnológico y empresarial desde una perspectiva ética, humana e inclusiva, alineada con la Agenda 2030.",
          aboutP2:
            "En un contexto de ciberamenazas crecientes, impulsamos la resiliencia, la preparación digital y el equilibrio emocional de la ciudadanía, integrando salud mental, igualdad y tecnología ética.",
          aboutP3:
            "Estamos firmemente comprometidos con la diseminación de proyectos sociales que ayuden a concienciar sobre los problemas actuales y la aportación de diversos colectivos al bienestar de la sociedad. Por ello, contamos con una marcada vocación formadora (entidad inscrita en el REEF - SEPE/FUNDAE con código 9900034988) y de divulgación de jornadas abiertas a la ciudadanía.",
          areas1: "Social, Educativa y Tecnológica",
          areas2: "Empresarial y Estratégica",
          areas3: "Salud y Bienestar Integral",
          areas4: "Formación Bonificable (FUNDAE) y Capacitación",
          partnersTitle: "Colaboraciones y Red Internacional",
          newsTitle: "Síguenos en redes",
          partnersLogosTitle: "Instituciones colaboradoras y alianzas",
          partnersLogosLead:
            "Las personas e instituciones que forman Kizuna Global colaboran o han colaborado con múltiples entidades del ámbito social, educativo, tecnológico y estratégico.",
          
          // Textos legales estructurados
          legalEyebrow: "Marco normativo · LSSI-CE y RGPD",
          legalTitle: "Políticas, Aviso Legal y Transparencia",
          legalNotice: "Aviso Legal (LSSI-CE)",
          legalNoticeIntro: "En cumplimiento del artículo 10 de la Ley 34/2002, de 11 de julio, de Servicios de la Sociedad de la Información y Comercio Electrónico (LSSI-CE), se exponen los datos identificativos de la entidad titular:",
          legalOwner: "Titular de la entidad",
          legalNIF: "NIF",
          legalRegistry: "Inscripción registral",
          legalAddress: "Domicilio social",
          legalContact: "Correo de contacto",
          privacyPolicy: "Política de Privacidad (RGPD y LOPDGDD)",
          privacyText: "Responsable del tratamiento: KIZUNA GLOBAL INICIATIVES SOCIALS (NIF: G24875486, Rambla Lluís Companys 14 - local B1, 43005 Tarragona). Los datos recogidos a través de nuestros formularios se tratan conforme al RGPD (UE 2016/679) y la LOPDGDD (LO 3/2018) exclusivamente para gestionar consultas, acciones formativas y proyectos sociales, sin cesión a terceros salvo obligación legal. Puede ejercer sus derechos de acceso, rectificación, supresión, oposición, limitación y portabilidad escribiendo a info@kizunaglobal.org.",
          equality: "Compromiso con la Igualdad y GEP",
          equalityText: "KIZUNA GLOBAL INICIATIVES SOCIALS aplica criterios de no discriminación, equidad, lenguaje inclusivo e igualdad de oportunidades en todas sus actividades e iniciativas formativas. Dispone de un Plan de Igualdad de Género (Gender Equality Plan - GEP) aprobado institucionalmente.",
          equalityLink: "Descargar Gender Equality Plan (GEP) (PDF)",
          transparency: "Portal de Transparencia (Llei 19/2014)",
          transparencyText: "Accede a nuestro Portal de Transparencia completo conforme a la Llei 19/2014 de Catalunya: identificación jurídica, registro REEF 9900034988, gobernanza no retribuida, estatutos, cuentas anuales y registro de subvenciones.",
          transparencyLink: "Abrir Portal de Transparencia",
          cookiePolicy: "Política de Cookies",
          cookiePolicyText: "Este sitio web utiliza únicamente cookies técnicas estrictamente necesarias para recordar preferencias de idioma y consentimiento, garantizando su correcto funcionamiento sin seguimiento publicitario. Puede bloquearlas o eliminarlas en cualquier momento desde la configuración de su navegador.",
          cookieBannerText: "Utilizamos cookies técnicas propias para garantizar el funcionamiento del sitio web y recordar tus preferencias. Al pulsar 'Aceptar', consientes su uso.",
          cookieAccept: "Aceptar cookies",
          projectsEventsMenu: "Proyectos y Eventos",
          projectsEventsTitle: "Proyectos y Eventos Recientes",
          projectsEventsLead: "Explora nuestras iniciativas y eventos recientes más destacados.",
          project1Title: "Hasta Que Él Venga",
          project1Desc: "Organizamos la tercera edición de este congreso interdenominacional a nivel Nacional y Europeo.",
          project1LinkText: "Ver Eventos / Web",
          project2Title: "Radiografía Prevención Absentismo 2026",
          project2Desc: "Radiografía territorial subvencionada por la Diputació de Tarragona para prevenir el absentismo laboral.",
          project2LinkText: "Ver Proyecto",
          project3Title: "Formación y Ciberresiliencia 2026",
          project3Desc: "Formación bonificable FUNDAE (REEF 9900034988) en IA ética, ciberseguridad, cumplimiento normativo y bienestar laboral.",
          project3LinkText: "Ver Formación",
          statutesTitle: "Estatutos y Misión",
          statutesText: "Consulte los estatutos de fundación de KIZUNA GLOBAL INICIATIVES SOCIALS y las bases reguladoras de nuestra misión sin ánimo de lucro.",
          statutesLink: "Descargar Estatutos y Misión (PDF)"
        },
        ca: {
          about: "Qui som",
          areas: "Àrees d'acció",
          eu: "Cooperació UE",
          partners: "Aliances",
          ods: "Agenda 2030",
          team: "Equip",
          join: "Uneix-t'hi",
          news: "Notícies",
          participate: "Participa",
          eventsBtn: "ESDEVENIMENTS",
          explore: "Explora àrees",
          collaborate: "Col·labora",
          send: "Envia",
          heroTitle: "Impulsem una societat resilient, avançada i oberta",
          heroLead:
            "Educació, salut mental, igualtat i intel·ligència artificial ètica al servei del benestar integral i la innovació responsable.",
          carouselTitle: "La nostra tasca en imatges",
          carouselLead: "Mostra visual dels nostres projectes i aliances internacionals",
          aboutP1:
            "KIZUNA GLOBAL neix a l'Estat com a associació sense ànim de lucre amb vocació nacional i internacional. Treballem pel desenvolupament social, educatiu, tecnològic i empresarial amb una perspectiva ètica, humana i inclusiva, aliniada amb l'Agenda 2030.",
          aboutP2:
            "Davant l'augment d'amenaces digitals, impulsem la resiliència, la preparació digital i l'equilibri emocional de la ciutadania, integrant salut mental, igualtat i tecnologia ètica.",
          aboutP3:
            "Estem fermament compromesos amb la disseminació de projectes socials que ajudin a conscienciar sobre els reptes actuals i l'aportació de diversos col·lectius al benestar de la societat. Per això, comptem amb una marcada vocació formadora (entitat inscrita al REEF - SEPE/FUNDAE amb codi 9900034988) i de divulgació de jornades obertes a la ciutadania.",
          areas1: "Social, Educativa i Tecnològica",
          areas2: "Empresarial i Estratègica",
          areas3: "Salut i Benestar Integral",
          areas4: "Formació Bonificable (FUNDAE) i Capacitació",
          partnersTitle: "Col·laboracions i Xarxa Internacional",
          newsTitle: "Segueix-nos a les xarxes",
          partnersLogosTitle: "Institucions col·laboradores i aliances",
          partnersLogosLead:
            "Les persones i institucions que formen Kizuna Global col·laboren o han col·laborat amb múltiples entitats de l’àmbit social, educatiu, tecnològic i estratègic.",
          
          legalEyebrow: "Marc normatiu · LSSI-CE i RGPD",
          legalTitle: "Polítiques, Avís Legal i Transparència",
          legalNotice: "Avís Legal (LSSI-CE)",
          legalNoticeIntro: "En compliment de l'article 10 de la Llei 34/2002 (LSSI-CE), s'exposen les dades identificatives de l'entitat titular d'aquest lloc web:",
          legalOwner: "Titular de l'entitat",
          legalNIF: "NIF",
          legalRegistry: "Inscripció registral",
          legalAddress: "Domicili social",
          legalContact: "Correu de contacte",
          privacyPolicy: "Política de Privacitat (RGPD i LOPDGDD)",
          privacyText: "Responsable del tractament: KIZUNA GLOBAL INICIATIVES SOCIALS (NIF: G24875486, Rambla Lluís Companys 14 - local B1, 43005 Tarragona). Les dades recollides es tracten conforme al RGPD (UE 2016/679) i la LOPDGDD (LO 3/2018) exclusivament per gestionar consultes, accions formatives i projectes socials, sense cessió a tercers tret d'obligació legal. Pot exercir els seus drets d'accés, rectificació, supressió, oposició, limitació i portabilitat escrivint a info@kizunaglobal.org.",
          equality: "Compromís amb la Igualtat i GEP",
          equalityText: "KIZUNA GLOBAL INICIATIVES SOCIALS aplica criteris de no-discriminació, equitat, llenguatge inclusiu i igualtat d'oportunitats en totes les seves activitats i iniciatives formatives. Disposa d'un Pla d'Igualtat de Gènere (Gender Equality Plan - GEP) aprovat institucionalment.",
          equalityLink: "Descarregar Gender Equality Plan (GEP) (PDF)",
          transparency: "Portal de Transparència (Llei 19/2014)",
          transparencyText: "Accedeix al nostre Portal de Transparència complet conforme a la Llei 19/2014 de Catalunya: identificació jurídica, registre REEF 9900034988, governança no retribuïda, estatuts, comptes anuals i registre de subvencions.",
          transparencyLink: "Obrir Portal de Transparència",
          cookiePolicy: "Política de Galetes",
          cookiePolicyText: "Aquesta pàgina web utilitza únicament galetes tècniques estrictament necessàries per recordar l'idioma i el consentiment, sense seguiment publicitari. L'usuari pot configurar el seu navegador per bloquejar-les en qualsevol moment.",
          cookieBannerText: "Utilitzem galetes tècniques pròpies per garantir el funcionament del web i recordar les teves preferències. En prémer 'Acceptar', consents el seu ús.",
          cookieAccept: "Acceptar galetes",
          projectsEventsMenu: "Projectes i Esdeveniments",
          projectsEventsTitle: "Projectes i Esdeveniments Recents",
          projectsEventsLead: "Explora les nostres iniciatives i esdeveniments recents més destacats.",
          project1Title: "Hasta Que Él Venga",
          project1Desc: "Organitzem la tercera edició d'aquest congrés interdenominacional a nivell Nacional i Europeu.",
          project1LinkText: "Veure Esdeveniments / Web",
          project2Title: "Radiografia Prevenció Absentisme 2026",
          project2Desc: "Radiografia territorial subvencionada per la Diputació de Tarragona per prevenir l'absentisme laboral.",
          project2LinkText: "Veure Projecte",
          project3Title: "Formació i Ciberresiliència 2026",
          project3Desc: "Formació bonificable FUNDAE (REEF 9900034988) en IA ètica, ciberseguretat, compliment normatiu i benestar laboral.",
          project3LinkText: "Veure Formació",
          statutesTitle: "Estatuts i Missió",
          statutesText: "Consulteu els estatuts de fundació de KIZUNA GLOBAL INICIATIVES SOCIALS i les bases reguladores de la nostra missió sense ànim de lucre.",
          statutesLink: "Descarregar Estatuts i Missió (PDF)"
        },
        en: {
          about: "About",
          areas: "Focus Areas",
          eu: "EU Cooperation",
          partners: "Alliances",
          ods: "2030 Agenda",
          team: "Team",
          join: "Join",
          news: "News",
          participate: "Participate",
          eventsBtn: "EVENTS",
          explore: "Explore areas",
          collaborate: "Collaborate",
          send: "Send",
          heroTitle: "We foster a resilient, advanced and open society",
          heroLead:
            "Education, mental health, equality and ethical AI in service of well-being and responsible innovation.",
          carouselTitle: "Our work in pictures",
          carouselLead: "A visual glimpse of our projects and international partnerships",
          aboutP1:
            "KIZUNA GLOBAL is a non-profit founded in Spain with national and international scope. We drive social, educational, technological and business development with an ethical, human and inclusive approach aligned with the 2030 Agenda.",
          aboutP2:
            "Amid growing cyber-threats, we strengthen resilience, digital readiness and emotional balance, integrating mental health, equality and ethical technology.",
          aboutP3:
            "We are firmly committed to the dissemination of social impact projects that raise awareness of current challenges and empower diverse communities. Accordingly, we maintain a strong educational focus (registered in Spain's REEF - SEPE/FUNDAE registry under code 9900034988) and host open public dissemination sessions.",
          areas1: "Social, Educational & Technological",
          areas2: "Business & Strategy",
          areas3: "Health & Integral Wellbeing",
          areas4: "FUNDAE Subsidized Training & Capacity Building",
          partnersTitle: "Collaborations & International Network",
          newsTitle: "Follow us on social",
          partnersLogosTitle: "Collaborating institutions & partners",
          partnersLogosLead:
            "Members of Kizuna Global, both personally and institutionally, collaborate or have collaborated with multiple organisations across social, educational, technological and strategic fields.",
          
          legalEyebrow: "Legal Framework · LSSI-CE & GDPR",
          legalTitle: "Policies, Legal Notice & Transparency",
          legalNotice: "Legal Notice (LSSI-CE)",
          legalNoticeIntro: "Pursuant to Article 10 of Spanish Law 34/2002 (LSSI-CE), the identifying details of the non-profit entity owning this website are listed below:",
          legalOwner: "Entity Owner",
          legalNIF: "Tax ID (NIF)",
          legalRegistry: "Official Registration",
          legalAddress: "Registered Office",
          legalContact: "Contact Email",
          privacyPolicy: "Privacy Policy (GDPR & LOPDGDD)",
          privacyText: "Data Controller: KIZUNA GLOBAL INICIATIVES SOCIALS (NIF: G24875486, Rambla Lluís Companys 14 - local B1, 43005 Tarragona, Spain). Personal data submitted via our forms are processed under EU GDPR (2016/679) and Spanish LOPDGDD (LO 3/2018) solely to manage inquiries, training programs, and social projects, without transfer to third parties unless required by law. Exercise your rights (access, rectification, erasure, objection, restriction, portability) by writing to info@kizunaglobal.org.",
          equality: "Commitment to Equality & GEP",
          equalityText: "KIZUNA GLOBAL INICIATIVES SOCIALS enforces non-discrimination, fairness, inclusive language, and equal opportunities across all activities and training initiatives, backed by an institutionally approved Gender Equality Plan (GEP).",
          equalityLink: "Download Gender Equality Plan (GEP) (PDF)",
          transparency: "Transparency Portal (Law 19/2014)",
          transparencyText: "Explore our full Transparency Portal compliant with Catalan Law 19/2014: legal registration, REEF 9900034988 accreditation, unpaid board governance, statutes, annual accounts, and public grant records.",
          transparencyLink: "Open Transparency Portal",
          cookiePolicy: "Cookie Policy",
          cookiePolicyText: "This website uses strictly necessary technical cookies to remember language preferences and consent without advertising trackers. Users may block or delete cookies via their browser settings at any time.",
          cookieBannerText: "We use technical cookies to ensure the website functions properly and remember your preferences. By clicking 'Accept', you consent to their use.",
          cookieAccept: "Accept cookies",
          projectsEventsMenu: "Projects & Events",
          projectsEventsTitle: "Recent Projects & Events",
          projectsEventsLead: "Explore our featured recent initiatives and events.",
          project1Title: "Hasta Que Él Venga",
          project1Desc: "We organize the third edition of this interdenominational congress at National and European level.",
          project1LinkText: "View Events / Web",
          project2Title: "Absenteeism Prevention Radiography 2026",
          project2Desc: "Territorial radiography funded by Diputació de Tarragona to prevent workplace absenteeism.",
          project2LinkText: "View Project",
          project3Title: "Training & Cyber-Resilience 2026",
          project3Desc: "FUNDAE subsidized training (REEF 9900034988) in ethical AI, cybersecurity, compliance, and workplace well-being.",
          project3LinkText: "View Training",
          statutesTitle: "Statutes & Mission",
          statutesText: "View KIZUNA GLOBAL INICIATIVES SOCIALS' founding statutes and the regulatory framework of our non-profit mission.",
          statutesLink: "Download Statutes & Mission (PDF)"
        },
      })[lang],
    [lang]
  );

  const menu = [
    { href: "#projects-events", label: t.projectsEventsMenu },
    {
      href: "/formacion/",
      label: { es: "Formación", ca: "Formació", en: "Training" }[lang],
      onClick: (e) => navigateTo("formacion", e)
    },
    { href: "#areas", label: t.areas },
    { href: "#team", label: t.team },
    { href: "#publications", label: { es: "Literatura", ca: "Literatura", en: "Literature" }[lang] },
    {
      href: "/transparencia/",
      label: { es: "Transparencia", ca: "Transparència", en: "Transparency" }[lang],
      onClick: (e) => navigateTo("transparencia", e)
    },
    { href: "#join", label: t.join }
  ];

  const areas = [
    {
      icon: <GraduationCap className="w-6 h-6" />,
      title: t.areas1,
      points: [
        { es: "Alfabetización digital inclusiva e intergeneracional", ca: "Alfabetització digital inclusiva i intergeneracional", en: "Inclusive, intergenerational digital literacy" }[lang],
        { es: "Bienestar emocional y salud mental (programas psicoeducativos)", ca: "Benestar emocional i salut mental (programes psicoeducatius)", en: "Emotional wellbeing & mental health (psycho-education)" }[lang],
        { es: "IA ética y protección de datos: capacitación segura", ca: "IA ètica i protecció de dades: capacitació segura", en: "Ethical AI & data protection training" }[lang],
      ],
    },
    {
      icon: <Building2 className="w-6 h-6" />,
      title: t.areas2,
      points: [
        { es: "Sinergias entre empresas, instituciones y emprendedores", ca: "Sinergies entre empreses, institucions i emprenedors", en: "Synergies among companies, institutions & entrepreneurs" }[lang],
        { es: "Reducción del absentismo laboral con estrategias integrales", ca: "Reducció de l'absentisme laboral amb estratègies integrals", en: "Reducing absenteeism with integral strategies" }[lang],
        { es: "Innovación sostenible y gestión ética de datos", ca: "Innovació sostenible i gestió ètica de dades", en: "Sustainable innovation & ethical data management" }[lang],
      ],
    },
    {
      icon: <HeartHandshake className="w-6 h-6" />,
      title: t.areas3,
      points: [
        { es: "Promoción de la salud psicosocial y bienestar laboral en el territorio", ca: "Promoció de la salut psicosocial i benestar laboral al territori", en: "Promotion of psychosocial health and workplace well-being across the region" }[lang],
        { es: "Resiliencia, autocuidado y prevención del estrés digital", ca: "Resiliència, autocura i prevenció de l'estrès digital", en: "Resilience, self-care & digital-stress prevention" }[lang],
        { es: "IA para apoyo emocional y detección temprana", ca: "IA per a suport emocional i detecció precoç", en: "AI for emotional support & early detection" }[lang],
      ],
    },
    {
      icon: <Award className="w-6 h-6" />,
      title: t.areas4,
      points: [
        { es: "Formación bonificable para empresas a través de FUNDAE (código REEF 9900034988)", ca: "Formació bonificable per a empreses a través de FUNDAE (codi REEF 9900034988)", en: "Subsidized corporate training through FUNDAE (REEF code 9900034988)" }[lang],
        { es: "Programas de cumplimiento normativo (RGPD, LOPDGDD y EU AI Act)", ca: "Programes de compliment normatiu (RGPD, LOPDGDD i EU AI Act)", en: "Regulatory compliance training (GDPR, LOPDGDD & EU AI Act)" }[lang],
        { es: "Capacitaciones en nuevas tecnologías, ciberseguridad y salud mental adaptadas a todo tipo de colectivos", ca: "Capacitacions en noves tecnologies, ciberseguretat i salut mental adaptades a tot tipus de col·lectius", en: "Training on new technologies, cybersecurity, and mental health considering all target groups" }[lang],
      ],
    },
  ];

  const ods = [
    { n: 3, t: { es: "Salud y bienestar", ca: "Salut i benestar", en: "Good health & wellbeing" }[lang] },
    { n: 4, t: { es: "Educación de calidad", ca: "Educació de qualitat", en: "Quality education" }[lang] },
    { n: 5, t: { es: "Igualdad de género", ca: "Igualtat de gènere", en: "Gender equality" }[lang] },
    { n: 8, t: { es: "Trabajo decente y crecimiento", ca: "Feina digna i creixement", en: "Decent work & growth" }[lang] },
    { n: 9, t: { es: "Innovación e infraestructura", ca: "Innovació i infraestructura", en: "Industry, innovation & infrastructure" }[lang] },
    { n: 10, t: { es: "Reducción de desigualdades", ca: "Reducció de desigualtats", en: "Reduced inequalities" }[lang] },
    { n: 17, t: { es: "Alianzas para los objetivos", ca: "Aliances per als objectius", en: "Partnerships for the goals" }[lang] },
  ];

  const team = [
    {
      role: { es: "Presidenta · Dirección y Gestión Social", ca: "Presidenta · Direcció i Gestió Social", en: "President · Direction & Social Management" }[lang],
      name: "Lidia Adelantado Virgili",
      bio: {
        es: "Dirección institucional de la asociación en Tarragona, coordinación de proyectos de cohesión social, igualdad de oportunidades, bienestar comunitario y relaciones con entidades locales.",
        ca: "Direcció institucional de l'associació a Tarragona, coordinació de projectes de cohesió social, igualtat d'oportunitats, benestar comunitari i relacions amb entitats locals.",
        en: "Institutional leadership of the association in Tarragona, coordinating social cohesion projects, equal opportunities, community well-being, and local stakeholder partnerships."
      }[lang],
      tags: { es: ["Gestión social", "Igualdad", "Tarragona"], ca: ["Gestió social", "Igualtat", "Tarragona"], en: ["Social Management", "Equality", "Tarragona"] }[lang]
    },
    {
      role: { es: "Vicepresidente / Secretario · Dirección Técnica", ca: "Vicepresident / Secretari · Direcció Tècnica", en: "Vice President / Secretary · Technical Direction" }[lang],
      name: "Francisco José Casino Cembellín (Fran Casino)",
      website: "https://francasino.org",
      websiteLabel: "francasino.org",
      bio: {
        es: "Investigador y profesor universitario en ciberseguridad, privacidad e inteligencia artificial ética (Tarragona). Experiencia consolidada en proyectos europeos de I+D, transferencia tecnológica y formación especializada.",
        ca: "Investigador i professor universitari en ciberseguretat, privacitat i intel·ligència artificial ètica (Tarragona). Experiència consolidada en projectes europeus d'R+D, transferència tecnològica i formació especialitzada.",
        en: "University researcher and professor specializing in cybersecurity, privacy, and ethical artificial intelligence (Tarragona). Proven track record in European R&D projects, technology transfer, and specialized training."
      }[lang],
      tags: { es: ["Ciberseguridad", "IA Ética", "I+D Europeo"], ca: ["Ciberseguretat", "IA Ètica", "R+D Europeu"], en: ["Cybersecurity", "Ethical AI", "EU R&D"] }[lang]
    },
    {
      role: { es: "Tesorero · Gestión Económica y Transparencia", ca: "Tresorer · Gestió Econòmica i Transparència", en: "Treasurer · Financial Control & Transparency" }[lang],
      name: "David Domènech Vallvé",
      bio: {
        es: "Responsable del control presupuestario, justificación de subvenciones públicas y rendición de cuentas conforme a la normativa de transparencia de Cataluña.",
        ca: "Responsable del control pressupostari, justificació de subvencions públiques i rendició de comptes conforme a la normativa de transparència de Catalunya.",
        en: "Responsible for budgetary oversight, public grant justification, and financial accountability under Catalonia's transparency framework."
      }[lang],
      tags: { es: ["Control económico", "Subvenciones", "Transparencia"], ca: ["Control econòmic", "Subvencions", "Transparència"], en: ["Financial Control", "Grants", "Transparency"] }[lang]
    },
    {
      role: { es: "Directora de Logística y Eventos", ca: "Directora de Logística i Esdeveniments", en: "Director of Logistics and Events" }[lang],
      name: "Esther Creus",
      bio: {
        es: "Dirección operativa, coordinación logística de eventos y congresos, y gestión de experiencias para grupos en la Costa Daurada, Penedès y Terres de l'Ebre.",
        ca: "Direcció operativa, coordinació logística d'esdeveniments i congressos, i gestió d'experiències per a grups a la Costa Daurada, Penedès i Terres de l'Ebre.",
        en: "Operational leadership, event and congress logistics coordination, and group experience management across Costa Daurada, Penedès, and Terres de l'Ebre."
      }[lang],
      tags: { es: ["Eventos", "Logística", "Congresos"], ca: ["Esdeveniments", "Logística", "Congressos"], en: ["Events", "Logistics", "Congresses"] }[lang]
    }
  ];

  if (currentRoute === "events") {
    return (
      <div className="relative min-h-screen text-white/95 selection:bg-blue-500 selection:text-white">
        <div className="fixed inset-0 -z-10 overflow-hidden">
          <div className="absolute inset-0 bg-gradient-to-tr from-zinc-950 via-neutral-900 to-zinc-950" />
          <div className="absolute inset-0 bg-cover bg-center opacity-[0.04] mix-blend-overlay" style={{ backgroundImage: `url(${bg})` }} />
          <div className="absolute top-[20%] right-[-10%] w-[700px] h-[700px] rounded-full bg-blue-600/10 blur-[150px] pointer-events-none" />
          <div className="absolute bottom-[20%] left-[-10%] w-[700px] h-[700px] rounded-full bg-cyan-600/10 blur-[150px] pointer-events-none" />
        </div>
        <EventsPage
          lang={lang}
          setLang={setLang}
          onBack={(e) => navigateTo("home", e)}
        />
        {showCookieBanner && (
          <div className="fixed bottom-0 left-0 right-0 z-[100] bg-slate-950 text-white p-4 sm:p-5 shadow-2xl flex flex-col sm:flex-row items-center justify-between gap-4 border-t border-white/10">
            <p className="text-sm opacity-90 max-w-3xl">
              {t.cookieBannerText}
            </p>
            <button 
              onClick={handleAcceptCookies}
              className="shrink-0 rounded-xl bg-white px-5 py-2.5 text-slate-950 font-medium hover:bg-slate-100 transition cursor-pointer"
            >
              {t.cookieAccept}
            </button>
          </div>
        )}
      </div>
    );
  }

  if (currentRoute === "libro_prd") {
    return (
      <LibroPrdPage
        lang={lang}
        setLang={setLang}
        onBack={(e) => navigateTo("home", e)}
      />
    );
  }

  if (currentRoute === "projecte_absentisme_diputacio_2026") {
    return (
      <div className="relative min-h-screen text-white/95 selection:bg-emerald-500 selection:text-white">
        <div className="fixed inset-0 -z-10 overflow-hidden">
          <div className="absolute inset-0 bg-gradient-to-tr from-zinc-950 via-neutral-900 to-zinc-950" />
          <div className="absolute inset-0 bg-cover bg-center opacity-[0.04] mix-blend-overlay" style={{ backgroundImage: `url(${bg})` }} />
          <div className="absolute top-[25%] right-[-10%] w-[700px] h-[700px] rounded-full bg-emerald-600/10 blur-[150px] pointer-events-none" />
          <div className="absolute bottom-[20%] left-[-10%] w-[700px] h-[700px] rounded-full bg-teal-600/10 blur-[150px] pointer-events-none" />
        </div>
        <ProjecteAbsentisme2026
          lang={lang}
          setLang={setLang}
          onBack={(e) => navigateTo("home", e)}
          onOpenTransparency={(e) => navigateTo("transparencia", e)}
        />
        {showCookieBanner && (
          <div className="fixed bottom-0 left-0 right-0 z-[100] bg-emerald-950 text-white p-4 sm:p-5 shadow-2xl flex flex-col sm:flex-row items-center justify-between gap-4">
            <p className="text-sm opacity-90 max-w-3xl">
              {t.cookieBannerText}
            </p>
            <button 
              onClick={handleAcceptCookies}
              className="shrink-0 rounded-xl bg-white px-5 py-2.5 text-emerald-950 font-medium hover:bg-emerald-50 transition"
            >
              {t.cookieAccept}
            </button>
          </div>
        )}
      </div>
    );
  }

  if (currentRoute === "transparencia") {
    return (
      <div className="relative min-h-screen text-white/95 selection:bg-emerald-500 selection:text-white">
        <div className="fixed inset-0 -z-10 overflow-hidden">
          <div className="absolute inset-0 bg-gradient-to-tr from-zinc-950 via-neutral-900 to-zinc-950" />
          <div className="absolute inset-0 bg-cover bg-center opacity-[0.04] mix-blend-overlay" style={{ backgroundImage: `url(${bg})` }} />
          <div className="absolute top-[20%] right-[-10%] w-[700px] h-[700px] rounded-full bg-emerald-600/10 blur-[150px] pointer-events-none" />
          <div className="absolute bottom-[20%] left-[-10%] w-[700px] h-[700px] rounded-full bg-teal-600/10 blur-[150px] pointer-events-none" />
        </div>
        <TransparencyPage
          lang={lang}
          setLang={setLang}
          onBack={(e) => navigateTo("home", e)}
          onNavigate={navigateTo}
        />
        {showCookieBanner && (
          <div className="fixed bottom-0 left-0 right-0 z-[100] bg-emerald-950 text-white p-4 sm:p-5 shadow-2xl flex flex-col sm:flex-row items-center justify-between gap-4">
            <p className="text-sm opacity-90 max-w-3xl">
              {t.cookieBannerText}
            </p>
            <button 
              onClick={handleAcceptCookies}
              className="shrink-0 rounded-xl bg-white px-5 py-2.5 text-emerald-950 font-medium hover:bg-emerald-50 transition"
            >
              {t.cookieAccept}
            </button>
          </div>
        )}
      </div>
    );
  }

  if (currentRoute === "formacion") {
    return (
      <div className="relative min-h-screen text-white/95 selection:bg-emerald-500 selection:text-white">
        <div className="fixed inset-0 -z-10 overflow-hidden">
          <div className="absolute inset-0 bg-gradient-to-tr from-zinc-950 via-neutral-900 to-zinc-950" />
          <div className="absolute inset-0 bg-cover bg-center opacity-[0.04] mix-blend-overlay" style={{ backgroundImage: `url(${bg})` }} />
          <div className="absolute top-[20%] right-[-10%] w-[700px] h-[700px] rounded-full bg-emerald-600/10 blur-[150px] pointer-events-none" />
          <div className="absolute bottom-[20%] left-[-10%] w-[700px] h-[700px] rounded-full bg-teal-600/10 blur-[150px] pointer-events-none" />
        </div>
        <FormacionPage
          lang={lang}
          setLang={setLang}
          onBack={(e) => navigateTo("home", e)}
        />
        {showCookieBanner && (
          <div className="fixed bottom-0 left-0 right-0 z-[100] bg-emerald-950 text-white p-4 sm:p-5 shadow-2xl flex flex-col sm:flex-row items-center justify-between gap-4">
            <p className="text-sm opacity-90 max-w-3xl">
              {t.cookieBannerText}
            </p>
            <button 
              onClick={handleAcceptCookies}
              className="shrink-0 rounded-xl bg-white px-5 py-2.5 text-emerald-950 font-medium hover:bg-emerald-50 transition"
            >
              {t.cookieAccept}
            </button>
          </div>
        )}
      </div>
    );
  }

  // ───────── Layout ─────────
  return (
    <div className="relative min-h-screen text-white/95 selection:bg-emerald-500 selection:text-white">
      {/* Redesigned Cosmic Background */}
      <div className="fixed inset-0 -z-10 overflow-hidden">
        {/* Near black/zinc slate theme */}
        <div className="absolute inset-0 bg-gradient-to-tr from-zinc-950 via-neutral-900 to-zinc-950" />
        <div className="absolute inset-0 bg-cover bg-center opacity-[0.04] mix-blend-overlay" style={{ backgroundImage: `url(${bg})` }} />
        {/* Subtle glow overlays */}
        <div className="absolute top-[25%] right-[-10%] w-[700px] h-[700px] rounded-full bg-emerald-600/5 blur-[150px] pointer-events-none" />
        <div className="absolute bottom-[20%] left-[-10%] w-[700px] h-[700px] rounded-full bg-teal-600/5 blur-[150px] pointer-events-none" />
      </div>

      {/* Scroll-animated background planet/network nodes */}
      <div className="fixed inset-0 -z-10 overflow-hidden pointer-events-none">
        <motion.div
          style={{ rotate: rotatePlanet }}
          className="absolute right-[-15%] top-[15%] w-[450px] h-[450px] md:w-[750px] md:h-[750px] opacity-[0.25]"
        >
          <svg viewBox="0 0 200 200" className="w-full h-full text-emerald-300">
            <circle cx="100" cy="100" r="45" fill="none" stroke="currentColor" strokeWidth="1" strokeDasharray="3 3" />
            <circle cx="100" cy="100" r="40" fill="none" stroke="currentColor" strokeWidth="1.5" />
            <ellipse cx="100" cy="100" rx="90" ry="25" fill="none" stroke="currentColor" strokeWidth="0.8" transform="rotate(-30 100 100)" />
            <ellipse cx="100" cy="100" rx="80" ry="15" fill="none" stroke="currentColor" strokeWidth="1.2" transform="rotate(15 100 100)" strokeDasharray="5 5" />
            <ellipse cx="100" cy="100" rx="65" ry="35" fill="none" stroke="currentColor" strokeWidth="0.5" transform="rotate(60 100 100)" />
            <g stroke="currentColor" strokeWidth="0.3">
              <line x1="100" y1="100" x2="35" y2="65" />
              <line x1="100" y1="100" x2="165" y2="100" />
              <line x1="100" y1="100" x2="80" y2="155" />
              <line x1="100" y1="100" x2="135" y2="55" />
            </g>
            <circle cx="35" cy="65" r="3" fill="currentColor" />
            <circle cx="165" cy="100" r="2" fill="currentColor" />
            <circle cx="80" cy="155" r="4" fill="currentColor" />
            <circle cx="135" cy="55" r="2.5" fill="currentColor" />
            <circle cx="65" cy="115" r="1.5" fill="currentColor" />
            <circle cx="120" cy="140" r="3.5" fill="currentColor" />
          </svg>
        </motion.div>

        <motion.div
          style={{ rotate: rotatePlanetInverse }}
          className="absolute left-[-20%] bottom-[10%] w-[350px] h-[350px] md:w-[600px] md:h-[600px] opacity-[0.18]"
        >
          <svg viewBox="0 0 200 200" className="w-full h-full text-teal-300">
            <circle cx="100" cy="100" r="30" fill="none" stroke="currentColor" strokeWidth="0.8" />
            <ellipse cx="100" cy="100" rx="75" ry="20" fill="none" stroke="currentColor" strokeWidth="1" transform="rotate(45 100 100)" />
            <ellipse cx="100" cy="100" rx="90" ry="12" fill="none" stroke="currentColor" strokeWidth="0.5" transform="rotate(-15 100 100)" strokeDasharray="3 3" />
            <g stroke="currentColor" strokeWidth="0.3">
              <line x1="100" y1="100" x2="50" y2="50" />
              <line x1="100" y1="100" x2="150" y2="150" />
              <line x1="100" y1="100" x2="45" y2="135" />
            </g>
            <circle cx="50" cy="50" r="2" fill="currentColor" />
            <circle cx="150" cy="150" r="3" fill="currentColor" />
            <circle cx="45" cy="135" r="2" fill="currentColor" />
          </svg>
        </motion.div>
      </div>

      {/* Floating Glass Navbar */}
      <header className="sticky top-4 z-50 mx-auto max-w-6xl px-3 sm:px-4 select-none">
        <nav className="backdrop-blur-md bg-emerald-950/80 border border-white/15 rounded-2xl shadow-xl px-3 sm:px-6 py-2 flex items-center justify-between gap-2 min-h-16 transition-all">
          {/* Mobile menu toggle */}
          <button
            type="button"
            onClick={() => setMobileMenuOpen((prev) => !prev)}
            aria-label={mobileMenuOpen ? "Cerrar menú" : "Abrir menú"}
            aria-expanded={mobileMenuOpen}
            className="lg:hidden inline-flex items-center justify-center p-2 rounded-xl bg-white/10 hover:bg-white/15 border border-white/15 text-emerald-100 hover:text-white transition cursor-pointer shrink-0"
          >
            {mobileMenuOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
          </button>

          <div className="hidden lg:flex items-center gap-1">
            {menu.map((m) => (
              <a
                key={m.href}
                href={m.href}
                onClick={m.onClick}
                className="px-3 py-2 rounded-xl text-emerald-100/85 hover:text-white hover:bg-white/10 transition-colors text-xs font-semibold cursor-pointer whitespace-nowrap"
              >
                {m.label}
              </a>
            ))}
          </div>

          <div className="flex items-center gap-2 sm:gap-3.5 ml-auto shrink-0">
            {/* Social Media Icons inside the sticky top banner */}
            <div className="flex items-center gap-1 sm:gap-1.5">
              <a
                href="https://www.instagram.com/associacio_kizuna_global/"
                target="_blank"
                rel="noopener noreferrer"
                aria-label="Instagram Kizuna Global"
                title="Instagram · @associacio_kizuna_global"
                className="group flex items-center gap-1.5 px-2 py-1.5 sm:px-3 rounded-xl bg-white/5 hover:bg-pink-500/15 border border-white/10 hover:border-pink-500/40 text-pink-400 hover:text-pink-300 transition-all duration-300 hover:scale-105 shadow-sm"
              >
                <Instagram className="w-4 h-4 sm:w-5 sm:h-5 transition-transform group-hover:scale-110 drop-shadow-[0_1px_6px_rgba(236,72,153,0.4)]" />
                <span className="hidden xl:inline text-xs font-semibold text-white/90 group-hover:text-white">Instagram</span>
              </a>

              <a
                href="https://www.linkedin.com/company/kizuna-global-iniciatives-socials/"
                target="_blank"
                rel="noopener noreferrer"
                aria-label="LinkedIn Kizuna Global"
                title="LinkedIn · Kizuna Global Iniciatives Socials"
                className="group flex items-center gap-1.5 px-2 py-1.5 sm:px-3 rounded-xl bg-white/5 hover:bg-blue-500/15 border border-white/10 hover:border-blue-400/40 text-blue-400 hover:text-blue-300 transition-all duration-300 hover:scale-105 shadow-sm"
              >
                <Linkedin className="w-4 h-4 sm:w-5 sm:h-5 transition-transform group-hover:scale-110 drop-shadow-[0_1px_6px_rgba(59,130,246,0.4)]" />
                <span className="hidden xl:inline text-xs font-semibold text-white/90 group-hover:text-white">LinkedIn</span>
              </a>
            </div>

            <div className="hidden sm:block h-5 w-px bg-white/15" />

            <LanguageSwitcher lang={lang} setLang={setLang} />
          </div>
        </nav>

        {/* Mobile Navigation Drawer */}
        {mobileMenuOpen && (
          <div className="lg:hidden mt-2 rounded-2xl backdrop-blur-md bg-emerald-950/95 border border-white/15 shadow-2xl p-3 flex flex-col gap-1">
            {menu.map((m) => (
              <a
                key={m.href}
                href={m.href}
                onClick={(e) => {
                  setMobileMenuOpen(false);
                  if (m.onClick) m.onClick(e);
                }}
                className="px-3.5 py-2.5 rounded-xl text-emerald-100 hover:text-white hover:bg-white/10 transition-colors text-sm font-semibold cursor-pointer"
              >
                {m.label}
              </a>
            ))}
          </div>
        )}
      </header>

      {/* Hero Section */}
      <section id="home" className="py-20 sm:py-28 text-center relative select-none">
        <div className="mx-auto max-w-3xl px-4">
          <img 
            src={logo} 
            alt="Kizuna Global Iniciatives Socials Logo" 
            className="mx-auto h-44 sm:h-52 w-auto mb-8 filter drop-shadow-[0_15px_30px_rgba(0,0,0,0.5)] select-none pointer-events-none"
          />
          <motion.h1 
            className="font-serif text-4xl sm:text-6xl font-bold leading-tight text-white tracking-tight"
            initial={{ y: 20, opacity: 0 }}
            animate={{ y: 0, opacity: 1 }}
            transition={{ delay: 0.2, duration: 0.8 }}
          >
            {t.heroTitle}
          </motion.h1>
          <motion.p 
            className="mt-6 text-lg sm:text-xl text-emerald-200/85 max-w-2xl mx-auto leading-relaxed"
            initial={{ y: 20, opacity: 0 }}
            animate={{ y: 0, opacity: 1 }}
            transition={{ delay: 0.4, duration: 0.8 }}
          >
            {t.heroLead}
          </motion.p>
          <motion.div
            className="mt-8 flex justify-center"
            initial={{ y: 20, opacity: 0 }}
            animate={{ y: 0, opacity: 1 }}
            transition={{ delay: 0.6, duration: 0.8 }}
          >
            <button
              onClick={(e) => navigateTo("events", e)}
              className="inline-flex items-center justify-center gap-2.5 rounded-xl bg-blue-500 hover:bg-blue-600 px-8 py-3.5 text-base sm:text-lg font-bold tracking-wider text-white transition-all hover:-translate-y-0.5 shadow-lg shadow-blue-500/30 ring-2 ring-blue-400/40 cursor-pointer group"
            >
              <span>{t.eventsBtn}</span>
              <ChevronRight className="w-5 h-5 transition-transform group-hover:translate-x-1" />
            </button>
          </motion.div>
        </div>
      </section>

      {/* Featured Recent Projects & Events Section (Positioned Before Gallery) */}
      <section
        id="projects-events"
        aria-labelledby="projects-events-title"
        className="relative scroll-mt-24 py-20 sm:py-28 overflow-hidden bg-gradient-to-b from-emerald-950/60 via-zinc-950/90 to-emerald-950/70 border-y border-emerald-400/20 backdrop-blur-md"
      >
        {/* Spotlight Ambient Glows */}
        <div className="pointer-events-none absolute top-0 left-1/2 -translate-x-1/2 w-[780px] h-[360px] rounded-full bg-emerald-500/15 blur-[130px]" />
        <div className="pointer-events-none absolute bottom-0 right-1/4 w-[420px] h-[260px] rounded-full bg-teal-400/10 blur-[110px]" />

        <div className="relative z-10 mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 text-center">
          <motion.div
            initial={{ opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-80px" }}
            transition={{ duration: 0.7, ease: "easeOut" }}
          >
            <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-emerald-500/15 border border-emerald-400/35 text-emerald-300 text-xs uppercase tracking-widest font-bold shadow-lg shadow-emerald-950/40">
              <Sparkles className="w-3.5 h-3.5 text-emerald-300" />
              <span>
                {{ es: "Iniciativas Destacadas", ca: "Iniciatives Destacades", en: "Featured Initiatives" }[lang]}
              </span>
            </div>
            <h2
              id="projects-events-title"
              className="mt-4 text-3xl sm:text-5xl font-serif font-bold text-white tracking-tight"
            >
              {t.projectsEventsTitle}
            </h2>
            <p className="mt-4 text-base sm:text-lg text-emerald-100/85 max-w-2xl mx-auto leading-relaxed">
              {t.projectsEventsLead}
            </p>
          </motion.div>

          <div className="mt-14 flex flex-wrap justify-center items-center gap-12 lg:gap-16">
            <ProjectCard
              index={0}
              accent="blue"
              badge={{ es: "Congreso Europeo", ca: "Congrés Europeu", en: "European Congress" }[lang]}
              title={t.project1Title}
              description={t.project1Desc}
              link="/events/"
              linkText={t.project1LinkText}
              icon={Globe2}
              lang={lang}
              isExternal={false}
              onClick={(e) => navigateTo("events", e)}
            />
            <ProjectCard
              index={1}
              accent="emerald"
              badge={{ es: "Radiografía 2026", ca: "Radiografia 2026", en: "Radiography 2026" }[lang]}
              title={t.project2Title}
              description={t.project2Desc}
              link="/projecte_absentisme_diputacio_2026/"
              linkText={t.project2LinkText}
              icon={HeartHandshake}
              lang={lang}
              isExternal={false}
              onClick={(e) => navigateTo("projecte_absentisme_diputacio_2026", e)}
            />
            <ProjectCard
              index={2}
              accent="teal"
              badge={{ es: "FUNDAE · REEF 9900034988", ca: "FUNDAE · REEF 9900034988", en: "FUNDAE · REEF 9900034988" }[lang]}
              title={t.project3Title}
              description={t.project3Desc}
              link="/formacion/"
              linkText={t.project3LinkText}
              icon={Award}
              lang={lang}
              isExternal={false}
              onClick={(e) => navigateTo("formacion", e)}
            />
          </div>

          {/* Visual Project Impact Indicators */}
          <div className="mt-16 max-w-5xl mx-auto rounded-3xl bg-white/[0.04] backdrop-blur-md border border-emerald-400/25 p-6 sm:p-8 text-left shadow-xl">
            <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-3 mb-6">
              <div>
                <p className="text-xs uppercase tracking-widest text-emerald-400 font-bold">
                  {{ es: "Impacto y Seguimiento 2026", ca: "Impacte i Seguiment 2026", en: "2026 Impact & Tracking" }[lang]}
                </p>
                <h3 className="text-lg sm:text-xl font-serif font-bold text-white mt-0.5">
                  {{ es: "Indicadores del Proyecto de Salud Psicosocial y Absentismo", ca: "Indicadors del Projecte de Salut Psicosocial i Absentisme", en: "Psychosocial Health & Absenteeism Project Indicators" }[lang]}
                </h3>
              </div>
              <a
                href="/projecte_absentisme_diputacio_2026/"
                onClick={(e) => navigateTo("projecte_absentisme_diputacio_2026", e)}
                className="inline-flex items-center gap-1.5 text-xs font-bold text-emerald-300 hover:text-white underline underline-offset-4"
              >
                <span>{{ es: "Ver indicadores y participar", ca: "Veure indicadors i participar", en: "View indicators & participate" }[lang]}</span>
                <ChevronRight className="w-3.5 h-3.5" />
              </a>
            </div>
            <div className="grid sm:grid-cols-3 gap-4">
              <div className="rounded-2xl bg-black/30 border border-white/10 p-4">
                <div className="text-xs text-emerald-300/80 uppercase tracking-wider font-semibold">
                  {{ es: "Empresas participantes", ca: "Empreses participants", en: "Participating companies" }[lang]}
                </div>
                <div className="mt-1.5 text-xl font-serif font-bold text-white">
                  {{ es: "En recogida activa", ca: "En recollida activa", en: "Actively collecting" }[lang]}
                </div>
                <p className="mt-1 text-xs text-slate-300/80">
                  {{ es: "Pymes y entidades de la demarcación de Tarragona", ca: "Pimes i entitats de la demarcació de Tarragona", en: "SMEs and organizations across Tarragona province" }[lang]}
                </p>
              </div>
              <div className="rounded-2xl bg-black/30 border border-white/10 p-4">
                <div className="text-xs text-emerald-300/80 uppercase tracking-wider font-semibold">
                  {{ es: "Encuestas recogidas", ca: "Enquestes recollides", en: "Surveys collected" }[lang]}
                </div>
                <div className="mt-1.5 text-xl font-serif font-bold text-white">
                  {{ es: "Cuestionario abierto", ca: "Qüestionari obert", en: "Open anonymous survey" }[lang]}
                </div>
                <p className="mt-1 text-xs text-slate-300/80">
                  {{ es: "Datos anónimos agregados bajo garantía RGPD", ca: "Dades anònimes agregades amb garantia RGPD", en: "Aggregated anonymous data under GDPR" }[lang]}
                </p>
              </div>
              <div className="rounded-2xl bg-black/30 border border-white/10 p-4">
                <div className="text-xs text-emerald-300/80 uppercase tracking-wider font-semibold">
                  {{ es: "Informes descargables", ca: "Informes descarregables", en: "Downloadable reports" }[lang]}
                </div>
                <div className="mt-1.5 text-xl font-serif font-bold text-white">
                  {{ es: "2 entregables públicos", ca: "2 entregables públics", en: "2 open deliverables" }[lang]}
                </div>
                <p className="mt-1 text-xs text-slate-300/80">
                  {{ es: "Radiografía Territorial 2026 y Guía de Pautas Preventivas", ca: "Radiografia Territorial 2026 i Guia de Pautes Preventives", en: "2026 Territorial Radiography & Preventive Guidelines" }[lang]}
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section id="carousel" className="relative overflow-hidden py-16 bg-gradient-to-b from-emerald-950 via-emerald-900 to-emerald-950 text-white text-center">
        {/* Gallery Background Pattern */}
        <div className="absolute inset-0 opacity-10 bg-[radial-gradient(#fff_1px,transparent_1px)] [background-size:16px_16px]" />

        <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex flex-col items-center h-full">
          <div>
            <h2 className="font-serif text-3xl sm:text-4xl font-semibold tracking-wide text-white">{t.carouselTitle}</h2>
            <p className="mt-2 text-sm sm:text-base text-emerald-200/85 max-w-2xl mx-auto">{t.carouselLead}</p>
          </div>

          {/* 3D Coverflow Container */}
          <div className="relative mt-12 w-full max-w-5xl h-[280px] sm:h-[360px] flex items-center justify-center overflow-hidden [perspective:1200px] select-none">
            {images.map((img, i) => {
              let offset = i - index;
              const N = images.length;
              if (offset > N / 2) offset -= N;
              if (offset < -N / 2) offset += N;

              const isVisible = Math.abs(offset) <= 2;
              if (!isVisible) return null;

              const rotateY = offset * -35;
              const translateZ = Math.abs(offset) * -180;
              const scale = 1 - Math.abs(offset) * 0.15;
              const opacity = 1 - Math.abs(offset) * 0.45;
              const zIndex = 10 - Math.abs(offset);
              const translateX = offset * (isMobile ? 110 : 250);

              return (
                <motion.div
                  key={i}
                  animate={{
                    x: translateX,
                    z: translateZ,
                    rotateY: rotateY,
                    scale: scale,
                    opacity: opacity,
                  }}
                  style={{
                    zIndex: zIndex,
                    transformStyle: "preserve-3d",
                  }}
                  transition={{ type: "spring", stiffness: 220, damping: 25 }}
                  className="absolute w-[240px] h-[160px] sm:w-[450px] sm:h-[280px] rounded-2xl overflow-hidden shadow-[0_20px_50px_rgba(0,0,0,0.5)] border-4 border-white/90 bg-emerald-950 cursor-pointer"
                  onClick={() => setIndex(i)}
                >
                  <img
                    src={img}
                    alt={`kizuna-${i}`}
                    className="w-full h-full object-cover pointer-events-none"
                    loading="lazy"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/50 via-transparent to-transparent opacity-60 pointer-events-none" />
                </motion.div>
              );
            })}

            {/* Navigation Arrows */}
            <button
              onClick={() => setIndex((i) => (i - 1 + images.length) % images.length)}
              className="absolute left-4 top-1/2 -translate-y-1/2 z-30 p-2.5 sm:p-3 rounded-full bg-black/40 hover:bg-black/60 text-white/90 hover:text-white transition ring-1 ring-white/10"
              aria-label="Previous"
            >
              <ChevronLeft className="w-5 h-5 sm:w-6 sm:h-6" />
            </button>
            <button
              onClick={() => setIndex((i) => (i + 1) % images.length)}
              className="absolute right-4 top-1/2 -translate-y-1/2 z-30 p-2.5 sm:p-3 rounded-full bg-black/40 hover:bg-black/60 text-white/90 hover:text-white transition ring-1 ring-white/10"
              aria-label="Next"
            >
              <ChevronRight className="w-5 h-5 sm:w-6 sm:h-6" />
            </button>
          </div>

          {/* Dots Indicator */}
          <div className="mt-8 flex justify-center gap-2 max-w-full overflow-x-auto py-2 px-4 scrollbar-none">
            {images.map((_, i) => (
              <button
                key={i}
                onClick={() => setIndex(i)}
                className={`h-2.5 transition-all duration-300 rounded-full ${
                  i === index ? "w-8 bg-emerald-400" : "w-2.5 bg-emerald-700/60 hover:bg-emerald-600"
                }`}
                aria-label={`Go to slide ${i + 1}`}
              />
            ))}
          </div>
        </div>
      </section>

      {/* About */}
      <Section id="about" eyebrow={{ es: "Introducción", ca: "Introducció", en: "Introduction" }[lang]} title={t.about}>
        <div className="rounded-3xl bg-white/5 backdrop-blur-md p-8 sm:p-10 border border-white/10 shadow-[0_20px_50px_rgba(0,0,0,0.3)] max-w-4xl mx-auto hover:border-emerald-500/20 transition-all duration-300">
          <p className="text-base sm:text-lg leading-relaxed text-emerald-100/90">{t.aboutP1}</p>
          <p className="mt-6 text-base leading-relaxed text-emerald-200/80">{t.aboutP2}</p>
          <p className="mt-6 text-base leading-relaxed text-emerald-200/80">{t.aboutP3}</p>
        </div>
      </Section>

      {/* Areas */}
      <Section id="areas" eyebrow={{ es: "Qué hacemos", ca: "Què fem", en: "What we do" }[lang]} title={t.areas}>
        <div className="grid md:grid-cols-2 gap-6">
          {areas.map((a, i) => (
            <motion.div
              key={i}
              initial={{ opacity: 0, y: 40 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ type: "spring", stiffness: 100, damping: 15, delay: i * 0.1 }}
              whileHover={{ y: -8, scale: 1.02, rotateX: 1.5, rotateY: -1.5, boxShadow: "0 20px 40px rgba(16,185,129,0.15)" }}
              style={{ transformStyle: "preserve-3d" }}
              className="rounded-3xl bg-white/5 backdrop-blur-md p-6 sm:p-8 border border-white/20 shadow-[0_20px_40px_rgba(0,0,0,0.35)] hover:border-emerald-500/60 transition-all duration-300"
            >
              <div className="flex items-center gap-4 text-emerald-400">
                <div className="p-3 rounded-2xl bg-emerald-500/15 border border-emerald-500/30">
                  {a.icon}
                </div>
                <h3 className="font-bold text-lg text-white tracking-tight">{a.title}</h3>
              </div>
              <ul className="mt-6 space-y-3.5 text-emerald-200/85">
                {a.points.map((b, j) => (
                  <li key={j} className="flex items-start gap-3 text-sm">
                    <LogoMark className="w-4 h-4 mt-0.5 text-emerald-400/80 shrink-0" /> 
                    <span className="leading-relaxed">{b}</span>
                  </li>
                ))}
              </ul>
            </motion.div>
          ))}
        </div>
      </Section>

      {/* Collaborating institutions & partners (logos ALWAYS in full original color) */}
      <Section
        id="collaborators"
        eyebrow={{ es: "Colaboraciones", ca: "Col·laboracions", en: "Collaborations" }[lang]}
        title={t.partnersLogosTitle}
      >
        <p className="text-emerald-200/85 max-w-3xl">
          {t.partnersLogosLead}
        </p>
        <div className="mt-8">
          {(!DRIVE_LOGOS_FOLDER_ID || !DRIVE_API_KEY) && (
            <div className="rounded-xl bg-amber-500/15 border border-amber-500/30 p-4 text-sm text-amber-200">
              { { es:"Configura VITE_GDRIVE_LOGOS_FOLDER_ID para cargar los logos desde Drive.",
                  ca:"Configura VITE_GDRIVE_LOGOS_FOLDER_ID per carregar els logos des de Drive.",
                  en:"Set VITE_GDRIVE_LOGOS_FOLDER_ID to load logos from Drive." }[lang] }
            </div>
          )}
          <div
            className="
              mt-4 grid gap-4
              [grid-template-columns:repeat(auto-fit,minmax(140px,1fr))]
              sm:[grid-template-columns:repeat(auto-fit,minmax(160px,1fr))]
            "
          >
            {logos.map((l, i) => (
              <motion.div
                key={`${l.name}-${i}`}
                initial={{ opacity: 0, scale: 0.9 }}
                whileInView={{ opacity: 1, scale: 1 }}
                viewport={{ once: true }}
                transition={{ type: "spring", stiffness: 120, damping: 15, delay: (i % 6) * 0.05 }}
                whileHover={{ scale: 1.05 }}
                className="group rounded-2xl bg-white/95 border border-white/40 shadow-md
                           flex items-center justify-center p-4 h-24 sm:h-28 transition-transform duration-300"
                title={l.name}
              >
                <img
                  src={l.url}
                  alt={l.name}
                  loading="lazy"
                  className="max-h-full max-w-full object-contain opacity-100 transition-transform duration-300 group-hover:scale-105"
                />
              </motion.div>
            ))}
          </div>
        </div>
      </Section>

      {/* ODS */}
      <Section id="ods" eyebrow={{ es: "Agenda 2030", ca: "Agenda 2030", en: "2030 Agenda" }[lang]} title={{ es: "Objetivos de Desarrollo Sostenible", ca: "Objectius de Desenvolupament Sostenible", en: "Sustainable Development Goals" }[lang]}>
        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-4">
          {ods.map((o) => (
            <motion.div
              key={o.n}
              initial={{ opacity: 0, y: 35 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ type: "spring", stiffness: 100, damping: 15, delay: o.n * 0.03 }}
              whileHover={{ y: -6, border: "1px solid rgba(16,185,129,0.6)" }}
              className="rounded-2xl bg-white/5 backdrop-blur-md p-5 border border-white/20 shadow-[0_15px_30px_rgba(0,0,0,0.25)] transition-all duration-300"
            >
              <div className="text-5xl font-black text-emerald-400 tracking-tight">{o.n}</div>
              <div className="mt-3 flex items-center gap-2 text-emerald-200/90 text-sm font-medium">
                <LogoMark className="w-5 h-5 text-emerald-400 shrink-0" /> {o.t}
              </div>
            </motion.div>
          ))}
        </div>
      </Section>

      {/* Team & Technical Solvency */}
      <Section
        id="team"
        eyebrow={{ es: "Gobernanza y Solvencia Técnica", ca: "Governança i Solvència Tècnica", en: "Governance & Technical Solvency" }[lang]}
        title={{ es: "Junta Directiva y Dirección Técnica", ca: "Junta Directiva i Direcció Tècnica", en: "Board of Directors & Technical Leadership" }[lang]}
      >
        <p className="text-emerald-200/85 max-w-3xl mb-8 text-sm sm:text-base leading-relaxed">
          {{
            es: "Equipo arraigado en Tarragona que combina investigación universitaria en ciberseguridad e IA ética con dirección de proyectos sociales y gestión transparente. Los cargos de la Junta Directiva son gratuitos y no retribuidos.",
            ca: "Equip arrelat a Tarragona que combina recerca universitària en ciberseguretat i IA ètica amb direcció de projectes socials i gestió transparent. Els càrrecs de la Junta Directiva són gratuïts i no retribuïts.",
            en: "A Tarragona-based team combining university research in cybersecurity and ethical AI with social project leadership and transparent governance. Board of Directors roles are strictly unpaid."
          }[lang]}
        </p>
        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {team.map((m, i) => (
            <motion.div 
              key={i} 
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ type: "spring", stiffness: 100, damping: 15, delay: i * 0.1 }}
              whileHover={{ y: -6, borderColor: "rgba(16,185,129,0.5)" }}
              className="rounded-2xl bg-white/5 backdrop-blur-md p-6 border border-white/20 shadow-[0_15px_35px_rgba(0,0,0,0.25)] flex flex-col justify-between gap-4 transition-all duration-300"
            >
              <div>
                <div className="flex items-start gap-3.5">
                  <div className="p-2.5 rounded-xl bg-emerald-500/15 border border-emerald-500/30 text-emerald-400 shrink-0">
                    <Users className="w-6 h-6" />
                  </div>
                  <div>
                    <div className="font-bold text-white text-base tracking-wide">{m.name}</div>
                    <div className="text-emerald-300/90 text-xs font-semibold mt-0.5">{m.role}</div>
                  </div>
                </div>
                <p className="mt-4 text-xs sm:text-sm text-emerald-100/80 leading-relaxed">
                  {m.bio}
                </p>
                {m.website && (
                  <a
                    href={m.website}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="mt-3 inline-flex items-center gap-1.5 text-xs font-semibold text-emerald-300 hover:text-white transition-colors"
                  >
                    <Globe2 className="w-3.5 h-3.5 shrink-0" />
                    <span>{m.websiteLabel || m.website}</span>
                    <ExternalLink className="w-3 h-3 shrink-0" />
                  </a>
                )}
              </div>
              <div className="flex flex-wrap gap-1.5 pt-2 border-t border-white/10">
                {m.tags.map((tag, tIdx) => (
                  <span
                    key={tIdx}
                    className="px-2.5 py-0.5 rounded-full bg-emerald-500/15 border border-emerald-500/30 text-[11px] font-medium text-emerald-200"
                  >
                    {tag}
                  </span>
                ))}
              </div>
            </motion.div>
          ))}
        </div>
      </Section>

      {/* Literature & Derived Works */}
      <Section
        id="publications"
        eyebrow={{ es: "Publicaciones y Divulgación", ca: "Publicacions i Divulgació", en: "Publications & Outreach" }[lang]}
        title={{ es: "Literatura y Obras Derivadas", ca: "Literatura i Obres Derivades", en: "Literature & Derived Works" }[lang]}
      >
        <p className="text-emerald-200/85 max-w-3xl mb-8 text-sm sm:text-base leading-relaxed">
          {{
            es: "Obras literarias, ensayos y materiales divulgativos nacidos de la actividad social, psicoeducativa y cultural de los miembros de Kizuna Global.",
            ca: "Obres literàries, assaigs i materials divulgatius nascuts de l'activitat social, psicoeducativa i cultural dels membres de Kizuna Global.",
            en: "Literary works, essays, and outreach publications born from the social, psycho-educational, and cultural activity of Kizuna Global members."
          }[lang]}
        </p>

        <motion.div
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="rounded-3xl bg-gradient-to-br from-emerald-950/75 via-zinc-950/85 to-emerald-950/70 backdrop-blur-md border border-emerald-400/30 p-6 sm:p-10 shadow-2xl grid md:grid-cols-[240px_1fr] gap-8 items-center"
        >
          {/* Book Cover Image */}
          <a
            href="https://www.amazon.es/SALUD-MENTAL-LOS-VAMPIROS/dp/B0HTQSHJH1/ref=tmm_pap_swatch_0#detailBullets_feature_div"
            target="_blank"
            rel="noopener noreferrer"
            className="mx-auto w-52 sm:w-60 rounded-2xl overflow-hidden border border-emerald-400/40 shadow-[0_20px_50px_rgba(0,0,0,0.75)] group block transition-transform duration-300 hover:scale-[1.03]"
          >
            <img
              src="https://m.media-amazon.com/images/W/BW_MEDIAX_AVIF_MEASUREMENT_1306696-T4/images/I/71ZVDgD11aL._SL1499_.jpg"
              alt="La Salud Mental de los Vampiros - Fran Casino"
              loading="lazy"
              className="w-full h-auto object-cover transition-transform duration-500 group-hover:scale-105"
            />
          </a>

          {/* Book Details & CTA */}
          <div className="space-y-5 text-left">
            <div className="flex flex-wrap items-center gap-2">
              <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-emerald-500/20 border border-emerald-400/40 text-emerald-300 text-xs font-bold uppercase tracking-wider">
                <BookOpen className="w-3.5 h-3.5" />
                {{ es: "Obra destacada", ca: "Obra destacada", en: "Featured Book" }[lang]}
              </span>
              <span className="px-3 py-1 rounded-full bg-white/5 border border-white/15 text-emerald-100/90 text-xs font-medium">
                {{ es: "Salud Mental & Divulgación", ca: "Salut Mental i Divulgació", en: "Mental Health & Outreach" }[lang]}
              </span>
            </div>

            <div>
              <h3 className="font-serif text-2xl sm:text-3xl font-bold text-white">
                La Salud Mental de los Vampiros
              </h3>
              <p className="mt-1.5 text-sm text-emerald-300 font-semibold flex flex-wrap items-center gap-2">
                <span>{{ es: "Autor:", ca: "Autor:", en: "Author:" }[lang]} Fran Casino</span>
                <span className="text-white/30">·</span>
                <a
                  href="https://francasino.org"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1 text-emerald-200 hover:text-white underline underline-offset-4 transition"
                >
                  <span>francasino.org</span>
                  <ExternalLink className="w-3.5 h-3.5" />
                </a>
              </p>
            </div>

            <p className="text-sm sm:text-base text-emerald-100/85 leading-relaxed">
              {{
                es: "Una obra que aborda el bienestar emocional, el desgaste psicológico y la salud mental desde una perspectiva cercana, crítica y metafórica. En sintonía con los valores de Kizuna Global, invita a reflexionar sobre el autocuidado, la empatía y la resiliencia frente a las presiones del mundo contemporáneo.",
                ca: "Una obra que aborda el benestar emocional, el desgast psicològic i la salut mental des d'una perspectiva propera, crítica i metafòrica. En sintonia amb els valors de Kizuna Global, convida a reflexionar sobre l'autocura, l'empatia i la resiliència davant les pressions del món contemporani.",
                en: "A work exploring emotional well-being, psychological burnout, and mental health through an approachable, critical, and metaphorical lens. Aligned with Kizuna Global's mission, it invites reflection on self-care, empathy, and resilience in the face of modern pressures."
              }[lang]}
            </p>

            <div className="rounded-2xl bg-emerald-500/15 border border-emerald-400/35 px-4 py-3 flex items-start gap-3">
              <HeartHandshake className="w-5 h-5 text-emerald-300 shrink-0 mt-0.5" />
              <p className="text-xs sm:text-sm font-semibold text-emerald-100 leading-relaxed">
                {{
                  es: "Fines solidarios: el dinero recaudado por la compra del libro se destina íntegramente a la obra social realizada por Kizuna Global.",
                  ca: "Finalitat solidària: els diners recaptats amb la compra del llibre es destinen íntegrament a l'obra social realitzada per Kizuna Global.",
                  en: "Charitable purpose: all proceeds from the purchase of this book go entirely to the social work carried out by Kizuna Global."
                }[lang]}
              </p>
            </div>

            <div className="flex flex-wrap items-center gap-3 pt-1">
              <a
                href="https://www.amazon.es/SALUD-MENTAL-LOS-VAMPIROS/dp/B0HTQSHJH1/ref=tmm_pap_swatch_0#detailBullets_feature_div"
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 rounded-xl bg-amber-500 hover:bg-amber-400 px-5 py-3 text-sm font-bold text-slate-950 shadow-lg shadow-amber-500/25 transition hover:-translate-y-0.5"
              >
                <span>{{ es: "Ver y adquirir en Amazon", ca: "Veure i adquirir a Amazon", en: "View & get it on Amazon" }[lang]}</span>
                <ExternalLink className="w-4 h-4" />
              </a>
              <a
                href="https://francasino.org"
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 rounded-xl bg-white/10 hover:bg-white/15 border border-white/15 px-4 py-3 text-sm font-semibold text-emerald-100 hover:text-white transition"
              >
                <Globe2 className="w-4 h-4" />
                <span>{{ es: "Web del autor", ca: "Web de l'autor", en: "Author's website" }[lang]}</span>
              </a>
            </div>
          </div>
        </motion.div>

        {/* Second Featured Book: Interactive Online Reader (/libro_prd) */}
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6, delay: 0.1 }}
          className="mt-8 rounded-3xl bg-gradient-to-br from-emerald-950/75 via-zinc-950/85 to-emerald-950/70 backdrop-blur-md border border-emerald-400/30 p-6 sm:p-10 shadow-2xl grid md:grid-cols-[240px_1fr] gap-8 items-center"
        >
          <a
            href="/libro_prd/"
            onClick={(e) => navigateTo("libro_prd", e)}
            className="mx-auto w-52 sm:w-60 aspect-[2/3] rounded-2xl bg-gradient-to-b from-slate-900 via-emerald-950 to-zinc-950 border border-emerald-400/40 shadow-[0_20px_50px_rgba(0,0,0,0.75)] p-6 flex flex-col justify-between relative overflow-hidden group transition-transform duration-300 hover:scale-[1.03]"
          >
            <div className="absolute inset-y-0 left-0 w-3 bg-gradient-to-r from-white/15 to-transparent pointer-events-none" />
            <div className="flex items-center justify-between text-[10px] uppercase tracking-widest text-emerald-300/80 font-bold">
              <span>Ciberseguridad · IA</span>
              <BookOpen className="w-4 h-4 text-emerald-300" />
            </div>
            <div className="my-auto py-4">
              <div className="w-10 h-0.5 bg-emerald-400/70 mb-3" />
              <h3 className="font-serif text-lg sm:text-xl font-bold text-white leading-snug">
                La mente humana en el tablero digital
              </h3>
              <p className="mt-2 text-xs text-emerald-200/80 font-medium">
                Dr. Fran Casino
              </p>
            </div>
            <div className="pt-3 border-t border-white/10 flex items-center justify-between text-[11px] text-emerald-300/90 font-semibold">
              <span>{{ es: "Lectura online", ca: "Lectura online", en: "Online reader" }[lang]}</span>
              <ChevronRight className="w-3.5 h-3.5" />
            </div>
          </a>

          <div className="space-y-5 text-left">
            <div className="flex flex-wrap items-center gap-2">
              <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-emerald-500/20 border border-emerald-400/40 text-emerald-300 text-xs font-bold uppercase tracking-wider">
                <BookOpen className="w-3.5 h-3.5" />
                {{ es: "Lector interactivo online", ca: "Lector interactiu online", en: "Interactive online reader" }[lang]}
              </span>
              <span className="px-3 py-1 rounded-full bg-white/5 border border-white/15 text-emerald-100/90 text-xs font-medium">
                {{ es: "Ciberseguridad, Privacidad & Resiliencia", ca: "Ciberseguretat, Privacitat i Resiliència", en: "Cybersecurity, Privacy & Resilience" }[lang]}
              </span>
            </div>

            <div>
              <h3 className="font-serif text-2xl sm:text-3xl font-bold text-white">
                La mente humana en el tablero digital
              </h3>
              <p className="mt-1.5 text-sm text-emerald-300 font-semibold flex flex-wrap items-center gap-2">
                <span>{{ es: "Autor:", ca: "Autor:", en: "Author:" }[lang]} Dr. Fran Casino</span>
                <span className="text-white/30">·</span>
                <a
                  href="https://francasino.org"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1 text-emerald-200 hover:text-white underline underline-offset-4 transition"
                >
                  <span>francasino.org</span>
                  <ExternalLink className="w-3.5 h-3.5" />
                </a>
              </p>
            </div>

            <p className="text-sm sm:text-base text-emerald-100/85 leading-relaxed">
              {{
                es: "Cómo construir el Cortafuegos Humano frente al cibercrimen, la presión regulatoria y el secuestro algorítmico. Un manual táctico de resiliencia organizativa, salud mental y ciberhigiene disponible para lectura interactiva directa.",
                ca: "Com construir el Tallafocs Humà davant el cibercrim, la pressió regulatòria i el segrest algorítmic. Un manual tàctic de resiliència organitzativa, salut mental i ciberhigiene disponible per a lectura interactiva directa.",
                en: "How to build the Human Firewall against cybercrime, regulatory pressure, and algorithmic hijacking. A tactical handbook on organizational resilience, mental health, and cyber hygiene available in our interactive online reader."
              }[lang]}
            </p>

            <div className="flex flex-wrap items-center gap-3 pt-1">
              <a
                href="/libro_prd/"
                onClick={(e) => navigateTo("libro_prd", e)}
                className="inline-flex items-center gap-2 rounded-xl bg-emerald-500 hover:bg-emerald-400 px-5 py-3 text-sm font-bold text-slate-950 shadow-lg shadow-emerald-500/25 transition hover:-translate-y-0.5 cursor-pointer"
              >
                <BookOpen className="w-4 h-4" />
                <span>{{ es: "Abrir lector online", ca: "Obrir lector online", en: "Open online reader" }[lang]}</span>
                <ChevronRight className="w-4 h-4" />
              </a>
            </div>
          </div>
        </motion.div>
      </Section>

      {/* Join / Contact */}
      <Section id="join" eyebrow={{ es: "Participa", ca: "Participa", en: "Get involved" }[lang]} title={t.join}>
        <motion.form
          onSubmit={handleContactSubmit}
          initial={{ opacity: 0, y: 40 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ type: "spring", stiffness: 100, damping: 15 }}
          className="rounded-3xl bg-white/5 backdrop-blur-md border border-white/20 shadow-2xl p-6 sm:p-8 max-w-xl mx-auto hover:border-emerald-500/30 transition-colors duration-300"
        >
          <h3 className="font-bold text-lg text-white mb-4 tracking-tight">
            {{ es: "Contáctanos", ca: "Contacta'ns", en: "Contact us" }[lang]}
          </h3>
          <div className="grid sm:grid-cols-2 gap-4">
            <input
              name="name"
              className="rounded-xl border border-white/20 bg-white/5 text-white placeholder-emerald-300/30 px-4 py-3 w-full outline-none focus:border-emerald-500/50 focus:ring-2 focus:ring-emerald-500/30 transition"
              placeholder={{ es: "Nombre", ca: "Nom", en: "Name" }[lang]}
              required
            />
            <input
              name="email"
              className="rounded-xl border border-white/20 bg-white/5 text-white placeholder-emerald-300/30 px-4 py-3 w-full outline-none focus:border-emerald-500/50 focus:ring-2 focus:ring-emerald-500/30 transition"
              placeholder="Email"
              type="email"
              required
            />
          </div>
          <input
            name="subject"
            className="mt-4 rounded-xl border border-white/20 bg-white/5 text-white placeholder-emerald-300/30 px-4 py-3 w-full outline-none focus:border-emerald-500/50 focus:ring-2 focus:ring-emerald-500/30 transition"
            placeholder={{ es: "Asunto", ca: "Assumpte", en: "Subject" }[lang]}
            required
          />
          <textarea
            name="message"
            className="mt-4 rounded-xl border border-white/20 bg-white/5 text-white placeholder-emerald-300/30 px-4 py-3 w-full h-28 outline-none focus:border-emerald-500/50 focus:ring-2 focus:ring-emerald-500/30 transition"
            placeholder={{ es: "Mensaje", ca: "Missatge", en: "Message" }[lang]}
            required
          />
          <button className="mt-6 inline-flex items-center gap-2 rounded-xl bg-emerald-500 hover:bg-emerald-600 px-6 py-3.5 text-white font-semibold shadow-lg hover:shadow-emerald-500/20 hover:-translate-y-0.5 transition-all duration-300">
            {t.send} <ChevronRight className="w-4 h-4" />
          </button>
        </motion.form>
      </Section>

      {/* Legal & Transparency Texts */}
      <Section 
        id="legal-section" 
        eyebrow={t.legalEyebrow} 
        title={t.legalTitle}
        className="bg-black/20 border-t border-white/5 backdrop-blur-md"
      >
        <div className="grid gap-6 sm:grid-cols-2 mt-4 text-emerald-200/85">
          <motion.div 
            id="transparencia" 
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: 0.05 }}
            whileHover={{ border: "1px solid rgba(16,185,129,0.4)" }}
            className="rounded-2xl bg-white/5 backdrop-blur-md p-6 border border-white/20 shadow-[0_15px_35px_rgba(0,0,0,0.25)] flex flex-col justify-between transition-colors duration-300"
          >
            <div>
              <h3 className="font-bold text-lg text-white mb-2">{t.transparency}</h3>
              <p className="text-sm leading-relaxed">{t.transparencyText}</p>
            </div>
            <div className="mt-4 pt-2 border-t border-white/10">
              <a
                href="/transparencia/"
                onClick={(e) => navigateTo("transparencia", e)}
                className="inline-flex items-center gap-2 text-sm text-emerald-400 hover:text-emerald-300 font-semibold hover:underline cursor-pointer"
              >
                <Scale className="w-4 h-4" /> {t.transparencyLink}
              </a>
            </div>
          </motion.div>
          
          <motion.div 
            id="aviso-legal" 
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: 0.1 }}
            whileHover={{ border: "1px solid rgba(16,185,129,0.4)" }}
            className="rounded-2xl bg-white/5 backdrop-blur-md p-6 border border-white/20 shadow-[0_15px_35px_rgba(0,0,0,0.25)] transition-colors duration-300"
          >
            <h3 className="font-bold text-lg text-white mb-2">{t.legalNotice}</h3>
            <p className="text-sm leading-relaxed mb-3 opacity-90">{t.legalNoticeIntro}</p>
            <ul className="text-sm space-y-1.5 font-medium">
              <li><span className="text-white/60 font-normal">{t.legalOwner}:</span> KIZUNA GLOBAL INICIATIVES SOCIALS</li>
              <li><span className="text-white/60 font-normal">{t.legalNIF}:</span> G24875486</li>
              <li><span className="text-white/60 font-normal">{t.legalRegistry}:</span> Registre d'Entitats Jurídiques de la Generalitat de Catalunya (Núm. 79454) · REEF - SEPE/FUNDAE (9900034988)</li>
              <li><span className="text-white/60 font-normal">{t.legalAddress}:</span> Rambla Lluís Companys 14 - local B1, 43005 Tarragona (Tarragona)</li>
              <li><span className="text-white/60 font-normal">{t.legalContact}:</span> info@kizunaglobal.org</li>
            </ul>
          </motion.div>

          <motion.div 
            id="privacidad" 
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: 0.15 }}
            whileHover={{ border: "1px solid rgba(16,185,129,0.4)" }}
            className="rounded-2xl bg-white/5 backdrop-blur-md p-6 border border-white/20 shadow-[0_15px_35px_rgba(0,0,0,0.25)] transition-colors duration-300"
          >
            <h3 className="font-bold text-lg text-white mb-2">{t.privacyPolicy}</h3>
            <p className="text-sm leading-relaxed">{t.privacyText}</p>
          </motion.div>

          <motion.div 
            id="igualdad" 
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: 0.2 }}
            whileHover={{ border: "1px solid rgba(16,185,129,0.4)" }}
            className="rounded-2xl bg-white/5 backdrop-blur-md p-6 border border-white/20 shadow-[0_15px_35px_rgba(0,0,0,0.25)] flex flex-col justify-between transition-colors duration-300"
          >
            <div>
              <h3 className="font-bold text-lg text-white mb-2">{t.equality}</h3>
              <p className="text-sm leading-relaxed">{t.equalityText}</p>
            </div>
            <div className="mt-4 pt-2 border-t border-white/10">
              <a 
                href="https://drive.google.com/file/d/12zfrG3aZbS0YkhLLIRKLwiHcfCpm7__p/view?usp=sharing" 
                target="_blank" 
                rel="noopener noreferrer" 
                className="inline-flex items-center gap-2 text-sm text-emerald-400 hover:text-emerald-300 font-semibold hover:underline"
              >
                <Download className="w-4 h-4" /> {t.equalityLink}
              </a>
            </div>
          </motion.div>

          <motion.div 
            id="estatutos-mision" 
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: 0.25 }}
            whileHover={{ border: "1px solid rgba(16,185,129,0.4)" }}
            className="rounded-2xl bg-white/5 backdrop-blur-md p-6 border border-white/20 shadow-[0_15px_35px_rgba(0,0,0,0.25)] flex flex-col justify-between transition-colors duration-300"
          >
            <div>
              <h3 className="font-bold text-lg text-white mb-2">{t.statutesTitle}</h3>
              <p className="text-sm leading-relaxed">{t.statutesText}</p>
            </div>
            <div className="mt-4 pt-2 border-t border-white/10">
              <a 
                href="https://drive.google.com/file/d/1wrj49alPG7UIiulT9knSuaLTRBqw12t-/view?usp=sharing" 
                target="_blank" 
                rel="noopener noreferrer" 
                className="inline-flex items-center gap-2 text-sm text-emerald-400 hover:text-emerald-300 font-semibold hover:underline"
              >
                <Download className="w-4 h-4" /> {t.statutesLink}
              </a>
            </div>
          </motion.div>

          <motion.div 
            id="cookies" 
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: 0.3 }}
            whileHover={{ border: "1px solid rgba(16,185,129,0.4)" }}
            className="rounded-2xl bg-white/5 backdrop-blur-md p-6 border border-white/20 shadow-[0_15px_35px_rgba(0,0,0,0.25)] transition-colors duration-300"
          >
            <h3 className="font-bold text-lg text-white mb-2">{t.cookiePolicy}</h3>
            <p className="text-sm leading-relaxed">{t.cookiePolicyText}</p>
          </motion.div>
        </div>
      </Section>

      {/* Footer */}
      <footer className="bg-black/30 border-t border-white/5 backdrop-blur-md pb-10 pt-8 text-emerald-300/80">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 flex flex-col md:flex-row items-center justify-between gap-6">
          <div className="flex items-center gap-4 text-white">
            <a
              href="#home"
              className="flex items-center bg-white/95 hover:bg-white px-2.5 py-1 rounded-xl shadow-sm transition"
            >
              <img src={logo} alt="Kizuna Global" className="h-7 w-auto object-contain" />
            </a>
            <div className="flex items-center gap-2 border-l border-white/20 pl-4">
              <a
                href="https://www.instagram.com/associacio_kizuna_global/"
                target="_blank"
                rel="noopener noreferrer"
                title="Instagram"
                className="text-pink-400 hover:text-pink-300 transition"
              >
                <Instagram className="w-4 h-4" />
              </a>
              <a
                href="https://www.linkedin.com/company/kizuna-global-iniciatives-socials/"
                target="_blank"
                rel="noopener noreferrer"
                title="LinkedIn"
                className="text-blue-400 hover:text-blue-300 transition"
              >
                <Linkedin className="w-4 h-4" />
              </a>
            </div>
          </div>
          
          <div className="flex flex-wrap justify-center gap-x-6 gap-y-2 text-sm font-medium">
            <a
              href="/formacion/"
              onClick={(e) => navigateTo("formacion", e)}
              className="hover:text-white hover:underline cursor-pointer"
            >
              {{ es: "Formación", ca: "Formació", en: "Training" }[lang]}
            </a>
            <a
              href="/transparencia/"
              onClick={(e) => navigateTo("transparencia", e)}
              className="hover:text-white hover:underline cursor-pointer"
            >
              {{ es: "Transparencia", ca: "Transparència", en: "Transparency" }[lang]}
            </a>
            <a href="#aviso-legal" className="hover:text-white hover:underline">{t.legalNotice}</a>
            <a href="#privacidad" className="hover:text-white hover:underline">{t.privacyPolicy}</a>
            <a href="#cookies" className="hover:text-white hover:underline">{t.cookiePolicy}</a>
          </div>

          <div className="text-sm text-center md:text-right">
            © {new Date().getFullYear()} KIZUNA GLOBAL INICIATIVES SOCIALS · NIF G24875486
          </div>
        </div>
      </footer>

      {/* Cookie Banner */}
      {showCookieBanner && (
        <div className="fixed bottom-0 left-0 right-0 z-[100] bg-emerald-950 text-white p-4 sm:p-5 shadow-2xl flex flex-col sm:flex-row items-center justify-between gap-4">
          <p className="text-sm opacity-90 max-w-3xl">
            {t.cookieBannerText}
          </p>
          <button 
            onClick={handleAcceptCookies}
            className="shrink-0 rounded-xl bg-white px-5 py-2.5 text-emerald-950 font-medium hover:bg-emerald-50 transition"
          >
            {t.cookieAccept}
          </button>
        </div>
      )}

      <style>{`html{scroll-behavior:smooth}`}</style>
    </div>
  );
}
