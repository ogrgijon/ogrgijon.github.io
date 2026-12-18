---
title: "Un millón de documentos públicos al año: 6 terabytes en PDF, 75 gigabytes en Markdown"
subtitle: "Un cálculo con supuestos explícitos sobre lo que cuesta intercambiar información pública en PDF y lo que cambiaría con un formato de texto estructurado."
date: 2026-12-18
category: TECNOLOGÍA
description: "Por qué la administración pública debería adoptar Markdown como formato de origen para intercambiar información y reservar el PDF para los casos en que realmente aporta valor."
image: /assets/images/menos-pdf-mas-markdown.webp
image_alt: "Pila de hojas pesadas en verde y terracota de la que parten cintas hacia una única página ligera con títulos, listas y una tabla"
image_caption: "De la pila de documentos pesados a una página estructurada: el contenido fluye y cada salida se genera a partir de él."
lang: es
translation_url: /journal/2026/12/18/beyond-pdf-markdown-public-administration/
permalink: /es/journal/2026/12/18/menos-pdf-mas-markdown/
---

> **El PDF se diseñó para imprimir bien, no para compartir información. En el escenario que se calcula más abajo, pesa unas ochenta veces más que el texto equivalente, esconde sus datos dentro de una página dibujada y obliga a personas y máquinas a repetir el mismo trabajo cada vez que alguien lo abre, lo busca, lo copia o lo archiva.**
>
> La alternativa es sencilla: redactar una sola vez en texto estructurado y generar el PDF solo cuando haga falta. El resultado es menos almacenamiento y energía, más accesibilidad y transparencia, y una administración cuyos documentos se pueden leer, auditar y reutilizar. El ahorro por archivo es modesto; el efecto, a escala de todo un Estado, no lo es.
{: .article-takeaway}

## Un martes cualquiera

Imagina una técnica de un ayuntamiento. Es martes, hay una empresa esperando respuesta y una pregunta aparentemente simple. ¿Hasta cuándo se puede presentar la solicitud de una ayuda? La respuesta existe. Está publicada. Pero está dentro de uno de los cuarenta PDF de la convocatoria, las bases y sus modificaciones.

Abre el primero. Busca. Nada. Abre el segundo, que es un escaneado: no se puede buscar. Lo pasa por reconocimiento óptico de caracteres (OCR) y espera. Copia la tabla de importes y se le descompone en una sola columna de números sin cabecera. Tarda cuarenta minutos en responder lo que cualquier persona esperaría poder responder en cuarenta segundos.

Esa escena es ficticia, pero cualquiera que haya trabajado con documentación pública la reconocerá. Y ocurre millones de veces, cada día, en miles de oficinas. Cada una de esas veces gasta tiempo, y cada una de esas veces la máquina vuelve a hacer un trabajo que ya se hizo la última vez.

## Un formato diseñado para imprimir

El formato de documento portátil (PDF, *Portable Document Format*) lo presentó Adobe en 1993 y desde 2008 es un estándar de la Organización Internacional de Normalización (ISO 32000). Resolvió un problema real y lo resolvió de maravilla: que un documento se vea igual en cualquier pantalla o impresora. Por eso sigue siendo insustituible para impresos oficiales, planos, documentos firmados y archivo legal a largo plazo (en su variante PDF/A, ISO 19005).

Pero esa virtud esconde una trampa. Un PDF describe **cómo se dibuja una página**, no **qué significa su contenido**. En muchos casos el texto es una colección de fragmentos colocados en coordenadas; una tabla es un conjunto de líneas y celdas visuales; un escaneado es, directamente, una imagen. De ahí salen los problemas de siempre:

- **Peso:** tipografías, imágenes y metadatos incrustados hacen que pocas páginas ocupen cientos de kilobytes o varios megabytes.
- **Reutilización:** extraer datos exige herramientas específicas y el resultado rara vez es fiable.
- **Accesibilidad:** un PDF solo es accesible si se ha etiquetado correctamente (PDF/UA, ISO 14289), y muchos no lo están.
- **Lectura en móvil:** la página fija obliga a ampliar y desplazar.
- **Control de cambios:** saber qué ha cambiado entre dos versiones obliga a abrirlas y compararlas a mano.

