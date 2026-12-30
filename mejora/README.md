# Carpeta de mejora

| Carpeta | Contenido | Quién escribe |
|---|---|---|
| `fallos/` | Una ficha por fallo: `F-001-titulo-corto.md` | revisor, corrector, seguridad, profesor-ingles, backend, director |
| `propuestas/` | Una ficha por mejora: `P-001-titulo-corto.md` | proponedor, corrector, director |
| `informes/` | Resumen de cada ciclo y revisiones del backend | director, backend |
| `lecciones/` | Revisiones del contenido en inglés | profesor-ingles |
| `diseno/` | Auditorías y direcciones de diseño | frontend |
| `capturas/` | Pantallazos (no entran en git) | todos |

El número es el siguiente al más alto que haya en la carpeta. Las fichas no se borran ni se renumeran.

## Estados

Fallos: `abierto` → `corregido` → `verificado`. Desde cualquiera de ellos puede pasar a `bloqueado` si depende de Supabase o de una decisión.

Propuestas: `propuesta` → `aprobada` o `descartada` (lo decide el usuario) → `construida` → `verificada`.

## Gravedad

- `alta`: se pierden datos, se ven datos de otro alumno o no se puede dar la clase.
- `media`: una función falla, pero hay otra forma de hacerlo.
- `baja`: molestia o defecto visual.

## Ficha de fallo

```markdown
---
id: F-001
titulo: Qué falla, en una frase
estado: abierto
gravedad: media
fecha: AAAA-MM-DD
---

## Pasos
1. URL completa con parámetros, usuario y tamaño de pantalla
2. ...

## Qué pasa

## Qué debería pasar

## Pistas
Función o línea de index.html, error de consola, captura.

## Historial
- AAAA-MM-DD revisor: abierto.
```

## Ficha de propuesta

```markdown
---
id: P-001
titulo: Qué se podría hacer, en una frase
estado: propuesta
para: Mónica | alumnos | ambos
esfuerzo: bajo | medio | alto
supabase: sí | no
fecha: AAAA-MM-DD
---

## Situación
Qué pasa hoy y a quién le afecta.

## Propuesta
Cómo funcionaría, y la versión más pequeña que ya sería útil.

## Qué hay que cambiar
Partes de index.html y, si hace falta, de Supabase.

## Riesgos y dudas

## Historial
- AAAA-MM-DD proponedor: creada.
```
