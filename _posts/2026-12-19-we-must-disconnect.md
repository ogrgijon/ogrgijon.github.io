---
title: "We must disconnect"
subtitle: "Faced with constant leaks and AI-assisted attacks, the logical answer is the one that was always logical: protected networks, assessed risks and personal data kept off the internet."
date: 2026-12-19
category: PERSPECTIVES
description: "Corporate intranets, protected architectures, risk analysis and an end to exchanging personal data with public bodies over the internet: a proposal for a crisis of trust."
image: /assets/images/debemos-desconectarnos.webp
image_alt: "Unplugged terracotta cable between a globe of scattered network nodes and a building surrounded by protective rings"
image_caption: "Disconnecting does not mean switching everything off: it means deciding what should never be within just anyone's reach."
lang: en
translation_url: /es/journal/2026/12/19/debemos-desconectarnos/
permalink: /journal/2026/12/19/we-must-disconnect/
---

> **In a single week of December 2026, Spain has seen more than 20 security incidents across public bodies, payment services, transport and digital platforms. One of them hit the Tax Agency. The question is no longer whether our data can get out, but how much already has and who is piecing it together.**
>
> The sensible answer is not another reminder to “take extra care”. It is a return to what was always logical: closed corporate networks, protected architectures, risk analysis and an end to exchanging personal data with public bodies over the internet. Disconnect, yes, but with judgement.
{: .article-takeaway}

## An ordinary Thursday

Imagine Marta. It is Thursday and her phone rings. The voice is friendly, confident, and knows her full name and tax identification number. It mentions a pending refund. It asks her to confirm “just one more detail”.

Marta has done nothing wrong. She has not clicked a strange link or handed over a password. Somewhere, someone has simply gathered loose pieces of her life: a name from one leak, a phone number from another, a bank account from a third.

Marta is fictional. The pieces are not.

## The week it stopped being hypothetical

Spain's Tax Agency reported that, between 4 and 9 December 2026, mass unauthorised queries were made through the help function of one of its forms, form 289. Given a tax number, the system returned the person's name or the company's registered name. According to [published reports](https://www.cope.es/actualidad/espana/noticias/agencia-tributaria-informa-ciberataque-robaron-nombres-apellidos-partir-nif-ciudadanos-consultas-no-autorizadas-20261217_3496044.html), the queries used valid digital certificates belonging to authorised intermediaries, which may have been stolen. No tax returns, bank accounts or passwords were accessed, and no figure for those affected has been given.

Read that slowly. **No door had to be broken down: a valid key was enough.**

