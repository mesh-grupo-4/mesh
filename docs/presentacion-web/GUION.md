# Guion de la defensa — Mesh

Guion para las 38 pantallas de `index.html`. Duración objetivo: **37 minutos**, con unos 3 de margen.

- **Lo que va entre comillas se dice.** No hay que leerlo: es la idea y el tono. Mejor decirlo con
  palabras propias que recitarlo.
- **▸ clic** marca cada clic izquierdo (el que avanza). Si la pantalla tiene puntos que aparecen de a uno, cada clic
  muestra el siguiente; con el último, el próximo clic pasa de pantalla.
- La pantalla dice poco a propósito: **el detalle lo pone quien habla.** Por eso abajo hay números y
  datos que ya no están escritos en las diapositivas.
- `T` muestra el cronómetro, que arranca con el primer clic. Las marcas de tiempo `[mm:ss]` indican
  dónde conviene estar al **terminar** cada bloque.

## Reparto (propuesta, a ajustar)

Los cambios de presentador coinciden con las pantallas "Le pasamos el mouse a quien sigue".

| Bloque | Pantallas | Tiempo | Presenta |
|---|---|---|---|
| 1. El problema y la solución | 1 a 9 | 4:45 | Manuel (PO) |
| 2. Cómo lo construimos | 10 a 14 | 4:00 | Pedro (SM) |
| 3. Mesh, por dentro | 15 a 17 | 3:30 | Un dev |
| 4. Demo en vivo | 18 a 33 | 19:00 | Un narrador con el mouse y dos devs con los celulares (líder y participante) |
| 5. Cierre | 34 a 38 | 5:30 (con ~2:30 del Viaje YA, a ajustar) | Un dev; Gon desde la invitación hasta el final |

**Demo:** quien narra maneja el mouse y nunca toca los celulares. Quienes tienen los teléfonos
solo hacen lo que el narrador va diciendo. Para avanzar se hace clic **en los costados**: un clic sobre
la ventana de un celular es un toque en ese teléfono.

---

## Bloque 1 · El problema y la solución (1 a 9) · 4:45

### 1 · Portada — 0:20
"Buenas tardes. Somos el Grupo 4 de 5K1 y les vamos a presentar Mesh: una app de coordinación grupal en
tiempo real para salir en grupo."
▸ clic

### 2 · Si hay algo que nos define — 0:25
"Porque si hay algo que nos define es que…"
▸ clic "…somos deportistas,"
▸ clic "…somos aventureros,"
▸ clic "…y no nos gusta quedarnos quietos."
▸ clic

### 3 · Salimos en grupo — 0:30
"Y casi siempre que salimos, salimos en grupo."
▸ clic Moto "Una vuelta en moto con amigos…" ▸ clic Bici "…una salida en bici…" ▸ clic Trekking "…o un
trekking en las sierras. Casi nunca lo hacemos solos."
▸ clic

### 4 · Qué es Mesh — 0:20
"Para eso hicimos Mesh: una app para deportes en grupo y en movimiento. Actividades donde la idea es
recorrer un camino, salir de un punto y llegar a otro, todos juntos."
▸ clic

### 5 · El grupo se estira — 0:40
"Pero en el camino, el grupo se estira. Y aparecen tres preguntas:"
▸ clic "¿Quién se quedó atrás?"
▸ clic "¿Quién paró a propósito, a cargar nafta o sacar una foto?"
▸ clic "¿Y quién puede estar en problemas?"
"Hoy eso se resuelve con un grupo de WhatsApp, llamadas y esperando en una banquina."
▸ clic

### 6 · Lo que hay hoy — 0:40
▸ clic "Hay muy buenas apps: Strava, Komoot, Garmin, Google Maps, Life360."
▸ clic "Pero resuelven otra cosa: el rendimiento de cada uno o cómo llegar de un punto a otro."
▸ clic "Ninguna entiende qué le pasa al grupo como conjunto."
▸ clic

### 7 · Mesh mira al grupo — 0:50
"Mesh mira al grupo. En el servidor hay un motor de eventos que compara la posición de cada integrante con
la ruta planificada y avisa solo, sin que nadie tenga que mandar un mensaje. Detecta cuatro situaciones:"
▸ clic "Un desvío de la ruta."
▸ clic "Un atraso respecto del resto del grupo."
▸ clic "Una parada avisada."
▸ clic "Y un posible incidente: alguien que quedó quieto sin avisar."
▸ clic

