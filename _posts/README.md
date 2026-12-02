# Guía para elaborar artículos técnicos

Este documento sirve como referencia para redactar artículos del blog con
ayuda de herramientas de inteligencia artificial. Está situado dentro de
`_posts`, pero Jekyll lo excluye porque `_config.yml` contiene `README.md`
en la lista de exclusiones. Por tanto, no se publicará ni aparecerá en el
anuario.

## Estructura de un artículo

Cada artículo debe comenzar con una cabecera YAML (*front matter*) delimitada
por tres guiones:

```yaml
---
title: "Título del artículo"
subtitle: "Subtítulo que resume la tesis o el enfoque del artículo."
date: 2026-12-02
category: TECNOLOGÍA
description: "Descripción breve para buscadores, listados y redes sociales."
image: /assets/images/article-default.svg
image_alt: "Descripción objetiva de la imagen"
image_caption: "Pie de imagen breve y contextual."
lang: es
permalink: /es/journal/2026/12/02/titulo-del-articulo/
---
```

### Campos principales

- `title`: título visible del artículo.
- `subtitle`: entradilla breve; el diseño la muestra bajo el título.
- `date`: fecha en formato `AAAA-MM-DD`.
- `category`: categoría en mayúsculas, por ejemplo `TECNOLOGÍA`,
  `INTELIGENCIA ARTIFICIAL` o `PERSPECTIVAS`.
- `description`: resumen de una o dos frases para SEO y listados.
- `image`: ruta absoluta dentro del sitio.
- `image_alt`: descripción accesible de la imagen, sin expresiones como
  «imagen de».
- `image_caption`: explicación o contexto de la imagen.
- `lang`: `es` para artículos en español y `en` para artículos en inglés.
- `permalink`: URL estable y localizada.

El título y el subtítulo se generan automáticamente en la plantilla del
artículo. No es necesario repetir un título `#` después del front matter.

## Redacción técnica

La IA debe trabajar como redactora, editora y verificadora, no solo como
generadora de texto.

### Criterios de contenido

1. Formular una tesis clara al principio.
2. Separar hechos, cálculos, hipótesis y opiniones.
3. Explicar los supuestos antes de presentar una cifra.
4. No convertir una correlación en una relación causal.
5. Indicar las limitaciones de los datos.
6. Usar ejemplos concretos y comprobar que no contradicen la tesis.
7. Terminar con consecuencias prácticas, no con una mera repetición del
   resumen.

### Criterios de estilo

- Escribir en español claro, preciso y natural.
- Aplicar la ortografía y la puntuación académicas.
- Usar mayúsculas solo cuando corresponda a nombres propios o siglas.
- Escribir `26,08 %`, con espacio entre la cifra y el símbolo.
- Usar punto para separar millares en cifras españolas: `10.000`.
- Mantener una terminología estable durante todo el texto.
- Evitar párrafos excesivamente largos.
- No utilizar una retórica grandilocuente para presentar hipótesis.
- Explicar las siglas la primera vez: «diseño asistido por ordenador (CAD)».
- Preferir verbos concretos y frases con sujeto reconocible.

## Markdown y Kramdown

El sitio utiliza Jekyll con Kramdown. Los artículos pueden utilizar Markdown
estándar y las extensiones de atributos de Kramdown.

### Títulos

Utilizar `##` para las secciones principales y `###` para los subapartados:

```markdown
## 1. Título de una sección principal

### Título de un subapartado
```

No usar varios niveles de título solo para crear espacio visual. La jerarquía
debe representar la estructura argumental.

### Listas

```markdown
- Primer elemento.
- Segundo elemento.
- Tercer elemento.
```

### Citas y conclusiones destacadas

```markdown
> Una conclusión importante que conviene separar del desarrollo.
{: .article-takeaway}
```

El atributo `article-takeaway` permite aplicar el bloque destacado sin
introducir HTML en el artículo.

## Tablas de datos

