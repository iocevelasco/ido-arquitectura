# Guion: video "Construimos a gran escala" con fotos reales

> Estado: **publicado en versión local** (movimiento de cámara con ffmpeg sobre las fotos retocadas, sin IA): `public/video/gran-escala.mp4` (16:9) y `gran-escala-movil.mp4` (4:5). La animación con IA queda opcional. Reemplaza al video actual (`public/video/gran-escala.mp4`), que salió de `guion-video-gran-escala.md`.
> Destino: sección `#gran-escala`, `src/components/sections/LargeScale.tsx`.
> Fuente: 10 fotos reales de la obra (vaciado de losa con bomba y mampostería), hoja de contacto en `docs/img/video-obra-real-fotos.jpg`.

![Fotos F1 a F10](img/video-obra-real-fotos.jpg)

## 1. El video actual: qué conservar y qué cambiar

Ahora dura 20 s, en 16:9 a 1280×720 y 24 fps, sin audio. Tiene 5 planos de 4 s:

| Plano actual | Origen | Problema |
|---|---|---|
| 1 · Calle con la bomba y la casa | Animado a partir de la foto real (F1) | Ninguno: se queda |
| 2 · Dos obreros guían la manguera | 100 % IA | Chalecos y obra genérica (grúas al fondo, casa que no es la nuestra) |
| 3 · Obreros tensando la manguera | 100 % IA | Mismo problema; la losa no es la real |
| 4 · Manos en el control remoto | 100 % IA | Control inventado; no hay foto real que lo respalde |
| 5 · Brazo contra el cielo | 100 % IA | Brazo y cuadrilla que no son los de la obra |

**Se conserva:** el formato (20 s, 16:9, 720p, en bucle y sin audio), el ritmo de un corte cada 3 a 4 s y la estructura escala → gente → detalle → escala.

**Se cambia:**
- Todos los planos salen de una foto real.
- Sale el control remoto, porque no hay foto real de él.
- Entra la mampostería: muestra que la obra no es sólo el vaciado.
- Cierra con Caracas y el Ávila al fondo. Es la «denominación de origen» y ninguna IA genérica la inventa.

## 2. Las fotos

| Id | Qué muestra | Orientación | Uso |
|---|---|---|---|
| F1 | Calle: bomba Mack con el brazo arriba, mezcladora y cuadrilla en la azotea con estructura metálica | Horizontal | **Plano 1** |
| F2 | Manguera colgando del brazo contra el cielo; cuadrilla abajo | Vertical | **Plano 2** |
| F3 | Cuadrilla en la boca de la manguera, supervisor de casco blanco | Vertical | Alternativa del 2 |
| F4 | Grupo con cascos azules vaciando sobre la losa metálica con malla | Vertical | **Plano 3** |
| F5 | Detalle a ras del concreto: obrero con llana, supervisor detrás | Vertical | Duplicado de F6, descartada |
| F6 | Mismo detalle, encuadre más limpio | Vertical | **Plano 4** |
| F7 | Muros de bloque bajo la estructura metálica, luz dorada de la tarde | Vertical | **Plano 5** |
| F8 | Obrero levanta bloque en el borde de la losa, calle abajo | Vertical | Alternativa del 5 |
| F9 | Vista alta de la losa entera: cuadrilla, brazo, edificios y el Ávila | Horizontal | **Plano 6** |
| F10 | Igual que F9, con un poste negro en primer plano | Horizontal | Duplicado, descartada |

> Siete de las diez fotos son verticales. En 16:9 cada una se recorta a una franja horizontal (indicada en cada plano). Por eso conviene también una versión 9:16 para Instagram (ver §6): ahí las verticales se aprovechan enteras.

## 3. Secuencia (20 s, 6 planos)

Cortes secos, como el video actual. Entre planos no hay fundidos, salvo el bucle final.

### Plano 1 · 0,0–3,3 s · Llegada (general) · F1
- **Encuadre 16:9:** de la punta del brazo a la cabina del camión. Se recorta el piso.
- **Cámara:** acercamiento muy lento (≈ 5 %).
- **Movimiento:** las nubes avanzan, la manguera de la punta oscila apenas y la cuadrilla de la azotea se mueve.
- **Lo que dice:** llegó el equipo grande.

### Plano 2 · 3,3–6,6 s · Escala vertical · F2
- **Encuadre 16:9:** franja central, del codo del brazo a los cascos.
- **Cámara:** paneo vertical lento hacia abajo, siguiendo la manguera hasta la cuadrilla.
- **Movimiento:** la manguera se balancea, cae concreto y los obreros acomodan el peso.
- **Cuidado:** la camiseta roja dice «Alcaldía de Caracas». Se deja fuera de cuadro o se difumina.

### Plano 3 · 6,6–9,9 s · Vaciado (medio) · F4
- **Encuadre 16:9:** de los cascos a las botas sobre el concreto fresco.
- **Cámara:** acercamiento lento hacia la boca de la manguera.
- **Movimiento:** el concreto sale y se extiende sobre la malla, un obrero empuja con la pala y otro mueve los pies.
- **Cuidado:** gorra «Tommy», camiseta «SERVEN» y el cartel «TORO Motorcycles» del fondo. Se recortan o difuminan.