### 8 · El equipo — 0:30
"Lo hicimos entre seis." (Cada uno levanta la mano cuando aparece su nombre.)
▸ clic ×6, uno por integrante
▸ clic

### 9 · Cómo lo construimos — 0:10 · **[4:45]**
"Ahora les cuento cómo lo construimos." → se pasa el mouse.
▸ clic

---

## Bloque 2 · Cómo lo construimos (10 a 14) · 4:00

### 10 · Lo que nos propusimos — 1:00
"Arrancamos en abril con un estudio inicial y una encuesta a 86 personas que salen en grupo. Lo más
pedido fue justamente esto: planificar el recorrido, saber si alguien se detiene y ver al grupo en vivo."
▸ clic "Eso se convirtió en 87 historias de usuario…"
▸ clic "…en 14 épicas…"
▸ clic "…y tuvimos un cambio de alcance, formal y acordado con el Product Owner: salieron 9 historias
deseables que dependían de servicios de terceros, como la asistencia con IA, y entraron dos épicas
nuevas: el backoffice con reportes y la ayuda en línea."
▸ clic "La regla fue siempre la misma: primero el núcleo, después lo que suma."
▸ clic

### 11 · Scrum — 0:50
"Trabajamos con Scrum, en sprints de 15 días."
▸ clic "Con ceremonias fijas: planning los lunes, review con el PO y retrospectiva."
▸ clic "Todo el backlog en Jira, estimado con Planning Poker; el código en GitHub y la comunicación en
Discord."
▸ clic "Y nada entra a la rama de desarrollo sin code review y sin cumplir la Definition of Done."
▸ clic

### 12 · 13 sprints — 0:50
(La línea se dibuja sola: dejarla terminar.)
"Fueron 13 sprints, de mayo a noviembre. Las bases en los tres primeros: usuarios, grupos, el mapa. Julio
fue receso y mesas, sin desarrollo. Del 6 al 9, el núcleo: tiempo real, alertas, offline y el backend en
la nube. En el 10 hicimos una jornada de muestra con gente real. El 11 y el 12 completaron el producto. Y
el 13 fue un sprint entero de testing."
▸ clic

### 13 · Velocity — 0:50
"Y aprendimos nuestro ritmo. Arrancamos con 11 puntos en el primer sprint y llegamos a 75 en el 11, el
sprint en que entraron las dos épicas nuevas. En total, 294 puntos: 32,7 de promedio en los 9 sprints de desarrollo.
En el 3 arrancamos los viajes y el mapa en vivo, pero esas historias se cerraron recién en el 6. Los otros
huecos son receso, mesas, la jornada de muestra y el testing."
▸ clic

### 14 · Mesh, por dentro — 0:10 · **[8:45]**
"Ahora, cómo está hecho por dentro." → se pasa el mouse.
▸ clic

---

## Bloque 3 · Mesh, por dentro (15 a 17) · 3:30

### 15 · Arquitectura — 1:10
"La arquitectura son tres piezas y un canal en vivo. Una app móvil hecha con Expo y React Native. Un
backend en Node con Express, donde toda entrada se valida con Zod. Y una base PostgreSQL con PostGIS en
Supabase: las distancias y los desvíos se calculan en la base, no en el código. La app y el backend
hablan por Socket.io en tiempo real."
▸ clic "Alrededor: Firebase para la identidad, Google Maps para mapas y rutas, siempre desde el backend
para que las claves nunca lleguen al celular, y OpenStreetMap como respaldo automático si Google no
responde. Cada merge corre las pruebas y despliega al VPS."
▸ clic

### 16 · Motor de eventos — 1:10
"El corazón es el motor de eventos. Cada 5 segundos, cada celular manda su posición. Se valida, se
identifica a la persona y se aplica la privacidad: si alguien no dio su consentimiento o apagó el
compartir, la posición se guarda pero no se publica. Después, PostGIS mide la distancia a la ruta y el
avance de cada uno respecto del grupo. Si hace falta, sale una alerta a todos, en vivo y por notificación."
▸ clic "Así salen las cuatro alertas que vimos al principio. Y sin señal no se pierde nada: las posiciones
quedan en el teléfono y se sincronizan al volver."
▸ clic

