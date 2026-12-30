# Entorno de pruebas

Sirve el `index.html` real, pero cambia Supabase por un simulador con datos inventados. No escribe en `index.html` y el navegador bloquea cualquier conexión al Supabase real.

```
node pruebas/servidor.mjs
```

Abre `http://localhost:4173`. Los cambios en `index.html` se ven al recargar. Si ya estaba en marcha, avisa y termina. Se apaga solo tras una hora sin uso. Necesita Node y conexión a internet (fuentes y visor de PDF).

## Usuarios

La contraseña de todos es `test`.

| Usuario | Papel |
|---|---|
| `profe` | Profesora (administradora) |
| `ana` | Alumna con clases, recursos y lección |
| `leo` | Alumno con tema infantil |
| `eva` | Alumna sin clases |

## Parámetros de la URL

Se pueden combinar: `http://localhost:4173/?reset&ahora=2026-11-30T17:20`

| Parámetro | Efecto |
|---|---|
| `reset` | Datos iniciales y sesión cerrada en cada carga. Quítalo para probar la recarga |
| `ahora=2026-11-30T15:20` | Fija la fecha y hora. Úsalo junto con `reset`, porque las clases se crean alrededor de ese día. Los materiales se ven desde las 16:00 |
| `retardo=1500` | Milisegundos que tarda cada petición |
| `fallo=clases,storage` | Hace fallar esas tablas, o `auth`, `storage`, `functions`, `rpc` |

## Lo que no demuestra

El esquema y los permisos se han deducido del código de la web. Aquí no se pueden comprobar los permisos reales (RLS), la función `generar-clase`, la creación automática de clases a partir de horarios ni el comportamiento en Safari de iPad. Los archivos subidos se pierden al recargar.
