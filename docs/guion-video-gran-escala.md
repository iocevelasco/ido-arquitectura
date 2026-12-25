# Guion: video "Construimos a gran escala"

> **Reemplazado** por [`guion-video-obra-real.md`](guion-video-obra-real.md): el nuevo video se arma sólo con fotos reales de la obra.

> Estado: **guion, sin generar**. El video no se genera hasta que el cliente apruebe este guion y el costo.
> Destino: sección `#gran-escala` (entre Proyectos y Reseñas), `src/components/sections/LargeScale.tsx`.
> Referencia: bomba de concreto con brazo articulado rojo sobre una losa metálica (fotos `public/images/gran-escala/bomba-0*.webp`).

## 1. Idea

Mostrar que IDO también construye de cero, no sólo remodela. La bomba de concreto con brazo articulado es la protagonista: levanta la mezcla sobre una estructura metálica, y se ve la gente que la opera y la guía. Sin voz ni texto dentro del video: el titular ya está en la sección.

## 2. Formato

| Dato | Valor propuesto | Por qué |
|---|---|---|
| Duración | **24 s** (6 planos de 4 s) | Mezcla de planos generales, medios, de detalle y de personas |
| Proporción | **16:9** | Sección de escritorio y celular. Si luego se usa como reel, se genera otra versión en 9:16 |
| Resolución | **720p** | USD 0.07/s en 720p contra USD 0.104/s en 1080p; pedir 1080p sólo si el cliente lo aprueba |
| Audio | Ambiente de obra (motor, bombeo, herramientas, voces lejanas), sin diálogos | Sin música ni narración, para no competir con la web |
| Costo estimado | ≈ USD 1.68 (720p, 24 s) · ≈ USD 2.50 (1080p) | Se confirma antes de generar (`--yes` sólo con OK del cliente) |

## 3. Tono y color

- Color, no blanco y negro: son obras en curso con luz real. (Las fotos de proceso de la landing van en B/N; estas no.)
- Luz diurna, cielo con nubes, sin HDR ni colores saturados.
- Documental, cámara en mano suave. Nada de render 3D ni look de videojuego.
- Personas de espaldas, de perfil o con casco que tape el rostro. Nada de rostros reconocibles en primer plano.
- Sin marcas de equipos legibles ni logos de terceros.

## 4. Planos

El video tiene dos partes: primero el equipo y la escala (planos 1 a 3), después la gente y la interacción con la máquina (planos 4 a 6).

### Plano 1 · 0 a 4 s · Llegada (general)
- **Qué se ve:** calle de barrio con casas de dos niveles. El camión mezclador y el camión con la bomba estacionados.
- **Cámara:** plano general, travelling lento de izquierda a derecha.
- **Acción:** el brazo rojo empieza a desplegarse.

### Plano 2 · 4 a 8 s · Escala (general)
- **Qué se ve:** el brazo completo extendido sobre la casa, contra el cielo, con la losa metálica en la azotea.
- **Cámara:** contrapicado desde la calle.
- **Acción:** el brazo se estira y se queda quieto sobre la obra.

### Plano 3 · 8 a 12 s · Vaciado (medio)
- **Qué se ve:** la losa metálica con dos o tres obreros con casco guiando la manguera. El concreto cae sobre la losa.
- **Cámara:** plano medio desde el borde de la losa, algo de altura.
- **Acción:** la manguera oscila; el concreto se extiende.

### Plano 4 · 12 a 16 s · Acercamiento a las personas
- **Qué se ve:** dos obreros con casco y ropa de trabajo sujetando la manguera con las dos manos, tensando el cuerpo para controlarla. Se ve el esfuerzo.
- **Cámara:** plano medio corto, acercándose despacio al grupo. Rostros fuera de cuadro o de espaldas.
- **Acción:** el peso de la manguera se nota en los brazos; un obrero se apoya con el pie para mantener el equilibrio.

### Plano 5 · 16 a 20 s · Interacción humano-máquina (detalle)
- **Qué se ve:** en primer plano, las manos de un operario sobre el control remoto de la bomba mientras el brazo se mueve en el fondo. Y, en el mismo cuadro, la conexión entre la manguera y el brazo, con el concreto que pasa por el acople.
- **Cámara:** plano de detalle, luego un leve paneo que sigue el movimiento del brazo.
- **Acción:** el operario mueve la palanca; el brazo responde y se desplaza hacia el punto de vaciado.