### 17 · El producto — 1:10 · **[12:15]**
"Todo eso se traduce en un producto que acompaña la salida completa."
▸ clic "Antes: grupos con invitación por QR, el viaje planificado con clima y gastos, o el Viaje Ya para
salir en el momento."
▸ clic "Durante: el grupo en vivo en el mapa, las alertas automáticas, funciona sin señal y muestra lo que
hay cerca."
▸ clic "Después: métricas, entrenar contra tu propio fantasma, insignias y rachas, y compartir rutas. Por
seguridad vial, moto y auto quedan afuera de todo ranking y comparación de velocidad."
▸ clic "Y para la plataforma: backoffice, reportes y ayuda en cada pantalla."
"Pero mejor que contarlo es mostrarlo."
▸ clic

---

## Bloque 4 · Demo en vivo (18 a 33) · 19:00

Antes de empezar: los dos teléfonos desbloqueados, con datos y el GPS encendido; la sesión del líder
y la del participante ya iniciadas. Si algo falla, el script se maneja con las teclas de
`docs/presentacion/README.md` (`Ctrl+Alt+R` reconecta, `Ctrl+Alt+1/2` deja un solo celular).

Solo el Viaje Ya se muestra con los dos celulares; el viaje en vivo (24 a 30) y el video del entrenamiento (31) son
demos grabadas, sin celulares. Los otros cuatro flujos usan
**uno solo, el del líder (izquierda)**: la presentación lo centra sola y esconde el otro, que sigue
conectado. Quien tiene el celular del participante puede dejarlo en la mesa mientras tanto.

### 18 · Ahora, en vivo — 0:30
"Tenemos dos celulares: a la izquierda, el líder; a la derecha, un participante. Vamos a recorrer siete
flujos."
▸ clic (aparecen los 8) ▸ clic

### 19 · Antes — carátula
Pase sin texto propio: *Antes.* en acento y debajo los dos flujos que siguen. "Primero, lo que pasa antes de salir."
▸ clic

### 20 · Demo 1: Viaje planificado — 3:00 · un celular
En pantalla solo el título y el celular: no hay guion ni "detrás de escena" escritos, todo esto se dice.
- Ruta y paradas: "El líder busca el destino, arma la ruta y agrega paradas."
- Amigos: "Invita al grupo o a amigos sueltos."
- Clima: "Ve el clima del día de la salida."
- Preparativos: "Define qué tiene que llevar cada uno."
- Gastos: "Y los gastos compartidos, para no hacer cuentas después."
Detrás de escena: "La búsqueda y el trazado van por Google Maps desde el backend; si no responde, la ruta
se calcula igual con OpenStreetMap." Si hay tiempo: "Y crear, iniciar o finalizar un viaje es cosa del
líder: el backend lo valida en cada pedido, no solo la pantalla."
▸ clic

### 21 · ¿Y si salimos ya? — pase — Gon — 0:30
Franco termina el viaje planificado y le pasa el mouse a Gon. Tono distendido, sin apurarse: dejar
respirar los remates.

Entra con *No todo se planifica.*
"Bueno, clarísima la explicación de Franco. Pero no todo se planifica. Existe lo espontáneo… y existen
los poco organizados, que te escriben de la nada:"
▸ clic → *¿Y si salimos ya?* (dejar que la frase quede en pantalla un segundo)
"Mesh también pensó en ellos."
▸ clic

### 22 · Demo 2: Viaje Ya — 2:00 · dos celulares — Gon
En pantalla solo el título y los dos celulares: no hay guion ni "detrás de escena" escritos, todo esto se dice.
Líder: Gon (izquierda). Participante: Franco (derecha).

"Vení, Franco." *(Franco se acerca con su celular.)* "Hagamos de cuenta que nos agarró una inspiración
repentina: salir a andar en bici. Ya mismo. Porque si lo planificamos para el sábado… ya sé que el sábado
no me vas a contestar."
"Así que acá, ahora, en la calle, empezamos nuestro viaje. Para eso Mesh tiene el **Viaje YA**."
- Toca *Viaje YA*: "Lo toco, y con unos pocos pasos decidimos qué vamos a hacer…"
- Elige *Bici*: "…salimos en bici…"
- Destino: "…y a dónde vamos. En este caso no tenemos destino. No por indecisos: es que no sabemos si nos
  cansamos a la media cuadra. Así que no definimos recorrido." *(Sin ruta, el grupo se sigue igual en el mapa.)*
- Sala de espera con el QR: "Y ya estamos listos. Franco se suma escaneando el QR, nada más."
  *(Franco escanea; aparece en la lista.)* "Perfecto."
- *Iniciar viaje*: "Arrancamos."
- *Finalizar*: "…y lo finalizamos sin haber hecho ni medio metro." *(pausa para la risa)*
- Si preguntan o hay tiempo: "El QR es único por viaje y vence cuando el viaje arranca. Si quien lo escanea
  no tiene la app, llega a una página que lo guía."

