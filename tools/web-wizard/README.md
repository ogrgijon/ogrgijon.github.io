# Asistente web de Merekai

Una conversación guiada, a modo de *brainstorming*, para que una persona descubra y explique cómo quiere su página web. No hace falta saber de tecnología. Al terminar, entrega un archivo **`.mwd` (Merekai Web Designer)**: Markdown normal, con otra extensión, que recoge todo lo hablado. También prepara un **`.txt` breve** con lo que queda pendiente de su parte.

- **Páginas:** `/es/tools/web-wizard/` y `/tools/web-wizard/`
- **Estado:** construida. Este documento explica qué hace, por qué y cómo cambiarla.

## Índice

- **La idea:** [Para quién es](#para-quién-es) · [Principios](#principios) · [Recorrido](#recorrido)
- **El contenido:** [Preguntas](#preguntas) · [Árbol de opciones](#árbol-de-opciones) · [Marcador](#marcador-de-complejidad) · [Aspecto](#aspecto) · [Pantallas](#pantallas) · [Textos](#textos) · [Validación](#validación)
- **El resultado:** [Recomendaciones](#recomendaciones) · [El archivo `.mwd`](#el-archivo-mwd) · [Lo pendiente del cliente](#lo-pendiente-del-cliente) · [Pantalla de resultado](#pantalla-de-resultado)
- **La construcción:** [Requisitos](#requisitos) · [Archivos](#dónde-está-cada-cosa) · [Cómo funciona por dentro](#cómo-funciona-por-dentro) · [Casos delicados](#casos-delicados) · [Pruebas](#pruebas)

## Para quién es

| Persona | Llega con | Se va con |
|---|---|---|
| Quien tiene una idea y no sabe explicarla | Una intuición | Una descripción ordenada y una lista de decisiones |
| Quien va a encargar una web | Dudas sobre qué pedir | Un documento para enseñar a distintos profesionales |
| Quien la hará por su cuenta | Ganas de empezar | Un punto de partida y las tareas pendientes |
| Quien construye webs para otros | Una reunión por preparar | Las preguntas básicas ya contestadas |

No diseña la web, no calcula precios en euros ni comprueba si un dominio está libre.

## Principios

1. **Preguntar como una persona.** Una idea por paso, sin jerga y con ejemplos.
2. **«No lo sé» es una respuesta válida.** Solo son obligatorios el tipo de web y el sector. Lo que falte aparece en el `.mwd` como pendiente, nunca inventado.
3. **Separar lo dicho de lo sugerido.** Las respuestas y las recomendaciones van en partes distintas del archivo.
4. **Todo ocurre en el navegador.** Sin servidor, cuentas, cookies ni envío de datos.
5. **Decidir o confiar.** Páginas, contenido, menú, pie y estilo se pueden definir al detalle o dejar en «Lo dejo a tu inspiración».
6. **Ver las consecuencias.** Cada respuesta mueve un marcador de dificultad, coste, tiempo y complejidad legal, siempre con su motivo.
7. **Preguntar antes que suponer.** El sector no decide nada: una web de psicología puede no llevar citas ni pedir datos. Lo que solo es probable se ofrece como «Idea», sin marcar y sin puntos.
8. **No se vende nada.** El archivo es de quien lo crea y puede llevarlo a cualquier profesional, plataforma o IA.

## Recorrido

Portada breve → 12 pasos → repaso → resultado y descarga.

| # | Paso | Campos | Obligatorio |
|---|---|---|---|
| 1 | Tipo de web | `type`, `type_other`, `subtype` | Sí (el subtipo, no) |
| 2 | Sector | `sector`, `sector_other`, `specialty` y, según el sector, `practice` u `others_work` | Sí (solo el sector) |
| 3 | A tu medida | Los del tipo elegido | No |
| 4 | Nombre y dominio | `name`, `tagline`, `domain_status`, `domain` | No |
| 5 | Público y objetivo | `audience`, `reach`, `action` y cómo se hará (`contact_how`, `buy_how`, `booking_how`) | No |
| 6 | Páginas y contenido | `pages_mode`, `pages`, `pages_other`, `content_mode`, `content` | No |
| 7 | Menú y pie | `nav_mode`, `footer_mode` y sus detalles | No |
| 8 | Funciones | `features` | No |
| 9 | Estilo | `style`, `references`, `avoid` | No |
| 10 | Material disponible | `ready` | No |
| 11 | Puesta en marcha | `how`, `updates`, `deadline` | No |
| 12 | La web de tus sueños | `dream` | No |

Esta tabla recoge los campos fijos. Los condicionales están en el [árbol de opciones](#árbol-de-opciones).

El **repaso** muestra todas las respuestas, y cada una se puede corregir sin rehacer el recorrido.

## Preguntas

Los identificadores (`así`) son iguales en los dos idiomas. No deben cambiar una vez publicados, porque acaban en los archivos `.mwd`.

### 1. ¿Qué tipo de web quieres?

- `portfolio`: Personal o portfolio
- `presentation`: Presentación de un negocio, proyecto o asociación
- `blog`: Blog
- `shop`: Tienda
- `other`: Otro tipo → ofrece algunas ideas y el cuadro «¿Cuál?» (`type_other`), obligatorio si no encaja ninguna

### 2. ¿En qué sector te mueves?

Son 28, agrupados por familias:

- **Cultura y comunicación:** `audiovisual` Cine y audiovisual · `music` Música y sonido · `arts` Arte, diseño y cultura · `publishing` Libros, prensa y edición · `marketing` Marketing y comunicación
- **Turismo, ocio y eventos:** `tourism` Turismo y alojamiento · `hospitality` Restauración · `events` Eventos y celebraciones · `sport` Deporte
- **Salud, educación y personas:** `psychology` Psicología · `health` Salud y bienestar · `beauty` Belleza y estética · `education` Educación · `nonprofit` Asociaciones y ONG
- **Comercio y productos:** `sales` Tiendas y comercio · `fashion` Moda y complementos · `food` Agricultura y alimentación · `realestate` Inmobiliaria · `motor` Motor y transporte · `animals` Animales
- **Técnica, oficios y servicios:** `engineering` Ingeniería e industria · `technology` Tecnología · `construction` Arquitectura y construcción · `trades` Oficios y reparaciones · `science` Ciencia e investigación · `legal` Derecho y asesoría · `finance` Finanzas y seguros
- **¿Ninguno encaja?:** `other` Otro

`other` abre un cuadro de texto (`sector_other`), obligatorio en ese caso.

### 3. A tu medida

`activity`: ¿formará parte de una actividad económica? Se pregunta en todos los tipos menos `shop`. Además, entre una y cuatro preguntas que dependen del tipo y del subtipo. Están en la [rama 1](#rama-1-tipo-de-web).

### 4. ¿Cómo se llama?

- `name`: nombre de la web, marca o persona. Si aún no existe, se deja en blanco.
- `tagline`: «Explícalo en una frase».
- `domain_status`: ¿Tienes dominio?
  - `owned`: Sí, ya es mío → pide `domain`
  - `wanted`: No, pero sé cuál quiero → pide `domain`
  - `none`: Todavía no

Una ayuda breve explica qué es un dominio. El campo acepta `https://www.ejemplo.es/` y lo reduce a `ejemplo.es`; admite tildes y eñes. **No se comprueba si está libre**, porque obligaría a consultar un servicio externo; el resultado recuerda que hay que mirarlo.

### 5. ¿A quién quieres llegar y para qué?

- `audience`: «Describe a esa persona» (texto).
- `reach`: `local` Mi zona · `national` Todo el país · `world` Cualquier lugar
- `action`: qué debería hacer al llegar, por orden de importancia. `contact` Escribirme o llamarme · `buy` Comprar · `book` Reservar · `read` Leer · `join` Participar o suscribirse · `discover` Conocer mi trabajo

### 6. ¿Qué páginas te imaginas?

Primero se elige entre `choose` (Quiero elegirlas) e `inspire` (Lo dejo a tu inspiración). Al elegirlas, solo aparece marcada «Inicio». Las habituales de cada tipo se ofrecen sin marcar; las que añaden el subtipo y el sector llevan la etiqueta «Idea». `pages_other` permite escribir más.

| Tipo | Páginas que se ofrecen |
|---|---|
| `portfolio` | Inicio, Trabajos, Sobre mí, Contacto |
| `presentation` | Inicio, Qué hacemos, Quiénes somos, Contacto |
| `blog` | Inicio, Artículos, Temas, Acerca de |
| `shop` | Inicio, Catálogo, Carrito y pago, Envíos y devoluciones, Contacto |
| `other` | Inicio, Acerca de, Contacto |

Si se cambia el tipo después, se ofrecen las del nuevo tipo y se conservan las que se hubieran marcado a mano.

Después se decide el contenido: `define`, página a página, o `inspire`. Ver la [rama 5](#rama-5-páginas-y-contenido).

### 7. ¿Cómo serán el menú y el pie?

Cada uno se define o se deja a la inspiración, por separado. Ver la [rama 6](#rama-6-menú-y-pie).

### 8. ¿Qué debería poder hacer?

`form` Formulario de contacto · `blog` Blog o noticias · `gallery` Galería · `shop` Pago en línea · `booking` Reservas o citas · `members` Zona privada · `languages` Varios idiomas · `newsletter` Boletín · `map` Mapa y cómo llegar · `app` Herramienta propia en línea

`analytics`: ¿quieres medir las visitas? `no` · `simple` sin cookies · `detailed` con detalle o para publicidad.

El texto de ayuda invita a marcar solo lo necesario el primer día.

### 9. ¿Qué debería sentir quien la visite?

- `style`: `sober` Confianza · `warm` Cercanía · `visual` Admiración · `bold` Sorpresa · `inspire` Lo dejo a tu inspiración
- `references`: webs que te gustan y por qué.
- `avoid`: lo que no quieres ver.

### 10. ¿Qué tienes ya?

`logo` Logotipo y colores · `texts` Textos · `photos` Fotografías · `hosting` Alojamiento · `current` Una web que quiero renovar

### 11. ¿Cómo la sacamos adelante?

- `how`: `self` Yo, sin programar · `code` Yo, programando · `delegate` Con ayuda profesional · `unsure` No lo sé
- `updates`: `rarely` Casi nunca · `monthly` Alguna vez al mes · `weekly` Todas las semanas
- `deadline`: ¿hay alguna fecha importante? (texto)

### 12. ¿Cómo es la web de tus sueños?

`dream`: texto libre para todo lo que no haya cabido antes.

## Árbol de opciones

Cada respuesta abre solo las preguntas que le corresponden. Quien quiere un blog no ve nada de envíos, y quien vende no tiene que explicar cuántos autores habrá.

### Cómo se lee

- `→` abre una pregunta nueva; `+` añade algo al resultado; `idea` se ofrece sin marcar y no puntúa.
- `(una)` admite una respuesta; `(varias)`, las que hagan falta; `(por orden)`, las que hagan falta, de más a menos importante; `(texto)`, respuesta libre.
- Las preguntas de las ramas son **opcionales**, salvo los cuadros de «Otro» indicados en los pasos 1 y 2.
- Un mismo dato nunca se pregunta dos veces, aunque varias ramas puedan abrirlo. Las pruebas recorren todas las combinaciones de tipo, sector y especialidad.

### Vista general

```text
Inicio
├── 1. Tipo ─────────── portfolio · presentation · blog · shop · other
│   └── Subtipo ─────── cambia con el tipo
├── 2. Sector ───────── 28 sectores en familias
│   └── Especialidad ── cambia con el sector
├── 3. A tu medida ──── preguntas propias del tipo
├── 4. Nombre y dominio
│   └── ¿Tienes dominio? ── owned · wanted · none
├── 5. Público y objetivo
│   └── Acción ──────── pregunta cómo se hará
├── 6. Páginas ──────── elegirlas · lo dejo a tu inspiración
│   └── Contenido ───── página a página · lo dejo a tu inspiración
├── 7. Menú y pie
│   ├── Menú ────────── definirlo · lo dejo a tu inspiración
│   └── Pie ─────────── definirlo · lo dejo a tu inspiración
├── 8. Funciones
│   └── Cada función abre sus detalles
├── 9. Estilo ───────── cuatro sensaciones · lo dejo a tu inspiración
├── 10. Material
│   └── ¿Renuevas una web? ── dirección y qué conservar
├── 11. Puesta en marcha
│   └── ¿Quién la hará? ── self · code · delegate · unsure
├── 12. La web de tus sueños
└── Repaso → Resultado → archivo .mwd
```

### Rama 1: tipo de web

El subtipo (`subtype`) aparece en el paso 1. El resto se pregunta en el paso 3, «A tu medida».

```text
¿Qué tipo de web quieres?
│
├── portfolio · Personal o portfolio
│   ├── subtype (una)
│   │   ├── cv ············ Currículum               + página «Trayectoria»
│   │   ├── creative ······ Trabajos creativos       + página «Ficha de cada trabajo»
│   │   ├── personal ······ Marca personal           + página «Servicios»
│   │   ├── student ······· Estudios o primer empleo + página «Formación»
│   │   └── other ········· Otro (texto)
│   ├── → works (una) ¿Cuántos trabajos enseñarás al principio?
│   │   └── few 1 a 5 · some 6 a 20 · many más de 20
│   └── → cv_download (una) ¿Quieres ofrecer tu currículum en PDF?
│       └── yes · no
│
├── presentation · Presentación
│   ├── subtype (una)
│   │   ├── local ········· Negocio con local        + página «Dónde estamos»
│   │   ├── services ······ Profesional o consulta   + página «Preguntas frecuentes»
│   │   ├── company ······· Empresa                  + página «Casos o clientes»
│   │   ├── project ······· Proyecto o producto      + página «Cómo funciona»
│   │   ├── association ··· Asociación o colectivo   + página «Participa»
│   │   ├── event ········· Evento                   + página «Programa»
│   │   └── other ········· Otro (texto)
│   ├── → lead (por orden) ¿Qué debería verse primero?
│   │   └── offer lo que ofreces · people quiénes sois · results resultados · place el lugar
│   ├── → prices (una) ¿Mostrarás precios?
│   │   └── yes sí · from «desde…» · no
│   └── si subtype = event
│       └── → event_date (texto) ¿Cuándo y dónde será?
│
├── blog · Blog
│   ├── subtype (una)
│   │   ├── diary ········· Personal
│   │   ├── topic ········· Especializado en un tema
│   │   ├── news ·········· Noticias o revista       + página «Quiénes escriben»
│   │   ├── lessons ······· Guías y tutoriales       + página «Por dónde empezar»
│   │   └── other ········· Otro (texto)
│   ├── → authors (una) ¿Quién escribirá?
│   │   └── one una persona · several varias
│   ├── → formats (por orden) ¿Qué publicarás?
│   │   └── text textos · photo fotografía · audio pódcast · video vídeo
│   └── → comments (una) ¿Quieres comentarios?
│       └── yes · no
│
├── shop · Tienda
│   ├── subtype (una)
│   │   ├── physical ······ Productos físicos
│   │   ├── custom ········ Piezas por encargo       + página «Cómo encargar»
│   │   ├── digital ······· Descargas o cursos       + página «Acceso a las compras»
│   │   ├── vouchers ······ Bonos o servicios        + página «Condiciones de uso»
│   │   └── other ········· Otro (texto)
│   ├── → catalogue (una) ¿Cuántos productos tendrás?
│   │   └── few 1 a 20 · some 21 a 200 · many más de 200
│   ├── → buy_how (varias) ¿Dónde se comprará?   ver la rama 9
│   ├── → payments (varias) ¿Cómo se podrá pagar?   solo si se compra en la propia web
│   │   └── card tarjeta · bizum · paypal · transfer transferencia
│   ├── → sells_now (una) ¿Ya vendes?
│   │   └── no · offline en persona · online en otra plataforma
│   └── si subtype = physical o custom y se compra en la web o por encargo
│       └── → shipping (una) ¿Hasta dónde enviarás?
│           └── pickup solo recogida · national España · eu Unión Europea · world todo el mundo
│
└── other · Otro tipo
    ├── subtype (una)
    │   ├── booking ······· Reservas o citas         → booking_how
    │   ├── community ····· Comunidad o foro         + función members
    │   ├── learning ······ Formación en línea       idea: members
    │   ├── directory ····· Directorio o buscador    + página «Buscar»
    │   ├── tool ·········· Herramienta en línea     + función app
    │   ├── landing ······· Una sola página          + solo página «Inicio»
    │   └── other ········· Ninguna de estas → type_other (texto, obligatorio)
    └── → similar (texto) ¿Conoces alguna web parecida?
```

#### Si no sabe qué tipo elegir

Bajo las opciones hay un enlace, «No lo tengo claro», que abre una ayuda. Propone un tipo y la persona lo confirma o lo cambia.

```text
¿Vas a cobrar algo dentro de la web?
├── Sí → shop
└── No → ¿Vas a publicar a menudo?
         ├── Sí → blog
         └── No → ¿De qué trata sobre todo?
                  ├── De mí o de mi trabajo ─────────── → portfolio
                  ├── De un negocio, grupo o proyecto ─ → presentation
                  └── De otra cosa ──────────────────── → other
```

### Rama 2: sector

La especialidad (`specialty`) es opcional y siempre incluye «Otra» con texto libre (`specialty_other`). El sector solo aporta ideas y páginas posibles. Los avisos legales dependen de lo que se contesta, no del sector.

| Sector | Especialidades | Aporta |
|---|---|---|
| `audiovisual` Cine y audiovisual | `film` Cine y producción · `video` Vídeo para empresas · `animation` Animación y videojuegos · `channel` Canal en línea · `acting` Interpretación y doblaje · `festival` Festival o muestra · `cinema` Sala de cine | página «Proyectos» · idea `gallery` |
| `music` Música y sonido | `band` Artista o grupo · `producer` Producción y estudio · `label` Sello o distribución · `podcast` Pódcast y radio · `teacher` Clases de música · `venue` Sala de conciertos | página «Fechas y conciertos» · idea `gallery` |
| `arts` Arte, diseño y cultura | `visual` Artes visuales · `photography` Fotografía · `design` Diseño · `craft` Artesanía · `stage` Artes escénicas · `museum` Museo o sala de exposiciones | idea `gallery` |
| `publishing` Libros, prensa y edición | `author` Autoría · `publisher` Editorial · `bookshop` Librería · `press` Prensa y revistas · `translation` Traducción y corrección | página «Catálogo» · idea `blog` |
| `marketing` Marketing y comunicación | `agency` Agencia · `social` Redes sociales · `branding` Marca e identidad · `ads` Posicionamiento y anuncios | página «Casos» |
| `tourism` Turismo y alojamiento | `rural` Casa rural · `hotel` Hotel u hostal · `apartment` Apartamento turístico · `camping` Camping o albergue · `guide` Guía turística · `activities` Actividades y excursiones | página «Alojamientos o actividades» · idea `booking` · idea `map` · idea `languages` |
| `hospitality` Restauración | `restaurant` Restaurante · `bar` Bar o sidrería · `cafe` Cafetería o pastelería · `catering` Catering · `takeaway` Comida para llevar | página «Carta» · idea `booking` · idea `map` |
| `events` Eventos y celebraciones | `wedding` Bodas · `party` Fiestas y animación · `corporate` Eventos de empresa · `fair` Ferias y congresos · `equipment` Sonido, luces y carpas | página «Casos» · idea `form` · idea `gallery` |
| `sport` Deporte | `gym` Gimnasio o estudio · `club` Club deportivo · `trainer` Entrenamiento personal · `outdoor` Montaña y aventura · `race` Pruebas y competiciones | página «Programa» · idea `booking` |
| `psychology` Psicología | `adults` Adultos · `children` Infancia · `couples` Pareja y familia · `work` Organizaciones | idea `booking` |
| `health` Salud y bienestar | `clinic` Clínica · `dental` Odontología · `physio` Fisioterapia · `nutrition` Nutrición · `wellness` Yoga y bienestar · `pharmacy` Farmacia y óptica | idea `booking` |
| `beauty` Belleza y estética | `hair` Peluquería o barbería · `aesthetics` Estética · `makeup` Maquillaje · `tattoo` Tatuaje | idea `booking` · idea `gallery` |
| `education` Educación | `school` Centro educativo · `academy` Academia · `tutor` Clases particulares · `online` En línea · `languages` Idiomas | página «Cursos» |
| `nonprofit` Asociaciones y ONG | `social` Social · `culture` Cultural · `sport` Deportiva · `nature` Naturaleza · `neighbours` Vecinal | página «Participa» · página «Transparencia» |
| `sales` Tiendas y comercio | `retail` Tienda de barrio · `wholesale` Mayorista · `home` Hogar y decoración · `electronics` Electrónica · `secondhand` Segunda mano | página «Catálogo» |
| `fashion` Moda y complementos | `clothes` Ropa · `shoes` Calzado · `jewellery` Joyería y bisutería · `custom` A medida | página «Catálogo» · idea `gallery` |
| `food` Agricultura y alimentación | `farm` Producción · `processed` Elaborados · `drinks` Bebidas · `market` Venta directa | página «Origen» · aviso `allergens` |
| `realestate` Inmobiliaria | `agency` Agencia · `owner` Particular · `rental` Alquiler · `developer` Promotora | página «Catálogo» · idea `form` |
| `motor` Motor y transporte | `dealer` Compraventa de vehículos · `workshop` Taller · `hire` Alquiler de vehículos · `moving` Mudanzas y reparto · `passengers` Taxi y viajeros | idea `form` |
| `animals` Animales | `vet` Veterinaria · `grooming` Peluquería y cuidado · `training` Adiestramiento · `shelter` Protectora | idea `form` |
| `engineering` Ingeniería e industria | `civil` Civil · `industrial` Industrial · `energy` Energía · `environment` Medioambiente | página «Proyectos» |
| `technology` Tecnología | `software` Software · `data` Datos e IA · `support` Soporte · `security` Ciberseguridad | página «Casos» |
| `construction` Arquitectura y construcción | `architecture` Arquitectura · `building` Obra · `renovation` Reformas · `interior` Interiorismo | página «Proyectos» · idea `gallery` |
| `trades` Oficios y reparaciones | `plumbing` Fontanería y calefacción · `electricity` Electricidad · `carpentry` Carpintería · `cleaning` Limpieza · `gardening` Jardinería | idea `form` |
| `science` Ciencia e investigación | `group` Grupo de investigación · `lab` Laboratorio · `outreach` Divulgación · `researcher` Perfil personal | página «Proyectos» · idea `blog` |
| `legal` Derecho y asesoría | `lawyer` Abogacía · `tax` Fiscal · `labour` Laboral · `paperwork` Trámites | idea `form` |
| `finance` Finanzas y seguros | `insurance` Seguros · `advice` Asesoramiento financiero · `mortgages` Hipotecas · `accounting` Contabilidad | página «Preguntas frecuentes» · idea `form` |

Preguntas propias de algunos sectores:

- **`practice`** (psicología, salud, derecho y finanzas) y **`practice_reg`** (veterinaria y arquitectura): ¿ofrecerás servicios profesionales? «Sí» añade el aviso de profesión regulada; «no» significa que la web solo informa.
- **`others_work`** (arte, audiovisual, música y edición): ¿publicarás obras de otras personas? «Sí» añade el aviso de derechos de autor.
- **Turismo:** cada especialidad añade el aviso de registro turístico.
- **Dónde ocurre cada cosa:** ver la [rama 9](#rama-9-en-la-web-o-en-otra-plataforma).

### Rama 3: dominio

```text
¿Tienes dominio?
├── owned · Sí, ya es mío
│   ├── → domain (texto) ¿Cuál es?
│   └── → domain_access (una) ¿Puedes entrar en la cuenta donde se registró?
│       ├── yes
│       └── no · unsure ── + pendiente «Recuperar el acceso al dominio»
├── wanted · No, pero sé cuál quiero
│   ├── → domain (texto) ¿Cuál?
│   ├── → domain_alt (texto) ¿Y si está ocupado?
│   └── + pendiente «Comprobar si está libre y registrarlo»
└── none · Todavía no
    └── + pendiente «Elegir y registrar un dominio»
```

### Rama 4: acción principal

```text
¿Qué debería hacer quien llegue?
├── contact ··· → contact_how (una) ¿Cómo te contactarán?
│               ├── direct ····· por teléfono, correo o mensajería: resta
│               └── form · both  + función form
├── buy ······· → buy_how, si el tipo no es shop   ver la rama 9
├── book ······ → booking_how, si no se ha preguntado ya   ver la rama 9
├── join ······ idea: newsletter
├── read ······ idea: blog
└── discover ·· nada
```

### Rama 5: páginas y contenido

```text
Las páginas
├── inspire · Lo dejo a tu inspiración
│   └── + las habituales y las del árbol pasan a «Sugerencias»
└── choose · Quiero elegirlas
    ├── → pages (varias) solo Inicio marcada; el resto se ofrece
    ├── → pages_other (texto) ¿Alguna más?
    └── → content_mode · Lo que cuenta cada una
        ├── inspire · Lo dejo a tu inspiración
        └── define · Quiero definirlo página a página
            └── por cada página elegida
                ├── ¿Qué debería incluir? (varias)
                └── ¿Qué quieres contar aquí? (texto)
```

Cada página ofrece solo los bloques que tienen sentido en ella:

```text
├── Inicio ············ bienvenida · presentación · destacados · novedades · opiniones
│                       clientes · cifras · vídeo · invitación a dar el paso
├── Trabajos ·········· listado · filtros · galería · presentación
├── Qué hacemos ······· listado · explicación · proceso · precios · preguntas · invitación
├── Quiénes somos ····· historia · valores · personas · cronología · clientes · vídeo
├── Contacto ·········· formulario · dirección, teléfono y horario · mapa · preguntas
├── Artículos ········· listado · filtros · novedades · alta en el boletín
├── Catálogo ·········· listado · filtros · precios · destacados
└── …y así hasta las 32 páginas: lista completa en «pages» y «blocks» de web_wizard.yml
```

Una página sin contenido definido aparece como pendiente, con su nombre. Las de `pages_other` se anotan como texto y no tienen bloques propios.

### Rama 6: menú y pie

```text
El menú de navegación
├── inspire · Lo dejo a tu inspiración
└── define · Quiero definirlo
    ├── → nav_style (una) ¿Cómo te lo imaginas?
    │   ├── classic ··· logo a un lado y enlaces al otro
    │   ├── centered ·· logo en medio y enlaces debajo
    │   ├── compact ··· un botón que despliega el menú  + aviso sobre páginas escondidas
    │   └── side ······ una columna siempre visible
    ├── → nav_items (varias) ¿Qué páginas saldrán en él?   solo si se han elegido páginas
    ├── → nav_extras (varias) ¿Y algo más?
    │   ├── button ···· → nav_button (texto) ¿Qué dirá el botón?
    │   ├── language ·· + función languages
    │   ├── login ····· + función members
    │   └── search · phone · social · cart
    └── → nav_sticky (una) Al bajar por la página, ¿sigue a la vista?   yes · no

El pie de página
├── inspire · Lo dejo a tu inspiración
└── define · Quiero definirlo
    ├── → footer_style (una) ¿Cómo te lo imaginas?
    │   ├── minimal ··· una sola línea
    │   ├── columns ··· varias columnas de enlaces
    │   └── closing ··· un gran mensaje de cierre
    ├── → footer_items (varias) ¿Qué llevará?
    │   ├── map ······· + función map
    │   ├── newsletter  + función newsletter
    │   └── menu · contact · hours · social · legal · credits
    └── → footer_text (texto) ¿Una frase para despedirte?
```

#### «Lo dejo a tu inspiración»

Es una respuesta, no un hueco. Lo que se deja así:

- no aparece en «Pendiente»;
- se reúne en el apartado «A tu inspiración» del `.mwd`, que da libertad para proponer respetando lo demás;
- se escribe como `"inspire"` en los metadatos, para que también lo entienda una IA.

En inglés: *I'll leave it to your inspiration*.

### Rama 7: funciones

Los detalles se abren tanto en las funciones marcadas como en las deducidas. Si la persona descarta una deducida, desaparecen de la lista la función y sus preguntas.

```text
¿Qué debería poder hacer?
├── con form, booking, members, shop o app
│   └── → data_kind (varias) ¿Qué datos pedirá la web?
│       ├── basic ····· nombre y contacto: resta en lo legal si es lo único
│       ├── health ···· + aviso de datos de salud
│       └── minors ···· + aviso de menores
├── form · Formulario de contacto
│   └── → form_purpose (una): general consultas · quote presupuestos · both ambas
├── blog · Blog o noticias
│   └── sin preguntas; si el tipo es blog, ya se han hecho en «A tu medida»
├── gallery · Galería
│   └── → gallery_media (una): photos fotos · videos vídeos · both ambos
├── shop · Pago en línea
│   └── si el tipo no es shop → catalogue y payments (las mismas de la rama 1)
├── booking · Reservas o citas
│   ├── → booking_what (una): appointment cita · table mesa · room alojamiento · class clase
│   └── → booking_pay (una): none sin pago · deposit señal · full pago completo
├── members · Zona privada
│   ├── → members_who (una): clients clientela · members socios · students alumnado · team equipo
│   └── → members_join (una): open registro libre · invite solo con invitación
├── languages · Varios idiomas
│   └── → languages_list (texto) ¿Cuáles? ¿Quién traducirá?
├── newsletter · Boletín
│   └── → newsletter_rate (una): weekly semanal · monthly mensual · occasional de vez en cuando
├── map · Mapa y cómo llegar
│   ├── → map_kind (una): link imagen con enlace · interactive interactivo, con posible aviso de cookies
│   └── → map_places (una): one un lugar · several varios · area zona de servicio
└── app · Herramienta propia en línea
    ├── → app_task (texto) ¿Qué problema resuelve?
    └── → app_accounts (una) ¿Habrá cuentas de usuario?: yes · no · unsure
```

### Rama 8: material y puesta en marcha

```text
¿Qué tienes ya?
├── logo · texts · photos · hosting ── lo no marcado pasa a «Pendiente»
└── current · Una web que quiero renovar
    ├── → current_url (texto) ¿Cuál es?
    └── → current_keep (texto) ¿Qué conservarías y qué cambiarías?

¿Quién la hará?
├── self · Yo, sin programar
├── code · Yo, programando
│   └── → stack (texto) ¿Con qué tecnologías te manejas?
├── delegate · Con ayuda profesional
│   └── → help (varias): design diseño · build desarrollo · content textos y fotos · care mantenimiento
└── unsure · No lo sé
```

### Rama 9: en la web o en otra plataforma

Vender, reservar o publicar no siempre ocurre en la propia web. Se pregunta dónde y, salvo en las preguntas de una sola respuesta, se pueden marcar varias opciones.

| Pregunta | Cuándo aparece | En la propia web | Fuera |
|---|---|---|---|
| `buy_how` ¿Dónde se comprará? | Tipo `shop` o acción `buy` | + función `shop` | Otra plataforma → `sell_where` (Amazon, Etsy, Vinted, Bandcamp… según el sector) · por encargo · en persona |
| `booking_how` ¿Cómo se reservará? | Turismo, restauración, subtipo `booking` o acción `book` | + función `booking` | Otra plataforma → `booking_where` (Booking.com, Airbnb, TheFork, Doctoralia… según el sector) · por teléfono |
| `orders_how` ¿Habrá pedidos? | Restauración | + función `shop` | Glovo, Just Eat, Uber Eats · por teléfono |
| `tickets` ¿Cómo se conseguirán las entradas? | Festivales, salas, conciertos, museos, ferias, competiciones y eventos | + función `shop` | Eventbrite, Ticketmaster · en taquilla |
| `donations` ¿Se podrá donar? | Asociaciones y ONG | + función `shop` | Teaming, GoFundMe · transferencia |
| `classes_where` ¿Dónde se darán las clases? | Educación o subtipo `learning` | + función `members` | Moodle, Classroom, Udemy · videollamada · en persona |
| `ads_where` ¿Dónde se verán los anuncios? | Inmobiliaria y motor | Suma puntos | Idealista, Fotocasa, Coches.net, Wallapop |
| `media_where` ¿Dónde estarán los vídeos o el audio? | Audiovisual, música, blogs con audio o vídeo y galerías con vídeo | Suma puntos | YouTube, Spotify, Bandcamp, iVoox |

- **Fuera** resta puntos y, en las plataformas, añade el pendiente «Reunir los enlaces» y un consejo sobre comisiones y datos. `media_where` solo recomienda un servicio especializado.
- **En los dos sitios** suma: hay que mantener a la par existencias, calendarios o anuncios.
- Una tienda no cobra en línea hasta que se dice. `payments` solo aparece si se compra en la propia web, y `shipping`, también por encargo.
- `move`: si ya se vende en otra plataforma, pregunta si se traerán los productos a la web.
- Los nombres de plataformas son ejemplos, no recomendaciones. Conviene revisarlos de vez en cuando.

### Qué cambia cada rama en el resultado

| Si… | Entonces… |
|---|---|
| Subtipo `landing` | Se propone una sola página, con secciones |
| Subtipo `directory` | Tecnología `cms`, salvo que haya función `app` o `shop` |
| `works`, `catalogue` = `many` | Aviso: harán falta categorías y un buscador |
| `formats` incluye `audio` o `video` | Aviso: conviene alojarlos en un servicio especializado |
| `comments` = `yes` | Aviso: reservar tiempo para moderar; se añade privacidad |
| `move` = `yes` | Pendiente: exportar productos, clientes y pedidos |
| `shipping` = `eu` o `world` | Aviso: revisar impuestos, plazos y devoluciones |
| `booking_pay` = `deposit` o `full` | Aviso: el servicio de reservas debe admitir pagos; no convierte la web en tienda |
| `app_accounts` = `yes` | Se añade privacidad |
| `current` marcado | Aviso: redirigir las direcciones antiguas |

### Reglas del árbol

1. **Cambiar de rama no borra al momento.** Si se vuelve a la opción anterior, sus respuestas siguen ahí. Al `.mwd` solo llegan las de las ramas activas.
2. **Nada se pregunta dos veces.** Si dos ramas comparten pregunta, se muestra en la primera que aparezca.
3. **Las sugerencias se juntan sin repetirse.** Primero las del tipo, luego las del subtipo y por último las del sector.
4. **Lo que decide la persona manda.** Una función deducida que se desmarca no vuelve a marcarse, y una idea sin marcar no llega al documento.
5. **Todos los pasos existen siempre.** Todos los tipos tienen al menos una pregunta propia, así que el total de pasos no cambia.
6. **El árbol vive en los datos.** Cada pregunta condicional lleva en `web_wizard.yml` una clave `when`, y el JavaScript solo la interpreta. El formato está en [Cómo funciona por dentro](#cómo-funciona-por-dentro).

### Tres recorridos de ejemplo

```text
Fotógrafa    portfolio → creative → arts / visual → works: some
             → acción contact → contact_how: form → + form; gallery, solo si la marca
             → self → tecnología: creador visual

Quesería     shop → physical → food / processed → buy_how: own → catalogue: few → shipping: national
             → acción buy → + aviso de alérgenos
             → tecnología: plataforma de comercio

Club         presentation → association → nonprofit / sport → lead: people
de montaña   → acción join → idea newsletter, + páginas «Participa» y «Transparencia»
             → members marcado → tecnología: gestor de contenidos
```

## Marcador de complejidad

Convierte el recorrido en un juego de equilibrio: cada respuesta **suma o resta puntos** en cuatro marcadores y puede cambiar el nivel del proyecto.

| Marcador | Sube, por ejemplo, con | Baja, por ejemplo, con |
|---|---|---|
| **Dificultad** | Herramienta a medida, zona privada, diseño atrevido | Ayuda profesional, diseño sobrio, contacto directo |
| **Coste** | Pago en línea, varios idiomas, ayuda profesional | Hacerla uno mismo, tener ya logo, fotos o dominio |
| **Tiempo** | Catálogo grande, muchas páginas, contenido semanal | Tener los textos, saber qué contar en cada página |
| **Legal** | Datos personales, comentarios, datos de salud o de menores, cobros | Pedir solo nombre y contacto, web que solo informa, sin actividad económica |

### Niveles

Salen de la suma de los cuatro marcadores.

| Nivel | Desde | Qué significa |
|---|---|---|
| 1. **Sendero** (*Footpath*) | 0 puntos | Una persona puede publicarla por fases |
| 2. **Camino** (*Track*) | 12 | Conviene planificarla y dejar algo para después |
| 3. **Carretera** (*Road*) | 26 | Mejor dividirla en etapas |
| 4. **Autopista** (*Motorway*) | 44 | Una obra mayor, con prototipo, apoyo y revisión legal |

Cada marcador se describe además como bajo (0 a 4), medio (5 a 9), alto (10 a 14) o muy alto (15 o más).

### Reglas del juego

1. **Más puntos no es mejor.** No hay premio por llegar a Autopista: más puntos es más trabajo. El marcador lo recuerda.
2. **Siempre se dice por qué.** Por ejemplo: «+1 Tiempo · +3 Legal. Vas a recoger datos personales».
3. **Se puede dar marcha atrás.** Al quitar una respuesta se recuperan los puntos: así se ve qué pesa y qué se puede dejar para una segunda fase.
4. **Se empieza en cero y solo cuenta lo confirmado.** Puntúan las respuestas y lo que se deduce de ellas (comprar en la propia web exige cobrar en línea), no las ideas ni lo habitual del sector.
5. **Ningún marcador baja de 0.**
6. **«Lo dejo a tu inspiración» no suma ni resta.** Confiar no se penaliza.
7. **Los puntos son relativos.** No representan euros, días ni un riesgo legal medido: sirven para comparar opciones dentro del mismo proyecto.

### Interacción y datos personales

| Situación | Legal |
|---|---|
| Formulario, reservas, zona privada, boletín o tienda: se recogen datos personales | +3, una sola vez |
| Comentarios | +2 |
| Comunidad donde publican otras personas | +3 |
| Cuentas de usuario en una herramienta | +3 |
| Registro abierto a cualquiera | +1 |
| La persona dice que pedirá datos de salud | +4 |
| La persona dice que pedirá datos de menores | +3 |
| Solo se piden nombre y contacto | −1 |
| Web que solo informa, si no recoge datos ni mide con detalle | −1 |
| Actividad económica: sí / no | +1 / −1 (el −1, con la misma condición) |
| Mapa interactivo | +1 |
| Medir las visitas con detalle | +2 |
| Pago en línea | +4 |
| Cobro al reservar | +2 |

### Dónde se ve

- **En pantallas anchas:** columna fija a la derecha, con el boceto, el nivel, las barras, el último cambio y el desglose completo.
- **En móvil:** franja inferior con el nivel y los cuatro marcadores. El último cambio solo se anuncia a los lectores de pantalla. El desglose queda en el resultado.
- **Sin barras de desplazamiento:** mientras se contesta se ocultan el titular de la página y el pie, y el panel nunca tiene barra propia. En pantallas de menos de 880 px de alto el boceto se guarda hasta el resultado. Al abrir el desglose, este ocupa el sitio del boceto y los archivos.
- **En el `.mwd`:** nivel, puntos y las cinco cosas que más pesan, dentro de «Sugerencias».

Los cambios se anuncian a los lectores de pantalla, y ningún dato depende solo del color.

### Cómo ajustarlo

Todo está en `scoring`, dentro de `web_wizard.yml`. Cada regla usa el mismo `when` que las preguntas:

```yaml
rules:
  # [dificultad, coste, tiempo, legal]
  - { when: { comments: ["yes"] }, points: [1, 0, 1, 2], es: "Los comentarios son interacción: hay que moderarlos", en: "Comments are interaction: they need moderating" }
  - { min: { pages: 6 }, points: [1, 1, 2, 0], es: "Seis páginas o más", en: "Six pages or more" }
  - { when: { contact_how: [direct] }, unless: { active_features: [form] }, points: [-1, 0, 0, 0], es: "El contacto es directo, sin formulario", en: "Contact is direct, with no form" }
```

`unless` anula la regla si se cumple alguna de sus condiciones: aquí, si al final se marca el formulario. También evita que un «no hay actividad económica» compense los puntos legales de recoger datos.

Los valores son un criterio editorial, no un estudio de mercado.

## Aspecto

Una interfaz actual y limpia, con los colores del sitio. La pantalla se reparte en zonas que se reconocen sin leer: franja de color, preguntas y proyecto. No hay ilustraciones: los dibujos son iconos de línea y miniaturas propios, en SVG; la vista previa se hace con código.

| Pieza | Qué hace |
|---|---|
| **Capítulos** | Los doce pasos se agrupan en cuatro: «Tu idea», «El plano», «El carácter» y «La obra» (`chapters`). La franja alterna dos tonos arena al cambiar de capítulo |
| **Franja** | Cada paso, el repaso y el resultado abren con dos o tres dibujos de línea ya usados en las opciones (`art`); el repaso repite uno (`mark` o el primero) para localizar cada apartado |
| **Progreso** | Trece tramos, agrupados por capítulos: doce pasos y el repaso. Los contestados cambian de color; el nombre de cada paso aparece al pasar el ratón y lo leen los lectores de pantalla. En móvil, el capítulo se lee en la franja. Se puede volver a cualquiera ya visitado; hacia delante, no se puede saltar una respuesta obligatoria |
| **Opciones con icono** | Tipo, sector, páginas, funciones, material y las demás preguntas de `icons` |
| **Opciones con miniatura** | Menú, pie y sensación enseñan cómo quedaría la página (`thumbs`) |
| **Boceto** | «Tu web va tomando forma»: un esquema con el nombre, el dominio, el menú, las funciones, el estilo y el pie elegidos. En pantallas estrechas aparece en el repaso. En la portada, uno de ejemplo se monta solo una vez |
| **Nivel** | Cuatro barras, tantas llenas como indica el nivel |

- El boceto resume las respuestas; no es una propuesta de diseño ni llega al `.mwd`.
- Los iconos son decorativos: todo lo que muestran está también escrito.
- Con «reducir movimiento» activado, nada se anima.
- **Cada opción tiene su propio dibujo:** ninguno se reutiliza en otra pregunta, y las pruebas lo comprueban.
- **Para añadir uno:** un `<symbol>` en `icons.svg` llamado `pregunta-opción`. Los iconos miden 24 × 24, con trazo de 1.6 en `currentColor`; las miniaturas, 96 × 60.
- **El aviso de privacidad** se lee en la portada y en el repaso, no en cada paso: repetido, solo cansaba.

## Pantallas

Los esquemas muestran contenido y orden, no el aspecto final.

### Portada

```text
HERRAMIENTAS · ASISTENTE
La web de tus sueños

Doce pasos cortos. Contesta lo que sepas y salta lo demás.   [web de ejemplo]

[ Empezar ]

[ (!) Tus respuestas no salen de este navegador… ]   ← recuadro destacado

¿Qué camino necesita tu web?
[Sendero]  [Camino]  [Carretera]  [Autopista]     ← con sus barras de nivel
```

### Un paso

```text
Tu idea        El plano     El carácter  La obra      Repaso
▬▬ ── ── ──    ── ── ──     ── ──        ── ── ──     ──

┌ franja de color ─────────────────────────────────────────┐
│ TU IDEA · PASO 1 DE 12                                   │
│ ¿Qué tipo de web quieres?                      [dibujos] │
│ Elige la que más se parezca; luego podrás matizar.       │
└──────────────────────────────────────────────────────────┘

( ) Personal o portfolio      (•) Presentación
( ) Blog                      ( ) Tienda
( ) Otro tipo

No lo tengo claro

  ¿Cuál se acerca más?                          ← aparece al elegir
  ( ) Negocio con local  (•) Profesional o consulta  ( ) Empresa …

[ Atrás ]  [ Siguiente ]
```

- **Una pregunta abierta cada vez.** Si el paso tiene varias, cada una es una tarjeta. Al elegir con ratón o dedo, se pliega con su respuesta y se abre la siguiente. Las de texto o selección múltiple se cierran con «Listo» (o Intro, en una línea).
- **Algunas se ordenan por importancia:** `lead`, `formats` y `action`. Cada casilla enseña su puesto según se marca: 1, 2, 3… Al desmarcar una, las siguientes suben. La primera es la principal (es el botón que enseña el boceto); basta con marcar una.
- Con las flechas del teclado no se avanza solo, porque van marcando opciones al recorrerlas.
- **Los sectores van en áreas.** Primero se ven cinco («Cultura y comunicación», «Turismo, ocio y eventos»…) y «Otro»; al tocar una aparecen los suyos, y «Todas las áreas» vuelve atrás.
- Las preguntas condicionales aparecen **debajo** de la respuesta que las abre, nunca encima.
- En los pasos opcionales, si no hay nada contestado, el botón dice «Saltar» en vez de «Siguiente».
- En móvil las opciones van en una columna.

### Repaso

```text
Repasa tus respuestas

[ Tipo      Presentación · Profesional o consulta ]
[ Sector                                          ]   ← abierto
    Sector            Psicología                Cambiar
    Especialidad      Adultos                   Cambiar
[ Nombre    Consulta Alba                         ]
…

[ Atrás ]  [ Crear mi documento ]
```

Está plegado por pasos. «Cambiar» lleva a esa pregunta, y desde allí «Volver al repaso» regresa directamente. Si el cambio abre preguntas nuevas en otro paso, el repaso las marca como «Nueva pregunta».

### Resultado

```text
Consulta Alba
¡Listo! Te quedan dos cosas

① Envía este archivo                    ② Guárdate este otro
  A quien vaya a hacer tu web.            Son las cosas que dependen de ti.
  (.mwd) › (enviar) › (quien la hace)     (.txt) › (carpeta) › (lista hecha)
  [ Descargar consulta-alba.mwd ]         [ Descargar TODO.txt ]

▸ Ver lo que vas a enviar
▸ Ver las cosas que dependen de ti
▸ Más opciones    (cambiar respuestas, copiar, imprimir, empezar de nuevo)
```

Al descargar, el número de la tarjeta pasa a ser una marca y una frase dice qué hacer con el archivo. Al imprimir salen enteros los dos textos, aunque estén plegados.

## Textos

Tuteo, frases cortas y ninguna promesa comercial. La versión inglesa se escribe para sonar natural, no como traducción literal.

### Pasos

| # | Español | English |
|---|---|---|
| 1 | **¿Qué tipo de web quieres?** Elige la que más se parezca; luego podrás matizar. | **What kind of website do you want?** Pick the closest match; you can refine it next. |
| 2 | **¿En qué sector te mueves?** Nos ayuda a sugerirte páginas y a avisarte de lo que conviene revisar. | **What field are you in?** It helps us suggest pages and flag what is worth checking. |
| 3 | **Vamos a los detalles.** Unas pocas preguntas sobre el tipo de web que has elegido. | **Let's get specific.** A few questions about the kind of website you chose. |
| 4 | **¿Cómo se llama?** Si aún no tiene nombre, sigue adelante. | **What is it called?** If it has no name yet, just carry on. |
| 5 | **¿A quién quieres llegar y para qué?** Imagina a una persona concreta, no a «todo el mundo». | **Who is it for, and why?** Picture one real person, not “everyone”. |
| 6 | **¿Qué páginas te imaginas?** Decide cuáles habrá y qué contará cada una, o déjalo en nuestras manos. | **Which pages do you picture?** Decide which ones there will be and what each one says, or leave it to us. |
| 7 | **¿Cómo serán el menú y el pie?** Son lo primero y lo último que se ve, y acompañan en todas las páginas. | **What about the menu and the footer?** They are the first and last things people see, and they appear on every page. |
| 8 | **¿Qué debería poder hacer?** Solo lo que necesites el primer día. | **What should it be able to do?** Only what you need on day one. |
| 9 | **¿Qué debería sentir quien la visite?** Quédate con la primera impresión. | **How should visitors feel?** Go with the first impression. |
| 10 | **¿Qué tienes ya?** Si partes de cero, no marques nada. | **What do you already have?** Starting from scratch? Leave it blank. |
| 11 | **¿Cómo la sacamos adelante?** Quién la hará y cuánto cambiará. | **How will it get done?** Who will build it and how often it will change. |
| 12 | **¿Cómo es la web de tus sueños?** Lo que no haya cabido antes: una imagen, una manía, un deseo. | **What is your dream website like?** Anything that has not fitted yet: an image, a quirk, a wish. |

### Preguntas condicionales

Las del menú, el pie y el contenido están en `web_wizard.yml`, que es siempre la versión definitiva de los textos.

| Campo | Español | English |
|---|---|---|
| `subtype` | ¿Cuál se acerca más? | Which is the closest? |
| `specialty` | ¿Y más en concreto? | More specifically? |
| `works` | ¿Cuántos trabajos enseñarás al principio? | How many pieces will you show at first? |
| `cv_download` | ¿Quieres ofrecer tu currículum en PDF? | Do you want to offer your CV as a PDF? |
| `lead` | ¿Qué debería verse primero? | What should people see first? |
| `prices` | ¿Mostrarás precios? | Will you show prices? |
| `event_date` | ¿Cuándo y dónde será? | When and where will it be? |
| `authors` | ¿Quién escribirá? | Who will write? |
| `formats` | ¿Qué publicarás? | What will you publish? |
| `comments` | ¿Quieres comentarios? | Do you want comments? |
| `catalogue` | ¿Cuántos productos tendrás? | How many products will you have? |
| `payments` | ¿Cómo se podrá pagar? | How will people pay? |
| `sells_now` | ¿Ya vendes? | Are you already selling? |
| `shipping` | ¿Hasta dónde enviarás? | How far will you ship? |
| `similar` | ¿Conoces alguna web parecida? | Do you know a similar website? |
| `activity` | ¿Formará parte de una actividad económica? | Will it be part of an economic activity? |
| `map_kind` | ¿Cómo será el mapa? | What kind of map will it be? |
| `analytics` | ¿Quieres medir las visitas? | Do you want to measure visits? |
| `practice` | ¿Ofrecerás servicios profesionales en esta web? | Will you offer professional services on this website? |
| `others_work` | ¿Publicarás obras de otras personas? | Will you publish other people's work? |
| `buy_how` | ¿Dónde se comprará? | Where will people buy? |
| `booking_how` | ¿Cómo se reservará? | How will people book? |
| `sell_where` | ¿En qué plataformas venderás? | Which platforms will you sell on? |
| `booking_where` | ¿En qué plataformas se reservará? | Which platforms will take bookings? |
| `contact_how` | ¿Cómo te contactarán? | How will they contact you? |
| `data_kind` | ¿Qué datos pedirá la web? | What data will the website ask for? |
| `domain_access` | ¿Puedes entrar en la cuenta donde se registró? | Can you log in to the account it was registered with? |
| `domain_alt` | ¿Y si está ocupado? | What if it is taken? |
| `form_purpose` | ¿Para qué te escribirán? | What will people write to you about? |
| `gallery_media` | ¿Qué enseñará la galería? | What will the gallery show? |
| `booking_what` | ¿Qué se reservará? | What will people book? |
| `booking_pay` | ¿Se paga al reservar? | Is payment due when booking? |
| `members_who` | ¿Quién entrará? | Who will have access? |
| `members_join` | ¿Cómo se conseguirá el acceso? | How will people get access? |
| `languages_list` | ¿Qué idiomas y quién traducirá? | Which languages, and who will translate? |
| `newsletter_rate` | ¿Cada cuánto lo enviarás? | How often will you send it? |
| `map_places` | ¿Qué mostrará el mapa? | What will the map show? |
| `app_task` | ¿Qué problema resuelve? | What problem does it solve? |
| `app_accounts` | ¿Habrá cuentas de usuario? | Will there be user accounts? |
| `current_url` | ¿Cuál es la web actual? | What is the current website? |
| `current_keep` | ¿Qué conservarías y qué cambiarías? | What would you keep, and what would you change? |
| `stack` | ¿Con qué tecnologías te manejas? | Which technologies are you comfortable with? |
| `help` | ¿En qué necesitas ayuda? | What do you need help with? |

### Páginas propuestas

| Id | Español | English | La propone |
|---|---|---|---|
| `home` | Inicio | Home | Todos |
| `work` | Trabajos | Work | `portfolio` |
| `work_item` | Ficha de cada trabajo | A page for each piece | `creative` |
| `path` | Trayectoria | Experience | `cv` |
| `training` | Formación | Education | `student` |
| `services` | Qué hacemos / Servicios | What we do / Services | `presentation`, `personal` |
| `about` | Quiénes somos / Sobre mí / Acerca de | About | Todos menos `shop` |
| `contact` | Contacto | Contact | Todos menos `blog` |
| `place` | Dónde estamos | Find us | `local` |
| `faq` | Preguntas frecuentes | FAQ | `presentation` + `services` |
| `cases` | Casos | Case studies | `company`, `marketing`, `technology` |
| `how` | Cómo funciona | How it works | `project` |
| `join` | Participa / Colabora | Get involved | `association`, `nonprofit` |
| `schedule` | Programa | Schedule | `event` |
| `articles`, `topics` | Artículos, Temas | Articles, Topics | `blog` |
| `writers` | Quiénes escriben | Our writers | `news` |
| `start` | Por dónde empezar | Start here | `lessons` |
| `catalogue` | Catálogo | Catalogue | `shop`, `sales` |
| `checkout` | Carrito y pago | Basket and checkout | `shop` |
| `shipping` | Envíos y devoluciones | Shipping and returns | `shop` con envío |
| `orders` | Cómo encargar | How to order | `custom` |
| `access` | Acceso a las compras | Your purchases | `digital` |
| `terms` | Condiciones de uso | Terms of use | `vouchers` |
| `search` | Buscar | Search | `directory` |
| `projects` | Proyectos | Projects | `engineering` |
| `courses` | Cursos | Courses | `education` |
| `origin` | Origen | Where it comes from | `food` |
| `transparency` | Transparencia | Transparency | `nonprofit` |

Cuando hay varias formas, se usa la que corresponde al tipo: «Sobre mí» en `portfolio`, «Quiénes somos» en `presentation` y «Acerca de» en el resto. Como cada página tiene un solo identificador, un club deportivo no recibe «Participa» y «Colabora» por duplicado. `landing` sustituye toda la propuesta por `home`.

### Interfaz y mensajes

| Uso | Español | English |
|---|---|---|
| Progreso | Paso {n} de {total} | Step {n} of {total} |
| Botones | Empezar · Atrás · Siguiente · Saltar | Start · Back · Next · Skip |
| Repaso | Volver al repaso · Crear mi documento | Back to review · Create my document |
| Descarga | Descargar {archivo} | Download {file} |
| Tipo sin elegir | Elige un tipo de web para continuar. | Choose a kind of website to continue. |
| Sector sin elegir | Elige un sector para continuar. | Choose a field to continue. |
| «Otro» vacío | Cuéntanos cuál es, aunque sea en dos palabras. | Tell us what it is, even in a couple of words. |
| Dominio no válido | Escríbelo así: ejemplo.es | Write it like this: example.com |
| Descarga iniciada | Descarga iniciada. Se abre con cualquier editor de texto. | Download started. It opens in any text editor. |
| Tarjetas y áreas | Listo · Todas las áreas · {n} opciones | Done · All areas · {n} options |
| Copiado | Copiado. Ya puedes pegarlo donde quieras. | Copied. You can paste it anywhere. |
| Error al copiar | No se ha podido copiar. Prueba a descargarlo. | It could not be copied. Try downloading it. |
| Empezar de nuevo | Se borrarán tus respuestas. ¿Empezamos de nuevo? | Your answers will be deleted. Start again? |
| Ayuda del dominio | Es la dirección de tu web, como merekai.es. Se alquila por años. | It is your website's address, like merekai.es. You rent it by the year. |

## Validación

Se comprueba al pulsar «Siguiente», no mientras se escribe. El mensaje aparece junto al campo y el foco va a él.

| Campo | Regla | Límite |
|---|---|---|
| `type`, `sector` | Obligatorios | — |
| `type_other`, `sector_other` | Obligatorios si están visibles | 80 caracteres |
| `subtype_other`, `specialty_other` | Opcionales | 80 |
| `name` | Opcional | 80 |
| `tagline` | Opcional | 160 |
| `domain`, `domain_alt` | Opcionales; si hay texto, con forma de dominio | 253 |
| `current_url` | Opcional; admite una dirección con o sin `https://` | 300 |
| Otros textos cortos | Opcionales | 300 |
| `dream`, `references`, `avoid`, `audience` | Opcionales | 1000 |

- Se eliminan los espacios del principio y del final. Un campo que solo tiene espacios cuenta como vacío.
- **Dominio:** se quitan protocolo, `www.`, ruta y punto final, y se pasa a minúsculas. Debe tener al menos un punto. Se conserva tal como se escribe, con sus tildes y eñes.
- Un campo oculto nunca bloquea el avance.

## Recomendaciones

Reglas fijas, sin IA: las mismas respuestas dan siempre el mismo resultado.

**Funciones deducidas.** Solo las que se desprenden de una respuesta: `blog` como tipo añade el blog; comprar en la propia web, el pago; reservar en ella, las reservas. Aparecen marcadas con «Por tus respuestas» y se pueden quitar.

**Ideas.** Lo que solo es probable, como las citas en psicología o la galería en un portfolio. Aparecen sin marcar, con la etiqueta «Idea»; no puntúan, no abren preguntas y no llegan al `.mwd` si no se marcan.

**Tecnología.** Se aplica la primera regla que se cumpla:

| Condición | Tecnología |
|---|---|
| Función `app` | `custom`: desarrollo a medida |
| Función `shop`, o tipo `shop` sin decir dónde se compra | `shop`: plataforma de comercio |
| Función `members` o subtipo `directory` | `cms`: gestor de contenidos |
| `how` = `code` | `static`: web estática |
| `updates` = `weekly` o función `blog` | `cms` |
| `how` = `self` o `unsure`, o sin responder | `builder`: creador visual |
| `updates` = `rarely` | `static` |
| Resto | `cms` |

**Nivel.** Lo da el [marcador de complejidad](#marcador-de-complejidad).

**Pendientes.** Preguntas sin responder y material que falta. El dominio se considera pendiente salvo que sea `owned`; el alojamiento no se pide con `builder`.

**Avisos legales.** Orientación general para España, no asesoramiento: aviso legal, privacidad, cookies y, si se vende, condiciones de compra y accesibilidad. Según las respuestas se añaden:

- **Datos de salud** (`data_kind`): tienen una protección especial (artículo 9 del RGPD).
- **Profesión regulada** (`practice`): si lo es, hay que indicar, entre otros datos, el colegio profesional y el número de colegiación, si los hay, y el título ([artículo 10 de la LSSI](https://www.boe.es/buscar/act.php?id=BOE-A-2002-13758)).
- **Menores** (`data_kind`): por debajo de la edad legal, el consentimiento para tratar sus datos corresponde a sus padres o tutores. La [ley vigente en 2018 la fijó en 14 años](https://www.boe.es/buscar/doc.php?id=BOE-A-2018-16673) y hay un proyecto para subirla a 16, así que el texto del asistente no cita una cifra.
- **Alérgenos:** al vender alimentos a distancia, la información debe darse [antes de la compra y estar disponible en la entrega](https://www.aesan.gob.es/seguridad-alimentaria/informacion-alimentaria/etiquetado-general).
- **Registro turístico y derechos de autor:** comprobar si hace falta mostrar un número de registro y si se tiene permiso para usar cada obra.
- **Accesibilidad:** la [Ley 11/2023](https://boe.es/boe/dias/2023/05/09/pdfs/BOE-A-2023-11022.pdf) alcanza al comercio electrónico desde el 28 de junio de 2025. Puede haber excepciones para microempresas; el aviso invita a comprobarlo, no afirma que se aplique.

## El archivo `.mwd`

- Markdown en UTF-8, con metadatos YAML al principio. Se abre con cualquier editor de texto.
- Nombre: el de la web sin tildes ni espacios (`consulta-alba.mwd`). Sin nombre: `mi-web.mwd` o `my-website.mwd`.
- `mwd` indica la versión del formato. Cambia si un archivo antiguo dejara de entenderse.
- Los metadatos llevan los identificadores; el cuerpo, los textos en el idioma de la persona.
- Las respuestas condicionales van dentro de `details`, y solo las de las ramas activas.
- `inspire` significa «se deja a la inspiración de quien la construya»; `null`, «sin responder».
- Los campos vacíos se escriben como `null` o `[]`. En el cuerpo se omiten y se recogen en «Pendiente».
- Los textos libres van entre comillas en YAML y como cita en Markdown, para que lo escrito no rompa la estructura.

### Ejemplo

Lo genera el propio asistente con las respuestas de `scripts/web-wizard-example.json`, y las pruebas comprueban que coincide.

````markdown
---
mwd: 1
lang: "es"
created: "2026-12-30"
type: "presentation"
subtype: "services"
type_other: null
sector: "psychology"
sector_other: null
specialty: "adults"
name: "Consulta Alba"
tagline: "Terapia para adultos en el centro de Gijón"
domain_status: "wanted"
domain: "consultaalba.es"
audience: "Adultos que buscan terapia por primera vez"
reach: "local"
action: ["book"]
pages_mode: "choose"
pages: ["home", "services", "about", "contact"]
pages_other: null
content_mode: "define"
content:
  home:
    sections: ["hero", "cta"]
    notes: "Que pedir ayuda es normal y que la primera llamada no compromete a nada."
  about:
    sections: ["story", "values"]
    notes: null
  contact:
    sections: ["form", "details", "map"]
    notes: null
nav_mode: "define"
footer_mode: "inspire"
features: ["form", "map"]
style: "warm"
references: null
avoid: "Fotos de archivo de gente triste"
ready: ["logo", "photos"]
how: "delegate"
updates: "rarely"
deadline: null
dream: "Que quien entre respire hondo antes de leer nada."
details:
  practice: "yes"
  activity: "yes"
  lead: ["offer", "people"]
  prices: "from"
  domain_alt: "consultaalba.com"
  booking_how: ["direct"]
  nav_style: "classic"
  nav_items: ["home", "services", "about", "contact"]
  nav_extras: ["button", "phone"]
  nav_button: "Pedir cita"
  nav_sticky: "yes"
  data_kind: ["basic"]
  form_purpose: "general"
  map_places: "one"
  map_kind: "link"
  analytics: "no"
  help: ["design", "build"]
suggested:
  approach: "static"
  level: 1
  points:
    difficulty: 0
    cost: 2
    time: 0
    legal: 4
  features: []
  pages: ["faq"]
---

# Consulta Alba

> Terapia para adultos en el centro de Gijón

## La idea

- **Tipo de web:** Presentación de un negocio, proyecto o asociación
- **En concreto:** Profesional o consulta
- **Sector:** Psicología
- **Especialidad:** Adultos
- **Servicios profesionales:** Sí, atiendo a pacientes o clientes
- **Actividad económica:** Sí
- **Lo que se verá, por orden:** 1. Lo que ofreces; 2. Quiénes sois
- **Precios:** Solo orientativos («desde…»)
- **Dominio:** Elegido, sin registrar
- **Dirección:** consultaalba.es
- **Alternativa:** consultaalba.com

## Público y objetivo

**Público**

> Adultos que buscan terapia por primera vez

- **Alcance:** En mi zona
- **Acciones, por orden:** Reservar
- **Forma de reservar:** Por teléfono, correo o mensajería

## Páginas y contenido

- **Páginas:** Inicio; Qué hacemos; Quiénes somos; Contacto

### Inicio

- **Contenido:** Un mensaje de bienvenida; Una invitación a dar el paso

> Que pedir ayuda es normal y que la primera llamada no compromete a nada.

### Quiénes somos

- **Contenido:** La historia; Los valores

### Contacto

- **Contenido:** Un formulario; Dirección, teléfono y horario; Un mapa

## Menú y pie

- **Forma del menú:** Clásico: logo a un lado y enlaces al otro
- **Páginas en el menú:** Inicio; Qué hacemos; Quiénes somos; Contacto
- **Extras del menú:** Botón destacado; Teléfono
- **Texto del botón:** Pedir cita
- **Menú siempre visible:** Sí
- **Pie:** Lo dejo a tu inspiración

## Funciones

- **Funciones:** Formulario de contacto; Mapa y cómo llegar
- **Datos que se piden:** Nombre y contacto
- **Formulario:** Consultas
- **Mapa:** Un lugar
- **Tipo de mapa:** Una imagen con un enlace para llegar
- **Medir las visitas:** No hace falta

## Estilo

- **Sensación:** Cercanía: cálida y humana

**Evitar**

> Fotos de archivo de gente triste

## Material y puesta en marcha

- **Ya hay:** Logotipo y colores; Fotografías
- **Quién la hará:** Con ayuda profesional
- **Ayuda con:** Diseño; Desarrollo
- **Cambios:** Casi nunca

## La web de tus sueños

**En sus palabras**

> Que quien entre respire hondo antes de leer nada.

## A tu inspiración

Hay libertad para proponer en estos apartados, respetando el resto del documento:

- Pie

## Pendiente

- [ ] Buscar webs de referencia
- [ ] Escribir los textos
- [ ] Comprobar si el dominio está libre y registrarlo
- [ ] Elegir alojamiento
- [ ] Decidir si hay una fecha límite
- [ ] Decidir el contenido de la página «Qué hacemos»

## Sugerencias de Merekai

Orientaciones generadas a partir de las respuestas. Son opcionales.

- **Tecnología recomendada:** Una web estática
- **Para investigar:** Jekyll, Hugo, Astro, Eleventy
- **Páginas que podrían encajar:** Preguntas frecuentes

Páginas ya preparadas, sin base de datos: cargan rápido, apenas necesitan mantenimiento y son baratas de alojar. Los cambios se hacen en archivos, así que hay que acordar quién los hará.

### Nivel de complejidad

Sendero (nivel 1 de 4). Se recorre a pie: una persona puede publicarla por fases.

- **Dificultad:** 0 (bajo)
- **Coste:** 2 (bajo)
- **Tiempo:** 0 (bajo)
- **Legal:** 4 (bajo)

Lo que más pesa:

- Vas a recoger datos personales (+1 Tiempo · +3 Legal)
- Una web de presentación (+1 Dificultad · +1 Coste · +1 Tiempo)
- Formulario de contacto (+1 Dificultad · +1 Tiempo)
- Ofreces servicios de una profesión que puede estar regulada (+1 Legal)
- Forma parte de una actividad económica (+1 Legal)

Más puntos no es mejor: es más trabajo. Son relativos, no euros ni días.

### Conviene cuidar

- Caras reales, tonos naturales y textos que suenen a conversación.
- Probarla primero en un móvil y recorrerla solo con el teclado.
- Decir en qué zona se trabaja y, si se recibe al público, mostrar dirección y horario.
- Pedir por escrito que el dominio, las cuentas y los archivos queden a nombre de quien encarga la web.

### Aspectos legales que revisar

- Aviso legal con los datos del titular, si la web forma parte de una actividad económica.
- Si se ejerce una profesión regulada: colegio y número de colegiación, si los hay, y título.
- Política de privacidad: qué datos se recogen, para qué y durante cuánto tiempo.
- Consentimiento previo si se usan cookies que no sean necesarias, como las publicitarias: «Aceptar» y «Rechazar» igual de visibles, y nada instalado antes de decidir.

Orientación general para España; no sustituye al asesoramiento jurídico.
````

### Referencia de campos

| Campo | Tipo | Vacío |
|---|---|---|
| `mwd` | número entero | nunca |
| `lang` | `"es"` o `"en"` | nunca |
| `created` | fecha local, `AAAA-MM-DD` | nunca |
| `type`, `sector` | identificador | nunca |
| `subtype`, `specialty`, `domain_status`, `reach`, `pages_mode`, `content_mode`, `nav_mode`, `footer_mode`, `style`, `how`, `updates` | identificador | `null` |
| `*_other`, `name`, `tagline`, `domain`, `audience`, `references`, `avoid`, `deadline`, `dream` | texto | `null` |
| `pages`, `features`, `ready` | lista de identificadores | `[]` |
| `action` | lista de identificadores, de más a menos importante | `[]` |
| `content` | por cada página, `sections` (lista) y `notes` (texto) | `{}` |
| `details` | mapa con las respuestas condicionales contestadas | `{}` |
| `suggested.approach` | identificador | nunca |
| `suggested.level` | número, de 1 a 4 | nunca |
| `suggested.points` | puntos de `difficulty`, `cost`, `time` y `legal` | nunca |
| `suggested.features`, `suggested.pages` | lista de lo deducido que no eligió la persona | `[]` |

- `subtype_other` y `specialty_other` solo se escriben si tienen texto.
- `pages` recoge lo que quedó marcado («Inicio» viene marcada). `suggested.pages` contiene las sugeridas por el subtipo o el sector que no se marcaron y, si las páginas se dejan a la inspiración o sin responder, también las habituales.
- Los campos siguen siempre el orden del ejemplo, para poder comparar dos archivos.

### Reglas de escritura

1. En YAML, todo texto se escribe con `JSON.stringify`: las comillas y los saltos de línea quedan escapados.
2. En el cuerpo, cada línea de texto libre empieza por `> `, también las vacías.
3. `name` y los demás textos en línea se reducen a una sola línea y se escapan los signos propios de Markdown.
4. Sin nombre, el título es «Mi web» o «My website».
5. Una sección sin contenido no se escribe. «Pendiente» y «Sugerencias de Merekai» van siempre al final.
6. El archivo usa saltos `\n` y termina con uno.

### Cómo puede usarse

- **Con un profesional:** sirve de punto de partida para la primera reunión y para pedir presupuestos comparables.
- **Con una IA:** se adjunta o se pega, y se pide que respete las respuestas, proponga con libertad lo que se deja a su inspiración, trate las sugerencias como opcionales y pregunte por lo pendiente.
- **Por cuenta propia:** la lista de pendientes hace de plan de trabajo.

## Lo pendiente del cliente

Un texto sin formato, `TODO.txt`, en los dos idiomas. Recoge **solo lo imprescindible que nadie más puede hacer** por quien encarga la web. No es una lista de comprobación: son frases breves que nombran lo que falta, sin casillas, pasos ni consejos.

| Grupo | Qué recoge |
|---|---|
| Por decidir | Nombre, público, objetivo, páginas y quién la construirá |
| Por enviar | Logotipo, textos, imágenes y los datos que pidan las páginas y funciones elegidas |
| Cuentas a tu nombre | Dominio, alojamiento, cobros y boletín |
| Datos legales y permisos | Los datos del titular y las autorizaciones que solo el cliente puede dar |

- **Queda fuera** lo que hace quien construye la web (formatos, versiones del logotipo, buscadores, cookies, pruebas) y lo que puede proponer (menú, pie, estilo). Tampoco se pide lo ya contestado.
- Las frases están en `tasks`, dentro de `web_wizard.yml`. Usan el mismo `when` y `unless` que las preguntas y, además, pueden consultar `missing`, `legal`, `blocks` y `page_names`. Un `when` en forma de lista se cumple con cualquiera de sus elementos.
- `{domain}`, `{page_names}` o cualquier otro campo se sustituyen por la respuesta. Si no la hay, la frase no aparece.
- Al añadir un pendiente o un aviso legal hay que darle su frase o anotar en las pruebas que no depende del cliente.

**Fuentes de lo legal**, consultadas en diciembre de 2026: [LSSI](https://www.boe.es/buscar/act.php?id=BOE-A-2002-13758), [RGPD](https://www.boe.es/doue/2016/119/L00001-00088.pdf) (art. 13), [LOPDGDD](https://www.boe.es/buscar/act.php?id=BOE-A-2018-16673), [ley de consumidores](https://www.boe.es/buscar/act.php?id=BOE-A-2007-20555) (el art. 106 bis, sobre la función de desistimiento, se aplica desde el 25 de enero de 2027), [Ley 11/2023](https://www.boe.es/buscar/act.php?id=BOE-A-2023-11022) y [guía de cookies de la AEPD](https://www.aepd.es/guias/guia-cookies.pdf). Conviene revisarlas una vez al año.

## Pantalla de resultado

- **Dos tarjetas numeradas:** una por archivo, con tres dibujos que cuentan qué hacer (`hand_icons`) y un solo botón. Lo demás está plegado.
- **«Tus archivos»**, bajo el marcador, ofrece los dos archivos durante el recorrido y explica qué son. `TODO.txt` se puede descargar siempre; el `.mwd` se activa al llegar al repaso. En pantallas estrechas no cabe: se descargan desde el resultado, donde este apartado desaparece para no repetirse. Allí tampoco se muestra el marcador en pantallas estrechas.
- **Lo pendiente del cliente** es la segunda tarjeta. Descargarlo no quita el aviso de salida, porque no contiene las respuestas.
- La vista previa y el archivo salen de los mismos datos, para que nunca difieran.
- La descarga se genera con `Blob`, usando `application/octet-stream` para que el navegador respete la extensión.

## Requisitos

- **Accesibilidad:** manejable solo con teclado; foco y errores anunciados al cambiar de paso; etiquetas reales; objetivos táctiles de al menos 44 px.
- **Privacidad:** ninguna petición de red con las respuestas y nada guardado. Se avisa antes de cerrar la página si hay respuestas sin descargar.
- **Sin JavaScript:** las preguntas se pueden leer como guía.
- **Diseño:** colores y tipografías de `style.css`, con la paleta Papel y terracota. Sin degradados.
- **Dependencias:** ninguna. JavaScript y CSS propios.

## Dónde está cada cosa

| Archivo | Función |
|---|---|
| `_data/web_wizard.yml` | Preguntas, opciones y textos en ES y EN |
| `_includes/web-wizard.html` | Contenedor, datos y versión sin JavaScript |
| `assets/js/web-wizard.js` | Navegación, reglas y archivo `.mwd` |
| `assets/css/tools.css` | Estilos |
| `assets/images/wizard/` | Iconos y miniaturas de las opciones |
| `tools/web-wizard.html`, `tools/web-wizard-es.html` | Páginas en cada idioma |
| `scripts/test-web-wizard.js`, `scripts/web-wizard-example.json` | Pruebas y respuestas del ejemplo |

Este README se edita aquí. `production/` lo genera Jekyll y se sobrescribe al compilar.

## Cómo funciona por dentro

### Datos

Todo el contenido está en `web_wizard.yml`. El HTML y el JavaScript no contienen textos ni opciones.

```yaml
steps:
  - id: frame
    section: frame            # título bajo el que van sus respuestas en el .mwd
    stop: { es: "Menú y pie", en: "Layout" }   # nombre corto en el progreso
    es: { title: "¿Cómo serán el menú y el pie?", hint: "…" }
    en: { title: "What about the menu and the footer?", hint: "…" }

fields:
  - id: nav_button
    step: frame
    type: text
    max: 40
    when: { nav_mode: [define], nav_extras: [button] }
    label: { es: "¿Qué dirá el botón?", en: "What will the button say?" }
    short: { es: "Texto del botón", en: "Button text" }
```

- **`type`:** `single`, `multi`, `rank` (como `multi`, pero guarda el orden en que se marca), `text`, `longtext` o `domain`; y cuatro especiales: `pages`, `content`, `nav_items` y `features`.
- **`when`:** deben cumplirse todas las condiciones. Cada una es una pregunta **anterior** y sus respuestas válidas; `null` significa «sin responder». `active_features` consulta las funciones marcadas y las deducidas que no se han descartado, no las ideas.
- **`unless`:** lo contrario de `when`: basta que se cumpla una de sus condiciones para ocultar la pregunta.
- **`options_by` y `option_sets`:** opciones que cambian con otra respuesta, como el subtipo según el tipo. `default` sirve para lo que no tenga lista propia.
- **`groups`** (en una pregunta) y **`group`** (en una opción): reparten las opciones en áreas que se abren al tocarlas. Un área con una sola opción la enseña directamente.
- **`adds`** (en una opción): suma `pages`, `features`, `care`, `legal` o `missing` al resultado. `features` es solo para lo que la respuesta ya dice; las suposiciones van en `ideas`.
- **`doc`** (en una opción): texto para el documento cuando el de la pregunta no sirve; `false` lo omite.
- **`missing`** (en una pregunta): qué aparece en «Pendiente» si no se responde.
- **`top`:** va en el primer nivel del `.mwd`; el resto, en `details`.

**Para añadir una opción o una pregunta** basta con editar este archivo y pasar las pruebas.

### Estado

```js
{
  answers: {},            // todo lo contestado, también en ramas inactivas
  dismissed: [],          // funciones deducidas que se han descartado
  dismissedPages: [],     // páginas que se han quitado
  pagesTouched: false     // si se ha modificado la propuesta de páginas
}
```

### Funciones principales

| Función | Entrada → salida |
|---|---|
| `resolve(state)` | Preguntas visibles, respuestas activas y todo lo deducido |
| `validate(item)` | Mensaje de error, o vacío |
| `recommend(resolved, state)` | Tecnología, marcador, pendientes, cuidados y avisos |
| `score(resolved)` | Reglas que se cumplen, puntos y nivel |
| `toDocument(state, fecha)` | Descripción única del resultado |
| `toTasks(state)` | Lo pendiente del cliente, por grupos |
| `toMarkdown(document)` | Texto del `.mwd` |
| `toText(tasks)` | Texto de `TODO.txt` |

Este motor no toca la página, así que se prueba por separado. La interfaz va después, en el mismo archivo. Lo que escribe la persona se inserta como texto, nunca como HTML.

### Recorrido de los datos

```text
respuestas → ramas activas → deducciones → recomendaciones → documento
                                                              ├── vista previa
                                                              └── archivo .mwd
                                              └→ pendiente del cliente → vista previa y archivo .txt
```

## Casos delicados

| Situación | Qué ocurre |
|---|---|
| Se cambia de Tienda a Blog tras contestar envíos | Los envíos no llegan al archivo; si se vuelve a Tienda, reaparecen |
| Se desmarca una función deducida | Va a `dismissed` y no se propone otra vez |
| Se marca a mano una función deducida | Pasa a `features` y sale de `suggested` |
| Se deja sin marcar una idea | No cuenta ni aparece en el archivo |
| Se quitan todas las páginas | Se permite; aparece como pendiente |
| Se pulsa «Atrás» en el navegador | Sale de la página, con aviso si hay respuestas sin descargar |
| Se cambia de idioma a mitad | Es otra página y se perdería lo escrito: mismo aviso |
| El nombre solo tiene emojis o signos | El archivo se llama `mi-web.mwd` |
| El navegador bloquea la copia | Se propone descargar |
| Se corrige algo después de descargar | Vuelve a contar como «sin descargar» |

El aviso de salida lo muestra el navegador con su propio texto, y algunos móviles no lo enseñan. Por eso la portada también advierte de que no se guarda nada.

## Pruebas

Tras compilar el sitio:

```bash
node scripts/test-web-wizard.js
```

Comprueban que el árbol no apunta a nada inexistente, que hay textos en los dos idiomas, los casos de la tabla, el marcador, que ningún sector active funciones ni puntos, los cambios de rama, los textos difíciles, lo pendiente del cliente y el ejemplo de este documento. Con `--print-example archivo.mwd` se genera de nuevo el ejemplo.

### Casos de prueba

Lo que no se indica queda sin responder.

| # | Respuestas | Funciones deducidas | Tecnología | Nivel |
|---|---|---|---|---|
| 1 | `presentation`, sector `other` | — | `builder` | 1 |
| 2 | `blog`, `technology`, `code`, `weekly` | `blog` | `static` | 1 |
| 3 | `shop` / `physical`, `food`, compra `own` | `shop` | `shop` | 3 |
| 4 | `other` / `tool`, `technology` | `app` | `custom` | 3 |
| 5 | `other` / `landing`, `marketing`, `delegate`, `rarely` | — | `static` | 1 |
| 6 | `other` / `directory`, `sales`, `self` | — | `cms` | 1 |
| 7 | `presentation` / `local`, `hospitality`, `self`, `monthly` | — | `builder` | 1 |
| 8 | `presentation` / `association`, `nonprofit`; marca `members`, `languages` y `booking` | — | `cms` | 3 |
| 9 | `portfolio` / `creative`, `arts`, `self` | — | `builder` | 1 |
| 10 | `presentation`, `engineering`, `delegate`, `monthly` | — | `cms` | 1 |
| 11 | El ejemplo del `.mwd` | — | `static` | 1 |

Textos con los que probar los campos libres:

```text
Bar "El Muelle": tapas & más
# Esto no es un título
---
<script>alert(1)</script>
Año nuevo 🎉 en Gijón
```

### Comprobado en el navegador

- [x] Recorrido en español en Edge: errores, ayuda, ramas, repaso, cambio de tipo y descarga con su extensión.
- [x] Sin desbordes a 320 px y sin errores de JavaScript.
- [x] Las respuestas no provocan peticiones de red y se avisa antes de salir.
- [ ] Recorrido completo solo con teclado y con lector de pantalla.
- [ ] Descarga en Chrome, Firefox, Safari y móviles reales.

## Decisiones tomadas

| Decisión | Motivo | A cambio |
|---|---|---|
| Incluir sugerencias en el `.mwd` | Dan un siguiente paso a quien no sabe por dónde seguir | El archivo es más largo |
| No guardar las respuestas | Mantiene la promesa de privacidad | Quien cierre sin descargar las pierde |
| Puntos relativos en lugar de euros y días | Un precio inventado engañaría | No sirve como presupuesto |
| Reglas fijas en lugar de IA | Resultado previsible, gratuito y sin enviar datos | No interpreta los textos libres |
| «Lo dejo a tu inspiración» es distinto de «sin responder» | Quien construya sabe dónde tiene libertad y dónde falta una decisión | Una opción más que leer |
| Ideas sin marcar en lugar de funciones activadas por sector | Cada web es distinta: suponer inflaba los puntos y abría preguntas ajenas | Quien no lea las ideas puede olvidar una función |
| Solo dos pasos obligatorios | Nadie abandona por no saber una respuesta | Algunos archivos tendrán muchos pendientes |
| Extensión `.mwd` | Da identidad al formato | El sistema no sabe con qué abrirlo; por eso se explica al descargar |

## Más adelante

- Abrir un `.mwd` para seguir editándolo.
- Generar un primer boceto de la web a partir del archivo.
