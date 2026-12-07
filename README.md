# English Quest 🧭

App para aprender inglés (Nivel 1, A1–A2) hecha para una chica de 12 años.
Funciona en **Android y iPhone** como app instalable (PWA), y sin internet después de abrirla una vez.

## Qué incluye
- 12 unidades: saludos, familia, escuela, rutina, comida, la hora, la ciudad, pasatiempos, presente continuo, pasado, futuro y comparativos.
- 5 lecciones por unidad: Vocabulario, Frases, Gramática, Historia y Examen (10 de 12 para abrir la siguiente).
- Voz en inglés, ejercicios de escuchar, escribir, ordenar oraciones y **hablar con el micrófono**.
- Racha de días 🔥, meta diaria, puntos, logros, repaso inteligente (repite lo que más le cuesta), certificado y Modo desafío.

## Publicarla gratis con GitHub Pages
1. En github.com crea un repositorio nuevo, por ejemplo `english-quest` (público).
2. Toca **Add file → Upload files** y sube todo el contenido de esta carpeta.
3. Ve a **Settings → Pages**. En *Branch* elige `main` y carpeta `/ (root)`. Guarda.
4. En 1–2 minutos estará en `https://TU-USUARIO.github.io/english-quest/`.

## Instalar en el teléfono
- **Android (Chrome):** abre el enlace y toca **Instalar** (o menú ⋮ → *Agregar a pantalla principal*).
- **iPhone (Safari):** abre el enlace, toca **Compartir ⬆️ → Agregar a inicio**.

## Agregar más unidades (Nivel 2)
Todo el contenido está en `data.js`. Copia una unidad, cambia el `id` (por ejemplo `u13`) y su contenido.
Después sube el número en `sw.js` (`english-quest-v2`) para que los teléfonos descarguen la versión nueva.
