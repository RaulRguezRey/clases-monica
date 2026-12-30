---
id: F-031
titulo: 'Salir sin conexión no cierra la sesión de verdad'
estado: verificado
gravedad: media
fecha: 2026-12-30
---

## Pasos
1. Con la librería real de Supabase y la red simulada: entra como un alumno, corta la conexión y pulsa `Log out`.
2. Recupera la conexión y recarga.

## Qué pasa
`signOut()` devuelve un error y deja la sesión guardada en el navegador, pero sale la pantalla de acceso. Por el código, al recargar se entraría otra vez con el usuario anterior (este último paso no se ha probado). Importa si se comparte el dispositivo.

## Qué debería pasar
Tras `Log out`, la sesión no queda en ese dispositivo, haya conexión o no.

## Pistas
`logoutBtn` ignora el error de `signOut()`. El simulador siempre cierra la sesión bien, así que con él no se reproduce.

## Historial
- 2026-12-30 director: abierto. Lo encontró el corrector al arreglar F-016.
- 2026-12-30 corrector: corregido. Reproducido con la librería real (2.121.0) y la red simulada, incluido el paso de recargar: sin conexión se volvía a entrar como Ana. Pasaba también si el servidor contestaba con un 500. Causa: `signOut()` avisa primero al servidor y, si eso falla, devuelve un error y no borra la sesión guardada; la web ignoraba ese error. Cambio: `cerrarSesion()` repite la salida con `scope: "local"`, que la borra del dispositivo aunque el servidor no conteste. El mismo error estaba en la salida por "This user has no profile yet", corregido igual. Comprobado: con conexión hace la misma petición que antes; sin conexión, con error 500, con la sesión caducada y sin perfil no queda la sesión en el navegador; al recargar sale la pantalla de acceso (sin perfil no se ha recargado) y se puede volver a entrar. Con el simulador se sale igual que antes. Sin conexión y con la sesión caducada, la librería reintenta unos 25 segundos antes de salir (ya pasaba): el botón pone ahora "Logging out…", y si se cierra la página antes de que acabe, la sesión sigue guardada. Sin conexión no se puede avisar al servidor, así que las sesiones de otros dispositivos siguen abiertas.
- 2026-12-30 revisor: verificado. Probado con la librería real 2.121.0 y toda la red simulada. Sin conexión, con error 500, con la sesión caducada y sin perfil, no queda sesión en el navegador y al recargar sale el acceso; después entra Eva (sin perfil no se ha probado entrar con otro usuario). Quitando el arreglo en la misma prueba, al recargar volvía a entrar Ana. Con la sesión caducada tarda unos 25 segundos y el botón pone "Logging out…".
