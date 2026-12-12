# Reseñas de Vinbot

La portada muestra exclusivamente opiniones reales autorizadas. Para publicar una valoración en content/reviews.json, añadir un objeto con name (nombre autorizado), rating (puntuación real del usuario de 1 a 5), text (texto aprobado), locales (traducciones fieles opcionales), confirmed: true, published: true. Conservar evidencia y autorización de forma privada; no subir datos privados al repositorio.

La vista de diseño ?reviews-preview=1 funciona únicamente en Codespaces o localhost. Contiene 20 ejemplos ficticios claramente marcados, sin nombres de usuarios, para revisar la estética de cinco estrellas. No se muestran en producción ni se contabilizan como valoraciones. No publicar estos ejemplos como opiniones reales. Las plantillas pueden enviarse individualmente para que cada cliente escriba o confirme su propia experiencia y valoración sin presión.

## Fotos de perfil
Añadir opcionalmente `photo` con una ruta local `/assets/vinbot/reviews/nombre.webp` y `photoConsent: true` únicamente si el titular de la foto ha autorizado su publicación junto a su reseña real. Si no hay foto se muestran iniciales. Los ejemplos de diseño mantienen su identificación y un avatar genérico; no representan a clientes.
