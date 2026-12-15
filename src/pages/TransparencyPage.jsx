import React from "react";
import { motion } from "framer-motion";
import {
  ArrowLeft,
  ShieldCheck,
  FileText,
  Users,
  Building2,
  Award,
  Download,
  Scale,
  Mail,
  ExternalLink,
  CheckCircle2,
  BookOpen,
  Landmark,
  Info
} from "lucide-react";
import logo from "../assets/kizuna-logo.png";

export default function TransparencyPage({ lang, setLang, onBack, onNavigate }) {
  const CONTACT_EMAIL = "info@kizunaglobal.org";

  const content = {
    ca: {
      backBtn: "Tornar a l'inici",
      breadcrumbHome: "Inici",
      breadcrumbCurrent: "Portal de Transparència",
      lawBadge: "Llei 19/2014 de transparència de Catalunya",
      title: "Portal de Transparència",
      lead:
        "En compliment de la Llei 19/2014, del 29 de desembre, de transparència, accés a la informació pública i bon govern de Catalunya, KIZUNA GLOBAL INICIATIVES SOCIALS posa a disposició de la ciutadania i de les administracions públiques la seva informació institucional, organitzativa, jurídica i econòmica.",

      idTitle: "1. Identificació jurídica i dades registrals",
      idRows: [
        { label: "Raó social", value: "KIZUNA GLOBAL INICIATIVES SOCIALS" },
        { label: "Forma jurídica", value: "Associació sense ànim de lucre" },
        { label: "NIF", value: "G24875486" },
        { label: "Domicili social", value: "Rambla Lluís Companys 14 - local B1, 43005 Tarragona (Tarragona)" },
        { label: "Registre d'Entitats Jurídiques (Generalitat de Catalunya)", value: "Núm. 79454" },
        { label: "Correu electrònic oficial", value: CONTACT_EMAIL }
      ],

      registriesTitle: "2. Registres oficials i acreditacions",
      registries: [
        {
          code: "Núm. 79454",
          name: "Registre d'Entitats Jurídiques de la Generalitat de Catalunya",
          desc: "Inscripció oficial com a associació sense ànim de lucre amb domicili social a Tarragona."
        },
        {
          code: "Codi 9900034988",
          name: "Registre Estatal d'Entitats de Formació (REEF - SEPE/FUNDAE)",
          desc: "Entitat inscrita al Registre Estatal d'Entitats de Formació (REEF - SEPE/FUNDAE) amb codi 9900034988 per impartir formació bonificable per a empreses a través de FUNDAE."
        }
      ],

      govTitle: "3. Governança i Junta Directiva",
      govSubtitle:
        "Composició actual dels òrgans de govern de l'associació conforme als estatuts socials vigents.",
      govColRole: "Càrrec",
      govColName: "Persona titular",
      govColDate: "Data de nomenament",
      govMembers: [
        { role: "Presidència", name: "Lidia Adelantado Virgili", date: "[Completar]" },
        { role: "Vicepresidència / Secretaria", name: "Francisco José Casino Cembellín (Fran Casino)", date: "[Completar]" },
        { role: "Tresoreria", name: "David Domènech Vallvé", date: "[Completar]" },
        { role: "Vocalies", name: "[Completar segons acta vigent]", date: "[Completar]" }
      ],
      unpaidDeclarationTitle: "Declaració expressa de gratuïtat de càrrecs",
      unpaidDeclarationText:
        "Els càrrecs de la Junta Directiva de KIZUNA GLOBAL INICIATIVES SOCIALS són de caràcter estrictament gratuït i no retribuït, en compliment dels estatuts de l'associació i del Codi Civil de Catalunya (Llibre Tercer).",

      docsTitle: "4. Estatuts, Memòria d'Activitats i Comptes Anuals",
      docsLead:
        "Documentació institucional, plans estratègics i rendició de comptes accessibles per a consulta i descàrrega en format PDF.",
      docs: [
        {
          title: "Estatuts i Missió Institucional",
          desc: "Text íntegre dels estatuts fundacionals i finalitats d'interès general de l'associació.",
          href: "https://drive.google.com/file/d/1wrj49alPG7UIiulT9knSuaLTRBqw12t-/view?usp=sharing",
          btn: "Descarregar PDF",
          available: true
        },
        {
          title: "Pla d'Igualtat de Gènere (GEP)",
          desc: "Gender Equality Plan aprovat institucionalment i alineat amb les directrius de la Comissió Europea.",
          href: "https://drive.google.com/file/d/12zfrG3aZbS0YkhLLIRKLwiHcfCpm7__p/view?usp=sharing",
          btn: "Descarregar PDF",
          available: true
        },
        {
          title: "Memòria Anual d'Activitats 2026",
          desc: "Resum de projectes socials, accions formatives, radiografies territorials i indicadors d'impacte.",
          href: "",
          btn: "En preparació (tancament 2026)",
          available: false
        },
        {
          title: "Comptes Anuals i Pressupost 2026",
          desc: "Balanç econòmic, compte de resultats i pressupost anual sotmesos a l'Assemblea General.",
          href: "",
          btn: "Pendent d'aprovació en Assemblea",
          available: false
        }
      ],

      grantsTitle: "5. Subvencions, ajuts públics i convenis",
      grantsLead:
        "Relació transparent de subvencions i convenis amb administracions públiques i entitats concedents.",
      grantsCols: {
        year: "Any",
        body: "Òrgan concedent",
        project: "Projecte",
        amount: "Import",
        status: "Estat"
      },
      grantsRows: [
        {
          year: "2026",
          body: "Diputació de Tarragona",
          project: "Avaluació i Mitigació dels Riscos Psicosocials en el Teixit Laboral de la Demarcació de Tarragona",
          projectRoute: "projecte_absentisme_diputacio_2026",
          projectHref: "/projecte_absentisme_diputacio_2026/",
          amount: "[Import]",
          status: "En execució"
        }
      ],

      policiesTitle: "6. Polítiques transversals i compliment normatiu",
      equalityTitle: "Compromís d'Igualtat i Llenguatge Inclusiu",
      equalityDesc:
        "KIZUNA GLOBAL INICIATIVES SOCIALS garanteix la igualtat efectiva entre dones i homes, la no-discriminació i l'ús de llenguatge inclusiu en totes les comunicacions, seleccions de personal, formacions i projectes subvencionats, sota el marc del seu Pla d'Igualtat de Gènere (GEP).",
      equalityLink: "Consultar el Gender Equality Plan (PDF)",

      ethicsTitle: "Codi Ètic i Bústia Ètica",
      ethicsDesc:
        "L'entitat disposa d'un canal confidencial de comunicació i consultes ètiques per a persones associades, alumnat, empreses col·laboradores i ciutadania, garantint la confidencialitat i l'absència de represàlies conforme a la normativa vigent de protecció de dades (RGPD/LOPDGDD).",
      ethicsBtn: "Escriure a la Bústia Ètica",
      ethicsSubject: "Bústia Ètica · Kizuna Global Iniciatives Socials",

      separationTitle: "Nota de separació jurídica i comptable",
      separationDesc:
        "L'activitat mercantil d'organització d'esdeveniments comercials, congressos i agència de viatges accessible a /events/ és prestada de forma totalment independent per la societat mercantil KIZUNA GLOBAL EVENTS S.L. (NIF: B05598248), amb personalitat jurídica, facturació i comptabilitat separades respecte a l'associació sense ànim de lucre KIZUNA GLOBAL INICIATIVES SOCIALS (NIF: G24875486).",

      lastUpdated: "Última actualització del Portal de Transparència: Desembre 2026"
    },

    es: {
      backBtn: "Volver al inicio",
      breadcrumbHome: "Inicio",
      breadcrumbCurrent: "Portal de Transparencia",
      lawBadge: "Llei 19/2014 de transparencia de Cataluña",
      title: "Portal de Transparencia",
      lead:
        "En cumplimiento de la Ley 19/2014, de 29 de diciembre, de transparencia, acceso a la información pública y buen gobierno de Cataluña, KIZUNA GLOBAL INICIATIVES SOCIALS pone a disposición de la ciudadanía y de las administraciones públicas su información institucional, organizativa, jurídica y económica.",

      idTitle: "1. Identificación jurídica y datos registrales",
      idRows: [
        { label: "Razón social", value: "KIZUNA GLOBAL INICIATIVES SOCIALS" },
        { label: "Forma jurídica", value: "Asociación sin ánimo de lucro" },
        { label: "NIF", value: "G24875486" },
        { label: "Domicilio social", value: "Rambla Lluís Companys 14 - local B1, 43005 Tarragona (Tarragona)" },
        { label: "Registre d'Entitats Jurídiques de la Generalitat de Catalunya", value: "Núm. 79454" },
        { label: "Correo electrónico oficial", value: CONTACT_EMAIL }
      ],

      registriesTitle: "2. Registros oficiales y acreditaciones",
      registries: [
        {
          code: "Núm. 79454",
          name: "Registre d'Entitats Jurídiques de la Generalitat de Catalunya",
          desc: "Inscripción oficial como asociación sin ánimo de lucro con sede social en Tarragona."
        },
        {
          code: "Código 9900034988",
          name: "Registro Estatal de Entidades de Formación (REEF - SEPE/FUNDAE)",
          desc: "Entidad inscrita en el Registro Estatal de Entidades de Formación (REEF - SEPE/FUNDAE) con código 9900034988. Formación bonificable para empresas a través de FUNDAE."
        }
      ],

      govTitle: "3. Gobernanza y Junta Directiva",
      govSubtitle:
        "Composición actual de los órganos de gobierno de la asociación conforme a sus estatutos vigentes.",
      govColRole: "Cargo",
      govColName: "Titular",
      govColDate: "Fecha de nombramiento",
      govMembers: [
        { role: "Presidencia", name: "Lidia Adelantado Virgili", date: "[Completar]" },
        { role: "Vicepresidencia / Secretaría", name: "Francisco José Casino Cembellín (Fran Casino)", date: "[Completar]" },
        { role: "Tesorería", name: "David Domènech Vallvé", date: "[Completar]" },
        { role: "Vocalías", name: "[Completar según acta vigente]", date: "[Completar]" }
      ],
      unpaidDeclarationTitle: "Declaración expresa de gratuidad de cargos",
      unpaidDeclarationText:
        "Los cargos de la Junta Directiva de KIZUNA GLOBAL INICIATIVES SOCIALS son gratuitos y no retribuidos, de conformidad con los estatutos de la entidad y el Libro Tercero del Código Civil de Cataluña.",

      docsTitle: "4. Estatutos, Memoria y Cuentas Anuales",
      docsLead:
        "Documentación institucional, políticas aprobadas y rendición de cuentas disponibles en formato PDF.",
      docs: [
        {
          title: "Estatutos y Misión Institucional",
          desc: "Texto íntegro de los estatutos fundacionales y fines sociales de la asociación.",
          href: "https://drive.google.com/file/d/1wrj49alPG7UIiulT9knSuaLTRBqw12t-/view?usp=sharing",
          btn: "Descargar PDF",
          available: true
        },
        {
          title: "Plan de Igualdad de Género (GEP)",
          desc: "Gender Equality Plan aprobado institucionalmente y alineado con las directrices de la Comisión Europea.",
          href: "https://drive.google.com/file/d/12zfrG3aZbS0YkhLLIRKLwiHcfCpm7__p/view?usp=sharing",
          btn: "Descargar PDF",
          available: true
        },
        {
          title: "Memoria Anual de Actividades 2026",
          desc: "Resumen de proyectos sociales, acciones formativas, radiografías territoriales e indicadores de impacto.",
          href: "",
          btn: "En preparación (cierre 2026)",
          available: false
        },
        {
          title: "Cuentas Anuales y Presupuesto 2026",
          desc: "Balance económico, cuenta de resultados y presupuesto anual sometidos a la Asamblea General.",
          href: "",
          btn: "Pendiente de aprobación en Asamblea",
          available: false
        }
      ],

      grantsTitle: "5. Subvenciones y Convenios",
      grantsLead:
        "Relación pública y actualizada de subvenciones y convenios suscritos con administraciones públicas.",
      grantsCols: {
        year: "Año",
        body: "Órgano concedente",
        project: "Proyecto",
        amount: "Importe",
        status: "Estado"
      },
      grantsRows: [
        {
          year: "2026",
          body: "Diputació de Tarragona",
          project: "Avaluació i Mitigació dels Riscos Psicosocials en el Teixit Laboral de la Demarcació de Tarragona",
          projectRoute: "projecte_absentisme_diputacio_2026",
          projectHref: "/projecte_absentisme_diputacio_2026/",
          amount: "[Importe]",
          status: "En ejecución"
        }
      ],

      policiesTitle: "6. Políticas transversales y cumplimiento",
      equalityTitle: "Compromiso de Igualdad y Lenguaje Inclusivo",
      equalityDesc:
        "KIZUNA GLOBAL INICIATIVES SOCIALS garantiza la igualdad efectiva de oportunidades, la no discriminación y el uso de lenguaje inclusivo en todas sus actividades, procesos internos, acciones formativas y proyectos subvencionados, bajo su Plan de Igualdad de Género (GEP).",
      equalityLink: "Consultar Gender Equality Plan (PDF)",

      ethicsTitle: "Código Ético y Buzón Ético",
      ethicsDesc:
        "La asociación habilita un canal confidencial de consultas y comunicaciones éticas para personas socias, alumnado, entidades colaboradoras y ciudadanía, garantizando confidencialidad, ausencia de represalias y cumplimiento estricto del RGPD y la LOPDGDD.",
      ethicsBtn: "Escribir al Buzón Ético",
      ethicsSubject: "Buzón Ético · Kizuna Global Iniciatives Socials",

      separationTitle: "Nota de separación jurídica y contable",
      separationDesc:
        "Los servicios mercantiles de eventos, congresos y logística accesibles en /events/ son prestados de forma independiente por la sociedad mercantil KIZUNA GLOBAL EVENTS S.L. (NIF: B05598248), con personalidad jurídica, facturación y contabilidad totalmente separadas de la asociación sin ánimo de lucro KIZUNA GLOBAL INICIATIVES SOCIALS (NIF: G24875486).",

      lastUpdated: "Última actualización del Portal de Transparencia: Diciembre 2026"
    },

    en: {
      backBtn: "Back to Home",
      breadcrumbHome: "Home",
      breadcrumbCurrent: "Transparency Portal",
      lawBadge: "Catalan Transparency Act (Llei 19/2014)",
      title: "Transparency Portal",
      lead:
        "In compliance with Catalan Law 19/2014 on Transparency, Access to Public Information, and Good Governance, KIZUNA GLOBAL INICIATIVES SOCIALS makes its legal, organizational, governance, and financial accountability records publicly available.",

      idTitle: "1. Legal Identification & Registration Details",
      idRows: [
        { label: "Legal Name", value: "KIZUNA GLOBAL INICIATIVES SOCIALS" },
        { label: "Legal Form", value: "Non-profit association" },
        { label: "Tax ID (NIF)", value: "G24875486" },
        { label: "Registered Office", value: "Rambla Lluís Companys 14 - local B1, 43005 Tarragona (Tarragona), Spain" },
        { label: "Register of Legal Entities (Generalitat de Catalunya)", value: "No. 79454" },
        { label: "Official Contact Email", value: CONTACT_EMAIL }
      ],

      registriesTitle: "2. Official Registries & Accreditations",
      registries: [
        {
          code: "No. 79454",
          name: "Registre d'Entitats Jurídiques de la Generalitat de Catalunya",
          desc: "Official registration as a non-profit association headquartered in Tarragona, Catalonia."
        },
        {
          code: "Code 9900034988",
          name: "Spanish National Register of Training Entities (REEF - SEPE/FUNDAE)",
          desc: "Entity registered in the Spanish National Register of Training Entities (REEF - SEPE/FUNDAE) under code 9900034988 for subsidized corporate training through FUNDAE."
        }
      ],

      govTitle: "3. Governance & Board of Directors",
      govSubtitle:
        "Current composition of the association's governing body pursuant to its registered statutes.",
      govColRole: "Position",
      govColName: "Member",
      govColDate: "Appointment Date",
      govMembers: [
        { role: "President", name: "Lidia Adelantado Virgili", date: "[To be completed]" },
        { role: "Vice President / Secretary", name: "Francisco José Casino Cembellín (Fran Casino)", date: "[To be completed]" },
        { role: "Treasurer", name: "David Domènech Vallvé", date: "[To be completed]" },
        { role: "Board Members", name: "[To be completed per current minutes]", date: "[To be completed]" }
      ],
      unpaidDeclarationTitle: "Express Statement of Unpaid Governance",
      unpaidDeclarationText:
        "All positions on the Board of Directors of KIZUNA GLOBAL INICIATIVES SOCIALS are strictly voluntary and unpaid, in accordance with our statutes and Book III of the Civil Code of Catalonia.",

      docsTitle: "4. Statutes, Annual Report & Financial Statements",
      docsLead:
        "Official governance documents, institutional policies, and annual accountability records available in PDF format.",
      docs: [
        {
          title: "Statutes & Institutional Mission",
          desc: "Full text of the founding statutes and public-interest objectives of the association.",
          href: "https://drive.google.com/file/d/1wrj49alPG7UIiulT9knSuaLTRBqw12t-/view?usp=sharing",
          btn: "Download PDF",
          available: true
        },
        {
          title: "Gender Equality Plan (GEP)",
          desc: "Institutionally approved Gender Equality Plan aligned with European Commission guidelines.",
          href: "https://drive.google.com/file/d/12zfrG3aZbS0YkhLLIRKLwiHcfCpm7__p/view?usp=sharing",
          btn: "Download PDF",
          available: true
        },
        {
          title: "2026 Annual Activity Report",
          desc: "Summary of social projects, training actions, territorial radiographies, and impact metrics.",
          href: "",
          btn: "In preparation (2026 close)",
          available: false
        },
        {
          title: "2026 Annual Accounts & Budget",
          desc: "Balance sheet, income statement, and annual budget submitted to the General Assembly.",
          href: "",
          btn: "Pending General Assembly approval",
          available: false
        }
      ],

      grantsTitle: "5. Public Grants & Institutional Agreements",
      grantsLead:
        "Structured public record of grants and institutional funding agreements.",
      grantsCols: {
        year: "Year",
        body: "Granting Body",
        project: "Project",
        amount: "Amount",
        status: "Status"
      },
      grantsRows: [
        {
          year: "2026",
          body: "Diputació de Tarragona",
          project: "Avaluació i Mitigació dels Riscos Psicosocials en el Teixit Laboral de la Demarcació de Tarragona",
          projectRoute: "projecte_absentisme_diputacio_2026",
          projectHref: "/projecte_absentisme_diputacio_2026/",
          amount: "[Amount]",
          status: "In progress"
        }
      ],

      policiesTitle: "6. Cross-Cutting Policies & Ethics Compliance",
      equalityTitle: "Equality & Inclusive Language Commitment",
      equalityDesc:
        "KIZUNA GLOBAL INICIATIVES SOCIALS enforces equal opportunities, non-discrimination, and inclusive language across all communications, internal processes, training programs, and publicly funded projects under its Gender Equality Plan (GEP).",
      equalityLink: "View Gender Equality Plan (PDF)",

      ethicsTitle: "Code of Ethics & Confidential Ethics Channel",
      ethicsDesc:
        "The association maintains a confidential ethics reporting and inquiry channel for members, trainees, partners, and citizens, ensuring full confidentiality, non-retaliation, and strict GDPR / LOPDGDD compliance.",
      ethicsBtn: "Contact Ethics Channel",
      ethicsSubject: "Ethics Channel · Kizuna Global Iniciatives Socials",

      separationTitle: "Legal & Accounting Separation Notice",
      separationDesc:
        "Commercial event management, congress, and travel logistics services accessible at /events/ are operated independently by the mercantile company KIZUNA GLOBAL EVENTS S.L. (Tax ID: B05598248), with separate legal personality, invoicing, and accounting from the non-profit association KIZUNA GLOBAL INICIATIVES SOCIALS (Tax ID: G24875486).",

      lastUpdated: "Transparency Portal last updated: December 2026"
    }
  };

  const cur = content[lang] || content.es;

  return (
    <div className="min-h-screen text-slate-100 font-sans pb-16">
      {/* Top Floating Navigation Bar */}
      <header className="sticky top-4 z-50 mx-auto max-w-6xl px-4 select-none mb-6">
        <nav className="backdrop-blur-md bg-emerald-950/85 border border-white/15 rounded-2xl shadow-2xl px-4 sm:px-6 flex items-center justify-between h-16 transition-all">
          <button
            onClick={onBack}
            className="flex items-center gap-2 text-emerald-300 hover:text-white transition-colors group text-sm font-semibold cursor-pointer"
          >
            <ArrowLeft className="w-4 h-4 transition-transform group-hover:-translate-x-1" />
            <span>{cur.backBtn}</span>
          </button>

          <div className="hidden md:flex items-center gap-3">
            <a
              href="/"
              onClick={onBack}
              className="flex items-center bg-white/95 hover:bg-white px-2.5 py-1 rounded-xl shadow-sm transition"
            >
              <img src={logo} alt="Kizuna Global" className="h-7 w-auto object-contain" />
            </a>
          </div>

          {/* Language Switcher */}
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
        </nav>
      </header>

      <main className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 space-y-10">
        {/* Breadcrumb */}
        <nav aria-label="Breadcrumb" className="text-xs text-emerald-300/70 flex items-center gap-2 pt-2">
          <button onClick={onBack} className="hover:text-white transition-colors cursor-pointer">
            {cur.breadcrumbHome}
          </button>
          <span>/</span>
          <span className="text-emerald-400 font-medium">{cur.breadcrumbCurrent}</span>
        </nav>

        {/* Hero Header */}
        <motion.section
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          className="relative rounded-3xl bg-gradient-to-br from-emerald-900/60 via-emerald-950/80 to-zinc-950/90 backdrop-blur-md p-8 sm:p-12 border border-emerald-500/30 shadow-2xl overflow-hidden"
        >
          <div className="absolute -top-20 -right-20 w-80 h-80 rounded-full bg-emerald-500/10 blur-[110px] pointer-events-none" />
          <div className="relative z-10">
            <span className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-emerald-500/15 border border-emerald-400/35 text-emerald-300 text-xs font-bold uppercase tracking-wider">
              <Scale className="w-3.5 h-3.5" />
              {cur.lawBadge}
            </span>
            <h1 className="mt-4 text-3xl sm:text-5xl font-serif font-bold text-white tracking-tight">
              {cur.title}
            </h1>
            <p className="mt-4 text-base sm:text-lg text-emerald-100/90 leading-relaxed max-w-3xl">
              {cur.lead}
            </p>
          </div>
        </motion.section>

        {/* 1. Legal Identification */}
        <section className="rounded-3xl bg-white/[0.04] backdrop-blur-md border border-white/15 p-6 sm:p-8 shadow-xl space-y-6">
          <div className="flex items-center gap-3">
            <div className="p-2.5 rounded-xl bg-emerald-500/15 border border-emerald-500/30 text-emerald-400">
              <Building2 className="w-5 h-5" />
            </div>
            <h2 className="text-xl sm:text-2xl font-serif font-bold text-white">{cur.idTitle}</h2>
          </div>

          <div className="grid sm:grid-cols-2 gap-4">
            {cur.idRows.map((row, idx) => (
              <div
                key={idx}
                className="p-4 rounded-2xl bg-black/25 border border-white/10"
              >
                <div className="text-xs uppercase tracking-wider text-emerald-300/75 font-semibold">
                  {row.label}
                </div>
                <div className="mt-1 text-sm sm:text-base font-semibold text-white">
                  {row.value}
                </div>
              </div>
            ))}
          </div>
        </section>

        {/* 2. Official Registries (NO SEPE/FUNDAE logos) */}
        <section className="rounded-3xl bg-white/[0.04] backdrop-blur-md border border-white/15 p-6 sm:p-8 shadow-xl space-y-6">
          <div className="flex items-center gap-3">
            <div className="p-2.5 rounded-xl bg-emerald-500/15 border border-emerald-500/30 text-emerald-400">
              <Award className="w-5 h-5" />
            </div>
            <h2 className="text-xl sm:text-2xl font-serif font-bold text-white">{cur.registriesTitle}</h2>
          </div>

          <div className="grid md:grid-cols-2 gap-5">
            {cur.registries.map((reg, idx) => (
              <div
                key={idx}
                className="p-5 rounded-2xl bg-emerald-950/40 border border-emerald-500/30 space-y-2.5"
              >
                <span className="inline-block px-3 py-1 rounded-lg bg-emerald-500/20 border border-emerald-400/40 text-emerald-300 font-mono text-xs font-bold">
                  {reg.code}
                </span>
                <h3 className="font-bold text-base sm:text-lg text-white leading-snug">
                  {reg.name}
                </h3>
                <p className="text-sm text-emerald-100/85 leading-relaxed">{reg.desc}</p>
              </div>
            ))}
          </div>
        </section>

        {/* 3. Governance & Board */}
        <section className="rounded-3xl bg-white/[0.04] backdrop-blur-md border border-white/15 p-6 sm:p-8 shadow-xl space-y-6">
          <div className="flex items-center gap-3">
            <div className="p-2.5 rounded-xl bg-emerald-500/15 border border-emerald-500/30 text-emerald-400">
              <Users className="w-5 h-5" />
            </div>
            <div>
              <h2 className="text-xl sm:text-2xl font-serif font-bold text-white">{cur.govTitle}</h2>
              <p className="text-sm text-emerald-200/75 mt-0.5">{cur.govSubtitle}</p>
            </div>
          </div>

          <div className="overflow-x-auto rounded-2xl border border-white/10">
            <table className="w-full text-left text-sm">
              <thead className="bg-emerald-950/70 text-emerald-300 text-xs uppercase tracking-wider">
                <tr>
                  <th className="px-4 py-3.5 font-semibold">{cur.govColRole}</th>
                  <th className="px-4 py-3.5 font-semibold">{cur.govColName}</th>
                  <th className="px-4 py-3.5 font-semibold">{cur.govColDate}</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-white/10 bg-black/20">
                {cur.govMembers.map((m, idx) => (
                  <tr key={idx} className="hover:bg-white/[0.03] transition-colors">
                    <td className="px-4 py-3.5 font-semibold text-emerald-200">{m.role}</td>
                    <td className="px-4 py-3.5 text-white font-medium">{m.name}</td>
                    <td className="px-4 py-3.5 text-slate-400 font-mono text-xs">{m.date}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>

          {/* Mandatory Unpaid Board Statement */}
          <div className="p-5 rounded-2xl bg-emerald-500/10 border border-emerald-400/35 flex items-start gap-3.5">
            <CheckCircle2 className="w-5 h-5 text-emerald-400 shrink-0 mt-0.5" />
            <div>
              <h3 className="text-sm font-bold text-white">{cur.unpaidDeclarationTitle}</h3>
              <p className="mt-1 text-sm text-emerald-100/90 leading-relaxed">
                {cur.unpaidDeclarationText}
              </p>
            </div>
          </div>
        </section>

        {/* 4. Statutes, Annual Report & Accounts */}
        <section className="rounded-3xl bg-white/[0.04] backdrop-blur-md border border-white/15 p-6 sm:p-8 shadow-xl space-y-6">
          <div className="flex items-center gap-3">
            <div className="p-2.5 rounded-xl bg-emerald-500/15 border border-emerald-500/30 text-emerald-400">
              <FileText className="w-5 h-5" />
            </div>
            <div>
              <h2 className="text-xl sm:text-2xl font-serif font-bold text-white">{cur.docsTitle}</h2>
              <p className="text-sm text-emerald-200/75 mt-0.5">{cur.docsLead}</p>
            </div>
          </div>

          <div className="grid sm:grid-cols-2 gap-4">
            {cur.docs.map((doc, idx) => (
              <div
                key={idx}
                className="p-5 rounded-2xl bg-black/25 border border-white/10 flex flex-col justify-between gap-4"
              >
                <div>
                  <h3 className="font-bold text-base text-white">{doc.title}</h3>
                  <p className="mt-1.5 text-sm text-emerald-200/80 leading-relaxed">{doc.desc}</p>
                </div>
                {doc.available ? (
                  <a
                    href={doc.href}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-2 text-sm font-bold text-emerald-300 hover:text-white bg-emerald-500/15 hover:bg-emerald-500/25 border border-emerald-500/35 px-4 py-2.5 rounded-xl transition w-fit"
                  >
                    <Download className="w-4 h-4" />
                    <span>{doc.btn}</span>
                  </a>
                ) : (
                  <span className="inline-flex items-center gap-2 text-xs font-semibold text-slate-400 bg-white/5 border border-white/10 px-3.5 py-2 rounded-xl w-fit">
                    <BookOpen className="w-3.5 h-3.5" />
                    <span>{doc.btn}</span>
                  </span>
                )}
              </div>
            ))}
          </div>
        </section>

        {/* 5. Grants & Public Agreements */}
        <section className="rounded-3xl bg-white/[0.04] backdrop-blur-md border border-white/15 p-6 sm:p-8 shadow-xl space-y-6">
          <div className="flex items-center gap-3">
            <div className="p-2.5 rounded-xl bg-emerald-500/15 border border-emerald-500/30 text-emerald-400">
              <Landmark className="w-5 h-5" />
            </div>
            <div>
              <h2 className="text-xl sm:text-2xl font-serif font-bold text-white">{cur.grantsTitle}</h2>
              <p className="text-sm text-emerald-200/75 mt-0.5">{cur.grantsLead}</p>
            </div>
          </div>

          <div className="overflow-x-auto rounded-2xl border border-white/10">
            <table className="w-full text-left text-sm">
              <thead className="bg-emerald-950/70 text-emerald-300 text-xs uppercase tracking-wider">
                <tr>
                  <th className="px-4 py-3.5 font-semibold">{cur.grantsCols.year}</th>
                  <th className="px-4 py-3.5 font-semibold">{cur.grantsCols.body}</th>
                  <th className="px-4 py-3.5 font-semibold">{cur.grantsCols.project}</th>
                  <th className="px-4 py-3.5 font-semibold">{cur.grantsCols.amount}</th>
                  <th className="px-4 py-3.5 font-semibold">{cur.grantsCols.status}</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-white/10 bg-black/20">
                {cur.grantsRows.map((row, idx) => (
                  <tr key={idx} className="hover:bg-white/[0.03] transition-colors">
                    <td className="px-4 py-4 font-mono font-bold text-emerald-300">{row.year}</td>
                    <td className="px-4 py-4 font-semibold text-white whitespace-nowrap">{row.body}</td>
                    <td className="px-4 py-4 text-emerald-100">
                      <a
                        href={row.projectHref}
                        onClick={(e) => {
                          if (onNavigate && row.projectRoute) {
                            onNavigate(row.projectRoute, e);
                          }
                        }}
                        className="inline-flex items-start gap-1.5 text-emerald-300 hover:text-white underline underline-offset-4 transition-colors"
                      >
                        <span>{row.project}</span>
                        <ExternalLink className="w-3.5 h-3.5 shrink-0 mt-1" />
                      </a>
                    </td>
                    <td className="px-4 py-4 font-mono text-slate-300 whitespace-nowrap">{row.amount}</td>
                    <td className="px-4 py-4 whitespace-nowrap">
                      <span className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full bg-emerald-500/20 border border-emerald-400/40 text-emerald-300 text-xs font-bold">
                        <span className="w-1.5 h-1.5 rounded-full bg-emerald-400" />
                        {row.status}
                      </span>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </section>

        {/* 6. Cross-Cutting Policies */}
        <section className="space-y-5">
          <h2 className="text-xl sm:text-2xl font-serif font-bold text-white">{cur.policiesTitle}</h2>
          <div className="grid md:grid-cols-2 gap-6">
            <div className="rounded-3xl bg-white/[0.04] backdrop-blur-md border border-white/15 p-6 sm:p-7 flex flex-col justify-between gap-5">
              <div>
                <div className="flex items-center gap-2.5 text-emerald-400 mb-3">
                  <ShieldCheck className="w-5 h-5" />
                  <h3 className="font-bold text-lg text-white">{cur.equalityTitle}</h3>
                </div>
                <p className="text-sm text-emerald-100/85 leading-relaxed">{cur.equalityDesc}</p>
              </div>
              <a
                href="https://drive.google.com/file/d/12zfrG3aZbS0YkhLLIRKLwiHcfCpm7__p/view?usp=sharing"
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 text-sm font-semibold text-emerald-300 hover:text-white hover:underline w-fit"
              >
                <Download className="w-4 h-4" />
                <span>{cur.equalityLink}</span>
              </a>
            </div>

            <div className="rounded-3xl bg-white/[0.04] backdrop-blur-md border border-white/15 p-6 sm:p-7 flex flex-col justify-between gap-5">
              <div>
                <div className="flex items-center gap-2.5 text-emerald-400 mb-3">
                  <Scale className="w-5 h-5" />
                  <h3 className="font-bold text-lg text-white">{cur.ethicsTitle}</h3>
                </div>
                <p className="text-sm text-emerald-100/85 leading-relaxed">{cur.ethicsDesc}</p>
              </div>
              <a
                href={`mailto:${CONTACT_EMAIL}?subject=${encodeURIComponent(cur.ethicsSubject)}`}
                className="inline-flex items-center gap-2 text-sm font-bold text-emerald-950 bg-emerald-400 hover:bg-emerald-300 px-4 py-2.5 rounded-xl transition w-fit"
              >
                <Mail className="w-4 h-4" />
                <span>{cur.ethicsBtn}</span>
              </a>
            </div>
          </div>
        </section>

        {/* Legal Separation Note */}
        <section className="rounded-2xl bg-slate-900/70 border border-white/10 p-5 sm:p-6 flex items-start gap-3.5 text-sm text-slate-300">
          <Info className="w-5 h-5 text-emerald-400 shrink-0 mt-0.5" />
          <div>
            <h3 className="font-bold text-white text-sm mb-1">{cur.separationTitle}</h3>
            <p className="leading-relaxed text-slate-300/90">{cur.separationDesc}</p>
          </div>
        </section>

        {/* Footer */}
        <footer className="mt-12 pt-8 border-t border-white/10 text-center text-xs text-emerald-300/70 space-y-2">
          <p>{cur.lastUpdated}</p>
          <p>
            © {new Date().getFullYear()} KIZUNA GLOBAL INICIATIVES SOCIALS · NIF G24875486 ·{" "}
            <a
              href={`mailto:${CONTACT_EMAIL}`}
              className="underline hover:text-white transition-colors"
            >
              {CONTACT_EMAIL}
            </a>
          </p>
        </footer>
      </main>
    </div>
  );
}
