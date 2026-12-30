---
id: F-016
titulo: 'Un fallo de conexión al entrar se muestra como contraseña incorrecta o usuario sin perfil'
estado: verificado
gravedad: media
fecha: 2026-12-30
---

## Pasos
1. `http://localhost:4173/?reset&ahora=2026-11-30T17:20&fallo=auth`, 1280x800. Entra como `ana` con la contraseña correcta.
2. `http://localhost:4173/?reset&ahora=2026-11-30T17:20&fallo=perfiles`: lo mismo.

## Qué pasa
1. "Wrong username or password".
2. "This user has no profile yet", y además se cierra la sesión.

## Qué debería pasar
Un mensaje de error de conexión, sin cerrar la sesión.

## Pistas
`login()` (502) trata cualquier error como contraseña incorrecta. `start()` (512-513) ignora `error` y llama a `signOut()`.

## Historial
- 2026-12-30 revisor: abierto. Reproducido dos veces desde una carga limpia.
- 2026-12-30 corrector: corregido. Causa: `login()` trataba cualquier error como contraseña incorrecta y `start()` ignoraba el error al pedir el usuario y el perfil. Cambio: `rechazado()` separa la respuesta negativa del servidor de no haber podido preguntar; `entrar()` avisa bajo el formulario y deja la sesión abierta, así que basta con recargar. "This user has no profile yet" solo sale si el servidor contesta que no hay perfil. El mismo aviso sale si fallan las demás cargas de la entrada (antes, solo un mensaje técnico) y si al recargar no se puede renovar la sesión. Comprobado con `?fallo=auth`, `perfiles` y `clases`, contraseña incorrecta, usuario sin perfil y recarga con sesión haciendo fallar `getSession`, `getUser`, `perfiles` y `clases`: la sesión se conserva y al recargar sin el fallo se entra. La forma de los errores se ha comprobado con la librería real de Supabase y la red simulada. Con la sesión caducada y sin red, la librería reintenta unos 25 segundos antes de que salga el aviso.
- 2026-12-30 revisor: verificado. Con fallo de `auth`, `perfiles` y `clases` sale el aviso de conexión; en los dos últimos la sesión se conserva y al recargar se entra. La contraseña incorrecta y el usuario sin perfil mantienen su mensaje.
