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
  Sparkles
} from "lucide-react";

import logo from "./assets/kizuna-logo.png";
import bg from "./assets/bg.png";
import img1 from "./assets/ela1.jpeg";
import img2 from "./assets/ela2.jpeg";
import img3 from "./assets/ela3.jpeg";
import img4 from "./assets/mont1.jpeg";
import img5 from "./assets/consell1.jpg";
import img6 from "./assets/consell2.jpg";
import ProjecteAbsentisme2026 from "./pages/ProjecteAbsentisme2026";
import EventsPage from "./pages/EventsPage";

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
          es: "Kizuna Global Events | Experiencias, Espacios, Congresos y Agencia de Viajes",
          ca: "Kizuna Global Events | Experiències, Espais, Congressos i Agència de Viatges",
          en: "Kizuna Global Events | Experiences, Venues, Congresses & Travel Agency"
        }[lang],
        description: {
          es: "Organización integral de eventos, logística de congresos, agencia de viajes y catálogo de 59 experiencias, alojamientos y espacios para empresas y grupos en Costa Daurada, Penedès y Terres de l'Ebre.",
          ca: "Organització integral d'esdeveniments, logística de congressos, agència de viatges i catàleg de 59 experiències, allotjaments i espais per a empreses i grups a la Costa Daurada, el Penedès i les Terres de l'Ebre.",
          en: "End-to-end event management, congress logistics, travel agency services, and a catalog of 59 corporate experiences, accommodations, and venues across Costa Daurada, Penedès, and Terres de l'Ebre."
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
            "Estamos firmemente comprometidos con la diseminación de proyectos sociales que ayuden a concienciar sobre los problemas actuales y la aportación de diversos colectivos al bienestar de la sociedad. Por ello, contamos con una marcada voluntad formadora de personas y organizadora de eventos, con el propósito de alcanzar al máximo número posible de ciudadanos.",
          areas1: "Social, Educativa y Tecnológica",
          areas2: "Empresarial y Estratégica",
          areas3: "Salud y Bienestar Integral",
          areas4: "Formación Corporativa, Eventos y Logística",
          partnersTitle: "Colaboraciones y Red Internacional",
          newsTitle: "Síguenos en redes",
          partnersLogosTitle: "Instituciones colaboradoras y alianzas",
          partnersLogosLead:
            "Las personas e instituciones que forman Kizuna Global colaboran o han colaborado con múltiples entidades del ámbito social, educativo, tecnológico y estratégico.",
          
          // Textos legales estructurados
          legalEyebrow: "Marco normativo",
          legalTitle: "Políticas y Transparencia",
          legalNotice: "Aviso Legal",
          legalNoticeIntro: "En cumplimiento de la normativa vigente, se exponen los datos identificativos de la entidad titular de este sitio web:",
          legalOwner: "Titular de la entidad",
          legalNIF: "NIF",
          legalRegistry: "Inscripción registral",
          legalAddress: "Domicilio social",
          legalContact: "Correo de contacto",
          privacyPolicy: "Política de Privacidad (RGPD)",
          privacyText: "KIZUNA GLOBAL INICIATIVES SOCIALS es la entidad responsable de custodiar y tratar los datos personales recogidos a través de nuestros formularios o medios de contacto. Estos datos se utilizan exclusivamente para gestionar la relación con empresas, alumnado y colaboradores. Puede solicitar en cualquier momento la modificación o el borrado de sus datos escribiendo a nuestro correo de contacto.",
          equality: "Compromiso con la Igualdad y GEP",
          equalityText: "KIZUNA GLOBAL aplica de forma rigurosa criterios de no discriminación, equidad y fomento de la igualdad de oportunidades en todas sus actividades, selecciones de personal e iniciativas formativas. En alineación con las directrices de la Comisión Europea, la entidad dispone de un Plan de Igualdad de Género (Gender Equality Plan - GEP) aprobado institucionalmente.",
          equalityLink: "Descargar Gender Equality Plan (GEP) (PDF)",
          transparency: "Transparencia",
          transparencyText: "Estamos fuertemente comprometidos con la transparencia corporativa e institucional, poniendo a disposición de la administración pública y de la ciudadanía la información relativa a nuestra gestión y gobernanza.",
          transparencyLink: "Descargar Memoria de Transparencia 2026 (PDF)",
          cookiePolicy: "Política de Cookies",
          cookiePolicyText: "Esta página web utiliza cookies técnicas para permitir su correcto funcionamiento, y cookies analíticas para mejorar la experiencia de navegación. El usuario puede revocar su consentimiento o configurar su navegador para bloquearlas.",
          cookieBannerText: "Utilizamos cookies propias y de terceros para el correcto funcionamiento de la web y mejorar tu experiencia. Al pulsar 'Aceptar', consientes su uso.",
          cookieAccept: "Aceptar cookies",
          projectsEventsMenu: "Proyectos y Eventos",
          projectsEventsTitle: "Proyectos y Eventos Recientes",
          projectsEventsLead: "Explora nuestras iniciativas y eventos recientes más destacados.",
          project1Title: "Hasta Que Él Venga",
          project1Desc: "Organizamos la tercera edición de este congreso interdenominacional a nivel Nacional y Europeo",
          project1LinkText: "Ver Eventos / Web",
          project2Title: "Proyecto Prevención Absentismo 2026",
          project2Desc: "Radiografía territorial financiada por Diputació de Tarragona para prevenir el absentismo laboral.",
          project2LinkText: "Ver Proyecto",
          project3Title: "Ciberresiliencia 2026",
          project3Desc: "Capacitación en uso ético de la IA y ciberseguridad para ciudadanos y empresas.",
          project3LinkText: "Ver Detalles",
          statutesTitle: "Estatutos y Misión",
          statutesText: "Consulte los estatutos de fundación de Kizuna Global y las bases reguladoras de nuestra misión institucional.",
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
            "Estem fermament compromesos amb la disseminació de projectes socials que ajudin a conscienciar sobre els problemes actuals i l'aportació de diversos col·lectius al benestar de la societat. Per això, comptem amb una marcada voluntat formadora de persones i organitzadora d'esdeveniments, amb el propòsit d'arribar al màxim nombre possible de ciutadans.",
          areas1: "Social, Educativa i Tecnològica",
          areas2: "Empresarial i Estratègica",
          areas3: "Salut i Benestar Integral",
          areas4: "Formación Corporativa, Eventos y Logística",
          partnersTitle: "Col·laboracions i Xarxa Internacional",
          newsTitle: "Segueix-nos a les xarxes",
          partnersLogosTitle: "Institucions col·laboradores i aliances",
          partnersLogosLead:
            "Les persones i institucions que formen Kizuna Global col·laboren o han col·laborat amb múltiples entitats de l’àmbit social, educatiu, tecnològic i estratègic.",
          
          legalEyebrow: "Marc normatiu",
          legalTitle: "Polítiques i Transparència",
          legalNotice: "Avís Legal",
          legalNoticeIntro: "En compliment de la normativa vigent, s'exposen les dades identificatives de l'entitat titular d'aquest lloc web:",
          legalOwner: "Titular de l'entitat",
          legalNIF: "NIF",
          legalRegistry: "Inscripció registral",
          legalAddress: "Domicili social",
          legalContact: "Correu de contacte",
          privacyPolicy: "Política de Privacitat (RGPD)",
          privacyText: "KIZUNA GLOBAL INICIATIVES SOCIALS és l'entitat responsable de custodiar i tractar les dades personals recollides a través dels nostres formularis. Aquestes dades s'utilitzen exclusivament per gestionar la relació amb empreses, alumnat i col·laboradors. Pot sol·licitar la modificació o esborrament de les seves dades escrivint al nostre correu de contacte.",
          equality: "Compromís amb la Igualtat i GEP",
          equalityText: "KIZUNA GLOBAL aplica de forma rigorosa criteris de no-discriminació, equitat i foment de la igualtat d'oportunitats en totes les seves activitats, seleccions de personal i iniciatives formatives. En alineació amb les directrius de la Comissió Europea, l'entitat disposa d'un Pla d'Igualtat de Gènere (Gender Equality Plan - GEP) aprovat institucionalment.",
          equalityLink: "Descarregar Gender Equality Plan (GEP) (PDF)",
          transparency: "Transparència",
          transparencyText: "Estem fortament compromesos amb la transparència corporativa i institucional, posant a disposició de l'administració i la ciutadania la informació relativa a la nostra gestió.",
          transparencyLink: "Descarregar Memòria de Transparència 2026 (PDF)",
          cookiePolicy: "Política de Galetes",
          cookiePolicyText: "Aquesta pàgina web utilitza galetes tècniques per permetre el seu correcte funcionament. L'usuari pot configurar el seu navegador per bloquejar-les.",
          cookieBannerText: "Utilitzem galetes per garantir el funcionament de la web i millorar la teva experiència. En prémer 'Acceptar', consents el seu ús.",
          cookieAccept: "Acceptar galetes",
          projectsEventsMenu: "Projectes i Esdeveniments",
          projectsEventsTitle: "Projectes i Esdeveniments Recents",
          projectsEventsLead: "Explora les nostres iniciatives i esdeveniments recents més destacats.",
          project1Title: "Hasta Que Él Venga",
          project1Desc: "Organitzem la tercera edició d'aquest congrés interdenominacional a nivell Nacional i Europeu",
          project1LinkText: "Veure Esdeveniments / Web",
          project2Title: "Projecte Prevenció Absentisme 2026",
          project2Desc: "Radiografia territorial finançada per la Diputació de Tarragona per prevenir l'absentisme laboral.",
          project2LinkText: "Veure Projecte",
          project3Title: "Ciberresiliència 2026",
          project3Desc: "Capacitació en ús ètic de la IA i ciberseguretat per a ciutadans i empreses.",
          project3LinkText: "Veure Detalls",
          statutesTitle: "Estatuts i Missió",
          statutesText: "Consulteu els estatuts de fundació de Kizuna Global i les bases reguladores de la nostra missió institucional.",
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
            "We are firmly committed to the dissemination of social projects that help raise awareness of current challenges and the contribution of diverse groups to the well-being of society. Consequently, we possess a strong drive toward training people and organizing events, aiming to reach as many individuals as possible.",
          areas1: "Social, Educational & Technological",
          areas2: "Business & Strategy",
          areas3: "Health & Integral Wellbeing",
          areas4: "Corporate Training, Events & Logistics",
          partnersTitle: "Collaborations & International Network",
          newsTitle: "Follow us on social",
          partnersLogosTitle: "Collaborating institutions & partners",
          partnersLogosLead:
            "Members of Kizuna Global, both personally and institutionally, collaborate or have collaborated with multiple organisations across social, educational, technological and strategic fields.",
          
          legalEyebrow: "Legal Framework",
          legalTitle: "Policies & Transparency",
          legalNotice: "Legal Notice",
          legalNoticeIntro: "In compliance with current regulations, the identifying data of the entity that owns this website are set out below:",
          legalOwner: "Entity Owner",
          legalNIF: "Tax ID (NIF)",
          legalRegistry: "Official Registration",
          legalAddress: "Registered Office",
          legalContact: "Contact Email",
          privacyPolicy: "Privacy Policy (GDPR)",
          privacyText: "KIZUNA GLOBAL INICIATIVES SOCIALS is responsible for guarding and processing the personal data collected through our forms. This data is used exclusively to manage the relationship with companies, students, and collaborators. You may request the modification or deletion of your data at any time by writing to our contact email.",
          equality: "Commitment to Equality & GEP",
          equalityText: "KIZUNA GLOBAL strictly applies non-discrimination criteria, fairness, and promotes equality of opportunities in all its activities, staff selection, and training initiatives. In alignment with the European Commission guidelines, the entity has an institutionally approved Gender Equality Plan (GEP).",
          equalityLink: "Download Gender Equality Plan (GEP) (PDF)",
          transparency: "Transparency",
          transparencyText: "We are strongly committed to corporate and institutional transparency, making information regarding our management and governance available to the public and administration.",
          transparencyLink: "Download 2026 Transparency Report (PDF)",
          cookiePolicy: "Cookie Policy",
          cookiePolicyText: "This website uses technical cookies to ensure its its proper functioning. Users can configure their browser to block them.",
          cookieBannerText: "We use cookies to ensure the website functions properly and to improve your experience. By clicking 'Accept', you consent to their use.",
          cookieAccept: "Accept cookies",
          projectsEventsMenu: "Projects & Events",
          projectsEventsTitle: "Recent Projects & Events",
          projectsEventsLead: "Explore our featured recent initiatives and events.",
          project1Title: "Hasta Que Él Venga",
          project1Desc: "We organize the third edition of this interdenominational congress at National and European level",
          project1LinkText: "View Events / Web",
          project2Title: "Absenteeism Prevention Project 2026",
          project2Desc: "Territorial radiography funded by Diputació de Tarragona to prevent workplace absenteeism.",
          project2LinkText: "View Project",
          project3Title: "Cyber-resilience 2026",
          project3Desc: "Training in ethical AI use and cybersecurity for citizens and businesses.",
          project3LinkText: "View Details",
          statutesTitle: "Statutes & Mission",
          statutesText: "View Kizuna Global's foundational statutes and the regulatory framework of our institutional mission.",
          statutesLink: "Download Statutes & Mission (PDF)"
        },
      })[lang],
    [lang]
  );

  const menu = [
    { href: "#projects-events", label: t.projectsEventsMenu },
    { href: "#about", label: t.about },
    { href: "#areas", label: t.areas },
    { href: "#partners", label: t.partners },
    { href: "#ods", label: t.ods },
    { href: "#team", label: t.team },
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
        { es: "Agencia inclusiva de viajes y eventos homologada", ca: "Agència inclusiva de viatges i esdeveniments homologada", en: "Inclusive, certified travel and events agency" }[lang],
        { es: "Resiliencia, autocuidado y prevención del estrés digital", ca: "Resiliència, autocura i prevenció de l'estrès digital", en: "Resilience, self-care & digital-stress prevention" }[lang],
        { es: "IA para apoyo emocional y detección temprana", ca: "IA per a suport emocional i detecció precoç", en: "AI for emotional support & early detection" }[lang],
      ],
    },
    {
      icon: <CalendarCheck className="w-6 h-6" />,
      title: t.areas4,
      points: [
        { es: "Organización integral de eventos, congresos y su logística asociada", ca: "Organització integral d'esdeveniments, congressos i la seva logística associada", en: "End-to-end management of events, congresses, and related logistics" }[lang],
        { es: "Formación a empresas en múltiples ámbitos, preparación de eventos y diseminación", ca: "Formació a empreses en múltiples àmbits, preparació d'esdeveniments i disseminació", en: "Corporate training in multiple fields, event preparation, and dissemination" }[lang],
        { es: "Capacitaciones en nuevas tecnologías, ciberseguridad y salud mental adaptadas a todo tipo de colectivos", ca: "Capacitacions en noves tecnologies, ciberseguretat i salut mental adaptades a tot tipus de col·lectius", en: "Training on new technologies, cybersecurity, and mental health considering all target groups" }[lang],
      ],
    },
  ];

  const partners = [
    { name: "Erasmus+", icon: <Star className="w-6 h-6" /> },
    { name: "Horizon Europe", icon: <Globe2 className="w-6 h-6" /> },
    { name: "Next Generation EU", icon: <Handshake className="w-6 h-6" /> },
    { name: { es: "Ministerio de Derechos Sociales", ca: "Ministeri de Drets Socials", en: "Ministry of Social Rights" }[lang], icon: <Users className="w-6 h-6" /> },
    { name: "Fundación La Caixa", icon: <HeartHandshake className="w-6 h-6" /> },
    { name: "CERV Programme", icon: <Building2 className="w-6 h-6" /> },
  ];

  const ods = [
    { n: 3, t: { es: "Salud y bienestar", ca: "Salut i benestar", en: "Good health & wellbeing" }[lang] },
    { n: 4, t: { es: "Educación de calidad", ca: "Educació de qualitat", en: "Quality education" }[lang] },
    { n: 5, t: { es: "Igualdad de género", ca: "Igualtat de gènere", en: "Gender equality" }[lang] },
    { n: 8, t: { es: "Trabajo decente y crecimiento", ca: "Feina digna i creixement", en: "Decent work & growth" }[lang] },
    { n: 9, t: { es: "Innovación e infraestructura", ca: "Innovació i infraestructura", en: "Industry, innovation & infrastructure" }[lang] },
    { n: 10, t: { es: "Reducción de desigualdades", ca: "Reducció de desafiaments", en: "Reduced inequalities" }[lang] },
    { n: 17, t: { es: "Alianzas para los objetivos", ca: "Aliances per als objectius", en: "Partnerships for the goals" }[lang] },
  ];

  const team = [
    { role: { es: "Presidenta", ca: "Presidenta", en: "President" }[lang], name: "Lidia Adelantado Virgili" },
    { role: { es: "Vicepresidente", ca: "Vicepresident", en: "Vice President" }[lang], name: "Francisco José Casino Cembellín" },
    { role: { es: "Tesorero", ca: "Tresorer", en: "Treasurer" }[lang], name: "David Domènech Vallvé" },
    { role: { es: "Directora de Logística y Eventos", ca: "Directora de Logística i Esdeveniments", en: "Director of Logistics and Events" }[lang], name: "Esther Creus" },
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
      <header className="sticky top-4 z-50 mx-auto max-w-6xl px-4 select-none">
        <nav className="backdrop-blur-md bg-emerald-950/75 border border-white/10 rounded-2xl shadow-xl px-4 sm:px-6 flex items-center justify-between h-16 transition-all">
          <a href="#home" className="flex items-center gap-2 text-white">
            <span className="font-serif tracking-widest font-bold text-sm sm:text-base text-emerald-100 hover:text-white transition">KIZUNA GLOBAL</span>
          </a>
          <div className="hidden lg:flex items-center gap-1">
            {menu.map((m) => (
              <NavLink key={m.href} href={m.href}>
                {m.label}
              </NavLink>
            ))}
          </div>
          <div className="flex items-center gap-2 sm:gap-3.5">
            {/* Social Media Big Icons inside the sticky top banner */}
            <div className="flex items-center gap-1 sm:gap-1.5">
              <a
                href="https://www.instagram.com/associacio_kizuna_global/"
                target="_blank"
                rel="noopener noreferrer"
                aria-label="Instagram Kizuna Global"
                title="Instagram · @associacio_kizuna_global"
                className="group flex items-center gap-1.5 px-2.5 py-1.5 sm:px-3 sm:py-1.5 rounded-xl bg-white/5 hover:bg-pink-500/15 border border-white/10 hover:border-pink-500/40 text-pink-400 hover:text-pink-300 transition-all duration-300 hover:scale-105 shadow-sm"
              >
                <Instagram className="w-5 h-5 sm:w-6 sm:h-6 transition-transform group-hover:scale-110 drop-shadow-[0_1px_6px_rgba(236,72,153,0.4)]" />
                <span className="hidden xl:inline text-xs font-semibold text-white/90 group-hover:text-white">Instagram</span>
              </a>

              <a
                href="https://www.linkedin.com/company/kizuna-global-iniciatives-socials/"
                target="_blank"
                rel="noopener noreferrer"
                aria-label="LinkedIn Kizuna Global"
                title="LinkedIn · Kizuna Global Iniciatives Socials"
                className="group flex items-center gap-1.5 px-2.5 py-1.5 sm:px-3 sm:py-1.5 rounded-xl bg-white/5 hover:bg-blue-500/15 border border-white/10 hover:border-blue-400/40 text-blue-400 hover:text-blue-300 transition-all duration-300 hover:scale-105 shadow-sm"
              >
                <Linkedin className="w-5 h-5 sm:w-6 sm:h-6 transition-transform group-hover:scale-110 drop-shadow-[0_1px_6px_rgba(59,130,246,0.4)]" />
                <span className="hidden xl:inline text-xs font-semibold text-white/90 group-hover:text-white">LinkedIn</span>
              </a>
            </div>

            <div className="hidden sm:block h-5 w-px bg-white/15" />

            {/* Language Switcher Pills */}
            <div className="flex items-center bg-black/40 p-1 rounded-xl border border-white/10 text-xs font-medium">
              <button
                onClick={() => setLang("ca")}
                className={`px-2.5 py-1 rounded-lg transition-all ${
                  lang === "ca"
                    ? "bg-emerald-500 text-white font-bold shadow-md shadow-emerald-900/50"
                    : "text-emerald-200/80 hover:text-white hover:bg-white/5"
                }`}
              >
                Català
              </button>
              <button
                onClick={() => setLang("es")}
                className={`px-2.5 py-1 rounded-lg transition-all ${
                  lang === "es"
                    ? "bg-emerald-500 text-white font-bold shadow-md shadow-emerald-900/50"
                    : "text-emerald-200/80 hover:text-white hover:bg-white/5"
                }`}
              >
                Castellano
              </button>
              <button
                onClick={() => setLang("en")}
                className={`px-2.5 py-1 rounded-lg transition-all ${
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
              badge={{ es: "IA Ética y Seguridad", ca: "IA Ètica i Seguretat", en: "Ethical AI & Safety" }[lang]}
              title={t.project3Title}
              description={t.project3Desc}
              link="#"
              linkText={t.project3LinkText}
              icon={CalendarCheck}
              lang={lang}
            />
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

      {/* Partners & Projects */}
      <Section id="partners" eyebrow={t.partners} title={{ es: "Colaboraciones y Red Internacional", ca: "Col·laboracions i Xarxa Internacional", en: "Collaborations & International Network" }[lang]}>
        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {partners.map((p, i) => (
            <motion.div 
              key={i} 
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ type: "spring", stiffness: 100, damping: 15, delay: i * 0.08 }}
              whileHover={{ y: -6, scale: 1.03, border: "1px solid rgba(16,185,129,0.5)" }}
              className="rounded-2xl bg-white/5 backdrop-blur-md p-6 border border-white/20 shadow-[0_15px_30px_rgba(0,0,0,0.25)] flex items-center gap-4 transition-all duration-300"
            >
              <div className="p-2.5 rounded-xl bg-teal-500/15 border border-teal-500/30 text-teal-400 shrink-0">
                {p.icon}
              </div>
              <div className="font-bold text-white text-sm sm:text-base tracking-wide">{p.name}</div>
            </motion.div>
          ))}
        </div>
      </Section>

      {/* Collaborating institutions & partners (logos) */}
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
                whileHover={{ scale: 1.05, border: "1px solid rgba(16,185,129,0.5)" }}
                className="group rounded-2xl bg-white/5 backdrop-blur-sm border border-white/25 shadow-md
                           flex items-center justify-center p-5 h-24 sm:h-28 transition-all duration-300"
                title={l.name}
              >
                <img
                  src={l.url}
                  alt={l.name}
                  loading="lazy"
                  className="max-h-full max-w-full object-contain
                             opacity-90 group-hover:opacity-100 transition
                             grayscale group-hover:grayscale-0 brightness-110 filter"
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

      {/* Team */}
      <Section id="team" eyebrow={{ es: "Gobernanza", ca: "Governança", en: "Governance" }[lang]} title={t.team}>
        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {team.map((m, i) => (
            <motion.div 
              key={i} 
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ type: "spring", stiffness: 100, damping: 15, delay: i * 0.1 }}
              whileHover={{ y: -6, scale: 1.03, border: "1px solid rgba(16,185,129,0.5)" }}
              className="rounded-2xl bg-white/5 backdrop-blur-md p-6 border border-white/20 shadow-[0_15px_35px_rgba(0,0,0,0.25)] flex items-center gap-4 transition-all duration-300"
            >
              <div className="p-2.5 rounded-xl bg-emerald-500/15 border border-emerald-500/30 text-emerald-400 shrink-0">
                <Users className="w-6 h-6" />
              </div>
              <div>
                <div className="font-bold text-white text-base tracking-wide">{m.name}</div>
                <div className="text-emerald-300/80 text-xs sm:text-sm font-medium mt-0.5">{m.role}</div>
              </div>
            </motion.div>
          ))}
        </div>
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
              <a href="#" className="inline-flex items-center gap-2 text-sm text-emerald-400 hover:text-emerald-300 font-semibold hover:underline">
                <Download className="w-4 h-4" /> {t.transparencyLink}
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
              <li><span className="text-white/60 font-normal">{t.legalRegistry}:</span> Registre d'Entitats de la Generalitat de Catalunya (№ 79454)</li>
              <li><span className="text-white/60 font-normal">{t.legalAddress}:</span> AVGDA LLUIS COMPANYS 14, LOCAL B1, 43005, TARRAGONA</li>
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
            <span className="font-serif tracking-[0.2em] font-semibold">KIZUNA GLOBAL</span>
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
            <a href="#transparencia" className="hover:text-white hover:underline">{t.transparency}</a>
            <a href="#aviso-legal" className="hover:text-white hover:underline">{t.legalNotice}</a>
            <a href="#privacidad" className="hover:text-white hover:underline">{t.privacyPolicy}</a>
            <a href="#cookies" className="hover:text-white hover:underline">{t.cookiePolicy}</a>
          </div>

          <div className="text-sm text-center md:text-right">
            © {new Date().getFullYear()} Kizuna Global — Asociación sin ánimo de lucro.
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
