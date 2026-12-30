---
id: F-005
titulo: 'El visor muestra un archivo que ya no toca: tras cerrar sesión o al abrir otro recurso'
estado: verificado
gravedad: alta
fecha: 2026-12-30
---

## Pasos
1. `http://localhost:4173/?reset&ahora=2026-11-30T17:20&retardo=1500`, usuario `ana`, 1280x800.
2. Pulsa `Picture description` y, antes de que se abra, `Log out`. Espera 2 segundos.
3. Aparte, sin `retardo` y retrasando 1,5 s la descarga de `/muestra.pdf` en el navegador: abre `Past simple worksheet`, ciérralo y abre `Picture description`.

## Qué pasa
1. El visor se abre encima de la pantalla de acceso con el archivo de Ana.
2. La imagen se ve un momento y la sustituye el PDF, con el título `Picture description`.

## Qué debería pasar
Si el visor se cierra, se cambia de recurso o se sale de la sesión, la carga pendiente se descarta.

## Pistas
`openResource()` (1008) abre el visor tras esperar el enlace, sin comprobar nada. `renderPdf()` (1026) escribe en `viewerBody` cuando termina. `closeViewer` (1050) y `logoutBtn` (532) no cancelan.

## Historial
- 2026-12-30 revisor: abierto. Reproducido dos veces desde una carga limpia.
- 2026-12-30 corrector: corregido. Causa: `openResource()` y `renderPdf()` escribían en el visor al terminar sin comprobar si seguía siendo su turno. Cambio: `apertura` cambia al abrir y al cerrar el visor, y las dos funciones paran si ya no coincide, también al mostrar el error de un PDF. El caso 2 se ha reproducido antes de corregir; el caso 1 (salir de la sesión) ya no ocurría porque lo corta F-001. Comprobado: los dos casos, dos recursos pulsados seguidos, `Escape` antes de que se abra, salir con el PDF a medias, cerrar y reabrir el mismo PDF, un PDF que falla después de abrir otro recurso, y la apertura normal de cada tipo. Sin errores nuevos en la consola.
- 2026-12-30 revisor: verificado. Al salir antes de que se abra, el visor sigue cerrado sobre la pantalla de acceso. Con el PDF retrasado se queda la imagen elegida después. `Escape` antes de abrirse lo cancela, y el PDF normal muestra sus dos páginas.
