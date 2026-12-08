[Home](../README.md) › **What the interviews look like**

# What FDE interviews look like

What candidates report and the little that companies publish: which rounds there are, what they ask and why they reject people. To practice each round, go to [Práctica](../../practica/README.md) (in Spanish).

## The most important things

> [!IMPORTANT]
> **The round that filters the most is not the coding one.** Almost every report has an ambiguous customer case, and the most common mistake is proposing a solution before asking questions. One Anthropic candidate got the feedback “wanted more discovery depth”.

- **There is still code, and it’s practical:** Python, object-oriented programming, APIs with retries, existing repos and more and more rounds with AI tools allowed.
- **At AI companies, building an agent shows up**, along with writing evals and debugging a failing trace.
- **Behavioral questions are built into every technical round** (Palantir, ElevenLabs), not just at the end.
- **Take-homes can be heavy:** a HappyRobot candidate said theirs took about 15 hours. Ask about the scope before you start.
- **Processes last from 2 weeks to 2 months.**

### The typical path

There is no single process, but this shape repeats across the [interviews by company](por-empresa.md). The order and number of rounds change from company to company.

```mermaid
flowchart LR
  R["1. First call<br/>who you are, why FDE"] --> F["2. Technical filter<br/>code or take-home"]
  F --> O["3. Final round<br/>case, design and code"]
  O --> J["4. Closing<br/>manager, founder, values"]
  J --> Of["Offer"]
```

1. **First call:** with a recruiter or an engineer. They ask who you are, why FDE and why that company.
2. **Technical filter:** live coding, a timed online test or a take-home assignment.
3. **Final round** (the *onsite*): several interviews in a row that mix a customer case, system design, code or debugging.
4. **Closing:** with your future boss (*hiring manager*), a founder or an interview about the company’s values.

Behavioral questions don’t have a single stop: at Palantir and ElevenLabs, questions about your experience come up inside every technical round.

## In this section

| Page | What it’s for |
| --- | --- |
| [Interviews by company](por-empresa.md) | Round by round, how Palantir, Google, OpenAI, Anthropic, Sierra and others interview |
| [Real questions](preguntas-reales.md) | 75 questions reported by candidates, organized by round type |
| [Why candidates get rejected, and what gets praised](por-que-rechazan.md) | The most common mistakes and what interviewers highlighted |

Before accepting an offer, check [how to read an FDE job post](../rol/README.md#how-to-read-an-fde-job-post) and the questions to ask the interviewer.

## How to read the sources

Every fact carries its source at the bottom of each company. “First-hand report” is someone telling their own interview; “second-hand” is a site that republishes reports; “compiled” is a prep site that puts together guides. Almost no company officially publishes its FDE process.

## Did you interview for an FDE role?

Tell us about it. Almost everything in this section comes from candidates' reports, so yours helps the next person. Fill in [this form](https://github.com/Nicolopez603/fde-guia/issues/new?template=relato-entrevista.yml): it asks for the company, when it happened, the rounds in order and what you wish you had known before. The form is in the private repository and requires a GitHub account with access. The form is in Spanish, but you can answer in English. We read every report before adding it to the site and mark it as a first-hand report. Don't include exact questions if you signed a confidentiality agreement (NDA).

---

[← What is an FDE](../rol/README.md) · [Interviews by company →](por-empresa.md)
