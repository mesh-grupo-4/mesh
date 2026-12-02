# Presentación de la defensa de Mesh

Toda la defensa en una página, demo incluida (unos 40 minutos). Funciona sin internet: abrir `index.html`
con Chrome o Edge y apretar **F** para pantalla completa. **El día de la defensa no se abre a mano:** la abre
`docs/presentacion/espejar-celulares.ps1` (*Presentar Mesh por cable / WiFi*), que pone los celulares
espejados encima de las pantallas de demo (ver *Demo con los celulares*).

**Qué decir en cada pantalla:** [`GUION.md`](GUION.md), con tiempos, reparto, cada clic y los datos para las preguntas.

**La primera vez:** doble clic en **`Bajar videos.cmd`**. Baja los videos de fondo (unos 58 MB) a `videos/`.
No vienen en el repo porque su licencia no permite redistribuirlos. Sin ellos la página funciona igual, con fondo negro.
Para las pantallas 36 y 37 hacen falta además el mapa satelital y la música (ver *Cierre*).

## Controles

Pensados para irse pasando el mouse entre presentadores.

| Acción | Qué hace |
|---|---|
| **Clic izquierdo** | Avanzar. Si la pantalla tiene puntos que aparecen de a uno, muestra el siguiente |
| **Clic derecho** | Retroceder |
| → / Espacio / PageDown | Avanzar (sirve con un puntero de presentación) |
| ← / PageUp | Retroceder |
| F | Pantalla completa |
| ? | Ver u ocultar la ayuda de controles |
| T | Mostrar u ocultar el cronómetro (arranca con el primer avance) |
| Inicio / Fin | Primera / última pantalla |
| Ctrl+Alt+Q | Ir a la última pantalla (el final, con Mesh y los agradecimientos); ya ahí, la pantalla se funde a negro |

El número de pantalla queda en la dirección (`index.html#4`): si se recarga, vuelve a la misma.
El cursor se esconde solo si nadie mueve el mouse.

## Recorrido

| Parte | Pantallas | Contenido |
|---|---|---|
| Introducción | 1 a 8 | Las pantallas de `manu-viejo.html` (con los nombres completos del equipo): el problema, lo que hay hoy, la solución, el equipo y el pase "Cómo lo construimos" |
| El proyecto | 9 | Alcance y el cambio de alcance |
| Organización | 10 a 12 | Scrum, los 13 sprints y velocity |
| Arquitectura | 13 a 15 | Pase, piezas y tecnologías, motor de eventos |
| Solución y demo | 16 a 32 | Funcionalidades, el pase, las carátulas Antes / Durante / Después y los flujos de la demo (el pase "No todo se planifica" antes del Viaje Ya y el viaje en vivo, en siete pantallas), cada uno con su guion y un "detrás de escena" |
| Cierre | 33 a 37 | Pase, lo que logramos y los desafíos, lecciones, la invitación y el Viaje YA que termina en la M de Mesh y los agradecimientos |

Las pantallas de pase ("Cómo lo construimos", "Mesh, por dentro", "Lo que nos llevamos") marcan el cambio
de presentador. En cada pantalla se puede completar `data-quien` con el nombre de quien la presenta.
Los datos salen de los documentos del Drive (Estudio Inicial, Plan de Proyecto, Documento de Producto,
Gestión de Sprint) y de la defensa técnica.

## Demo con los celulares

Las pantallas de demo (`data-celulares`) dejan el centro libre para los dos celulares, con las etiquetas
*Líder* / *Participante* y el indicador "en vivo", igual que `docs/presentacion/escenario.html`. A la
izquierda va el guion del flujo (cada clic izquierdo enciende el paso siguiente) y a la derecha una nota
técnica.

Los celulares ocupan el 85 % del alto (`arriba` 0.115, `alto` 0.85, los mismos valores que usa el script) y
las etiquetas van al costado, a la altura del borde de arriba: con dos celulares, del lado de adentro (la
del participante, debajo de la del líder); con uno solo, a su izquierda. Una pantalla puede traer sus
nombres con `data-izq` / `data-der` (si no, se usan los que le pasa el script).

