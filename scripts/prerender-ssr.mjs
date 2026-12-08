import { mkdir, readFile, rm, writeFile } from "node:fs/promises";
import path from "node:path";
import { pathToFileURL } from "node:url";
import { prerenderRoutes } from "../prerender.routes.js";

if (!process.env.NODE_ENV) {
  process.env.NODE_ENV = "production";
}

const DIST_DIR = path.resolve(process.cwd(), "dist");
const SERVER_DIR = path.join(DIST_DIR, "server");
const TEMPLATE_PATH = path.join(DIST_DIR, "index.html");
const MANIFEST_DIR = path.join(DIST_DIR, ".vite");

// The lazy-loaded page module behind each route (see src/AppRoutes.jsx). Home is part of the
// main bundle, so it needs nothing extra.
const routeModules = {
  "/about": "src/pages/About/index.jsx",
  "/furniture": "src/pages/Furniture/index.jsx",
  "/interiors": "src/pages/Interiors/index.jsx",
  "/academy": "src/pages/Academy/index.jsx",
  "/contact": "src/pages/Contact/index.jsx",
  "/404": "src/pages/NotFound.jsx",
};

const routeMeta = {
  "/": {
    title: "Best Furniture & Interior Design in Benin City | Ceetech Crafts Academy & Services",
    description:
      "Crafted to Inspire - We don't just design interiors, we craft experiences. #1 Furniture maker in Benin City. Custom furniture, interior design & academy. Serving all Benin City areas.",
    canonical: "https://ceetechcrafts.com",
  },
  "/about": {
    title: "About Ceetech Crafts | Furniture & Interior Company in Benin City",
    description:
      "Learn about Ceetech Crafts, a Benin City furniture manufacturer and interior design company delivering custom furniture, installations, and professional training.",
    canonical: "https://ceetechcrafts.com/about",
  },
  "/furniture": {
    title: "Furniture Maker in Benin City | Custom & Ready-Made Furniture | Ceetech Crafts",
    description:
      "Looking for furniture in Benin? Ceetech Crafts is a trusted furniture maker and furniture company in Benin City, offering custom manufacturing and ready-made showroom furniture.",
    canonical: "https://ceetechcrafts.com/furniture",
  },
  "/interiors": {
    title: "Interior Designer in Benin City | Interiors & Finishing | Ceetech Crafts",
    description:
      "Interior design and finishing services in Benin City — POP work, painting, tiling, window treatments, and complete interior projects for homes and businesses.",
    canonical: "https://ceetechcrafts.com/interiors",
  },
  "/academy": {
    title: "Furniture Academy in Benin City | Professional Furniture Training | Ceetech Crafts",
    description:
      "Join Ceetech Crafts Furniture Academy in Benin City for practical furniture making training. Learn from master craftsmen through beginner and advanced programs.",
    canonical: "https://ceetechcrafts.com/academy",
  },
  "/contact": {
    title: "Contact Ceetech Crafts | Furniture & Interior Services in Benin City",
    description:
      "Contact Ceetech Crafts for custom furniture, interior design, installation, and training inquiries in Benin City, Edo State. Call, WhatsApp, or visit our showroom.",
    canonical: "https://ceetechcrafts.com/contact",
  },
  "/404": {
    title: "Page Not Found | Ceetech Crafts",
    description:
      "The page you are looking for could not be found. Explore Ceetech Crafts furniture and interior design services in Benin City.",
    canonical: "https://ceetechcrafts.com/404",
  },
};

const upsertTag = (html, matcher, tagMarkup) => {
  if (matcher.test(html)) {
    return html.replace(matcher, tagMarkup);
  }

  return html.replace("</head>", `${tagMarkup}\n  </head>`);
};