### Plano 6 · 20 a 24 s · Escala final (general)
- **Qué se ve:** el brazo completo y la cuadrilla al pie de la losa, vistos desde la calle. Sensación de altura y de obra grande.
- **Cámara:** plano general que se aleja (dolly out) hasta mostrar la obra completa.
- **Acción:** el brazo queda quieto; la cámara cierra el movimiento.

## 5. Prompts para el modelo (en inglés)

El modelo rinde mejor en inglés. El texto de arriba es la referencia para revisar; estos son los prompts que se enviarían.

**Plano 1**
> Wide shot, slow dolly from left to right. A two-storey residential street in a Latin American city, daytime, partly cloudy sky. A concrete mixer truck and a red truck-mounted concrete pump parked at the curb. The red articulated boom begins to unfold. Documentary style, natural daylight, realistic colours, no text, no logos, no watermarks.

**Plano 2**
> Low-angle shot looking up from the street. A full red articulated concrete pump boom extends over a two-storey house with a steel-framed flat roof under construction, against a blue sky with white clouds. The boom holds still. Documentary style, natural daylight, realistic colours, no text, no logos, no watermarks.

**Plano 3**
> Medium shot from the edge of a steel-deck roof. Two or three workers in white and blue hard hats guide a flexible grey concrete hose; wet concrete pours onto the steel deck and spreads. Workers seen from behind or in profile, faces not clearly visible. Documentary style, natural daylight, realistic colours, no text, no logos, no watermarks.

**Plano 4**
> Medium close-up, camera slowly approaching. Two construction workers in hard hats and work clothes grip a heavy concrete hose with both hands, leaning back to control its weight; one plants a boot against the steel deck. Faces turned away or out of frame. Documentary style, natural daylight, realistic colours, no text, no logos, no watermarks.

**Plano 5**
> Close-up detail. In the foreground, an operator's gloved hands hold the remote control of a red concrete pump and move a lever; behind, the red articulated boom turns and shifts position. The hose coupling where grey concrete passes is visible. Shallow depth of field. Documentary style, natural daylight, realistic colours, no text, no logos, no watermarks.

**Plano 6**
> Wide shot, camera slowly pulling back. A full red concrete pump boom towers over a steel-framed roof where a small crew in hard hats stands; blue sky with clouds, a sense of scale and height. Documentary style, natural daylight, realistic colours, no text, no logos, no watermarks.

**Negativo (aplicar a los seis):** sin texto, sin marcas, sin rostros reconocibles en primer plano, sin sangre ni accidentes, sin personas cerca del brazo en movimiento sin protección.

## 6. Fidelidad a la bomba real

- Las fotos reales son la referencia del camión y del brazo. Antes de generar, verificar si el modelo de video acepta imágenes de referencia; si no, la fidelidad se revisa a ojo en el resultado.
- Si el modelo cambia el brazo (número de tramos, color, camión) o inventa controles que no existen, se descarta el plano y se repite con el prompt ajustado. No se entrega un equipo que no existe.
- En el plano 5, el control debe verse como el de una bomba real: no se inventan pantallas ni botones con texto.

## 7. Entrega

1. Generar los 6 planos por separado (4 s cada uno) y unirlos en un solo archivo `public/video/gran-escala.mp4`, sin audio de voz.
2. Poster: un fotograma del plano 2 como `public/video/gran-escala-poster.webp`.
3. En la página: `<video muted playsInline loop poster=…>` con `preload="none"`, pausado fuera de pantalla (mismo patrón que `Reel.tsx`). Si el usuario tiene `prefers-reduced-motion`, queda en pausa con el poster.
4. Mientras tanto, la sección sigue usando el carrusel de fotos.

## 8. Decisiones pendientes del cliente

- ¿Aprueba el guion y los 6 planos?
- ¿16:9 para la web o también 9:16 para reel?
- ¿720p (≈ USD 1.68) o 1080p (≈ USD 2.50)?
- ¿Reemplazar el carrusel de la sección por el video o dejar el video encima del carrusel?