- **Carátulas (pantallas 18, 21 y 30):** antes de cada parte de la demo, los tres tiempos de "El producto"
  (pantalla 16) con el que sigue en acento y los otros apagados; debajo, solo los flujos de esa parte:
  *Antes* (viaje planificado y Viaje Ya), *Durante* (viaje en vivo y entrenamiento) y *Después* (rutas de la
  comunidad). Clase `tres-tiempos caratula`; el tiempo que sigue lleva `actual`.
- En esas pantallas el título de la página pasa a *Mesh · Defensa · Celulares*. El script de espejado
  lo lee y muestra los celulares solo ahí; en el resto quedan escondidos detrás de la presentación.
- **En la demo, avanzar con clic en los costados**, no sobre un celular: un clic sobre su ventana es un
  toque en ese teléfono (y el derecho, "atrás" en Android).
- **Pantallas con un solo celular:** `data-celulares="izq"` (o `"der"`). El título suma *· Solo izquierdo*
  (o *derecho*); el script centra ese celular y deja el otro detrás, conectado. Hoy son el viaje
  planificado, el entrenamiento (hasta que arranca su video), la comunidad, el perfil y el superadmin, con
  el celular del líder; el Viaje Ya usa los dos (Gon, líder, a la izquierda; Franco, participante, a la derecha,
  con las etiquetas por fuera como en el viaje en vivo). Cada integrante tiene siempre el mismo color de
  avatar (`COLOR_INTEGRANTE`, igual al de la última pantalla). El viaje en vivo (pantallas 23 a 29) es grabado, sin celulares.
- Si queda un solo celular (`Ctrl+Alt+1/2` del script), se centra y se ocultan las etiquetas. En las
  pantallas con `data-celulares="izq"` (o `"der"`) la etiqueta de ese celular se ve, a su izquierda.
- Sin el script (ensayo), se dibuja dónde van a quedar los celulares; la tecla **S** prueba el modo
  de un solo celular.
- **Entrenamiento (pantalla 30):** empieza en vivo con el celular del líder (pestaña Entrenar: circuitos y
  sesiones). Desde el paso "Contra el fantasma" (`data-evento="video"`) el celular se esconde (el título
  deja de pedir celulares) y en su lugar corre `videopepi.html`: la salida contra el fantasma y el modo
  competitivo. Arranca solo, sin sonido ni controles, y se descarga al volver atrás o al salir de la
  pantalla. Cada capítulo del video le avisa a la página qué parte muestra (`postMessage` con
  `{ mesh: 'video', paso }`) y se encienden los pasos hasta el que tiene ese `data-video`: "Modo
  competitivo" se enciende solo. Para que un video arranque al entrar a la pantalla, sin esperar un
  paso, se le pone la clase `siempre` a `.video-paso`. Se abre con `?sinEtiqueta`: el nombre no va arriba
  del celular sino al costado, como en las demás.
- **Viaje en vivo grabado (pantallas 23 a 29):** no usa celulares. Una pantalla por parte, con su título
  (`data-video-parte`, de 0 a 6): alerta con ubicación, parada y cerca mío, desvío del grupo, desvío
  individual, atraso, posible incidente y métricas y gastos. Al entrar a cada una se ve la foto (con lo
  importante marcado); un clic (el `.paso` escondido) pasa el clip; el siguiente, a la parte que sigue.
  El video es uno solo para las siete: `#video-vivo`, con `video-bau-manu.html?embebido`, que dibuja las
  pantallas de la app donde irían los espejos, sobre el escenario de la demo. Se carga en la pantalla
  anterior (la carátula *Durante*), queda cargado mientras se pasa entre ellas y se descarga al salir; la
  página le manda `postMessage({ mesh: 'ir', n })` con n = 2 × parte (la foto) + 1 si ya se vio el clip.
  Las etiquetas son de Manu Viale (líder) y Bauti Casoria (participante) por `data-izq` / `data-der`, del
  lado de afuera de cada celular (`data-etiquetas="afuera"`) y con el avatar de iniciales que tienen en el
  mapa (`data-avatares`). No lleva la línea "en vivo": en las fotos el medio queda vacío y en los clips el
  video muestra ahí qué pasa de un celular al otro (por ejemplo, *Líder → participante · Alerta de
  peligro*). **Sonidos** (`sonidos-demo.js`, Web Audio, sin archivos): en los clips suena cada aviso que
  llega (un soplido mientras cruza de un celular al otro y, al llegar, "pi-pip" si es un aviso, "pip-pip"
  si lo detecta el motor de eventos, una alarma corta si es urgente —peligro, posible incidente, pedido de
  ayuda— y un arpegio con "Está bien"), cada toque del dedo en la pantalla y, en la foto, los anillos. El
  video le pide el sonido a la página con `postMessage({ mesh: 'sonido', tipo })` y suena en `index.html`,
  que es donde están los clics que habilitan el audio. "Métricas y gastos" es solo foto, con tres celulares en fila y sin etiquetas
  (`data-sin-etiquetas`: lo que muestran es igual para todos): resumen, gastos compartidos y métricas
  avanzadas. El video la arma con un tercer celular que solo se prende en ese capítulo (`tercero` en el
  guion de la app): al llegar, con las pantallas apagadas, los dos celulares se separan y el tercero
  aparece en el centro (y al volver, al revés). Abierto solo, sin `?embebido`, el archivo sigue siendo la
  presentación de los dos celulares con su marco, nombres y carteles.

