import { defineConfig } from "vite";
import react from "@vitejs/plugin-react";
import fs from "fs";
import path from "path";
import { fileURLToPath } from "url";

const __dirname = path.dirname(fileURLToPath(import.meta.url));

const SITE_URL = "https://kizunaglobal.org";

function buildRouteHtml(baseHtml, routeConfig) {
  let html = baseHtml;

  // Replace <title>
  html = html.replace(/<title>[\s\S]*?<\/title>/, `<title>${routeConfig.title}</title>`);

  // Replace meta description
  html = html.replace(
    /<meta\s+name="description"[\s\S]*?\/>/,
    `<meta\n      name="description"\n      content="${routeConfig.description}"\n    />`
  );

  // Replace canonical link
  if (routeConfig.canonical) {
    html = html.replace(
      /<link\s+rel="canonical"\s+href="[^"]*"\s*\/>/,
      `<link rel="canonical" href="${routeConfig.canonical}" />`
    );
  } else {
    html = html.replace(/\s*<link\s+rel="canonical"\s+href="[^"]*"\s*\/>/, "");
  }

  // Replace robots tag if specified
  if (routeConfig.robots) {
    html = html.replace(
      /<meta\s+name="robots"[\s\S]*?\/>/,
      `<meta name="robots" content="${routeConfig.robots}" />`
    );
  }

  // Replace OpenGraph tags
  if (routeConfig.canonical) {
    html = html.replace(
      /<meta\s+property="og:url"\s+content="[^"]*"\s*\/>/,
      `<meta property="og:url" content="${routeConfig.canonical}" />`
    );
    html = html.replace(
      /<meta\s+name="twitter:url"\s+content="[^"]*"\s*\/>/,
      `<meta name="twitter:url" content="${routeConfig.canonical}" />`
    );
  }
  html = html.replace(
    /<meta\s+property="og:title"\s+content="[^"]*"\s*\/>/,
    `<meta property="og:title" content="${routeConfig.title}" />`
  );
  html = html.replace(
    /<meta\s+property="og:description"[\s\S]*?\/>/,
    `<meta\n      property="og:description"\n      content="${routeConfig.description}"\n    />`
  );
  html = html.replace(
    /<meta\s+name="twitter:title"\s+content="[^"]*"\s*\/>/,
    `<meta name="twitter:title" content="${routeConfig.title}" />`
  );
  html = html.replace(
    /<meta\s+name="twitter:description"[\s\S]*?\/>/,
    `<meta\n      name="twitter:description"\n      content="${routeConfig.description}"\n    />`
  );

  if (routeConfig.ogImage) {
    html = html.replace(
      /<meta\s+property="og:image"\s+content="[^"]*"\s*\/>/,
      `<meta property="og:image" content="${routeConfig.ogImage.url}" />`
    );
    html = html.replace(
      /<meta\s+property="og:image:secure_url"\s+content="[^"]*"\s*\/>/,
      `<meta property="og:image:secure_url" content="${routeConfig.ogImage.url}" />`
    );
    html = html.replace(
      /<meta\s+property="og:image:type"\s+content="[^"]*"\s*\/>/,
      `<meta property="og:image:type" content="${routeConfig.ogImage.type}" />`
    );
    html = html.replace(
      /<meta\s+property="og:image:width"\s+content="[^"]*"\s*\/>/,
      `<meta property="og:image:width" content="${routeConfig.ogImage.width}" />`
    );
    html = html.replace(
      /<meta\s+property="og:image:height"\s+content="[^"]*"\s*\/>/,
      `<meta property="og:image:height" content="${routeConfig.ogImage.height}" />`
    );
    html = html.replace(
      /<meta\s+property="og:image:alt"\s+content="[^"]*"\s*\/>/,
      `<meta property="og:image:alt" content="${routeConfig.ogImage.alt}" />`
    );
    html = html.replace(
      /<meta\s+name="twitter:image"\s+content="[^"]*"\s*\/>/,
      `<meta name="twitter:image" content="${routeConfig.ogImage.url}" />`
    );
    html = html.replace(
      /<meta\s+name="twitter:image:alt"\s+content="[^"]*"\s*\/>/,
      `<meta name="twitter:image:alt" content="${routeConfig.ogImage.alt}" />`
    );
  }

  if (routeConfig.jsonLd) {
    html = html.replace(
      /<script\s+type="application\/ld\+json">[\s\S]*?<\/script>/,
      `<script type="application/ld+json">\n${JSON.stringify(routeConfig.jsonLd, null, 2)}\n    </script>`
    );
  }

  return html;
}

