// Sirve index.html con el Supabase simulado. Uso: node pruebas/servidor.mjs
// No modifica index.html ni toca nunca la base de datos real.
import { createServer } from "node:http";
import { readFile } from "node:fs/promises";
import { fileURLToPath } from "node:url";

const PUERTO = 4173;
const ORIGEN = `http://localhost:${PUERTO}`;
const INACTIVIDAD = 60 * 60 * 1000; // se apaga solo tras 1 h sin peticiones
const ruta = f => fileURLToPath(new URL(f, import.meta.url));
const SCRIPT_REAL = /<script[^>]*src="[^"]*supabase-js[^"]*"[^>]*><\/script>/g;

// Aunque fallara la sustitución, el navegador bloquea cualquier conexión a Supabase
const CSP = [
  "default-src 'self' 'unsafe-inline' data: blob:",
  "script-src 'self' 'unsafe-inline' blob: https://cdnjs.cloudflare.com",
  "worker-src 'self' blob: https://cdnjs.cloudflare.com",
  "connect-src 'self' data: blob: https://cdnjs.cloudflare.com",
  "style-src 'self' 'unsafe-inline' https://fonts.googleapis.com",
  "font-src 'self' data: https://fonts.gstatic.com",
  "img-src * data: blob:",
  "frame-src *"
].join("; ");

function pdfDeMuestra(){
  const paginas = ["Sample worksheet - page 1", "Sample worksheet - page 2"];
  const objs = [
    "<< /Type /Catalog /Pages 2 0 R >>",
    `<< /Type /Pages /Kids [${paginas.map((_, i) => `${4 + i * 2} 0 R`).join(" ")}] /Count ${paginas.length} >>`,
    "<< /Type /Font /Subtype /Type1 /BaseFont /Helvetica >>",
    ...paginas.flatMap((t, i) => {
      const s = `BT /F1 28 Tf 72 720 Td (${t}) Tj ET`;
      return [
        `<< /Type /Page /Parent 2 0 R /MediaBox [0 0 595 842] /Resources << /Font << /F1 3 0 R >> >> /Contents ${5 + i * 2} 0 R >>`,
        `<< /Length ${s.length} >>\nstream\n${s}\nendstream`
      ];
    })
  ];
  let pdf = "%PDF-1.4\n";
  const pos = objs.map((o, i) => { const p = pdf.length; pdf += `${i + 1} 0 obj\n${o}\nendobj\n`; return p; });
  const xref = pdf.length;
  pdf += `xref\n0 ${objs.length + 1}\n0000000000 65535 f \n${pos.map(p => String(p).padStart(10, "0") + " 00000 n \n").join("")}`;
  return pdf + `trailer\n<< /Size ${objs.length + 1} /Root 1 0 R >>\nstartxref\n${xref}\n%%EOF\n`;
}
const IMAGEN = `<svg xmlns="http://www.w3.org/2000/svg" width="800" height="500"><rect width="800" height="500" fill="#cfe5dc"/><text x="400" y="260" font-family="sans-serif" font-size="40" text-anchor="middle">Sample image</text></svg>`;

const RUTAS = {
  "/": async () => {
    const html = await readFile(ruta("../index.html"), "utf8");
    if (html.match(SCRIPT_REAL)?.length !== 1)
      throw new Error("No encuentro una única etiqueta <script> de supabase-js en index.html. Ajusta SCRIPT_REAL en pruebas/servidor.mjs.");
    return ["text/html", html.replace(SCRIPT_REAL, '<script src="/supabase-simulado.js"></script>')];
  },
  "/supabase-simulado.js": async () => ["text/javascript", await readFile(ruta("supabase-simulado.js"), "utf8")],
  "/muestra.pdf": async () => ["application/pdf", pdfDeMuestra()],
  "/muestra.svg": async () => ["image/svg+xml", IMAGEN],
  "/estado": async () => ["text/plain", "clases-monica-pruebas"]
};

let reloj;
const latido = () => { clearTimeout(reloj); reloj = setTimeout(() => process.exit(0), INACTIVIDAD); };

const servidor = createServer(async (req, res) => {
  latido();
  const { pathname } = new URL(req.url, ORIGEN);
  if (pathname === "/favicon.ico") { res.writeHead(204).end(); return; }
  const fn = RUTAS[pathname === "/index.html" ? "/" : pathname];
  try {
    if (!fn) { res.writeHead(404).end("No existe"); return; }
    const [tipo, cuerpo] = await fn();
    res.writeHead(200, { "Content-Type": `${tipo}; charset=utf-8`, "Cache-Control": "no-store", "Content-Security-Policy": CSP }).end(cuerpo);
  } catch (e) {
    console.error(e.message);
    res.writeHead(500, { "Content-Type": "text/plain; charset=utf-8" }).end(e.message);
  }
});
servidor.on("error", async e => {
  if (e.code !== "EADDRINUSE") throw e;
  const quien = await fetch(`${ORIGEN}/estado`).then(r => r.text()).catch(() => "");
  if (quien === "clases-monica-pruebas") { console.log(`Ya estaba en marcha: ${ORIGEN}`); process.exit(0); }
  console.error(`El puerto ${PUERTO} lo usa otro programa.`); process.exit(1);
});
servidor.listen(PUERTO, "localhost", () => { latido(); console.log(`Listo: ${ORIGEN}`); });