Las tablas deben escribirse con Markdown. La alineación numérica se indica en
la segunda línea y la clase se añade con un atributo de Kramdown:

```markdown
| Indicador | Antes de la IA |
|---|---:|
| Desarrolladores | 100 |
| Producción anual por desarrollador | 100 unidades |
| Producción total | 10.000 unidades |
{: .article-data-table}
```

### Recomendaciones para tablas

- Usar tablas para comparar datos, no para escribir párrafos.
- Mantener entre dos y cinco columnas siempre que sea posible.
- Usar encabezados cortos y descriptivos.
- Alinear las cifras a la derecha con `---:`.
- Mantener las unidades en el encabezado o en los valores, pero no
  mezclarlas sin criterio.
- Explicar debajo de la tabla el periodo, la fuente y cualquier supuesto.
- No insertar tablas HTML manuales salvo que exista una necesidad técnica
  que Markdown no pueda resolver.

## Fórmulas matemáticas

El sitio carga MathJax para representar fórmulas en formato LaTeX.

### Fórmula en línea

```markdown
La productividad aumenta \(26,08\,\%\) en el supuesto analizado.
```

### Fórmula destacada

```markdown
$$
\text{Plantilla necesaria} =
\frac{\text{producción actual}}
{1+\text{ganancia de productividad}}
$$
```

Usar `\text{...}` para las etiquetas legibles y separar las unidades del
cálculo cuando sea necesario. Toda fórmula debe ir acompañada de una
explicación en lenguaje natural.

## Gráficas y diagramas

El sitio carga Mermaid para representar gráficos y diagramas declarados en
bloques Markdown:

````markdown
```mermaid
xychart-beta
    title "Evolución del empleo técnico"
    x-axis [1968, 1970, 1976, 1980, 1983, 1986]
    y-axis "Miles de trabajadores" 0 --> 260
    line [221, 167, 166, 196, 207, 248]
    line [81, 67, 62, 78, 87, 101]
```
````

Las gráficas deben incluir un título, unidades y una leyenda o explicación
inmediatamente posterior si hay más de una serie.

## Imágenes

Las imágenes deben utilizarse cuando aporten información o contexto, no como
decoración. El front matter debe incluir siempre `image_alt` e
`image_caption`.

Para una imagen dentro del cuerpo:

```markdown
![Descripción accesible de la imagen](/assets/images/nombre-del-archivo.png)
```

No incluir rutas del sistema local ni enlaces a archivos de la carpeta de
sesión.

## Fuentes y notas metodológicas

Los artículos con datos deben terminar con una sección de fuentes:

```markdown
---

## Fuentes y notas metodológicas

- **Organización o autor**, *Título de la fuente*, año.
- **Segundo origen**: descripción de los datos utilizados.

**Nota metodológica:** explicación de los límites, supuestos y posibles
sesgos del análisis.
```

Las fuentes deben permitir identificar qué afirmación respalda cada una.
Cuando una cifra proceda de un experimento, indicar el tamaño de la muestra,
el contexto y las limitaciones de extrapolación.

## Flujo de trabajo recomendado para la IA

1. Leer las convenciones del repositorio y artículos cercanos en fecha.
2. Identificar la tesis, las fuentes y los supuestos.
3. Crear o revisar el front matter.
4. Organizar el contenido con `##` y `###`.
5. Redactar primero el argumento y después los elementos visuales.
6. Convertir comparaciones en tablas Markdown.
7. Convertir cálculos en fórmulas MathJax.
8. Convertir series temporales o relaciones en gráficos Mermaid.
9. Revisar ortografía, cifras, porcentajes y terminología.
10. Ejecutar:

    ```powershell
    bundle exec jekyll build
    ```

11. Comprobar el resultado visual en la URL generada.
12. Ejecutar `git diff --check` antes de entregar los cambios.

La salida debe ser un artículo legible como Markdown, válido para Jekyll y
comprensible aunque se visualice sin estilos avanzados.
