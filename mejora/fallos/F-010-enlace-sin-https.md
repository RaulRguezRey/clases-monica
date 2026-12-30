---
id: F-010
titulo: 'Un enlace escrito sin https:// lleva a una página que no existe'
estado: verificado
gravedad: media
fecha: 2026-12-30
---

## Pasos
1. `http://localhost:4173/?reset&ahora=2026-11-30T17:20`, usuario `profe`, 1280x800.
2. Edita la clase de Ana, añade un recurso `Link` llamado `BBC` con la URL `www.bbc.co.uk/x` y guarda.
3. Sal y entra como `ana`.

## Qué pasa
El enlace apunta a `http://localhost:4173/www.bbc.co.uk/x`, dentro de la propia web. El editor no avisa.

## Qué debería pasar
Se añade `https://` o se avisa al guardar.

## Pistas
`guardarClase()` (787) guarda la URL tal cual y `renderAlumno()` (644) la usa como `href`. Con un recurso Genially (`view.genially.com/abc`) pasa igual: el visor carga `http://localhost:4173/view.genially.com/abc`, que da 404.

## Historial
- 2026-12-30 revisor: abierto. Reproducido dos veces desde una carga limpia.
- 2026-12-30 corrector: corregido. Causa: la dirección guardada se usaba tal cual como `href` y en el visor, y el navegador la tomaba como una ruta de la propia web. Cambio: `enlace()` añade `https://` al abrirla en `renderAlumno()` y `openResource()` (Link, Genially y botón de abrir aparte). Los datos guardados no cambian y los enlaces antiguos también funcionan. Se respetan `http:`, `https:`, `mailto:`, `tel:` y las rutas que empiezan por `/`; cualquier otro esquema recibe `https://` delante y no se ejecuta. Un enlace con solo espacios cuenta como vacío. Comprobado como `ana` con 15 direcciones, entre ellas `javascript:` (también con espacios y tabuladores), `data:`, `host:8080` y Genially, sin errores en la consola.
- 2026-12-30 revisor: verificado. `www.bbc.co.uk/x` abre `https://www.bbc.co.uk/x`; `http://`, `https://` y `mailto:` no cambian; `javascript:` y `data:` reciben `https://` y al pulsarlo no se ejecuta nada. Un Genially nuevo y uno ya guardado sin `https://` se abren con `https://` en el visor y en el botón de abrir aparte.