▸ clic (pasa a la demo 3)

### 23 · Durante — carátula
Pase sin texto propio: *Durante.* en acento, con el viaje en vivo y el entrenamiento. "Ahora, en movimiento."
▸ clic

### 24 a 30 · Demo 3: El viaje en vivo — 4:30 (el flujo más importante) · grabada
Son **siete pantallas, una por parte**, y es **demo grabada, no en vivo**: no se tocan los celulares. Se ven
las dos pantallas de la app (`video-bau-manu.html`): a la izquierda Manu, el líder; a la derecha Bauti,
participante. Al entrar a cada pantalla se ve la foto (con lo importante marcado en rojo); un clic pasa el
clip y el siguiente va a la parte que sigue. Lo que se dice es una propuesta.

### 24 · Alerta con ubicación
(foto) "El líder avisa al grupo de un peligro en el camino, con su ubicación."
▸ clic (clip) "Y al participante le llega al instante."
▸ clic

### 25 · Parada y cerca mío
(foto) "El participante pide parar, y el líder lo aprueba o lo rechaza."
▸ clic (clip) "Con *Cerca mío* se ve qué hay alrededor y se le propone al grupo."
▸ clic

### 26 · Desvío del grupo
▸ clic (clip) "Si el grupo se aleja de la ruta, nadie toca nada: llega la alerta."
▸ clic

### 27 · Desvío individual
▸ clic (clip) "Y si es uno solo el que se desvía, el líder lo sabe."
▸ clic

### 28 · Atraso
▸ clic (clip) "Si alguien se queda atrás, también avisa el motor."
▸ clic

### 29 · Posible incidente
▸ clic (clip) "Si alguien queda detenido sin haber avisado una parada, es un posible incidente: el grupo se
entera y la persona puede decir que está bien."
▸ clic

### 30 · Métricas y gastos
Solo foto, con tres celulares y sin líder ni participante: resumen, gastos compartidos y métricas
avanzadas. "Y al terminar, lo mismo para todos: el resumen del viaje, los gastos compartidos ya repartidos
y las métricas avanzadas."
Detrás de escena: "Una posición cada 5 segundos. El desvío lo detecta el motor comparando contra la ruta,
no una persona."
▸ clic

### 31 · Demo 4: Entrenar y competir — 2:30 · un celular, después video
Primero **en vivo con el celular del líder**, en la pestaña **Entrenar**. Desde "Contra el fantasma" el
celular se esconde y corre el video (`videopepi.html`, una simulación de la app de 46 segundos).
▸ clic Circuitos y su evolución: (en el celular, pestaña Entrenar, sección Circuitos) "Esta es la
pestaña de entrenamiento. Las salidas que se repiten sobre el mismo recorrido forman un circuito: el
mejor ritmo, el último y estas barras, que muestran cómo venís evolucionando."
▸ clic Las sesiones de un circuito: (tocar un circuito) "Adentro de un circuito están sus sesiones, cada
salida con su distancia, su ritmo y el tiempo en movimiento. Cualquiera se puede repetir."
▸ clic Contra el fantasma: (arranca el video, ya en la salida) "Esto no se puede hacer en un aula, así
que lo mostramos en una simulación: se sale contra el fantasma, una salida anterior, y la app dice en
vivo si vas adelante o atrás, y por cuánto."
● Modo competitivo: **se enciende solo** cuando el video llega a esa parte (a los 30 segundos) "Y en
modo competitivo, el grupo tiene una clasificación en vivo por distancia. Solo en bici, running y
trekking."
Detrás de escena: "En moto y auto no hay entrenamiento, fantasma ni rankings, por seguridad vial. Y no
es solo la pantalla: el backend lo rechaza."
▸ clic (cuando ya está encendido el último paso, pasa a la pantalla siguiente)

### 32 · Después — carátula
Pase sin texto propio: *Después.* en acento, con las rutas de la comunidad. "Y cuando el viaje termina."
▸ clic

### 33 · Demo 5: Rutas de la comunidad — 2:00 · un celular
▸ clic Compartir: "Una ruta hecha se puede compartir."
▸ clic Explorar: "Se exploran las de otros."
▸ clic Valorar: "Se valoran con Recomiendo o No recomiendo."
▸ clic Usarla de nuevo: "Y se usan como base del próximo viaje."
Detrás de escena: "Sin comentarios a propósito: no queríamos otra red social, sino rutas útiles."
▸ clic

