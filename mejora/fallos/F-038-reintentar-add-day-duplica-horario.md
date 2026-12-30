---
id: F-038
titulo: 'Si se pierde la respuesta de "+ Add day", el día no se ve y repetirlo crea dos horarios'
estado: abierto
gravedad: baja
fecha: 2026-12-30
---

## Pasos
1. `http://localhost:4173/?reset&ahora=2026-11-30T17:20`, usuario `profe`, 1280x800, pestaña `Schedule` (hay 2 filas).
2. Haz que el `insert` de `horarios` se guarde pero su respuesta se pierda (ejecutar la petición y devolver "Failed to fetch", como en F-034). Pulsa `+ Add day`.
3. Sin más fallos, pulsa `+ Add day` otra vez.

## Qué pasa
En el paso 2 sale "Failed to fetch" y siguen las 2 filas, aunque en la base de datos ya hay 3. Tras el 3 aparecen 4: dos filas nuevas iguales, "Ana Test, Monday", sin hora y activas.

## Qué debería pasar
Tras el error se ve el día que sí se guardó, y repetir no deja una fila de más.

## Pistas
Caso `add-h` de `otherPanel`: si falla el `insert`, no se llega a `loadSchedule()` y la pantalla queda con los datos anteriores.

Las dos filas se ven al terminar y la que sobra se quita con la ✕. Si se queda, puede crear clases que no tocan. En el simulador, regenerar con las filas repetidas no crea dos clases el mismo día, porque se supone una por alumno y fecha.

## Historial
- 2026-12-30 revisor: abierto. Reproducido dos veces desde una carga limpia en cada tamaño: 1280x800, 820x1180 y 390x844.