### Plano 4 · 9,9–13,2 s · Detalle (las manos) · F6
- **Encuadre 16:9:** franja baja, con la llana y el concreto en primer plano y el obrero inclinado.
- **Cámara:** deslizamiento lateral lento que sigue la llana.
- **Movimiento:** la llana barre y alisa la superficie, y el concreto brilla al quedar liso.
- **Lo que dice:** oficio y cuidado del detalle. Reemplaza al control remoto del video actual.

### Plano 5 · 13,2–16,5 s · La obra sube · F7
- **Encuadre 16:9:** franja media, con los bloques, las espaldas de los obreros y el andamio. Arriba asoma la viga metálica.
- **Cámara:** paneo vertical lento hacia arriba, de los bloques a la estructura.
- **Movimiento:** un obrero asienta un bloque y la luz dorada parpadea entre las vigas.
- **Cuidado:** se difumina la insignia «PSM» del suéter.

### Plano 6 · 16,5–20,0 s · Cierre (general) · F9
- **Encuadre 16:9:** la losa con la cuadrilla, el brazo y el Ávila. Se recorta un poco de cielo y de primer plano.
- **Cámara:** alejamiento lento y en subida («grúa»), que revela la escala.
- **Movimiento:** la cuadrilla extiende el concreto y las nubes avanzan sobre el Ávila.
- **Final:** el último medio segundo queda casi quieto, para que el bucle vuelva al plano 1 sin salto.

## 4. Cómo se anima cada foto

**Método:** imagen a video (`media-gen video --image`, modelo `gemini-omni-1.2-flash`, 720p, 16:9).

1. Cada foto se **recorta antes** a 16:9 en la franja indicada, a 1280×720 o más. Si el modelo recibe la vertical entera, inventa los costados.
2. Se generan **4 s** por plano y en el montaje se usan los mejores 3,3 s.
3. **Movimiento mínimo y físico:** cámara lenta, concreto que fluye, nubes y gestos cortos. Nada nuevo en cuadro.
4. **Si el modelo deforma** caras, manos, cascos, el brazo (número de tramos, color) o el texto de las camisetas, se descarta la toma. En su lugar se usa la foto con un movimiento de cámara local hecho con ffmpeg (paneo o acercamiento): es fiel al 100 % y no tiene costo.
5. **El plano 2** puede salir directamente como paneo local sobre la vertical completa. Es el que menos movimiento propio necesita.

### Prompts (en inglés)

Base para los seis:
> Animate this real construction photo with subtle, physically plausible motion only. Keep every person, face, helmet, clothing, building and the red concrete pump boom exactly as in the photo. Do not add people, vehicles, text or logos. Slow, steady camera. Natural daylight, realistic colours, documentary style.

| Plano | Agregado al prompt base |
|---|---|
| 1 | Very slow push-in. Clouds drift; the hose at the tip of the boom sways slightly; the crew on the roof moves a little. |
| 2 | Slow tilt down following the hose from the boom to the crew. The hose sways gently and concrete flows down. |
| 3 | Slow push-in toward the hose outlet. Wet concrete pours out and spreads over the steel deck and rebar mesh; one worker pushes it with a shovel. |
| 4 | Slow lateral slide following the trowel. The worker sweeps the trowel across the wet concrete, leaving a smooth, glossy surface. |
| 5 | Slow tilt up from the brick wall to the steel beams. A worker sets a brick in mortar; warm afternoon light flickers through the structure. |
| 6 | Slow crane-up and pull-back revealing the whole slab, the city and the mountain. Workers spread concrete; clouds drift. Motion eases to almost still at the end. |

## 5. Montaje y entrega

1. Se unen los 6 planos con ffmpeg y se empareja el color (misma temperatura y contraste). No va en B/N: es obra real en curso.
2. **Salida:** `public/video/gran-escala.mp4`, 1280×720, 24 fps, H.264, sin pista de audio, ≈ 20 s, idealmente menos de 4 MB.
3. **Poster:** fotograma del plano 1, en `public/video/gran-escala-poster.webp`.
4. **Texto alternativo:** se actualiza `LARGE_SCALE.video.label` en `data.ts`. Por ejemplo: «Video: la bomba de concreto llega a la obra, la cuadrilla vacía y alisa la losa, levanta los muros y la losa terminada se ve con el Ávila al fondo».
5. El componente no cambia: ya reproduce en bucle, sin sonido, sólo en pantalla y con pausa.

## 6. Costo

| Versión | Cálculo | Estimado |
|---|---|---|
| 16:9, 720p | 6 planos × 4 s × USD 0,07 | **≈ USD 1,68** |
| Con un reintento por plano | ×2 | ≈ USD 3,36 |
| 9:16 para Instagram (opcional) | mismos 6 planos | ≈ USD 1,68 más |

Los paneos locales con ffmpeg no cuestan nada. El script pide confirmación (`--yes`) antes de gastar.

## 7. Decisiones pendientes

- **Consentimiento:** en F6 (plano 4) y F7 (plano 5) se reconocen caras de obreros reales. ¿Tenemos su OK para publicarlas, o difuminamos o reencuadramos?
- ¿Se aprueba la secuencia, o se cambian F2 por F3 y F7 por F8?
- ¿Se hace también la versión 9:16 para Instagram?
- ¿Presupuesto de USD 1,68 a 3,36 para la animación?