### Demo 6: Perfil (ya no está en `index.html`) — 1:30 · un celular
▸ clic Tus datos ▸ clic Estadísticas e insignias ▸ clic Privacidad
"En el perfil están los datos, la actividad, las insignias y las rachas, y la privacidad. Sin
consentimiento vigente, el backend no publica la posición. Pero el recorrido se guarda igual, para no
perderlo."
▸ clic

### Demo 7: Superadmin (ya no está en `index.html`) — 2:30 · un celular · **[31:15]**
▸ clic Usuarios, grupos y viajes: "Para operar la plataforma hay un backoffice de superadmin."
▸ clic Auditoría: "Cada acción del administrador queda auditada."
▸ clic Reportes: "Y los reportes son solo agregados: sin datos personales, sin posiciones y sin
velocidades."
"Eso es Mesh."
▸ clic (los celulares se esconden)

---

## Bloque 5 · Cierre (34 a 38) · 5:30

### 34 · Lo que nos llevamos — 0:10
→ se pasa el mouse. ▸ clic

### 35 · Conclusiones — 1:30
"Implementamos las 87 historias. No fue sin costo:"
▸ clic "El receso, las mesas y la muestra nos cortaban sprints: ajustamos la capacidad de cada uno, y la
velocidad creció igual."
▸ clic "Era un stack nuevo para casi todos: investigamos antes de implementar y repartimos las historias
entre dos o tres personas."
▸ clic "El primer mapa no alcanzaba: migramos a Google Maps y dejamos OpenStreetMap de respaldo."
▸ clic "El alcance cambió, y lo hicimos de manera formal, con el PO."
▸ clic

### 36 · Lecciones — 1:00
"Si arrancáramos de nuevo…"
▸ clic "Repetiríamos: no reinventar lo que ya existe. El login no lo programamos, lo delegamos en
Firebase; el mapa y las rutas, en Google Maps; los cálculos de distancia, en PostGIS, y la base, en
Supabase. Así pusimos el tiempo en lo que nadie más tiene: la coordinación del grupo en tiempo real y el
motor de eventos. También diseñar primero la API y desplegar temprano. Y cuando dependés de un servicio
externo, tener un plan B, como hicimos con los mapas."
▸ clic "Cambiaríamos: planificar con el calendario académico desde el primer día, registrar cada cambio
de alcance en la WBS, el cronograma y el presupuesto, y probar la tecnología con datos reales antes de
diseñar."
▸ clic

### 37 · Invitación — Gon
Joaco termina las lecciones y le pasa el mouse a Gon. Tono emotivo, lento, mirando al público; dejar que la
música acompañe. Se entra sin texto, solo con la ruta por la que van docentes, familias y amigos; después,
tres frases, una por clic, y cada una reemplaza a la anterior. Entra la música, despacio, y sube de a poco con
cada clic.

**Empezar a hablar todavía en la 35**, antes de pasar: así la pregunta aparece justo cuando se dice.
"Cada uno de ustedes nos acompañó, paso a paso, en estos cinco largos años de carrera. Por eso sé que les
puedo decir…"
▸ clic → entra la 36, sin texto (la ruta con docentes, familias y amigos)
▸ clic → *¿Nos regalan un minuto más?* "…¿nos regalan un minuto más?" *(pausa)*
"Queremos invitarlos a que nos acompañen en este último viaje."
▸ clic → *Hagamos un último viaje.*
"Ustedes y nosotros…"
▸ clic → *Todos juntos.* (los seis se suman adelante de docentes, familias y amigos) "…todos juntos, con Mesh."
▸ clic

