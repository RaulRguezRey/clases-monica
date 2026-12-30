# Datos para los agentes que revisan Supabase y las lecciones

Los agentes no entran en Supabase. Trabajan con lo que exportes tú:

1. Abre el proyecto en Supabase y entra en **SQL Editor**.
2. Pega una de estas consultas y ejecútala. Todas son de solo lectura.
3. Copia el valor de la columna `resultado` y guárdalo en el archivo indicado.

| Consulta | Guardar en | La usa |
|---|---|---|
| `consulta-seguridad.sql` | `exportado/seguridad.json` | `seguridad`, `backend` |
| `consulta-backend.sql` | `exportado/backend.json` | `backend` |
| `consulta-lecciones.sql` | `exportado/lecciones.json` | `profesor-ingles` |

Copia también el código de la función `generar-clase` (**Edge Functions**) en `exportado/generar-clase.ts`. Sirve a los tres agentes. Antes de guardarlo, comprueba que no lleva claves escritas en el código.

Hay ajustes que no salen por SQL. Para el agente `backend`, anótalos en `exportado/ajustes.md`:

- Plan contratado y si hay copias de seguridad.
- Auth: si el registro público está desactivado, longitud mínima de contraseña y duración de la sesión.
- Storage: si `recursos` es privado, tamaño máximo y tipos de archivo permitidos.
- Tareas programadas: a qué hora se ejecuta cada una y qué hace, sin copiar claves.

`exportado/` no entra en git, pero sí se sincroniza con Google Drive. Vuelve a exportar cuando cambies algo en Supabase.