## Cierre

**Pantalla 36 · Invitación.** Pase con video de fondo y una ruta naranja por la que ya van docentes, familias y
amigos (bolitas blancas con un ícono y el nombre arriba). Se entra sin texto; después, tres frases, una por clic,
que se reemplazan justo debajo del kicker: "¿Nos regalan un minuto más?" → "Hagamos un último viaje." → "Todos
juntos.", y con esa se suman los seis integrantes adelante de la caravana. Acá entra la música, despacio (unos 6
segundos hasta el 50 % con Luz, el 35 % con Finale). Si se vuelve a una pantalla anterior se apaga y se rebobina:
al volver a entrar arranca desde el principio del tema.

**Pantalla 37 · El Viaje Final y la M de Mesh.** Es la última pantalla (`data-final`). Un celular dibujado
con la app (tema claro, mapa satelital) y 8 clics: (el primero) desde el Inicio toca *Viaje YA* y *Auto*, sube
el teclado de Android, se escribe "Buen Pastor" con las teclas iluminándose (las sugerencias reales de Google),
se elige la sugerencia, el mapa va hasta allá e *Ir a este destino* lleva a la sala de espera del viaje *El Viaje
Final*, con Gon → se unen los otros cinco uno por clic (Bautista último), con sonido y un cartel grande a cada lado →
(un clic) *Arrancar viaje* con la ruta real en auto desde la UTN: los seis vuelan a la salida, salen de a uno
(Gon primero), llegan al Buen Pastor y aparece "¡Lo logramos! Llegamos a nuestra meta" → (último clic) se cierra
el cartel, los seis vuelven rápido a la UTN, la ruta se convierte en la M
(cada rueda aparece cuando llega su punta) y el grupo espera junto en la rueda de la salida → la M sale del
celular y el grupo la recorre completa, saliendo de a uno (Gon primero) → queda *MESH* con "Muchas gracias por
su atención.". Desde ahí sigue sola: a los 5 segundos se va el texto, Mesh sube (queda grande, arriba), entran
los seis integrantes con su nombre, después "Gracias a nuestros docentes / familias / amigos" (el "Gracias" en
color de acento) y la firma *El Viaje Final · Córdoba, diciembre de 2026 · UTN FRC*. Durante las preguntas la
caravana sigue recorriendo la M, una sola a la vez (la próxima sale cuando se fue la anterior), y las ruedas
giran despacio. El clic derecho vuelve un paso; un clic en medio de una animación la completa.
La música (`cierre/luz.mp3`) sigue desde la invitación y sube de a poco con cada clic, hasta el 100 % cuando se
une Bautista: cada subida dura unos 4 segundos, así no hay saltos aunque se hagan clics seguidos. En el final sigue
sonando al 100 % (también durante las preguntas): se baja a mano con el volumen de la notebook. Se apaga al
volver a otra pantalla. Para probar otra: `index.html?musica=nombre` usa `cierre/nombre.mp3` (por ejemplo
`?musica=finale`, que va del 35 % al 100 %; Luz, "Luz" de Ciro y los Persas, va del 50 % al 100 %).
Con los celulares, el script lo recibe como `-Musica nombre` (por ejemplo `"Presentar por WiFi.cmd" -Musica finale`).

