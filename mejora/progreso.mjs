// Muestra el avance del ciclo de mejora. Solo lee.
// Uso: node mejora/progreso.mjs         se refresca cada 5 s (Ctrl+C para salir)
//      node mejora/progreso.mjs --una   lo muestra una vez
import { readdirSync, readFileSync, statSync } from "node:fs";
import { execFileSync } from "node:child_process";
import { fileURLToPath } from "node:url";

const RAIZ = fileURLToPath(new URL("..", import.meta.url));
const DIA = 24 * 60 * 60 * 1000;
const color = (n, s) => `\x1b[${n}m${s}\x1b[0m`;
const listar = (dir, re) => readdirSync(`${RAIZ}/mejora/${dir}`).filter(f => re.test(f)).map(f => `${RAIZ}/mejora/${dir}/${f}`);
const campo = (txt, k) => txt.match(new RegExp(`^${k}: *(.+)$`, "m"))?.[1].trim().replace(/^'(.*)'$/, "$1").replace(/''/g, "'");
const fichas = dir => listar(dir, /^[FP]-\d+.*\.md$/).map(f => { const t = readFileSync(f, "utf8"); return { id: campo(t, "id"), titulo: campo(t, "titulo"), estado: campo(t, "estado") }; });
const reciente = (dir, re) => listar(dir, re).some(f => Date.now() - statSync(f).mtimeMs < DIA);

function barra(nombre, hechos, total){
  const p = total ? hechos / total : 0, n = Math.floor(p * 30);
  return `  ${nombre.padEnd(14)}${color(p === 1 ? 32 : 36, "█".repeat(n))}${color(90, "░".repeat(30 - n))} ${String(Math.floor(p * 100)).padStart(3)} %  ${hechos} de ${total}`;
}
const paso = (nombre, hecho, si = "hecho") => `  ${nombre.padEnd(14)}${hecho ? color(32, "✓ " + si) : color(90, "pendiente")}`;

function pintar(){
  const F = fichas("fallos"), P = fichas("propuestas");
  const en = (...e) => F.filter(f => e.includes(f.estado)).length;
  const bloqueados = en("bloqueado");
  const git = execFileSync("git", ["log", "-5", "--format=%ct|%s"], { cwd: RAIZ, encoding: "utf8" }).trim().split("\n").map(l => l.split(/\|(.*)/s));
  const archivos = [`${RAIZ}/index.html`, ...["fallos", "propuestas", "informes", "diseno", "capturas"].flatMap(d => listar(d, /./))];
  const ultima = Math.max(git[0][0] * 1000, ...archivos.map(f => statSync(f).mtimeMs));
  const min = Math.max(0, Math.floor((Date.now() - ultima) / 60000));
  const pendientes = F.filter(f => f.estado === "abierto");
  return [
    color(1, "  Ciclo de mejora") + color(90, `   ${new Date().toLocaleTimeString("es-ES")}`), "",
    barra("Corrección", en("corregido", "verificado"), F.length - bloqueados),
    barra("Verificación", en("verificado"), F.length - bloqueados),
    paso("Propuestas", P.length > 0, `${P.length} escritas`),
    paso("Informe", reciente("informes", /^\d{4}-\d\d-\d\d(-\d+)?\.md$/)),
    paso("Diseño", reciente("diseno", /\.md$/), "auditoría lista"), "",
    `  Última actividad: ${min ? `hace ${min} min` : "ahora mismo"}${min >= 20 ? color(33, "  (puede estar parado)") : ""}`,
    ...(bloqueados ? [color(33, `  ${bloqueados} bloqueados, fuera de las barras`)] : []),
    ...(pendientes.length ? ["", color(1, "  Por corregir"), ...pendientes.slice(0, 8).map(f => `  ${f.id}  ${f.titulo.slice(0, 70)}`)] : []),
    "", color(1, "  Últimos commits"),
    ...git.map(([t, m]) => `  ${color(90, new Date(t * 1000).toLocaleTimeString("es-ES", { hour: "2-digit", minute: "2-digit" }))}  ${m.slice(0, 75)}`)
  ].join("\n");
}

const una = process.argv.includes("--una");
function ciclo(){
  let s;
  try { s = pintar(); } catch (e) { s = `  No se pudo leer ahora: ${e.message}`; } // Drive o un agente pueden tener un archivo ocupado
  console.log(una ? s : `\x1b[2J\x1b[H${s}\n\n${color(90, "  Ctrl+C para salir")}`);
}
ciclo();
if (!una) setInterval(ciclo, 5000);
