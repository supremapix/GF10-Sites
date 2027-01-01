import { createServer } from "vite";
import React from "react";
import { renderToStaticMarkup } from "react-dom/server";
import { mkdir, cp, writeFile } from "node:fs/promises";
import { resolve } from "node:path";
const vite = await createServer({
  server: { middlewareMode: true },
  appType: "custom",
});
try {
  const { default: App, pages } = await vite.ssrLoadModule("/App.tsx");
  const { SITE_URL } = await vite.ssrLoadModule("/data/site.ts");
  const { cwbOfficial, cwbOg } = await vite.ssrLoadModule("/components/CwbPartner.tsx");
  const { startingGuides } = await vite.ssrLoadModule("/data/starting-guides.ts");
  const escape = (s) =>
    s
      .replaceAll("&", "&amp;")
      .replaceAll('"', "&quot;")
      .replaceAll("<", "&lt;");
  await mkdir("dist", { recursive: true });
  await cp("public", "dist", { recursive: true });
  for (const page of pages) {
    const url = SITE_URL + page.path;
    const isCwb = page.kind === "cwb";
    const ogImage = isCwb ? cwbOg : SITE_URL + "/og/gf10.jpg";
    const ogAlt = isCwb ? "CWB Comunicação Visual — perfil divulgado pela GF10" : "GF10 — criação de sites em Curitiba e no Brasil. WhatsApp para conversar sobre seu projeto.";
    const graph = [
      {
        "@type": "Organization",
        "@id": SITE_URL + "/#organization",
        name: "GF10 / Suprema Sites Express",
        url: SITE_URL + "/",
        logo: SITE_URL + "/web-app-manifest-512x512.png",
      },
      {
        "@type": "WebSite",
        "@id": SITE_URL + "/#website",
        name: "GF10",
        url: SITE_URL + "/",
        inLanguage: "pt-BR",
        publisher: { "@id": SITE_URL + "/#organization" },
      },
    ];
    if (page.kind !== "404")
      graph.push({
        "@type": "WebPage",
        "@id": url + "#webpage",
        url,
        name: page.title,
        description: page.description,
        inLanguage: "pt-BR",
        isPartOf: { "@id": SITE_URL + "/#website" },
        ...(isCwb ? {about: {"@id": cwbOfficial + "/#empresa"}} : {}),
      });
    if (isCwb) graph.push({
      "@type": "LocalBusiness", "@id": cwbOfficial + "/#empresa",
      name: "CWB Comunicação Visual", url: cwbOfficial + "/",
      telephone: "+55 41 99530-4757", email: "contato@cwbcomunicacaovisual.com.br",
      address: {"@type": "PostalAddress", streetAddress: "Rua Augusto Heyn, 135, Tatuquara",
        addressLocality: "Curitiba", addressRegion: "PR", postalCode: "81470-265", addressCountry: "BR"},
    });
    const guide = page.kind === "guide" ? startingGuides.find((g) => g.slug === page.key) : null;
    if (guide)
      graph.push({
        "@type": "FAQPage",
        "@id": url + "#faq",
        mainEntity: [{
          "@type": "Question",
          name: guide.question,
          acceptedAnswer: { "@type": "Answer", text: guide.answer },
        }],
      });
    if (guide)
      graph.push({
        "@type": "Article",
        "@id": url + "#article",
        headline: page.title.replace(/ \| GF10$/, ""),
        description: page.description,
        mainEntityOfPage: { "@id": url + "#webpage" },
        author: { "@id": SITE_URL + "/#organization" },
        publisher: { "@id": SITE_URL + "/#organization" },
        inLanguage: "pt-BR",
        image: SITE_URL + "/og/gf10.jpg",
        dateModified: "2026-12-30",
      });
    const html = `<!doctype html><html lang="pt-BR"><head><meta charset="UTF-8"><meta name="viewport" content="width=device-width,initial-scale=1"><meta name="format-detection" content="telephone=no"><title>${escape(page.title)}</title><meta name="description" content="${escape(page.description)}"><meta name="robots" content="${page.kind === "404" || page.noindex ? "noindex,follow" : "index,follow,max-image-preview:large"}"><link rel="canonical" href="${url}"><meta property="og:type" content="website"><meta property="og:locale" content="pt_BR"><meta property="og:site_name" content="GF10 / Suprema Sites Express"><meta property="og:title" content="${escape(page.title)}"><meta property="og:description" content="${escape(page.description)}"><meta property="og:url" content="${url}"><meta property="og:image" content="${ogImage}"><meta property="og:image:width" content="1200"><meta property="og:image:height" content="630"><meta property="og:image:alt" content="${escape(ogAlt)}"><meta name="twitter:card" content="summary_large_image"><meta name="twitter:title" content="${escape(page.title)}"><meta name="twitter:description" content="${escape(page.description)}"><meta name="twitter:image" content="${ogImage}"><meta name="theme-color" content="#020617"><link rel="icon" href="/favicon.ico" sizes="16x16 32x32 48x48"><link rel="icon" href="/favicon.svg" type="image/svg+xml"><link rel="icon" href="/favicon-96x96.png" type="image/png" sizes="96x96"><link rel="apple-touch-icon" href="/apple-touch-icon.png" sizes="180x180"><meta name="apple-mobile-web-app-title" content="GF10 Sites"><link rel="manifest" href="/site.webmanifest"><link rel="stylesheet" href="/style.css"><script type="application/ld+json">${JSON.stringify({ "@context": "https://schema.org", "@graph": graph }).replaceAll("<", "\\u003c")}</script></head><body>${renderToStaticMarkup(React.createElement(App, { page }))}<script src="/share.js" defer></script></body></html>`;
    const target =
      page.path === "/" ? "dist/index.html" : `dist${page.path}.html`;
    await mkdir(resolve(target, ".."), { recursive: true });
    await writeFile(target, html);
  }
  const indexed = pages.filter((p) => p.kind !== "404" && !p.noindex);
  await writeFile(
    "dist/sitemap.xml",
    `<?xml version="1.0" encoding="UTF-8"?><urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">${indexed.map((p) => `<url><loc>${SITE_URL + p.path}</loc>${{"/guias/agencia-digital-em-curitiba":"2026-12-11","/guias/criacao-de-sites-em-sao-jose-dos-pinhais":"2026-12-11","/guias/site-para-clinicas-em-curitiba":"2026-12-14","/guias/criacao-de-sites-em-colombo":"2026-12-14","/guias/site-para-advogados-em-curitiba":"2026-12-16","/guias/criacao-de-sites-em-pinhais":"2026-12-16","/guias/site-para-oficinas-mecanicas-em-curitiba":"2026-12-18","/guias/criacao-de-sites-em-araucaria":"2026-12-18","/guias/site-para-restaurantes-em-curitiba":"2026-12-21","/guias/criacao-de-sites-em-fazenda-rio-grande":"2026-12-21","/guias/site-para-pet-shops-em-curitiba":"2026-12-23","/guias/criacao-de-sites-em-campo-largo":"2026-12-23","/guias/site-para-saloes-de-beleza-em-curitiba":"2026-12-25","/guias/criacao-de-sites-em-almirante-tamandare":"2026-12-25","/guias/site-para-lojas-em-curitiba":"2026-12-28","/guias/criacao-de-sites-em-piraquara":"2026-12-28","/guias/site-para-academias-em-curitiba":"2026-12-30","/guias/criacao-de-sites-em-quatro-barras":"2026-12-30","/guias/site-para-imobiliarias-em-curitiba":"2027-01-01","/guias/criacao-de-sites-em-campina-grande-do-sul":"2027-01-01","/guias":"2027-01-01","/":"2027-01-01"}[p.path] ? `<lastmod>${{"/guias/agencia-digital-em-curitiba":"2026-12-11","/guias/criacao-de-sites-em-sao-jose-dos-pinhais":"2026-12-11","/guias/site-para-clinicas-em-curitiba":"2026-12-14","/guias/criacao-de-sites-em-colombo":"2026-12-14","/guias/site-para-advogados-em-curitiba":"2026-12-16","/guias/criacao-de-sites-em-pinhais":"2026-12-16","/guias/site-para-oficinas-mecanicas-em-curitiba":"2026-12-18","/guias/criacao-de-sites-em-araucaria":"2026-12-18","/guias/site-para-restaurantes-em-curitiba":"2026-12-21","/guias/criacao-de-sites-em-fazenda-rio-grande":"2026-12-21","/guias/site-para-pet-shops-em-curitiba":"2026-12-23","/guias/criacao-de-sites-em-campo-largo":"2026-12-23","/guias/site-para-saloes-de-beleza-em-curitiba":"2026-12-25","/guias/criacao-de-sites-em-almirante-tamandare":"2026-12-25","/guias/site-para-lojas-em-curitiba":"2026-12-28","/guias/criacao-de-sites-em-piraquara":"2026-12-28","/guias/site-para-academias-em-curitiba":"2026-12-30","/guias/criacao-de-sites-em-quatro-barras":"2026-12-30","/guias/site-para-imobiliarias-em-curitiba":"2027-01-01","/guias/criacao-de-sites-em-campina-grande-do-sul":"2027-01-01","/guias":"2027-01-01","/":"2027-01-01"}[p.path]}</lastmod>` : ""}</url>`).join("")}</urlset>`,
  );
  await writeFile(
    "dist/robots.txt",
    `User-agent: *\nAllow: /\nSitemap: ${SITE_URL}/sitemap.xml\n`,
  );
  await writeFile(
    "dist/llms.txt",
    `# GF10 / Suprema Sites Express\n\nCriação de sites com foco em Curitiba e atendimento remoto no Brasil. Não há garantia de rankings ou citações.\n\n## Conteúdo\n${indexed.map((p) => `- [${p.title}](${SITE_URL + p.path}): ${p.description}`).join("\n")}\n`,
  );
  await writeFile(
    "dist/routes.json",
    JSON.stringify(
      pages.map(({ path, kind, noindex }) => ({
        path,
        kind,
        noindex: !!noindex,
      })),
      null,
      2,
    ),
  );
  console.log(
    `SSG: ${indexed.length} páginas indexáveis + ${pages.filter((p) => p.noindex).length} fichas noindex + 404; HTML completo; compartilhamento progressivo em JavaScript.`,
  );
} finally {
  await vite.close();
}