function spaFallbackPlugin() {
  return {
    name: "spa-fallback-plugin",
    closeBundle() {
      const distDir = path.resolve(__dirname, "dist");
      const indexPath = path.join(distDir, "index.html");
      if (!fs.existsSync(indexPath)) return;

      const baseHtml = fs.readFileSync(indexPath, "utf8");

      // 404 fallback for GitHub Pages (noindex, no conflicting canonical)
      const notFoundHtml = buildRouteHtml(baseHtml, {
        title: "Kizuna Global",
        description:
          "Kizuna Global Iniciatives Socials — asociación sin ánimo de lucro en Tarragona.",
        canonical: null,
        robots: "noindex, follow"
      });
      fs.writeFileSync(path.join(distDir, "404.html"), notFoundHtml, "utf8");

      // Subpage 1: /projecte_absentisme_diputacio_2026/
      const absentismeUrl = `${SITE_URL}/projecte_absentisme_diputacio_2026/`;
      const absentismeTitle =
        "Radiografía Prevención Absentismo 2026 | Kizuna Global & Diputació de Tarragona";
      const absentismeDesc =
        "Radiografía territorial sobre salud psicosocial, presentismo y bajas laborales en el Camp de Tarragona y Cataluña, impulsada por Kizuna Global Iniciatives Socials con el apoyo de la Diputació de Tarragona.";
      const absentismeDir = path.join(distDir, "projecte_absentisme_diputacio_2026");
      fs.mkdirSync(absentismeDir, { recursive: true });
      fs.writeFileSync(
        path.join(absentismeDir, "index.html"),
        buildRouteHtml(baseHtml, {
          title: absentismeTitle,
          description: absentismeDesc,
          canonical: absentismeUrl,
          jsonLd: {
            "@context": "https://schema.org",
            "@graph": [
              {
                "@type": "WebPage",
                "@id": `${absentismeUrl}#webpage`,
                url: absentismeUrl,
                name: absentismeTitle,
                description: absentismeDesc,
                inLanguage: ["ca", "es", "en"],
                isPartOf: { "@id": `${SITE_URL}/#website` },
                about: { "@id": `${SITE_URL}/#organization` },
                publisher: { "@id": `${SITE_URL}/#organization` },
                funder: {
                  "@type": "GovernmentOrganization",
                  name: "Diputació de Tarragona"
                },
                dateModified: "2026-12-10"
              },
              {
                "@type": "BreadcrumbList",
                "@id": `${absentismeUrl}#breadcrumb`,
                itemListElement: [
                  {
                    "@type": "ListItem",
                    position: 1,
                    name: "Kizuna Global",
                    item: `${SITE_URL}/`
                  },
                  {
                    "@type": "ListItem",
                    position: 2,
                    name: "Radiografía Prevención Absentismo 2026",
                    item: absentismeUrl
                  }
                ]
              }
            ]
          }
        }),
        "utf8"
      );

      // Subpage 2: /events/
      const eventsUrl = `${SITE_URL}/events/`;
      const eventsTitle =
        "Kizuna Global Events | Experiencias, Espacios, Congresos y Agencia de Viajes";
      const eventsDesc =
        "Organización integral de eventos, logística de congresos, agencia de viajes y catálogo de 59 experiencias, alojamientos y espacios para empresas y grupos en Costa Daurada, Penedès y Terres de l'Ebre.";
      const eventsDir = path.join(distDir, "events");
      fs.mkdirSync(eventsDir, { recursive: true });
      fs.writeFileSync(
        path.join(eventsDir, "index.html"),
        buildRouteHtml(baseHtml, {
          title: eventsTitle,
          description: eventsDesc,
          canonical: eventsUrl,
          ogImage: {
            url: `${SITE_URL}/images/kizuna-events-logo.jpg`,
            type: "image/jpeg",
            width: 900,
            height: 900,
            alt: "Logotipo de Kizuna Global Events"
          },
          jsonLd: {
            "@context": "https://schema.org",
            "@graph": [
              {
                "@type": "WebPage",
                "@id": `${eventsUrl}#webpage`,
                url: eventsUrl,
                name: eventsTitle,
                description: eventsDesc,
                inLanguage: ["es", "ca", "en"],
                isPartOf: { "@id": `${SITE_URL}/#website` },
                about: { "@id": `${SITE_URL}/#organization` },
                publisher: { "@id": `${SITE_URL}/#organization` },
                primaryImageOfPage: {
                  "@type": "ImageObject",
                  url: `${SITE_URL}/images/kizuna-events-logo.jpg`,
                  width: 900,
                  height: 900
                },
                dateModified: "2026-12-10"
              },
              {
                "@type": "BreadcrumbList",
                "@id": `${eventsUrl}#breadcrumb`,
                itemListElement: [
                  {
                    "@type": "ListItem",
                    position: 1,
                    name: "Kizuna Global",
                    item: `${SITE_URL}/`
                  },
                  {
                    "@type": "ListItem",
                    position: 2,
                    name: "Kizuna Global Events",
                    item: eventsUrl
                  }
                ]
              }
            ]
          }
        }),
        "utf8"
      );
    }
  };
}

export default defineConfig({
  plugins: [react(), spaFallbackPlugin()],
  base: "/"
});
