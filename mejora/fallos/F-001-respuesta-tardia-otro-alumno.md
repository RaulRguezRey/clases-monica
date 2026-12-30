---
id: F-001
titulo: 'Una respuesta lenta que llega tarde sustituye las clases en pantalla, incluso por las de otro alumno'
estado: verificado
gravedad: alta
fecha: 2026-12-30
---

## Pasos
1. `http://localhost:4173/?reset&ahora=2026-11-30T17:20`, usuario `profe`, 1280x800, con el script de Pistas.
2. En la consola: `let n = 0; __hook = (op, t) => t === "clases" && n++ === 0 ? { delay: 1500 } : {}`.
3. Pulsa el mes siguiente y, enseguida, `Log out`.
4. Entra como `eva` (no tiene clases) y espera 2 segundos.
5. Variante con un solo usuario: entra como `ana`, retrasa 800 ms la primera petición de `clases` y 50 ms la segunda, y pulsa mes anterior y mes siguiente seguidos.

## Qué pasa
Eva ve primero "No class on this day" y, al llegar la respuesta pedida por la profesora, le aparece la clase de Ana con sus materiales y el botón `Start class`. En la variante, el calendario pone November 2026 pero queda con los datos de octubre: sin puntos y con "No class on this day" el día 30, que sí tiene clase.

## Qué debería pasar
Una respuesta que ya no corresponde al mes o al usuario actual se descarta.

## Pistas
`loadMonth()` (546-551) asigna `state.clases` al llegar, sin comprobar que mes y usuario siguen siendo los mismos. `cambiarMes` (570) no bloquea ni ordena las peticiones. `logoutBtn` (532) no vacía `state.clases`.

El desorden se ha provocado con el script: con `?retardo` las respuestas siempre llegan en orden. En una red real pueden desordenarse, aunque el caso entre usuarios exige que una petición tarde más que todo el acceso siguiente.

Para retrasar o hacer fallar una sola petición (el simulador solo permite un retardo igual para todas), añade este script antes de cargar la página, con `addInitScript` de Playwright:

```js
let real; window.__hook = null;
Object.defineProperty(window, "supabase", { get: () => real, set(v) {
  const crear = v.createClient;
  v.createClient = (...a) => {
    const sb = crear(...a), P = Object.getPrototypeOf(sb.from("x")), then = P.then;
    P.then = function (ok, ko) {
      const h = window.__hook?.(this.op, this.tabla) || {};
      const p = h.fail ? Promise.resolve({ data: null, error: { message: "Failed to fetch" } })
                       : new Promise((r, x) => then.call(this, r, x));
      return p.then(async r => { if (h.delay) await new Promise(x => setTimeout(x, h.delay)); return r; }).then(ok, ko);
    };
    return sb;
  };
  real = v;
}});
```

## Historial
- 2026-12-30 revisor: abierto. Reproducido dos veces desde una carga limpia.
- 2026-12-30 corrector: corregido. Causa: ninguna respuesta comprobaba al llegar si el usuario y el mes seguían siendo los mismos, y al salir solo se vaciaba `state.perfil`. Cambio: `sesion` cambia al entrar y al salir, y `q()` corta lo que se pidió en otra sesión (`CADUCADA`, que `run()` ignora); `loadMonth()` devuelve `false` si ya hay otra carga en marcha, y entonces no se repinta; `limpiarSesion()` vacía estado, calendario, paneles, editor, visor, presentación y aviso. El mismo error estaba también en `Schedule` (una respuesta tardía abría los horarios al alumno siguiente), en `generarAhora()`, en `guardarClase()` y en dos accesos seguidos (mostraba "Profe Test" con la sesión de Eva). Comprobado con el script: los dos casos de la ficha y los anteriores, contenido de los paneles tras salir, recarga con sesión y uso normal de profesora (meses, días, crear, generar, pestañas), sin errores en la consola. No se vacían los verbos irregulares, que son comunes a todos. Si se sale a mitad de un guardado, lo que falte por guardar no se envía.
- 2026-12-30 revisor: verificado. Profesora con respuesta retrasada 3 s, salida y entrada como Eva: sigue "No class on this day" al llegar. Meses seguidos de Ana: November con sus puntos y su clase. También `Schedule` tardío tras salir y dos accesos seguidos (profe y Eva): solo se ve lo del último usuario.