Nor was it an isolated case. In the same days, according to [Infobae](https://www.infobae.com/espana/2026/12/19/mas-de-20-ciberataques-en-una-semana-en-espana-la-oleada-de-brechas-de-seguridad-en-organismos-publicos-bancos-y-empresas-de-transporte-y-paqueteria-dispara-las-alertas/), incidents came to light at Redsys, Aena, Renfe and Red.es, among others. Some involved data such as national identity numbers or bank account numbers. No common author has been established.

It is not just a bad week. Spain's National Cybersecurity Institute (INCIBE) handled [122,223 incidents in 2025](https://espanadigital.gob.es/actualidad/incibe-gestiono-122223-incidentes-de-ciberseguridad-en-2025-un-26-mas-que-el-ano), 26 % more than the year before. The Spanish Data Protection Agency received [more than 2,700 breach notifications](https://www.aepd.es/prensa-y-comunicacion/notas-de-prensa/la-aepd-recibio-en-2025-mas-2.700-notificaciones-brechas) that same year.

This is how trust is lost: not all at once, but notice after notice, until we stop reading them.

## The attacker no longer works alone

In November 2025, the artificial intelligence (AI) company Anthropic [described a cyber espionage campaign](https://www.anthropic.com/news/disrupting-AI-espionage) that it attributed, with high confidence, to a Chinese state-sponsored group. AI carried out 80 to 90 % of the work, with humans stepping in at only a few decision points. There were around thirty targets and the intrusion succeeded in a small number of cases.

The whole story matters. This is a provider's account of its own product, the tool sometimes invented credentials or presented public information as secret, and the European Union Agency for Cybersecurity (ENISA) argues in its [2026 report](https://www.enisa.europa.eu/sites/default/files/2026-09/ENISA%20Threat%20Landscape%202026_Final.pdf) that attackers mainly use AI to extend skills they already had.

That is no comfort. **What once took a team now fits into an automated process.** A tailored, flawlessly written deception for every person in a database. Attempt after attempt against every exposed form, without rest or sleep.

## What was always logical

None of these ideas is new. That is precisely why it is uncomfortable to have forgotten them.

- **Corporate intranets:** what only one organisation needs to use has no reason to be visible to the whole planet.
- **Protected network architectures:** segmentation, a monitored perimeter, several layers of defence and no automatic trust, not even inside.
- **Risk analysis:** before connecting a system, ask what could be lost, who would want it and what recovery would cost.
- **Minimum data:** what is never collected, sent or stored cannot be stolen.

This is not nostalgia: it is written down. Spain's [National Security Framework](https://www.boe.es/buscar/act.php?id=BOE-A-2022-7191) requires risk management, lines of defence and perimeter protection, especially where a system connects to public networks. The [General Data Protection Regulation](https://eur-lex.europa.eu/eli/reg/2016/679/oj) calls for data protection by design and by default.

And Spain's public bodies already have their own network for talking to each other: [Red SARA](https://administracionelectronica.gob.es/ctt/redsara). The infrastructure for keeping data off the street exists.

The issue comes down to a simple expression:

$$
\text{Risk} = \text{likelihood of attack} \times \text{impact}
$$

It is not meant to produce a number. It shows where to act: we can struggle to lower the likelihood slightly on a service open to the whole internet, or we can remove from it the data whose loss is irreversible. A password can be changed. A tax number, a date of birth or an income history cannot.

## Stop exchanging personal data over the internet

Here is the proposal, plainly: **stop exchanging personal information with public bodies over the internet** until they can guarantee something better than telling us after the leak.

Anyone who thinks this impossible may be missing a detail. Spain's [Law 39/2015](https://www.boe.es/buscar/act.php?id=BOE-A-2015-10565) gives individuals the right to choose whether to deal with public bodies electronically, unless they are obliged to. The same law gives them the right not to provide documents that public bodies already hold: let those bodies request them from each other, over their own networks.

The electronic obligation does apply to legal entities, to members of regulated professions in their professional dealings and to those representing others who are obliged. Changing that requires amending the law. We should ask for it.

| What | Today, often | Proposal |
|---|---|---|
| General information and legislation | Internet | Internet |
| Submitting personal data | Online portal | In-person office or registry |
| Exchange between public bodies | Own networks and exposed services | Own networks only |
| Professionals and companies | Internet with certificate | Private network, authorised device and query limits |
{: .article-data-table}

Look at the last row. With a private network and authorised devices, a stolen certificate alone would not have been enough. That is a design hypothesis, not a reconstruction of what happened at the Tax Agency.

```mermaid
flowchart LR
    C["Citizens"] --> O["Office with in-person identification"]
    O --> R["Segmented corporate network"]
    R --> S["Red SARA"]
    S --> A["Other public bodies"]
    I["Internet"] --> P["Public information only"]
```

## The damage already done

Disconnecting today does not erase what got out yesterday. I do not know how many people have a compromised digital identity, and I suspect nobody knows for certain. My view is that there are many, and that large-scale problems, such as impersonation, fraud and loans taken out in other people's names, will arrive sooner rather than later.

That is exactly why we should act first. Leaked data does not expire, but we can stop it being topped up with new data.

Meanwhile, anyone can do this:

1. **Distrust calls and messages that already know your details.** Knowing your name does not prove who is calling.
2. **Hang up and get in touch yourself** through the official channel.
3. **Change reused passwords** and turn on two-step verification.
4. **Check your bank transactions** and report any charge or contract you do not recognise.
5. **In Spain, call 017**, INCIBE's cybersecurity helpline, if anything seems suspicious.

## The price of disconnecting

There are costs, and they are real. Counters will have to reopen, staff will have to be hired, and people who live far away or cannot travel must be properly served. We will lose the convenience of completing a procedure at eleven at night.

Nor is it a perfect shield. An intranet can be attacked, an employee can abuse their access and paper can be lost. The difference is scale: **stealing one file from an office is not the same as querying thousands from anywhere in the world.**

An organisation can start tomorrow:

1. **Take an inventory** of which personal data can be reached from the internet, and why.
2. **Assess the risk** of each access route and remove those that cannot be justified.
3. **Segment the network** and move everything used only by staff onto the intranet.
4. **Limit and monitor queries**, including those from legitimate users.
5. **Always offer a decent in-person route**, without penalising those who choose it.

## The same Thursday, a different ending

The phone rings again. The voice knows Marta's name and promises a refund. But Marta now knows something she did not: the administration will not ask her for data that way. She hangs up.

And on Monday, in an office, she hands her documents to a person who looks her in the eye. Her data then travels over a network that is not open to the world.

Multiply that gesture by millions of people. For years we have measured progress by how many things we could connect. Perhaps we should now measure it by those **we had the good sense to disconnect**.

---

## Sources and methodological notes

- **COPE**, *La Agencia Tributaria informa de un ciberataque*, 17 December 2026. Dates, query route and affected data.
- **Infobae**, *Más de 20 ciberataques en una semana en España*, 19 December 2026. List of the week's incidents.
- **INCIBE**, *Cybersecurity balance 2025*, as reported by España Digital. Incidents handled and annual change.
- **Spanish Data Protection Agency**, press release on breaches notified in 2025, 2026.
- **Anthropic**, *Disrupting the first reported AI-orchestrated cyber espionage campaign*, 2025.
- **ENISA**, *ENISA Threat Landscape 2026*, 2026.
- **Official State Gazette (BOE)**, *Law 39/2015*, Articles 14 and 28, and *Royal Decree 311/2022*, National Security Framework.
- **European Union**, *Regulation (EU) 2016/679*, Article 25.
- **Government of Spain**, *Red SARA*, e-government portal.

**Methodological note:** this is an opinion piece. The loss of trust, the extent of compromised identities and the arrival of large-scale problems are the author's judgements, not measurements.

Marta is fictional. The incidents cited are recent and information may change as investigations progress. The network and in-person proposal has not been assessed for cost or effectiveness and would need its own risk analysis.
