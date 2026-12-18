---
title: "One Million Public Documents a Year: 6 Terabytes as PDF, 75 Gigabytes as Markdown"
subtitle: "A calculation with explicit assumptions on what exchanging public information as PDF costs and what would change with a structured text format."
date: 2026-12-18
category: TECHNOLOGY
description: "Why public administrations should adopt Markdown as the source format for exchanging information, and keep PDF for the cases where it truly adds value."
image: /assets/images/menos-pdf-mas-markdown.webp
image_alt: "A stack of heavy green and terracotta sheets with ribbons flowing toward a single light page showing headings, lists and a table"
image_caption: "From a stack of heavy documents to one structured page: the content flows and each output is generated from it."
lang: en
translation_url: /es/journal/2026/12/18/menos-pdf-mas-markdown/
permalink: /journal/2026/12/18/beyond-pdf-markdown-public-administration/
---

> **PDF was designed to print well, not to share information. In the scenario calculated below, it weighs roughly eighty times more than the equivalent text, hides its data inside a drawn page, and forces people and machines to repeat the same work every time someone opens, searches, copies or archives it.**
>
> The alternative is simple: write once in structured text and generate the PDF only when needed. The result is less storage and energy, more accessibility and transparency, and an administration whose documents can be read, audited and reused. The saving per file is modest; at the scale of an entire State, the effect is not.
{: .article-takeaway}

## An Ordinary Tuesday

Picture a municipal clerk. It is Tuesday, a company is waiting for an answer, and the question looks simple: what is the deadline to apply for a grant? The answer exists. It is published. But it is buried in one of forty PDFs: the call, the terms and their amendments.

She opens the first one. Searches. Nothing. Opens the second, which is a scan: it cannot be searched. She runs optical character recognition (OCR) and waits. She copies the table of amounts and it collapses into a single column of numbers with no headers. It takes forty minutes to answer what anyone would expect to answer in forty seconds.

That scene is fictional, but anyone who has worked with public documentation will recognise it. And it happens millions of times, every day, in thousands of offices. Each time it costs staff time, and each time a machine repeats work that was already done the last time.

## A Format Designed for Printing

Adobe introduced the Portable Document Format (PDF) in 1993, and since 2008 it has been an ISO standard (ISO 32000). It solved a real problem, and solved it wonderfully: a document that looks the same on any screen or printer. That is why it remains irreplaceable for official forms, drawings, signed documents and long-term legal archiving (in its PDF/A variant, ISO 19005).

But that virtue hides a trap. A PDF describes **how a page is drawn**, not **what its content means**. Often the text is a set of fragments placed at coordinates, a table is a collection of lines and visual cells, and a scan is simply an image. The usual problems follow:

- **Weight:** embedded fonts, images and metadata make a few pages take hundreds of kilobytes or several megabytes.
- **Reuse:** extracting data requires specific tools and the result is rarely reliable.
- **Accessibility:** a PDF is accessible only if it has been properly tagged (PDF/UA, ISO 14289), and many are not.
- **Mobile reading:** the fixed page forces zooming and panning.
- **Change control:** finding what changed between two versions means opening both and comparing them by hand.

We have turned a format designed to make paper look good into the default for public information.

## What If the Document Were Just Text