- Todo lo de esta pantalla está aislado: estilos en `<style id="estilos-cierre">`, lógica en
  `<script id="script-cierre">` y clases e ids con prefijo `ci-`. No toca el motor: escucha los `.paso`
  ocultos de su `<section>`.
- La animación de la M es la de `docs/presentacion/cierre.html` (misma geometría y curvas).

**Archivos que no están en el repo** (el repo es público y no se pueden redistribuir; van en el `.gitignore`
de esta carpeta, como los videos). Sin ellos la pantalla funciona igual: sin mapa se ve un fondo liso y sin
música no suena nada de fondo.

- **Mapa satelital** (`cierre/mapa/`, unos 9 MB): son mosaicos de Google y sus términos no permiten
  redistribuirlos. Se bajan una vez, con `frontend/.env` configurado (usa la key con la que la app muestra
  el mapa), desde la raíz del repo:
  `node docs/presentacion-web/bajar-mapa-cierre.mjs`
- **Música** (`cierre/luz.mp3`): se pasa por fuera del repo y se copia a esa ruta con ese nombre.

**Final.** La pantalla 36 es la última (`data-final`). Con `Ctrl+Alt+Q` desde otra pantalla se salta a su
final ya terminado (Mesh arriba y los agradecimientos); estando en ella, la pantalla se funde a negro
y el título pasa a *Mesh · Hasta pronto*: el script cierra todo en ese momento. Si el script está corriendo,
el primer `Ctrl+Alt+Q` lo atiende él (suelta los celulares y lleva la presentación a la última pantalla) y el
segundo, la página. Si la pantalla final vuelve a traer `<iframe class="cierre">`, se usa esa animación como
antes.

## Sumar pantallas

Cada pantalla es un `<section class="slide">` dentro de `index.html`. Para sumar una, copiar una parecida y cambiar el texto.

- `data-seccion="..."`: nombre de la parte; se ve abajo a la izquierda.
- `data-quien="..."`: quién la presenta (opcional). Si se completa, aparece al lado de la sección.
- `class="paso"`: ese elemento aparece recién con el próximo clic izquierdo.
- `data-celulares`: pantalla de demo con los dos celulares; `data-celulares="izq"` o `"der"`, con uno solo
  (ver arriba). Copiar una de las existentes y cambiar guion y nota.
- Video de fondo: `<video class="fondo" src="videos/archivo.mp4" muted loop playsinline preload="auto" data-velocidad="0.7">`
  más un velo (`velo izq`, `velo abajo` o `velo total`) para que se lea el texto. Arranca al entrar a la
  pantalla y se frena al salir. `data-velocidad` es la cámara lenta: `1` es la velocidad normal.

### Gráficos que se encienden con cada clic

Un paso con `data-evento="x"` le suma a la pantalla la clase `ev-x` mientras está visible. Cualquier pieza
del gráfico con `class="ev ev-x"` aparece en ese momento y desaparece si se retrocede. Así funcionan las
pantallas 4 (cada pregunta enciende a su integrante en el sendero) y 6 (cada alerta aparece en el mapa).
Los nombres disponibles están en el CSS (`.slide.ev-desvio .ev-desvio, ...`); para uno nuevo, sumarlo ahí.

Para dejar un punto sobre una ruta sin calcular coordenadas: `data-ruta="idDelPath" data-ruta-t="0.4"`
(0 = principio de la ruta, 1 = final).

## Videos

Están en `videos/`, con sus créditos y licencia en `CREDITOS.md`. La licencia de Mixkit no permite
redistribuirlos sueltos y el repo es público, así que `videos/` está en el `.gitignore` de esta carpeta y
cada uno los baja con `Bajar videos.cmd`. Para sumar un video nuevo de Mixkit, agregar su nombre y su
número (el que aparece al final de la dirección del video en mixkit.co) en `bajar-videos.ps1`.
