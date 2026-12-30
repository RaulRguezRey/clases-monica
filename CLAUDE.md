# Clases de Mónica

Web para las clases particulares de inglés de Mónica. Los alumnos ven su calendario, los materiales y una presentación interactiva de cada clase. Mónica gestiona clases, horarios, festivos y alumnos. Se usa sobre todo en PC e iPad.

## Reglas

- **No pruebes contra el Supabase real.** `index.html` apunta a producción, con datos de alumnos. Prueba siempre con `node pruebas/servidor.mjs` en `http://localhost:4173` (ver `pruebas/README.md`).
- No hagas cambios en Supabase (datos, tablas, permisos, funciones) sin que el usuario apruebe ese cambio concreto.
- Haz un commit por cada arreglo o mejora, con el mensaje en español. No hagas `push` ni reescribas el historial sin que el usuario lo pida.
- El historial de git está fuera de Google Drive, en `C:/Users/Raúl/git/Clases_Monica.git`, porque Drive puede dañarlo. El archivo `.git` de esta carpeta solo apunta allí: no lo borres.
- Copia en GitHub: `RaulRguezRey/clases-monica`, **público**. Antes de un `push`, comprueba que no salen claves, datos de alumnos ni fichas de seguridad sin resolver.
- GitHub Pages publica `main` en https://raulrguezrey.github.io/clases-monica/: un `push` a `main` cambia la web al momento.
- `supabase/exportado/` puede tener información interna: no lo subas a git ni copies su contenido en las fichas.
- La carpeta se sincroniza con Google Drive: no instales `node_modules` aquí.

## La app

Todo está en `index.html`: CSS, HTML y JavaScript sin framework ni compilación. Usa supabase-js y pdf.js desde CDN.

- `state` guarda el estado y `render()` pinta la vista activa con `innerHTML`.
- `q()` lanza los errores de Supabase; `run()` envuelve los manejadores y los muestra en un `toast`.
- `esc()` y `fmt()` escapan el texto. Todo dato que llegue a `innerHTML` pasa por uno de los dos.
- `buildSlides()` convierte el `contenido` de una lección en diapositivas. Admite un formato antiguo y otro nuevo de `warmup` y `verbs`; hay que mantener los dos.
- Los alumnos ven los materiales desde las 16:00 (hora de Madrid) del día de la clase (`publicada()`).
- El usuario `nora` entra como `nora@clases.app`.

Tablas que usa: `perfiles`, `clases`, `recursos`, `pautas`, `horarios`, `festivos`, `verbos_irregulares`. También el bucket `recursos`, la función `generar-clase` y el RPC `regenerar_clases`. Su código no está en esta carpeta; `supabase/README.md` explica cómo exportarlo. `publicada()` solo oculta los materiales en pantalla: la protección real depende del RLS.

## Estilo

- Interfaz en inglés británico y sencillo; código y comentarios en español.
- Usa las variables CSS de `:root`. Los cambios visuales deben funcionar también con `.theme-kids`.
- Botones y campos de al menos 44 px, por el iPad.

## Agentes

| Agente | Qué hace |
|---|---|
| `director` | Coordina a los demás y escribe el informe |
| `revisor` | Prueba la web, documenta fallos y verifica correcciones |
| `corrector` | Arregla fallos y construye propuestas aprobadas |
| `proponedor` | Propone funcionalidades |
| `seguridad` | Revisa los permisos de Supabase con lo exportado |
| `profesor-ingles` | Revisa el contenido de las lecciones |
| `backend` | Revisa la configuración de Supabase con lo exportado |
| `frontend` | Mejora el diseño con unslop, tras aprobar la dirección |

Para un ciclo completo, usa `director`. Las fichas y sus estados se explican en `mejora/README.md`. Las propuestas las aprueba solo el usuario. `node mejora/progreso.mjs` muestra el avance.

Para rediseñar una pantalla, usa el agente `frontend`. Primero propone una dirección visual y solo edita cuando el usuario la aprueba.
