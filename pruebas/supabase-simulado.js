/* Sustituto de supabase-js para pruebas: misma API que usa index.html, datos inventados.
   Los datos se guardan en localStorage. Parámetros de la URL:
     ?reset                       vuelve a los datos iniciales en cada carga
     ?ahora=2026-11-30T15:20      fija la fecha y hora de la página (hora local)
     ?retardo=1500                milisegundos que tarda cada petición
     ?fallo=clases,storage        hace fallar esas tablas, "storage", "functions" o "rpc"
   El esquema y los permisos se han deducido de index.html: no demuestran cómo es el RLS real. */
(() => {
  const params = new URLSearchParams(location.search);
  const CLAVE = "simulado-db", SESION = "simulado-sesion";
  const PASSWORD = "test";

  if (params.get("ahora")) {
    const Real = Date, salto = new Real(params.get("ahora")).getTime() - Real.now();
    if (Number.isNaN(salto)) throw new Error("Valor de ?ahora no válido");
    window.Date = class extends Real {
      constructor(...a) { a.length ? super(...a) : super(Real.now() + salto); }
      static now() { return Real.now() + salto; }
    };
  }

  const dia = n => { const d = new Date(); d.setDate(d.getDate() + n); return `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, "0")}-${String(d.getDate()).padStart(2, "0")}`; };
  const LECCION = {
    warmup: { festivity: null, idiom: { phrase: "a piece of cake", meaning: "Something **very easy** to do.", example: "The exam was a piece of cake." } },
    verbs: [
      { base: "go", past: "went", pp: "gone", ipa: ["ɡəʊ", "went", "ɡɒn"] },
      { base: "be", past: "was / were", pp: "been", ipa: ["biː", "wɒz / wɜː", "biːn"] },
      { base: "see", past: "saw", pp: "seen", ipa: ["siː", "sɔː", "siːn"] }
    ],
    theory: [{ name: "Past Simple", form: ["Subject", "verb-ed"], uses: [{ use: "A **finished** action in the past.", example: "I visited London last year." }], negative: "I **didn't** go.", question: "**Did** you go?", markers: ["yesterday", "ago"] }],
    quiz: [
      { q: "Yesterday I ___ to school.", options: ["go", "went", "gone"], answer: 1, explanation: "**Went** is the past simple of go." },
      { q: "She ___ a film last night.", options: ["saw", "seen", "sees"], answer: 0, explanation: "**Saw** is the past simple of see." }
    ],
    gaps: [
      { text: "We ___ late yesterday.", hint: "be", answers: ["were"] },
      { text: "He ___ to the party.", hint: "not / go", answers: ["didn't go", "did not go"] }
    ],
    speaking: ["What did you do last weekend?", "Where did you go last summer?", "What was the last film you saw?"]
  };

  function datosIniciales() {
    let rid = 0;
    const r = (clase_id, seccion, tipo, nombre, extra = {}) => ({ id: ++rid, clase_id, seccion, tipo, nombre, orden: rid, url: null, storage_path: null, contenido: null, ...extra });
    const c = (id, alumno_id, fecha, hora, titulo, tema) => ({ id, alumno_id, fecha, hora, titulo, tema });
    return {
      perfiles: [
        { id: "u-admin", usuario: "profe", nombre: "Profe Test", rol: "admin", nivel: null, color: null, tema: "default" },
        { id: "u-ana", usuario: "ana", nombre: "Ana Test", rol: "alumno", nivel: "B2", color: "#2563eb", tema: "default" },
        { id: "u-leo", usuario: "leo", nombre: "Leo Test", rol: "alumno", nivel: "A1", color: "#e11d48", tema: "kids" },
        { id: "u-eva", usuario: "eva", nombre: "Eva Sinclases", rol: "alumno", nivel: null, color: "#059669", tema: "default" }
      ],
      clases: [
        c(1, "u-ana", dia(-7), "17:00:00", "Past simple", "Grammar"),
        c(2, "u-ana", dia(0), "17:00:00", "Past simple review", "Grammar"),
        c(3, "u-leo", dia(0), "18:00:00", "Animals & colours", null),
        c(4, "u-ana", dia(7), "17:00:00", "A very long class title to check that the layout copes with it on a small screen", "Vocabulary"),
        c(5, "u-leo", dia(2), null, "Class", null)
      ],
      recursos: [
        r(1, "Homework", "pdf", "Old worksheet", { storage_path: "1/1700000000000-worksheet.pdf" }),
        r(2, "Warm-up", "leccion", "Past simple lesson", { contenido: LECCION }),
        r(2, "Grammar", "pdf", "Past simple worksheet", { storage_path: "2/1700000000001-worksheet.pdf" }),
        r(2, "Practice", "imagen", "Picture description", { storage_path: "2/1700000000002-picture.png" }),
        r(2, "Practice", "genially", "Genially game", { url: "/muestra.svg" }),
        r(2, "Homework", "enlace", "Extra practice", { url: "https://example.com/" }),
        r(2, "Homework", "pdf", "Resource without file"),
        r(3, "Warm-up", "leccion", "Kids lesson", { contenido: LECCION })
      ],
      pautas: [
        { clase_id: 2, texto: "Past simple + speaking", estado: "generada", error: null },
        { clase_id: 5, texto: "Animals", estado: "error", error: "Simulated failure" }
      ],
      horarios: [
        { id: 1, alumno_id: "u-ana", dia_semana: 1, hora: "17:00:00", activo: true },
        { id: 2, alumno_id: "u-leo", dia_semana: 3, hora: "18:00:00", activo: false }
      ],
      festivos: [{ fecha: `${new Date().getFullYear()}-12-25`, nombre: "Christmas Day" }],
      verbos_irregulares: [
        ["be", "was / were", "been", "ser, estar", "biː", "wɒz / wɜː", "biːn"],
        ["go", "went", "gone", "ir", "ɡəʊ", "went", "ɡɒn"],
        ["read", "read", "read", "leer", "riːd", "red", "red"],
        ["see", "saw", "seen", "ver", "siː", "sɔː", "siːn"]
      ].map(([base, pasado, participio, es, ipa_base, ipa_pasado, ipa_participio], i) => ({ id: i + 1, orden: i + 1, base, pasado, participio, es, ipa_base, ipa_pasado, ipa_participio }))
    };
  }

  if (params.has("reset")) { localStorage.removeItem(CLAVE); localStorage.removeItem(SESION); }
  const db = JSON.parse(localStorage.getItem(CLAVE)) || datosIniciales();
  const guardar = () => localStorage.setItem(CLAVE, JSON.stringify(db));
  guardar();

  const fallos = (params.get("fallo") || "").split(",").filter(Boolean);
  const espera = () => new Promise(ok => setTimeout(ok, Number(params.get("retardo")) || 0));
  const error = (message, code) => ({ data: null, error: { message, code } });
  const copia = v => structuredClone(v);
  async function peticion(nombre, fn) {
    await espera();
    if (fallos.includes(nombre)) return error(`Simulated error in ${nombre}`, "SIMULADO");
    return fn();
  }

  const usuario = () => db.perfiles.find(p => p.id === localStorage.getItem(SESION));
  const admin = () => usuario()?.rol === "admin";
  function visible(tabla, f) {
    if (!usuario()) return false;
    if (admin()) return true;
    const id = usuario().id;
    if (tabla === "perfiles") return f.id === id;
    if (tabla === "clases" || tabla === "horarios") return f.alumno_id === id;
    if (tabla === "recursos") return db.clases.some(c => c.id === f.clase_id && c.alumno_id === id);
    return tabla !== "pautas";
  }
  const PK = { pautas: "clase_id", festivos: "fecha" };
  const UNICAS = { clases: ["alumno_id", "fecha"], festivos: ["fecha"] };
  const duplicada = (tabla, fila) => UNICAS[tabla] && db[tabla].some(o => o !== fila && UNICAS[tabla].every(k => o[k] === fila[k]));

  class Consulta {
    constructor(tabla) { Object.assign(this, { tabla, op: "select", cols: "*", filtros: [], orden: [], max: Infinity, modo: "varias", devuelve: false }); }
    select(cols = "*") { this.cols = cols; this.devuelve = true; return this; }
    insert(v) { this.op = "insert"; this.valor = v; return this; }
    upsert(v) { this.op = "upsert"; this.valor = v; return this; }
    update(v) { this.op = "update"; this.valor = v; return this; }
    delete() { this.op = "delete"; return this; }
    eq(k, v) { this.filtros.push(f => f[k] === v); return this; }
    gte(k, v) { this.filtros.push(f => f[k] >= v); return this; }
    lte(k, v) { this.filtros.push(f => f[k] <= v); return this; }
    in(k, vs) { this.filtros.push(f => vs.includes(f[k])); return this; }
    order(k) { this.orden.push(k); return this; }
    limit(n) { this.max = n; return this; }
    single() { this.modo = "una"; return this; }
    maybeSingle() { this.modo = "quizas"; return this; }
    then(ok, ko) { return peticion(this.tabla, () => this.ejecutar()).then(ok, ko); }

    ejecutar() {
      const t = this.tabla;
      if (!db[t]) return error(`relation "${t}" does not exist`, "42P01");
      const coinciden = () => db[t].filter(f => visible(t, f) && this.filtros.every(fn => fn(f)));
      let filas;
      if (this.op === "select") {
        filas = coinciden();
        for (const k of [...this.orden].reverse())
          filas.sort((a, b) => a[k] === b[k] ? 0 : a[k] == null ? 1 : b[k] == null ? -1 : a[k] < b[k] ? -1 : 1);
        filas = filas.slice(0, this.max);
      } else {
        if (!admin()) {
          if (this.op === "insert" || this.op === "upsert") return error("new row violates row-level security policy", "42501");
          return { data: this.devuelve ? [] : null, error: null };
        }
        const pk = PK[t] || "id";
        if (this.op === "insert" || this.op === "upsert") {
          filas = [];
          for (const v of copia([this.valor].flat())) {
            const previa = this.op === "upsert" && db[t].find(f => f[pk] === v[pk]);
            if (previa) { Object.assign(previa, v); filas.push(previa); continue; }
            if (duplicada(t, v)) return error("duplicate key value violates unique constraint", "23505");
            if (pk === "id") v.id ??= Math.max(0, ...db[t].map(f => f.id)) + 1;
            if (t === "horarios") { v.hora ??= null; v.activo ??= true; }
            db[t].push(v); filas.push(v);
          }
        } else if (this.op === "update") {
          filas = coinciden();
          for (const f of filas) {
            const antes = { ...f };
            Object.assign(f, copia(this.valor));
            if (duplicada(t, f)) { Object.assign(f, antes); return error("duplicate key value violates unique constraint", "23505"); }
          }
        } else {
          filas = coinciden();
          db[t] = db[t].filter(f => !filas.includes(f));
          if (t === "clases") for (const hija of ["recursos", "pautas"])
            db[hija] = db[hija].filter(h => !filas.some(f => f.id === h.clase_id));
        }
        guardar();
        if (!this.devuelve) return { data: null, error: null };
      }
      let data = copia(filas);
      if (t === "clases") data.forEach(c => {
        if (this.cols.includes("recursos(")) c.recursos = copia(db.recursos.filter(r => r.clase_id === c.id && visible("recursos", r)));
        if (this.cols.includes("pautas(")) c.pautas = copia(db.pautas.find(p => p.clase_id === c.id && visible("pautas", p)) || null);
      });
      if (this.modo !== "varias") {
        if (data.length > 1 || (this.modo === "una" && !data.length)) return error("JSON object requested, multiple (or no) rows returned", "PGRST116");
        data = data[0] || null;
      }
      return { data, error: null };
    }
  }

  const subidos = {}; // los archivos subidos duran hasta recargar la página
  const cubo = {
    upload: (path, file) => peticion("storage", () => { subidos[path] = URL.createObjectURL(file); return { data: { path }, error: null }; }),
    remove: paths => peticion("storage", () => { paths.forEach(p => delete subidos[p]); return { data: paths, error: null }; }),
    createSignedUrl: path => peticion("storage", () => ({ data: { signedUrl: subidos[path] || new URL(path.endsWith(".pdf") ? "/muestra.pdf" : "/muestra.svg", location.origin).href }, error: null }))
  };

  function regenerar() {
    let n = 0;
    for (let i = 1; i <= 60; i++) {
      const fecha = dia(i), dow = new Date(fecha + "T00:00").getDay() || 7;
      if (db.festivos.some(f => f.fecha === fecha)) continue;
      for (const h of db.horarios.filter(h => h.activo && h.dia_semana === dow)) {
        const clase = { id: Math.max(0, ...db.clases.map(c => c.id)) + 1, alumno_id: h.alumno_id, fecha, hora: h.hora, titulo: "Class", tema: null };
        if (!duplicada("clases", clase)) { db.clases.push(clase); n++; }
      }
    }
    guardar();
    return n;
  }

  window.supabase = { createClient: () => ({
    from: tabla => new Consulta(tabla),
    storage: { from: () => cubo },
    rpc: nombre => peticion("rpc", () => nombre !== "regenerar_clases" ? error(`function ${nombre} does not exist`) : !admin() ? error("permission denied", "42501") : { data: regenerar(), error: null }),
    functions: { invoke: (nombre, { body }) => peticion("functions", () => {
      if (nombre !== "generar-clase" || !admin()) return error("Edge Function returned a non-2xx status code");
      const pauta = db.pautas.find(p => p.clase_id === body.clase_id);
      if (pauta) { pauta.estado = "generada"; pauta.error = null; }
      db.recursos = db.recursos.filter(r => !(r.clase_id === body.clase_id && r.tipo === "leccion"));
      db.recursos.push({ id: Math.max(0, ...db.recursos.map(r => r.id)) + 1, clase_id: body.clase_id, seccion: "Warm-up", tipo: "leccion", nombre: "Generated lesson", orden: 0, url: null, storage_path: null, contenido: LECCION });
      guardar();
      return { data: { ok: true }, error: null };
    }) },
    auth: {
      signInWithPassword: ({ email, password }) => peticion("auth", () => {
        const p = db.perfiles.find(p => `${p.usuario}@clases.app` === email);
        if (!p || password !== PASSWORD) return error("Invalid login credentials");
        localStorage.setItem(SESION, p.id);
        return { data: { user: { id: p.id } }, error: null };
      }),
      getUser: async () => ({ data: { user: usuario() ? { id: usuario().id } : null }, error: null }),
      getSession: async () => ({ data: { session: usuario() ? { user: { id: usuario().id } } : null }, error: null }),
      signOut: async () => { localStorage.removeItem(SESION); return { error: null }; }
    }
  }) };
})();
