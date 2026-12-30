# Datos para los agentes de seguridad y de inglés

Los agentes no entran en Supabase. Trabajan con lo que exportes tú:

1. Abre el proyecto en Supabase y entra en **SQL Editor**.
2. Pega una de estas consultas y ejecútala. Las dos son de solo lectura.
3. Copia el valor de la columna `resultado` y guárdalo en el archivo indicado.

| Consulta | Guardar en | La usa |
|---|---|---|
| `consulta-seguridad.sql` | `exportado/seguridad.json` | `seguridad` |
| `consulta-lecciones.sql` | `exportado/lecciones.json` | `profesor-ingles` |

Copia también el código de la función `generar-clase` (**Edge Functions**) en `exportado/generar-clase.ts`. Sirve a los dos agentes. Antes de guardarlo, comprueba que no lleva claves escritas en el código.

`exportado/` no entra en git, pero sí se sincroniza con Google Drive. Vuelve a exportar cuando cambies algo en Supabase.
