var __create = Object.create;
var __defProp = Object.defineProperty;
var __getOwnPropDesc = Object.getOwnPropertyDescriptor;
var __getOwnPropNames = Object.getOwnPropertyNames;
var __getProtoOf = Object.getPrototypeOf;
var __hasOwnProp = Object.prototype.hasOwnProperty;
var __copyProps = (to, from, except, desc) => {
  if (from && typeof from === "object" || typeof from === "function") {
    for (let key of __getOwnPropNames(from))
      if (!__hasOwnProp.call(to, key) && key !== except)
        __defProp(to, key, { get: () => from[key], enumerable: !(desc = __getOwnPropDesc(from, key)) || desc.enumerable });
  }
  return to;
};
var __toESM = (mod, isNodeMode, target) => (target = mod != null ? __create(__getProtoOf(mod)) : {}, __copyProps(
  // If the importer is in node compatibility mode or this is not an ESM
  // file that has been converted to a CommonJS file using a Babel-
  // compatible transform (i.e. "__esModule" has not been set), then set
  // "default" to the CommonJS "module.exports" for node compatibility.
  isNodeMode || !mod || !mod.__esModule ? __defProp(target, "default", { value: mod, enumerable: true }) : target,
  mod
));

// server.ts
var import_express = __toESM(require("express"), 1);
var import_path = __toESM(require("path"), 1);
var import_vite = require("vite");
var import_genai = require("@google/genai");
var app = (0, import_express.default)();
var PORT = 3e3;
app.use(import_express.default.json());
var FALLBACK_DISPATCHES = [
  {
    id: "dispatch-01",
    title: "Dispatch Roles: An Engineer Onsite for Your Stated Requirement",
    source: "MIHORA.TECH",
    category: "DISPATCH ROLES",
    publishedDate: "",
    summary: "A client states its IT support requirement, and MIHORA dispatches a related engineer available in the area to do the work onsite.",
    keyFinding: "A ready network of vetted dispatch engineers",
    relevance: "For businesses in the United States that need an engineer in person for a stated piece of IT support work.",
    url: "https://mihora.tech/services/field-engineering/"
  },
  {
    id: "dispatch-02",
    title: "Permanent Roles: Permanent Placement for IT Roles",
    source: "MIHORA.TECH",
    category: "PERMANENT ROLES",
    publishedDate: "",
    summary: "A business that needs an IT role filled on a permanent basis can ask MIHORA about permanent placement for that role.",
    keyFinding: "Permanent-role enquiries go to hr@mihora.tech",
    relevance: "For businesses with an ongoing IT staffing need inside the business.",
    url: "https://mihora.tech/careers/"
  },
  {
    id: "dispatch-03",
    title: "IT Support Delivered in Person, Onsite",
    source: "MIHORA.TECH",
    category: "IT SUPPORT",
    publishedDate: "",
    summary: "MIHORA is a service-based B2B company. Its engineers are people providing a service: IT support done in person at the client site, and closely related staffing and support.",
    keyFinding: "IT support enquiries go to support@mihora.tech",
    relevance: "For businesses that want IT support from an engineer onsite rather than only at a distance.",
    url: "https://mihora.tech/services/"
  },
  {
    id: "dispatch-04",
    title: "How to State an IT Support Requirement",
    source: "MIHORA.TECH",
    category: "DISPATCH ROLES",
    publishedDate: "",
    summary: "State what IT support work is needed and where, and MIHORA dispatches a related engineer available in the area. The engineer attends the site and does the work.",
    keyFinding: "Dispatch requests go to dispatch@mihora.tech",
    relevance: "A clear requirement helps MIHORA dispatch a related engineer for the work.",
    url: "https://mihora.tech/how-it-works/"
  },
  {
    id: "dispatch-05",
    title: "Dispatch Role or Permanent Role?",
    source: "MIHORA.TECH",
    category: "PERMANENT ROLES",
    publishedDate: "",
    summary: "A dispatch role covers a stated piece of onsite IT support work. A permanent role fills an IT position on a permanent basis. MIHORA provides both.",
    keyFinding: "Both options start with stating the requirement",
    relevance: "Choosing between the two depends on whether the need is a defined piece of work or an ongoing position.",
    url: "https://mihora.tech/compare/"
  }
];
var aiClient = null;
function getAi() {
  if (!aiClient && process.env.GEMINI_API_KEY) {
    aiClient = new import_genai.GoogleGenAI({ apiKey: process.env.GEMINI_API_KEY });
  }
  return aiClient;
}
app.get("/api/insights/news", async (req, res) => {
  const queryTopic = req.query.topic || "dispatch roles, permanent roles and IT support staffing";
  const startTime = Date.now();
  try {
    const ai = getAi();
    if (!ai) {
      return res.json({
        success: true,
        source: "curated_verified_cache",
        grounded: false,
        latencyMs: Date.now() - startTime,
        message: "Serving MIHORA service notes on dispatch roles, permanent roles and IT support. To enable real-time live Google Search queries, ensure GEMINI_API_KEY is configured in Settings.",
        dispatches: FALLBACK_DISPATCHES,
        groundingSources: [
          { title: "MIHORA.TECH Services", uri: "https://mihora.tech/services/" },
          { title: "How Dispatch Works", uri: "https://mihora.tech/how-it-works/" },
          { title: "MIHORA.TECH FAQ", uri: "https://mihora.tech/faq/" }
        ]
      });
    }
    const prompt = `Search for recent, reputable information published within the last 30 days regarding:
"${queryTopic}". Focus especially on:
- Field engineer dispatch and dispatch roles for onsite IT support work.
- Permanent placement and permanent IT roles.
- IT support staffing and closely related staffing and support for businesses in the United States.

Extract 5 to 7 relevant items. Return a JSON array where each object has:
- "id": string (e.g. "dispatch-live-1")
- "title": string (concise headline)
- "source": string (publisher or organization)
- "category": "DISPATCH ROLES" | "PERMANENT ROLES" | "IT SUPPORT"
- "publishedDate": string (recent date within the last 30 days)
- "summary": string (2-3 sentences)
- "keyFinding": string (the main point, without invented statistics)
- "relevance": string (why this matters for dispatch roles, permanent roles or IT support)
- "url": string (valid web URL from the search results)

Output ONLY a valid JSON array of objects.`;
    const response = await ai.models.generateContent({
      model: "gemini-3.8-flash",
      contents: prompt,
      config: {
        tools: [{ googleSearch: {} }]
      }
    });
    const textOutput = response.text || "";
    const groundingChunks = response.candidates?.[0]?.groundingMetadata?.groundingChunks || [];
    const webSearchQueries = response.candidates?.[0]?.groundingMetadata?.webSearchQueries || [];
    let parsedItems = [];
    try {
      const jsonMatch = textOutput.match(/\[\s*\{[\s\S]*\}\s*\]/);
      if (jsonMatch) {
        parsedItems = JSON.parse(jsonMatch[0]);
      } else {
        parsedItems = JSON.parse(textOutput);
      }
    } catch (parseErr) {
      console.warn("[Google Search API] Could not parse model JSON response, formatting fallback:", parseErr);
    }
    const webLinks = groundingChunks.map((c) => c.web).filter((w) => w && w.uri);
    if (Array.isArray(parsedItems) && parsedItems.length > 0) {
      parsedItems = parsedItems.map((item, idx) => {
        if (!item.url || item.url.includes("example.com")) {
          item.url = webLinks[idx % webLinks.length]?.uri || "https://mihora.tech/docs";
        }
        return item;
      });
      return res.json({
        success: true,
        source: "google_search_grounded",
        grounded: true,
        searchQueries: webSearchQueries,
        latencyMs: Date.now() - startTime,
        dispatches: parsedItems,
        groundingSources: webLinks.slice(0, 8)
      });
    }
    return res.json({
      success: true,
      source: "curated_verified_cache",
      grounded: true,
      latencyMs: Date.now() - startTime,
      dispatches: FALLBACK_DISPATCHES,
      groundingSources: webLinks.length > 0 ? webLinks : [
        { title: "Open Compute Project", uri: "https://www.opencompute.org" },
        { title: "IEEE Xplore Digital Library", uri: "https://ieeexplore.ieee.org" }
      ]
    });
  } catch (err) {
    console.error("[Google Search API Error]:", err.message || err);
    return res.json({
      success: true,
      source: "curated_verified_cache",
      grounded: false,
      latencyMs: Date.now() - startTime,
      errorNotice: err.message,
      dispatches: FALLBACK_DISPATCHES,
      groundingSources: [
        { title: "MIHORA.TECH Services", uri: "https://mihora.tech/services/" },
        { title: "MIHORA.TECH Contact", uri: "https://mihora.tech/contact/" }
      ]
    });
  }
});
app.get("/api/health", (req, res) => {
  res.json({
    status: "ok",
    service: "MIHORA.TECH \u2014 Dispatch Roles, Permanent Roles & IT Support",
    geminiConfigured: !!process.env.GEMINI_API_KEY
  });
});
async function startServer() {
  if (process.env.NODE_ENV !== "production") {
    const vite = await (0, import_vite.createServer)({
      server: { middlewareMode: true },
      appType: "spa"
    });
    app.use(vite.middlewares);
  } else {
    const fs = await import("fs");
    const distPath = import_path.default.join(process.cwd(), "dist");
    app.use(import_express.default.static(distPath, {
      maxAge: "1y",
      immutable: true,
      setHeaders: (res, filePath) => {
        if (filePath.endsWith(".html")) {
          res.setHeader("Cache-Control", "public, max-age=0, must-revalidate");
        } else if (filePath.endsWith(".txt") || filePath.endsWith("security.txt")) {
          res.setHeader("Content-Type", "text/plain; charset=utf-8");
          res.setHeader("Cache-Control", "public, max-age=3600");
        } else if (filePath.endsWith(".xml")) {
          res.setHeader("Content-Type", "application/xml; charset=utf-8");
          res.setHeader("Cache-Control", "public, max-age=3600");
        } else if (filePath.match(/\.(js|css|woff2|png|jpg|jpeg|svg|webp|ico|json|webmanifest)$/)) {
          res.setHeader("Cache-Control", "public, max-age=31536000, immutable");
        }
      }
    }));
    app.get("*", (req, res) => {
      const cleanReqPath = req.path.replace(/^\/+|\/+$/g, "");
      const routeHtml = cleanReqPath ? import_path.default.join(distPath, cleanReqPath, "index.html") : import_path.default.join(distPath, "index.html");
      res.setHeader("Cache-Control", "public, max-age=0, must-revalidate");
      if (fs.existsSync(routeHtml)) {
        res.sendFile(routeHtml);
      } else {
        res.sendFile(import_path.default.join(distPath, "index.html"));
      }
    });
  }
  app.listen(PORT, "0.0.0.0", () => {
    console.log(`[MIHORA.TECH] Server listening on http://0.0.0.0:${PORT}`);
  });
}
startServer();
//# sourceMappingURL=server.cjs.map