Hemos convertido en norma, para la información pública, un formato pensado para que el papel se vea bien.

## Y si el documento fuera solo texto

Existe una alternativa casi humilde. Markdown es un lenguaje de marcado ligero creado por John Gruber en 2004. Un documento es **texto plano** con unas pocas convenciones: `#` para un título, `-` para una lista, `**` para el énfasis, `|` para una tabla. La especificación [CommonMark](https://commonmark.org/) fija su sintaxis con rigor.

```markdown
## Plazo de presentación

- **Inicio:** 2 de febrero de 2027.
- **Fin:** 2 de marzo de 2027.

| Línea de ayuda | Importe máximo |
|---|---:|
| Digitalización | 15.000 € |
| Formación | 8.000 € |
```

Ese fragmento ocupa unos pocos cientos de bytes y se lee en cualquier dispositivo sin ningún programa especial. Un buscador lo indexa al instante y una persona con lector de pantalla recorre sus títulos. Además puede convertirse, sin tocarlo, en una página web, un PDF, un documento de texto o una ficha de datos. La estructura (título, lista, tabla) no está dibujada: está **dicha** en el propio contenido.

Con ese formato, la técnica de nuestro martes habría encontrado el plazo con una búsqueda.

## Los números

Aquí conviene separar lo que se sabe de lo que se supone. No existe una cifra universal de ahorro, porque depende del tipo de documento, de las imágenes que incluya y de cuántas veces circule. Lo que sí se puede hacer es **plantear un escenario con supuestos explícitos**:

| Supuesto | Valor |
|---|---:|
| Documentos publicados al año | 1.000.000 |
| Tamaño medio de un PDF | 1,2 MB |
| Tamaño medio del Markdown equivalente | 15 kB |
| Veces que cada documento se transmite o se copia | 5 |
{: .article-data-table}

Con esos datos, el volumen anual que se mueve y se almacena sería:

| Formato | Volumen anual |
|---|---:|
| PDF | 6 TB |
| Markdown | 75 GB |
{: .article-data-table}

La relación general es:

$$
\text{Energía} =
\text{documentos} \times \text{tamaño} \times
\text{copias} \times e
$$

donde \(e\) es la energía por gigabyte transferido o almacenado. Las estimaciones de \(e\) varían mucho entre estudios, redes y años, así que no la fijo como dato. Sí puede afirmarse otra cosa: **el volumen se reduce aproximadamente un 98,75 %**, y la energía asociada a transmisión y almacenamiento baja en la misma proporción, sea cual sea \(e\).

Y aquí viene la advertencia que no conviene omitir: en términos absolutos, ese ahorro de transmisión es pequeño frente al consumo total de los centros de datos, que la [Agencia Internacional de la Energía](https://www.iea.org/reports/energy-and-ai) cifra en torno al 1,5 % de la electricidad mundial en 2024 (unos 415 TWh). Si la historia terminara aquí, sería una anécdota.

No termina aquí.

## Donde está el verdadero ahorro

El peso del archivo es lo más visible, pero no lo más caro. Lo caro es **todo lo que hay que hacer cada vez que alguien quiere usar el contenido**: renderizar páginas, ejecutar OCR, reconstruir tablas, extraer texto antes de indexarlo. Es trabajo redundante, repetido por cada sistema y cada persona que toca el documento, y consume tiempo y electricidad.

Con Markdown, el texto ya está disponible desde el primer momento. Los buscadores, los gestores documentales y los modelos de lenguaje lo ingieren directamente. En un momento en que cada vez más servicios, desde asistentes ciudadanos hasta buscadores internos, se alimentan de documentación pública, **la calidad del formato de origen decide cuánto trabajo se repite y cuántos errores se arrastran**. Ese ahorro es probablemente el mayor, aunque también el más difícil de medir de forma general.

Y trae tres ventajas más que no aparecen en ningún cálculo de gigabytes:

### Transparencia y control de cambios

Como es texto plano, los sistemas de control de versiones (por ejemplo, Git) muestran línea a línea qué se ha modificado, quién lo hizo y cuándo. Auditar un cambio en unas bases o en una normativa deja de ser comparar dos archivos a ojo.

### Accesibilidad por diseño

Un texto con títulos, listas y tablas bien declarados es la base de una página accesible: los lectores de pantalla navegan por su estructura. No hace falta etiquetar después lo que nunca se estructuró.

### Interoperabilidad y libertad

Markdown no depende de un fabricante, una licencia ni una versión de programa. Encaja con el [Esquema Nacional de Interoperabilidad](https://www.boe.es/buscar/act.php?id=BOE-A-2010-1331), que promueve el uso de estándares abiertos, y con el espíritu del [Reglamento (UE) 2024/903](https://eur-lex.europa.eu/eli/reg/2024/903/oj), conocido como Ley de la Europa Interoperable.

## El impacto en la inteligencia artificial: *tokens*, coste y energía

Hasta aquí hemos hablado de personas. Pero ya existe un lector nuevo que consume documentación pública a una escala que ninguna oficina igualará: los modelos de lenguaje de la inteligencia artificial (IA). Los usan asistentes ciudadanos, buscadores semánticos y sistemas que responden consultas sobre normativa. Todos empiezan igual: **convierten el documento en** ***tokens***.

Un *token* es el fragmento de texto, una palabra o parte de ella, que un modelo procesa como unidad. Es la moneda de la inteligencia artificial: el uso se factura por *tokens*, la memoria de trabajo del modelo (su ventana de contexto) se mide en *tokens* y el cálculo necesario para leerlos, y con él la electricidad que consume, crece con ellos.

```mermaid
flowchart LR
    P["PDF"] --> X["Extracción, OCR e imágenes de página"] --> T1["Más tokens, con ruido"] --> M["Modelo de IA"]
    K["Markdown"] --> T2["Menos tokens, con estructura"] --> M
```

### Cuánto cuesta que una IA lea un PDF

Entregar un PDF a un modelo no equivale a entregarle «el texto». Primero hay que extraerlo y, en algunos servicios, además se procesa cada página como imagen. La [documentación de Anthropic](https://platform.claude.com/docs/en/build-with-claude/pdf-support) lo ilustra: estima entre 1500 y 3000 *tokens* de texto por página según su densidad, y a eso se suma el coste de la imagen de cada página. Es un ejemplo de un proveedor y las cifras cambian según el servicio, pero describe bien el mecanismo.

Un archivo Markdown llega sin intermediarios: texto con una marca mínima de estructura. Como regla orientativa, un *token* equivale a unos tres o cuatro caracteres, y algo menos en español. Aplicada al escenario anterior, con documentos de unas cinco páginas y 15 kB en Markdown:

| Concepto | PDF | Markdown |
|---|---:|---:|
| *Tokens* de texto por documento | 7.500-15.000 | 4.000-5.000 |
| *Tokens* de texto al leer un millón de documentos | 7.500-15.000 millones | 4.000-5.000 millones |
| *Tokens* de imagen de página | adicionales, según el servicio | ninguno |
{: .article-data-table}

La reducción de *tokens* de texto estaría **entre el 33 % y el 73 %**, sin contar las imágenes. El extremo inferior combina el PDF más ligero con el Markdown más pesado; el superior, lo contrario. Es un intervalo, no una medición, y por eso se presenta como tal.

### De los *tokens* a la energía

Aquí el razonamiento es sencillo, y por eso conviene no pasarse de listo. El cálculo que un modelo necesita para leer un texto crece, al menos, en proporción a su longitud. A primera aproximación:

$$
\text{Energía de lectura} \approx
\text{tokens leídos} \times e_{\text{token}}
$$

donde \(e_{\text{token}}\) depende del modelo, de los equipos y del centro de datos. No existe una cifra única, y no voy a inventarla.

Lo que sí se sabe es que cada consulta tiene un coste energético medible: Google estimó en 0,24 Wh la mediana de una consulta de texto a Gemini, con datos de mayo de 2025 ([Google Cloud](https://cloud.google.com/blog/products/infrastructure/measuring-the-environmental-impact-of-ai-inference)). Esa cifra no distingue el tamaño de la consulta, así que no permite calcular un coste por *token*, pero sí recuerda que una respuesta no es gratis.

Lo que se puede afirmar sin riesgo es la dirección y la proporción: **si se leen menos *tokens*, se consume menos energía y se paga menos**, y la reducción es del orden de la de *tokens*. Además, con menos *tokens* caben más documentos en la ventana de contexto y hace falta trocear menos.

### Convertir una vez, leer muchas veces

El patrimonio ya publicado está en PDF y no desaparecerá mañana. Pero convertirlo no es un coste recurrente. Se extrae **una vez**, se guarda como Markdown y desde entonces cada lectura de una IA usa menos *tokens*:

$$
\text{Ahorro neto} =
N \times (T_{\text{PDF}} - T_{\text{MD}}) - C_{\text{conversión}}
$$

donde \(N\) es el número de veces que una IA lee el documento, \(T\) son los *tokens* por lectura en cada formato y \(C_{\text{conversión}}\) es el coste, una sola vez, de extraerlo y revisarlo. Los documentos que nacen en Markdown tienen \(C_{\text{conversión}} = 0\).

La consecuencia práctica es que no hay que convertirlo todo. **Compensa convertir primero lo que más se consulta**: guías de trámites, convocatorias vigentes, preguntas frecuentes y normativa de uso diario. Un documento que nadie lee no ahorra nada, sea cual sea su formato.

### Menos ruido, menos errores

Hay un efecto que no se mide en kilovatios. Al extraer un PDF, las columnas pueden mezclarse, las tablas perder sus cabeceras y las notas al pie colarse en mitad de una frase. El modelo razona entonces sobre un texto que ya llega dañado. Con Markdown, títulos, listas y tablas llegan íntegros. La hipótesis razonable es que menos ruido implica menos reintentos y menos respuestas erróneas, pero no existe una medición general y conviene comprobarlo con documentos propios.

Para dimensionar cuánto del peso de un formato puede ser ruido estructural, sirve un ejemplo de otro terreno. Cloudflare comunicó que una misma página web pasaba de 16.180 *tokens* en HTML, el lenguaje de marcado de las páginas web, a 3150 en Markdown, alrededor de un 80 % menos ([Cloudflare](https://blog.cloudflare.com/markdown-for-agents/)). Es una medición de un proveedor sobre una página web, no sobre PDF, y no debe extrapolarse. Pero ilustra la idea central: **gran parte de lo que se paga al leer un documento no es contenido, es envoltorio**.

Y cada *token* que no se lee es electricidad que no se consume.

## Lo que Markdown no puede hacer

Una propuesta que se presenta como milagro no merece confianza, así que conviene decir con claridad dónde no basta:

- **Documentos cuyo valor jurídico depende de su apariencia**, como impresos oficiales o certificados con maquetación definida, siguen necesitando un formato de presentación fija.
- **Firma electrónica:** puede aplicarse a cualquier archivo mediante firma separada (por ejemplo, en los formatos de firma avanzada XAdES o CAdES), pero el ecosistema actual está más maduro para PDF (PAdES). Habría que adaptar herramientas y procedimientos.
- **Maquetación compleja:** planos, mapas, infografías o publicaciones con diseño editorial elaborado no se expresan bien en texto plano.
- **Conservación a largo plazo:** el PDF/A es un estándar de archivo consolidado. Markdown es sencillo y legible durante décadas, pero exigiría una política de preservación definida.
- **Adopción:** hay que formar al personal, ofrecer editores sencillos y acordar plantillas y metadatos comunes.

Ninguno de estos límites invalida la propuesta. Dibujan exactamente su alcance.

## Cambiar el orden de los factores

La propuesta no es «Markdown o PDF». Es cambiar el orden: que el texto sea la fuente y el PDF, una salida.

```mermaid
flowchart LR
    A["Markdown<br/>(fuente única)"] --> B["Web accesible (HTML)"]
    A --> C["PDF/A para archivo o firma"]
    A --> D["Datos reutilizables y búsqueda"]
```

El documento se redacta una sola vez en texto estructurado. A partir de él se generan, de forma automática, las salidas que cada caso necesita. El PDF deja de ser el original y pasa a ser una **vista derivada**, que se produce cuando hace falta y no antes.

Para empezar sin grandes costes, bastaría con cinco pasos:

1. **Publicar siempre una versión web o Markdown** de cada documento junto al PDF, y no solo el PDF.
2. **Definir plantillas y metadatos comunes:** título, fecha, órgano emisor, identificador, licencia.
3. **Empezar por categorías de bajo riesgo:** guías de trámites, preguntas frecuentes, convocatorias, actas, informes y normativa interna.
4. **Medir antes y después:** tamaño medio, tiempo de elaboración, consultas atendidas y tasa de reutilización.
5. **Mantener el PDF/A** donde lo exijan la firma, el archivo o la norma.

## El mismo martes, otro final

Volvamos a la oficina del principio. La empresa sigue esperando, pero ahora la técnica escribe una frase en un buscador y aparece el plazo, con su fecha y la línea de la convocatoria de la que sale. La tabla de importes se copia entera, con sus cabeceras. Si las bases cambiaron la semana pasada, ve exactamente qué línea se modificó. Todo ello sin abrir un solo PDF. En cuarenta segundos.

Multiplica esa diferencia por cada consulta, cada oficina, cada documento y cada año. Eso es lo que está en juego: no un formato de archivo, sino cuánto tiempo, cuánta energía y cuánta confianza consume la información pública.

La pregunta no debería ser «¿en qué PDF publicamos esto?», sino **«¿qué formato necesita quien lo va a usar?»**. Y en la mayoría de los casos, la respuesta es sorprendentemente sencilla: un archivo de texto.

---

## Fuentes y notas metodológicas

- **John Gruber**, *Markdown*, 2004. Origen y descripción de la sintaxis original.
- **CommonMark**, *CommonMark Spec*. Especificación rigurosa y estable de la sintaxis de Markdown.
- **ISO 32000 (PDF), ISO 19005 (PDF/A) e ISO 14289 (PDF/UA)**. Normas sobre el formato PDF, su archivo a largo plazo y su accesibilidad.
- **Gobierno de España**, *Real Decreto 4/2010, Esquema Nacional de Interoperabilidad*, BOE. Marco de interoperabilidad y uso de estándares abiertos.
- **Unión Europea**, *Reglamento (UE) 2024/903, Ley de la Europa Interoperable*, 2024.
- **Agencia Internacional de la Energía**, *Energy and AI*, 2025. Consumo eléctrico de los centros de datos en 2024.
- **Anthropic**, *PDF support*, documentación de la interfaz de programación (API) de Claude. Estimación de *tokens* de texto por página y de imagen por página en el procesamiento de PDF.
- **Google**, *Measuring the environmental impact of AI inference*, 2025. Energía estimada de la consulta de texto mediana a Gemini (0,24 Wh).
- **Cloudflare**, *Markdown for Agents*. Ejemplo de reducción de *tokens* al servir una página en Markdown en lugar de HTML.

**Nota metodológica:** la escena de la técnica municipal es ficticia y sirve solo para ilustrar un problema habitual; los cuarenta minutos y los cuarenta segundos son ilustrativos, no mediciones. Las cifras de la sección de cálculo son un escenario hipotético, no datos medidos en ninguna administración. Los tamaños de archivo dependen mucho del contenido (un PDF con imágenes puede pesar más de 1,2 MB y uno sin ellas, menos) y la energía por gigabyte varía según la tecnología y el periodo. El porcentaje de reducción de volumen es independiente de esa energía; el ahorro absoluto, no.

Los *tokens* por documento son una estimación con un intervalo amplio: dependen del tokenizador, del idioma, de la densidad de las páginas y de si el servicio procesa también imágenes; la relación entre *tokens* y energía se presenta como proporcionalidad aproximada, sin una cifra por *token*, y la reducción del 80 % de Cloudflare corresponde a HTML y no debe extrapolarse a PDF. Antes de decidir una política conviene medir una muestra real de documentos.