### 38 · El Viaje Final y la M de Mesh — Gon — ~2:30 (a ajustar) — **[36:45]**
Un celular con la app en el centro. Cada clic hace una acción en la app. El viaje se llama *El Viaje Final*.
Es la última pantalla. Ir con calma: cada clic, después de decir la frase. Son 8 clics.
▸ clic (uno solo, que dura unos segundos) toca *Viaje YA*, elige *Auto*, sube el teclado y se escribe "Buen
Pastor" (las teclas se iluminan), elige el Paseo del Buen Pastor e *Ir a este destino* → sala de espera con Gon.
Mientras pasa: "Largamos nuestro último viaje… en auto… con destino al Buen Pastor."
Ya en la sala, Gon llama a cada uno; el nombrado levanta la mano o da un paso al frente, y con el clic aparece
en la app (suena y sale su cartel):
"Manu, sumate." ▸ clic se une Manuel
"Pedro, por favor." ▸ clic Pedro
"Joaco…" ▸ clic Joaco
"…gracias. Franco…" ▸ clic Franco
"…y Bauti." ▸ clic Bauti
"Estamos todos. Nos vamos."
▸ clic *Arrancar viaje*: la ruta UTN → Buen Pastor, los seis van a la UTN y salen de a uno hasta que el grupo
llega: "¡Lo logramos! Llegamos a nuestra meta · 6 de 6 en destino" *(no decir nada: que se vea el viaje)*
▸ clic se cierra el cartel, los seis vuelven a la UTN, la ruta se convierte en la M y el grupo la recorre desde la salida, de a uno;
queda *MESH* con "Muchas gracias por su atención." **"Muchas gracias."**
A partir de acá no se toca nada: a los 5 segundos se va el texto, Mesh sube y entran solos, de a uno, los seis
integrantes con su nombre; después "Gracias a nuestros docentes" · "Gracias a nuestras familias" · "Gracias a
nuestros amigos" y la firma. La caravana sigue recorriendo la M durante las preguntas.
(La música de fondo sube con cada clic hasta el 100 % cuando se une Bauti y sigue sonando: se baja a mano con el volumen de la notebook.)
Queda esta pantalla para las preguntas. Al terminar: `Ctrl+Alt+Q`, y la pantalla se funde a negro.

---

## Datos a mano para las preguntas

Ya no están en las pantallas, pero pueden preguntarlos.

| Tema | Respuesta corta |
|---|---|
| **Validación** | Encuesta de abril de 2026 a 86 personas que salen en grupo. Lo más votado: planificar el recorrido en el mapa (48), aviso si alguien se detiene (47) y ver al grupo en tiempo real (45). Problemas antes de salir: demoras para arrancar (39) y falta de confirmación de asistencia (30). |
| **Presupuesto** | USD 138.358 entre mayo y noviembre. Es un proyecto académico sin gastos reales: el presupuesto dimensiona el esfuerzo. Developers: 2.121 h, USD 103.801,74 (76 %). PO: 363 h, USD 19.122,84. SM: 263 h, USD 13.854,84. Costos fijos: 1,1 %. Tarifas: USD 52,68/h para PO y SM, USD 48,94/h para developers. |
| **Riesgos** | 13 riesgos identificados. Los de mayor exposición: rechazo en las tiendas por el GPS en segundo plano (0,48), demanda de otras materias o del trabajo (0,36), observaciones a la arquitectura (0,24) y superar la capa gratuita de los mapas (0,20). Se materializaron tres: la demanda de otras materias, estimaciones inconsistentes y la curva de aprendizaje. La contingencia de los mapas funcionó: quedó implementado el respaldo a OpenStreetMap. |
| **Calidad** | 193 casos de prueba documentados en 28 módulos. 172 operaciones REST documentadas en OpenAPI y verificadas por un test de contrato. CI/CD en cada merge. El S13 fue un sprint de testing con dos integrantes dedicados. Además, pruebas de campo en salidas reales: encontraron errores de trazado y de tracking que las pruebas automáticas no veían. |
| **Escala** | El objetivo es soportar 150 a 200 personas por viaje. La posición llega cada 5 segundos y el mapa se actualiza en menos de 10. |
| **Sin señal** | Las posiciones quedan guardadas en el teléfono y se mandan en lote al reconectar, respetando el orden en el tiempo. No se pierde ningún punto. |
| **¿Por qué Google Maps?** | El mapa y el trazado con OpenStreetMap no alcanzaban. Las claves se usan solo desde el backend, y si Google falla, se usa OpenStreetMap (Nominatim, OSRM y Valhalla) sin cambiar nada en la app. |
| **Privacidad** | Consentimiento informado con versión del texto aceptado. Cada persona decide, viaje por viaje, si comparte su ubicación. Apagado, el GPS se guarda pero no se publica ni se evalúa. Los accesos a la posición quedan registrados. |
| **Seguridad vial** | Moto y auto están excluidos de rankings, fantasma y cualquier comparación de velocidad. Lo controla el backend, no solo la pantalla. |
| **Roles** | Solo líder y participante dentro del grupo. Si el líder se va, el rol pasa al integrante más antiguo. El superadmin es un rol de la plataforma, no del grupo, y nunca ve ubicaciones. |
| **Uso de IA** | Como herramienta de desarrollo, con una política de uso y siempre con revisión humana: no se integra nada que el equipo no entienda. |