const applyRouteMeta = (html, route) => {
  const meta = routeMeta[route];
  if (!meta) {
    return html;
  }

  let next = html;

  next = upsertTag(next, /<title>[^<]*<\/title>/i, `<title>${meta.title}</title>`);
  next = upsertTag(
    next,
    /<meta[^>]*name=["']description["'][^>]*>/i,
    `<meta name="description" content="${meta.description}" />`,
  );
  next = upsertTag(
    next,
    /<link[^>]*rel=["']canonical["'][^>]*>/i,
    `<link rel="canonical" href="${meta.canonical}" />`,
  );

  next = upsertTag(
    next,
    /<meta[^>]*property=["']og:title["'][^>]*>/i,
    `<meta property="og:title" content="${meta.title}" />`,
  );
  next = upsertTag(
    next,
    /<meta[^>]*property=["']og:description["'][^>]*>/i,
    `<meta property="og:description" content="${meta.description}" />`,
  );
  next = upsertTag(
    next,
    /<meta[^>]*property=["']og:url["'][^>]*>/i,
    `<meta property="og:url" content="${meta.canonical}" />`,
  );

  next = upsertTag(
    next,
    /<meta[^>]*property=["']twitter:title["'][^>]*>/i,
    `<meta property="twitter:title" content="${meta.title}" />`,
  );
  next = upsertTag(
    next,
    /<meta[^>]*property=["']twitter:description["'][^>]*>/i,
    `<meta property="twitter:description" content="${meta.description}" />`,
  );
  next = upsertTag(
    next,
    /<meta[^>]*property=["']twitter:url["'][^>]*>/i,
    `<meta property="twitter:url" content="${meta.canonical}" />`,
  );

  return next;
};

// Preload the route's page code (and anything it imports) so it downloads alongside the main
// script, instead of only once the main script has run and asked for it.
const addPagePreloads = (html, route, manifest) => {
  const moduleKey = routeModules[route];
  if (!moduleKey) {
    return html;
  }

  if (!manifest[moduleKey]) {
    throw new Error(`No build manifest entry for ${moduleKey} (route ${route}). Update routeModules.`);
  }

  const files = new Set();
  const styles = new Set();
  const visit = (key) => {
    const entry = manifest[key];
    if (!entry || files.has(entry.file)) return;
    files.add(entry.file);
    (entry.css ?? []).forEach((file) => styles.add(file));
    (entry.imports ?? []).forEach(visit);
  };
  visit(moduleKey);

  const tags = [
    ...[...styles].filter((file) => !html.includes(`/${file}"`)).map((file) => `<link rel="stylesheet" crossorigin href="/${file}">`),
    ...[...files].filter((file) => !html.includes(`/${file}"`)).map((file) => `<link rel="modulepreload" crossorigin href="/${file}">`),
  ];

  return tags.length ? html.replace("</head>", `  ${tags.join("\n  ")}\n  </head>`) : html;
};

const routeToPath = (route) => {
  if (route === "/") {
    return path.join(DIST_DIR, "index.html");
  }

  return path.join(DIST_DIR, route.replace(/^\//, ""), "index.html");
};

const loadServerEntry = async () => {
  const candidates = [
    path.join(SERVER_DIR, "entry-server.js"),
    path.join(SERVER_DIR, "entry-server.mjs"),
  ];

  for (const candidate of candidates) {
    try {
      await readFile(candidate, "utf8");
      const moduleUrl = `${pathToFileURL(candidate).href}?v=${Date.now()}`;
      return await import(moduleUrl);
    } catch {
      // Try the next candidate.
    }
  }

  throw new Error("Could not find built SSR entry. Expected dist/server/entry-server.js or .mjs");
};

const renderAllRoutes = async () => {
  const template = await readFile(TEMPLATE_PATH, "utf8");
  const manifest = JSON.parse(await readFile(path.join(MANIFEST_DIR, "manifest.json"), "utf8"));
  const serverEntry = await loadServerEntry();

  if (typeof serverEntry.render !== "function") {
    throw new Error("SSR entry does not export a render(url) function");
  }

  for (const route of prerenderRoutes) {
    const { appHtml } = await serverEntry.render(route);

    if (!appHtml || typeof appHtml !== "string") {
      throw new Error(`SSR render returned invalid HTML for route ${route}`);
    }

    let html = template.replace('<div id="root"></div>', `<div id="root">${appHtml}</div>`);

    if (html === template) {
      html = template.replace(/<div id="root">\s*<\/div>/i, `<div id="root">${appHtml}</div>`);
    }

    html = applyRouteMeta(html, route);
    html = addPagePreloads(html, route, manifest);

    const outPath = routeToPath(route);
    await mkdir(path.dirname(outPath), { recursive: true });
    await writeFile(outPath, html, "utf8");
  }

  await rm(SERVER_DIR, { recursive: true, force: true });
  // The manifest is only needed here; don't deploy it.
  await rm(MANIFEST_DIR, { recursive: true, force: true });

  console.log(`SSR prerender completed for routes: ${prerenderRoutes.join(", ")}`);
};

await renderAllRoutes();