There is an almost humble alternative. Markdown is a lightweight markup language created by John Gruber in 2004. A document is **plain text** with a few conventions: `#` for a heading, `-` for a list, `**` for emphasis, `|` for a table. The [CommonMark](https://commonmark.org/) specification defines its syntax rigorously.

```markdown
## Submission deadline

- **Opens:** 2 February 2027.
- **Closes:** 2 March 2027.

| Funding line | Maximum amount |
|---|---:|
| Digitalisation | €15,000 |
| Training | €8,000 |
```

That fragment takes a few hundred bytes and reads on any device without special software. A search engine indexes it instantly and a person using a screen reader can move through its headings. It can also be converted, untouched, into a web page, a PDF, a word-processing document or a data sheet. The structure (heading, list, table) is not drawn: it is **stated** in the content itself.

With that format, the clerk of our Tuesday would have found the deadline with one search.

## The Numbers

Here what is known should be kept apart from what is assumed. There is no universal saving figure, because it depends on the document type, the images it contains and how often it circulates. What can be done is to **set out a scenario with explicit assumptions**:

| Assumption | Value |
|---|---:|
| Documents published per year | 1,000,000 |
| Average PDF size | 1.2 MB |
| Average size of the equivalent Markdown | 15 kB |
| Times each document is transmitted or copied | 5 |
{: .article-data-table}

With those figures, the volume moved and stored each year would be:

| Format | Annual volume |
|---|---:|
| PDF | 6 TB |
| Markdown | 75 GB |
{: .article-data-table}

The general relation is:

$$
\text{Energy} =
\text{documents} \times \text{size} \times
\text{copies} \times e
$$

where \(e\) is the energy per gigabyte transferred or stored. Estimates of \(e\) vary widely between studies, networks and years, so I do not fix it as a data point. Something else can be stated: **the volume falls by about 98.75 %**, and the energy tied to transmission and storage falls in the same proportion, whatever \(e\) is.

And here comes the caveat that should not be left out: in absolute terms, that transmission saving is small next to total data-centre consumption, which the [International Energy Agency](https://www.iea.org/reports/energy-and-ai) puts at around 1.5 % of global electricity in 2024 (about 415 TWh). If the story ended here, it would be an anecdote.

It does not end here.

## Where the Real Saving Lies

File weight is the most visible cost, not the biggest one. The expensive part is **everything that has to be done each time someone wants to use the content**: rendering pages, running OCR, rebuilding tables, extracting text before indexing it. It is redundant work, repeated by every system and every person that touches the document, and it consumes time and electricity.

With Markdown, the text is available from the very first moment. Search engines, document management systems and language models ingest it directly. At a time when more and more services, from citizen assistants to internal search, feed on public documentation, **the quality of the source format decides how much work is repeated and how many errors are carried along**. That saving is probably the largest, although it is also the hardest to measure in general terms.

And it brings three more advantages that appear in no gigabyte calculation:

### Transparency and Change Control

Because it is plain text, version control systems (such as Git) show line by line what changed, who changed it and when. Auditing a change in a set of terms or a regulation stops meaning comparing two files by eye.

### Accessibility by Design

Text with properly declared headings, lists and tables is the basis of an accessible page: screen readers navigate its structure. There is no need to tag afterwards what was never structured.

### Interoperability and Freedom

Markdown depends on no vendor, licence or program version. It fits the Spanish [National Interoperability Framework](https://www.boe.es/buscar/act.php?id=BOE-A-2010-1331), which promotes open standards, and the spirit of the EU [Interoperable Europe Act (Regulation 2024/903)](https://eur-lex.europa.eu/eli/reg/2024/903/oj).

## The Impact on AI: Tokens, Cost and Energy

So far we have talked about people. But a new reader already consumes public documentation at a scale no office will ever match: language models. Citizen assistants, semantic search engines, systems that answer questions about regulations. They all start the same way: **they turn the document into tokens**.

A token is the piece of text, a word or part of one, that a model processes as a unit. It is the currency of artificial intelligence: usage is billed in tokens, the model's working memory (its context window) is measured in tokens, and the computation needed to read them, that is, the electricity, grows with them.

```mermaid
flowchart LR
    P["PDF"] --> X["Extraction, OCR and page images"] --> T1["More tokens, with noise"] --> M["AI model"]
    K["Markdown"] --> T2["Fewer tokens, with structure"] --> M
```

### What It Costs an AI to Read a PDF

Handing a PDF to a model is not the same as handing it “the text”. The text must be extracted first and, in some services, each page is also processed as an image. [Anthropic's documentation](https://platform.claude.com/docs/en/build-with-claude/pdf-support) illustrates it: it estimates 1,500 to 3,000 text tokens per page depending on density, plus the cost of each page image. That is one provider's example and figures vary by service, but it describes the mechanism well.

A Markdown file arrives without intermediaries: text with minimal structural marks. As a rule of thumb, one token is about three to four characters, somewhat fewer in Spanish. Applied to the earlier scenario, with documents of about five pages and 15 kB in Markdown:

| Item | PDF | Markdown |
|---|---:|---:|
| Text tokens per document | 7,500–15,000 | 4,000–5,000 |
| Text tokens when reading one million documents | 7.5–15 billion | 4–5 billion |
| Page-image tokens | additional, depending on service | none |
{: .article-data-table}

The reduction in text tokens would be **between 33 % and 73 %**, before counting images. The lower end combines the lightest PDF with the heaviest Markdown; the upper end, the opposite. It is a range, not a measurement, and is presented as such.

### From Tokens to Energy

The reasoning here is simple, which is why it should not be overplayed. The computation a model needs to read a text grows at least in proportion to its length. As a first approximation:

$$
\text{Reading energy} \approx
\text{tokens read} \times e_{\text{token}}
$$

where \(e_{\text{token}}\) depends on the model, the hardware and the data centre. There is no single figure, and I will not invent one. What is known is that each query has a measurable energy cost: Google estimated the median Gemini text prompt at 0.24 Wh, using May 2025 data ([Google Cloud](https://cloud.google.com/blog/products/infrastructure/measuring-the-environmental-impact-of-ai-inference)). That figure does not specify prompt size, so it cannot give a cost per token, but it is a reminder that an answer is not free.

What can be said safely is direction and proportion: **if fewer tokens are read, less energy is consumed and less is paid**, and the reduction is of the order of the token reduction. With fewer tokens, more documents also fit in the context window and less chunking is needed.

### Convert Once, Read Many Times

The existing stock of published documents is in PDF and will not disappear tomorrow. But converting it is not a recurring cost. It is extracted **once**, stored as Markdown, and from then on every AI read uses fewer tokens:

$$
\text{Net saving} =
N \times (T_{\text{PDF}} - T_{\text{MD}}) - C_{\text{conversion}}
$$

where \(N\) is the number of times an AI reads the document, \(T\) is the tokens per read in each format and \(C_{\text{conversion}}\) is the one-off cost of extracting and reviewing it. Documents born in Markdown have \(C_{\text{conversion}} = 0\).

The practical consequence is that not everything needs converting. **It pays to convert first what is consulted most**: procedure guides, open calls, FAQs and everyday regulations. A document nobody reads saves nothing, whatever its format.

### Less Noise, Fewer Errors

One effect is not measured in kilowatts. When a PDF is extracted, columns can get mixed up, tables can lose their headers and footnotes can land in the middle of a sentence. The model then reasons over text that arrives already damaged. With Markdown, headings, lists and tables arrive intact. The reasonable hypothesis is that less noise means fewer retries and fewer wrong answers, but there is no general measurement and it should be checked with your own documents.

To gauge how much of a format's weight can be structural noise, an example from another field helps. Cloudflare reported that the same page went from 16,180 tokens as HTML to 3,150 as Markdown, about 80 % fewer ([Cloudflare](https://blog.cloudflare.com/markdown-for-agents/)). It is a vendor measurement on a web page, not on PDF, and should not be extrapolated. But it illustrates the central idea: **much of what is paid for when reading a document is not content, it is packaging**.

And every token that is not read is electricity that is not consumed.

## What Markdown Cannot Do

A proposal presented as a miracle does not deserve trust, so it is worth saying clearly where it falls short:

- **Documents whose legal value depends on their appearance**, such as official forms or certificates with a defined layout, still need a fixed-presentation format.
- **Electronic signature:** it can be applied to any file through a detached signature (for example XAdES or CAdES), but the current ecosystem is more mature for PDF (PAdES). Tools and procedures would need adapting.
- **Complex layout:** drawings, maps, infographics and publications with elaborate editorial design are not well expressed in plain text.
- **Long-term preservation:** PDF/A is an established archival standard. Markdown is simple and readable for decades, but would need a defined preservation policy.
- **Adoption:** staff must be trained, simple editors provided, and shared templates and metadata agreed.

None of these limits invalidates the proposal. They draw exactly its scope.

## Changing the Order of the Factors

The proposal is not “Markdown or PDF”. It is a change of order: text as the source, PDF as an output.

```mermaid
flowchart LR
    A["Markdown<br/>(single source)"] --> B["Accessible web (HTML)"]
    A --> C["PDF/A for archive or signature"]
    A --> D["Reusable data and search"]
```

The document is written once as structured text. From it, the outputs each case needs are generated automatically. PDF stops being the original and becomes a **derived view**, produced when needed and not before.

To start at low cost, five steps would be enough:

1. **Always publish a web or Markdown version** of each document alongside the PDF, not only the PDF.
2. **Define shared templates and metadata:** title, date, issuing body, identifier, licence.
3. **Start with low-risk categories:** procedure guides, FAQs, calls, minutes, reports and internal rules.
4. **Measure before and after:** average size, drafting time, queries answered and reuse rate.
5. **Keep PDF/A** where signature, archiving or regulation require it.

## The Same Tuesday, a Different Ending

Back to the office at the start. The company is still waiting, but now the clerk types one sentence into a search box and the deadline appears, with its date and the line of the call it comes from. The table of amounts copies whole, headers included. If the terms changed last week, she sees exactly which line was modified. All without opening a single PDF. In forty seconds.

Multiply that difference by every query, every office, every document and every year. That is what is at stake: not a file format, but how much time, how much energy and how much trust public information consumes.

The question should not be “which PDF do we publish this in?” but **“which format does the person who will use it need?”** And in most cases, the answer is surprisingly simple: a text file.

---

## Sources and methodological notes

- **John Gruber**, *Markdown*, 2004. Origin and description of the original syntax.
- **CommonMark**, *CommonMark Spec*. Rigorous, stable specification of Markdown syntax.
- **ISO 32000 (PDF), ISO 19005 (PDF/A) and ISO 14289 (PDF/UA)**. Standards on the PDF format, its long-term archiving and its accessibility.
- **Government of Spain**, *Royal Decree 4/2010, National Interoperability Framework*, BOE. Interoperability framework and use of open standards.
- **European Union**, *Regulation (EU) 2024/903, Interoperable Europe Act*, 2024.
- **International Energy Agency**, *Energy and AI*, 2025. Electricity consumption of data centres in 2024.
- **Anthropic**, *PDF support*, Claude API documentation. Estimate of text tokens and page-image tokens per page when processing PDFs.
- **Google**, *Measuring the environmental impact of AI inference*, 2025. Estimated energy of the median Gemini text prompt (0.24 Wh).
- **Cloudflare**, *Markdown for Agents*. Example of token reduction when serving a page as Markdown instead of HTML.

**Methodological note:** the scene of the municipal clerk is fictional and serves only to illustrate a common problem; the forty minutes and forty seconds are illustrative, not measurements. The figures in the calculation section are a hypothetical scenario, not data measured in any administration. File sizes depend heavily on content (a PDF with images can exceed 1.2 MB and one without can be smaller) and energy per gigabyte varies with technology and period. The volume reduction percentage is independent of that energy figure; the absolute saving is not. Tokens per document are an estimate with a wide range: they depend on the tokenizer, the language, page density and whether the service also processes images; the link between tokens and energy is presented as approximate proportionality, with no per-token figure, and Cloudflare’s 80 % reduction refers to HTML and should not be extrapolated to PDF. Before deciding on a policy, a real sample of documents should be measured.
