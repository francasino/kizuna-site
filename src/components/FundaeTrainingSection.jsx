import React, { useState } from "react";
import { motion } from "framer-motion";
import {
  ShieldCheck,
  Cpu,
  Scale,
  HeartPulse,
  Clock,
  Monitor,
  CheckCircle2,
  BookOpen,
  Mail,
  ChevronDown,
  ChevronUp,
  Award
} from "lucide-react";

export default function FundaeTrainingSection({ lang = "es", contactEmail = "info@kizunaglobal.org" }) {
  const [expandedId, setExpandedId] = useState(null);

  const content = {
    es: {
      eyebrow: "Formación Bonificable · REEF 9900034988",
      title: "Formación Corporativa Bonificable (FUNDAE)",
      officialStatement:
        "Entidad inscrita en el Registro Estatal de Entidades de Formación (REEF - SEPE/FUNDAE) con código 9900034988. Formación bonificable para empresas a través de FUNDAE.",
      subtitle:
        "Programas formativos de alta especialización diseñados para reforzar la ciberseguridad, el uso ético de la inteligencia artificial, el cumplimiento normativo y el bienestar laboral en empresas y organizaciones.",
      labels: {
        objectives: "Objetivos",
        duration: "Duración",
        modality: "Modalidad",
        syllabus: "Temario",
        showSyllabus: "Ver temario completo",
        hideSyllabus: "Ocultar temario",
        cta: "Solicitar programa y presupuesto bonificable"
      },
      courses: [
        {
          id: "cyber",
          icon: ShieldCheck,
          accent: "emerald",
          title: "Ciberseguridad y Ciberresiliencia Corporativa",
          duration: "20 horas (adaptable por perfil)",
          modality: "Presencial / Aula Virtual / Teleformación",
          objectives:
            "Capacitar a equipos técnicos y personal no técnico para identificar amenazas digitales, prevenir incidentes de phishing o ransomware y aplicar protocolos de respuesta temprana.",
          syllabus: [
            "Módulo 1: Panorama actual de ciberamenazas en pymes y organizaciones.",
            "Módulo 2: Ingeniería social, phishing avanzado y protección de identidades.",
            "Módulo 3: Higiene digital, gestión segura de contraseñas y teletrabajo.",
            "Módulo 4: Plan de continuidad de negocio y protocolos de respuesta ante incidentes."
          ]
        },
        {
          id: "ai-ethics",
          icon: Cpu,
          accent: "teal",
          title: "Inteligencia Artificial Ética y Uso Responsable",
          duration: "16 horas (adaptable por perfil)",
          modality: "Presencial / Aula Virtual / Teleformación",
          objectives:
            "Dotar a empresas y profesionales de criterios técnicos y éticos para integrar herramientas de IA generativa con seguridad, control de sesgos y confidencialidad de datos.",
          syllabus: [
            "Módulo 1: Fundamentos de la IA generativa aplicada a procesos empresariales.",
            "Módulo 2: Riesgos de fuga de información, propiedad intelectual y gobernanza de datos.",
            "Módulo 3: Detección de sesgos, transparencia algorítmica y supervisión humana.",
            "Módulo 4: Diseño de políticas internas de uso responsable de la IA."
          ]
        },
        {
          id: "compliance",
          icon: Scale,
          accent: "cyan",
          title: "Cumplimiento Normativo: RGPD, LOPDGDD y EU AI Act",
          duration: "24 horas (adaptable por perfil)",
          modality: "Presencial / Aula Virtual / Teleformación",
          objectives:
            "Facilitar el cumplimiento práctico del marco europeo y español de protección de datos y del Reglamento Europeo de Inteligencia Artificial (EU AI Act) en organizaciones públicas y privadas.",
          syllabus: [
            "Módulo 1: Principios del RGPD y la LOPDGDD aplicados al día a día organizativo.",
            "Módulo 2: Registro de actividades de tratamiento, derechos ARSOPOL y brechas de seguridad.",
            "Módulo 3: Niveles de riesgo y obligaciones del Reglamento Europeo de IA (EU AI Act).",
            "Módulo 4: Auditoría interna, documentación de diligencia debida y cultura de compliance."
          ]
        },
        {
          id: "wellbeing",
          icon: HeartPulse,
          accent: "emerald",
          title: "Bienestar Laboral, Desconexión Digital y Prevención del Absentismo",
          duration: "16 horas (adaptable por perfil)",
          modality: "Presencial / Aula Virtual / Teleformación",
          objectives:
            "Ofrecer herramientas prácticas para la gestión del estrés digital, la detección temprana de riesgos psicosociales y el diseño de protocolos de reincorporación saludable.",
          syllabus: [
            "Módulo 1: Riesgos psicosociales, presentismo y factores desencadenantes del desgaste laboral.",
            "Módulo 2: Hiperconectividad y diseño de protocolos efectivos de desconexión digital.",
            "Módulo 3: Liderazgo saludable y comunicación preventiva para mandos intermedios.",
            "Módulo 4: Planes de acogida, adaptación y seguimiento tras incapacidad temporal."
          ]
        }
      ]
    },

    ca: {
      eyebrow: "Formació Bonificable · REEF 9900034988",
      title: "Formació Corporativa Bonificable (FUNDAE)",
      officialStatement:
        "Entitat inscrita al Registre Estatal d'Entitats de Formació (REEF - SEPE/FUNDAE) amb codi 9900034988. Formació bonificable per a empreses a través de FUNDAE.",
      subtitle:
        "Programes formatius d'alta especialització dissenyats per reforçar la ciberseguretat, l'ús ètic de la intel·ligència artificial, el compliment normatiu i el benestar laboral en empreses i organitzacions.",
      labels: {
        objectives: "Objectius",
        duration: "Durada",
        modality: "Modalitat",
        syllabus: "Temari",
        showSyllabus: "Veure temari complet",
        hideSyllabus: "Ocultar temari",
        cta: "Sol·licitar programa i pressupost bonificable"
      },
      courses: [
        {
          id: "cyber",
          icon: ShieldCheck,
          accent: "emerald",
          title: "Ciberseguretat i Ciberresiliència Corporativa",
          duration: "20 hores (adaptable per perfil)",
          modality: "Presencial / Aula Virtual / Teleformació",
          objectives:
            "Capacitar equips tècnics i personal no tècnic per identificar amenaces digitals, prevenir incidents de phishing o ransomware i aplicar protocols de resposta primerenca.",
          syllabus: [
            "Mòdul 1: Panorama actual de ciberamenaces en pimes i organitzacions.",
            "Mòdul 2: Enginyeria social, phishing avançat i protecció d'identitats.",
            "Mòdul 3: Higiene digital, gestió segura de contrasenyes i teletreball.",
            "Mòdul 4: Pla de continuïtat de negoci i protocols de resposta davant incidents."
          ]
        },
        {
          id: "ai-ethics",
          icon: Cpu,
          accent: "teal",
          title: "Intel·ligència Artificial Ètica i Ús Responsable",
          duration: "16 hores (adaptable per perfil)",
          modality: "Presencial / Aula Virtual / Teleformació",
          objectives:
            "Dotar empreses i professionals de criteris tècnics i ètics per integrar eines d'IA generativa amb seguretat, control de biaixos i confidencialitat de dades.",
          syllabus: [
            "Mòdul 1: Fonaments de la IA generativa aplicada a processos empresarials.",
            "Mòdul 2: Riscos de fuga d'informació, propietat intel·lectual i governança de dades.",
            "Mòdul 3: Detecció de biaixos, transparència algorísmica i supervisió humana.",
            "Mòdul 4: Disseny de polítiques internes d'ús responsable de la IA."
          ]
        },
        {
          id: "compliance",
          icon: Scale,
          accent: "cyan",
          title: "Compliment Normatiu: RGPD, LOPDGDD i EU AI Act",
          duration: "24 hores (adaptable per perfil)",
          modality: "Presencial / Aula Virtual / Teleformació",
          objectives:
            "Facilitar el compliment pràctic del marc europeu i estatal de protecció de dades i del Reglament Europeu d'Intel·ligència Artificial (EU AI Act) en organitzacions públiques i privades.",
          syllabus: [
            "Mòdul 1: Principis del RGPD i la LOPDGDD aplicats al dia a dia organitzatiu.",
            "Mòdul 2: Registre d'activitats de tractament, drets ARSOPOL i bretxes de seguretat.",
            "Mòdul 3: Nivells de risc i obligacions del Reglament Europeu d'IA (EU AI Act).",
            "Mòdul 4: Auditoria interna, documentació de diligència deguda i cultura de compliance."
          ]
        },
        {
          id: "wellbeing",
          icon: HeartPulse,
          accent: "emerald",
          title: "Benestar Laboral, Desconnexió Digital i Prevenció de l'Absentisme",
          duration: "16 hores (adaptable per perfil)",
          modality: "Presencial / Aula Virtual / Teleformació",
          objectives:
            "Oferir eines pràctiques per a la gestió de l'estrès digital, la detecció primerenca de riscos psicosocials i el disseny de protocols de reincorporació saludable.",
          syllabus: [
            "Mòdul 1: Riscos psicosocials, presentisme i factors desencadenants del desgast laboral.",
            "Mòdul 2: Hiperconnectivitat i disseny de protocols efectius de desconnexió digital.",
            "Mòdul 3: Lideratge saludable i comunicació preventiva per a comandaments intermedis.",
            "Mòdul 4: Plans d'acollida, adaptació i seguiment després d'incapacitat temporal."
          ]
        }
      ]
    },

    en: {
      eyebrow: "Subsidized Corporate Training · REEF 9900034988",
      title: "FUNDAE Subsidized Corporate Training",
      officialStatement:
        "Entity registered in the Spanish National Register of Training Entities (REEF - SEPE/FUNDAE) under code 9900034988. Subsidized corporate training for companies through FUNDAE.",
      subtitle:
        "Specialized corporate training programs designed to strengthen cybersecurity, ethical AI adoption, regulatory compliance, and workplace well-being across organizations.",
      labels: {
        objectives: "Objectives",
        duration: "Duration",
        modality: "Modality",
        syllabus: "Syllabus",
        showSyllabus: "View full syllabus",
        hideSyllabus: "Hide syllabus",
        cta: "Request subsidized training proposal"
      },
      courses: [
        {
          id: "cyber",
          icon: ShieldCheck,
          accent: "emerald",
          title: "Corporate Cybersecurity & Cyber-Resilience",
          duration: "20 hours (adaptable by profile)",
          modality: "In-person / Virtual Classroom / E-learning",
          objectives:
            "Equip technical and non-technical teams to recognize digital threats, prevent phishing and ransomware attacks, and execute early incident response protocols.",
          syllabus: [
            "Module 1: Current cyber-threat landscape for SMEs and institutions.",
            "Module 2: Social engineering, advanced phishing, and identity protection.",
            "Module 3: Digital hygiene, credential security, and safe remote work.",
            "Module 4: Business continuity planning and incident response protocols."
          ]
        },
        {
          id: "ai-ethics",
          icon: Cpu,
          accent: "teal",
          title: "Ethical Artificial Intelligence & Responsible Use",
          duration: "16 hours (adaptable by profile)",
          modality: "In-person / Virtual Classroom / E-learning",
          objectives:
            "Provide companies and professionals with technical and ethical frameworks to adopt generative AI safely while managing bias and data confidentiality.",
          syllabus: [
            "Module 1: Foundations of generative AI applied to business workflows.",
            "Module 2: Data leakage risks, intellectual property, and data governance.",
            "Module 3: Bias detection, algorithmic transparency, and human oversight.",
            "Module 4: Drafting internal policies for responsible AI adoption."
          ]
        },
        {
          id: "compliance",
          icon: Scale,
          accent: "cyan",
          title: "Regulatory Compliance: GDPR, LOPDGDD & EU AI Act",
          duration: "24 hours (adaptable by profile)",
          modality: "In-person / Virtual Classroom / E-learning",
          objectives:
            "Support practical compliance with European and Spanish data protection laws and the EU Artificial Intelligence Act across public and private entities.",
          syllabus: [
            "Module 1: GDPR and LOPDGDD principles applied to daily organizational operations.",
            "Module 2: Records of processing activities, data subject rights, and breach management.",
            "Module 3: Risk tiers and compliance duties under the EU AI Act.",
            "Module 4: Internal audits, due diligence documentation, and compliance culture."
          ]
        },
        {
          id: "wellbeing",
          icon: HeartPulse,
          accent: "emerald",
          title: "Workplace Well-being, Digital Disconnection & Absenteeism Prevention",
          duration: "16 hours (adaptable by profile)",
          modality: "In-person / Virtual Classroom / E-learning",
          objectives:
            "Deliver practical tools for digital stress management, early detection of psychosocial risks, and healthy return-to-work protocols.",
          syllabus: [
            "Module 1: Psychosocial risks, presenteeism, and root triggers of workplace burnout.",
            "Module 2: Hyper-connectivity and effective digital disconnection protocols.",
            "Module 3: Healthy leadership and preventive communication for middle managers.",
            "Module 4: Onboarding, workload adaptation, and post-leave follow-up plans."
          ]
        }
      ]
    }
  };

  const cur = content[lang] || content.es;

  return (
    <section
      id="formacion"
      aria-labelledby="formacion-title"
      className="scroll-mt-24 py-16 sm:py-24 bg-white/[0.03] backdrop-blur-md border-b border-white/10"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-80px" }}
          transition={{ duration: 0.7 }}
        >
          <p className="text-xs uppercase tracking-widest text-emerald-400 font-bold">
            {cur.eyebrow}
          </p>
          <h2
            id="formacion-title"
            className="mt-2 text-3xl sm:text-4xl font-serif font-bold text-white tracking-tight"
          >
            {cur.title}
          </h2>
          <p className="mt-3 text-base text-emerald-100/85 max-w-3xl leading-relaxed">
            {cur.subtitle}
          </p>

          {/* Official REEF Registration Notice (strictly text-only, NO SEPE/FUNDAE logos) */}
          <div className="mt-6 rounded-2xl bg-emerald-950/70 border border-emerald-400/40 p-5 sm:p-6 flex items-start gap-3.5 shadow-lg">
            <Award className="w-6 h-6 text-emerald-400 shrink-0 mt-0.5" />
            <p className="text-sm sm:text-base font-medium text-white leading-relaxed">
              {cur.officialStatement}
            </p>
          </div>
        </motion.div>

        {/* Standardized Course Cards */}
        <div className="mt-10 grid md:grid-cols-2 gap-6">
          {cur.courses.map((course, idx) => {
            const Icon = course.icon;
            const isExpanded = expandedId === course.id;

            return (
              <motion.article
                key={course.id}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: idx * 0.08 }}
                className="rounded-3xl bg-white/[0.04] backdrop-blur-md border border-white/15 hover:border-emerald-400/50 p-6 sm:p-7 shadow-xl flex flex-col justify-between gap-5 transition-all duration-300"
              >
                <div className="space-y-4">
                  <div className="flex items-start gap-3.5">
                    <div className="p-3 rounded-2xl bg-emerald-500/15 border border-emerald-500/30 text-emerald-400 shrink-0">
                      <Icon className="w-6 h-6" />
                    </div>
                    <h3 className="text-lg sm:text-xl font-serif font-bold text-white leading-snug">
                      {course.title}
                    </h3>
                  </div>

                  {/* Metadata pills: Duration & Modality */}
                  <div className="grid sm:grid-cols-2 gap-2.5 text-xs">
                    <div className="flex items-center gap-2 px-3 py-2 rounded-xl bg-black/30 border border-white/10 text-emerald-100">
                      <Clock className="w-4 h-4 text-emerald-400 shrink-0" />
                      <div>
                        <span className="text-emerald-300/70 block text-[10px] uppercase tracking-wider">
                          {cur.labels.duration}
                        </span>
                        <span className="font-semibold">{course.duration}</span>
                      </div>
                    </div>
                    <div className="flex items-center gap-2 px-3 py-2 rounded-xl bg-black/30 border border-white/10 text-emerald-100">
                      <Monitor className="w-4 h-4 text-emerald-400 shrink-0" />
                      <div>
                        <span className="text-emerald-300/70 block text-[10px] uppercase tracking-wider">
                          {cur.labels.modality}
                        </span>
                        <span className="font-semibold">{course.modality}</span>
                      </div>
                    </div>
                  </div>

                  {/* Objectives */}
                  <div className="pt-1">
                    <h4 className="text-xs uppercase tracking-wider font-bold text-emerald-300 mb-1">
                      {cur.labels.objectives}
                    </h4>
                    <p className="text-sm text-emerald-100/85 leading-relaxed">
                      {course.objectives}
                    </p>
                  </div>

                  {/* Syllabus */}
                  <div className="pt-2 border-t border-white/10">
                    <button
                      type="button"
                      onClick={() => setExpandedId(isExpanded ? null : course.id)}
                      className="w-full flex items-center justify-between text-xs uppercase tracking-wider font-bold text-emerald-300 hover:text-white transition-colors cursor-pointer py-1"
                    >
                      <span className="inline-flex items-center gap-1.5">
                        <BookOpen className="w-3.5 h-3.5" />
                        {cur.labels.syllabus} ({course.syllabus.length})
                      </span>
                      <span className="inline-flex items-center gap-1 font-semibold normal-case text-[11px] text-emerald-200/80">
                        {isExpanded ? cur.labels.hideSyllabus : cur.labels.showSyllabus}
                        {isExpanded ? <ChevronUp className="w-4 h-4" /> : <ChevronDown className="w-4 h-4" />}
                      </span>
                    </button>

                    <ul
                      className={`mt-2.5 space-y-2 text-xs sm:text-sm text-emerald-100/85 ${
                        isExpanded ? "block" : "line-clamp-2"
                      }`}
                    >
                      {(isExpanded ? course.syllabus : course.syllabus.slice(0, 2)).map((mod, mIdx) => (
                        <li key={mIdx} className="flex items-start gap-2">
                          <CheckCircle2 className="w-3.5 h-3.5 text-emerald-400 shrink-0 mt-1" />
                          <span>{mod}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                </div>

                <div className="pt-3 border-t border-white/10">
                  <a
                    href={`mailto:${contactEmail}?subject=${encodeURIComponent(
                      `Formación Bonificable FUNDAE (REEF 9900034988) · ${course.title}`
                    )}`}
                    className="inline-flex items-center gap-2 rounded-xl bg-emerald-500 hover:bg-emerald-600 px-4 py-2.5 text-xs sm:text-sm font-bold text-white shadow-md shadow-emerald-900/40 transition-all hover:-translate-y-0.5"
                  >
                    <Mail className="w-4 h-4" />
                    <span>{cur.labels.cta}</span>
                  </a>
                </div>
              </motion.article>
            );
          })}
        </div>
      </div>
    </section>
  );
}
