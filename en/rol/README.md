[Home](../README.md) › **What is an FDE**

# What is a Forward Deployed Engineer

A **Forward Deployed Engineer (FDE)** is a software engineer who works **side by side with the customer**. They sit down with whoever has the problem (often someone non-technical), understand how that person really works, build or integrate the solution in the customer’s systems and **own the outcome** until it works with real data.

> “A FDE is nothing more than a customer-facing software engineer.” Kevin Bai (Anthropic, formerly Rippling and Palantir), in his talk [FDE 101](https://www.youtube.com/watch?v=KwhgfwOSToQ&t=1016s).

## Why the role exists

Some products sell themselves because engineers use them (GitHub, Datadog), and others can be set up without help (Slack, Jira). The FDE shows up in between: when a company sells something **very technical to a buyer who isn’t**. Between the demo and a system that actually works at the customer there are legacy systems, messy data, permissions and compliance. Someone has to bridge that gap, and that someone is the FDE.

The term comes from Palantir (about 15 years ago; “forward deployed” is military language) and took off with AI companies: OpenAI, Anthropic, Google, Sierra, ElevenLabs and many more have FDE teams.

## What they do day to day

1. **Discovery:** asking questions until you understand what hurts, who measures it and what can’t be touched.
2. **Build:** a quick prototype first, then something that holds up in production (integrations, data, security).
3. **Measure:** how you know it works. In AI, that means evals.
4. **Own it:** stay until it’s actually used, and take what repeats across customers back to the product.

```mermaid
flowchart LR
  D["1. Discovery<br/>what hurts, who measures it"] --> C["2. Build<br/>prototype, then production"]
  C --> M["3. Measure<br/>evals with real data"]
  M --> H["4. Own it<br/>until it gets used"]
  H -->|"specific to this customer"| I["Customer implementation"]
  H -->|"useful for many"| P["Company platform"]
  P -.->|"the next customer starts with more solved"| D
```

If every FDE builds everything from scratch for every customer, the company doesn’t have an FDE function: it has a consultancy. What is specific to one customer stays in their implementation, and what serves several goes into the platform.

## The different kinds of FDE

The title is the same, but the job changes a lot from company to company. None of the sources on this site proposes an official classification. These four profiles are a way to organize what the [interviews by company](../entrevistas/por-empresa.md) and the [videos about the role](../../material/README.md#videos-sobre-el-rol) (in Spanish) describe, and many jobs mix two of them. For each profile we say what comes from the material and what is our own reading.

The four come from crossing two questions that are already in the material:

- **How much is code and how much is customer?** It’s one of the questions to ask the interviewer in the FDE Club guide. It separates profiles 1 and 2.
- **Deployed to whom?** It’s one of Simon Allardice’s (Accenture) three questions. It separates profiles 3 and 4.

```mermaid
flowchart TB
  Q1{"How much is code<br/>and how much is customer?"}
  Q1 -->|"mostly code"| P1["1. Closer to the code"]
  Q1 -->|"mostly customer"| P2["2. Closer to sales"]
  Q2{"Who do you serve?"}
  Q2 -->|"other teams in your company"| P3["3. Internal product"]
  Q2 -->|"customers who buy your platform"| P4["4. External product"]
```

A real job has an answer to each question. For example, Palantir’s FDSE is external product and, at the same time, closer to the code.

### 1. Closer to the code

Spends most of the time building: integrations, agents and code that goes into the customer’s systems. A full software engineer who also talks to the customer. This is Kevin Bai’s definition: “a customer-facing software engineer”.

- **What the material shows:** the processes at [Palantir](../entrevistas/por-empresa.md#palantir-fdse), [Google](../entrevistas/por-empresa.md#google-fde), [OpenAI](../entrevistas/por-empresa.md#openai-fde), [Sierra](../entrevistas/por-empresa.md#sierra-agent-engineer), [Scale AI](../entrevistas/por-empresa.md#scale-ai), [Atlassian](../entrevistas/por-empresa.md#atlassian) and [C3 AI](../entrevistas/por-empresa.md#c3-ai-senior-fde) have live coding, system design, debugging or a take-home in almost every round. Scale AI, for example, requires the same bar as for a regular software engineer (SWE).
- **Rounds that matter most:** [DSA / live coding](../../practica/dsa/README.md), [system design](../../practica/system-design/README.md), [debugging](../../practica/debugging/README.md) and [take-home](../../practica/take-home/README.md) (practice pages in Spanish).

### 2. Closer to sales

Supports a sale or a customer’s onboarding: conversations with leadership, finding use cases, pilots and next steps. Writes code, but less of it and aimed at showing value quickly.

- **What the material shows:** at [Wonderful](../entrevistas/por-empresa.md#wonderful), the *Deployment Strategist* job is interviewed with a simulated conversation with a company’s leadership: guide them, explore use cases and propose next steps. One variant adds a product demo. At [Salesforce](../entrevistas/por-empresa.md#salesforce-agentforce-fde) there is code (easy Python and SQL), but they also ask how you would convince a customer, and knowing the platform being sold matters.
- **Our reading:** Salesforce mixes this profile with the previous one. It’s the only case with reports besides Wonderful, so there is little evidence for this profile.
- **Rounds that matter most:** [case study](../../practica/case-study/README.md), [customer in English](../../practica/cliente-en-ingles/README.md) and [recruiter screening](../../practica/recruiter-screening/README.md) (practice pages in Spanish).

### 3. Internal product (customers inside the same company)

Works for teams in their own company, such as finance, operations or customer support. Their “customer” is another team, and the goal is for that team to adopt a tool or an agent.

- **What the material shows:** none of the interview processes we collected is for an internal FDE: they are all companies that sell a product. The profile comes from Allardice’s question *Deployed to whom?*, who warns that not every organization calls the same thing FDE.
- **What we found outside the material (December 2026):** the profile exists, especially in large non-tech companies. Two public examples:
  - The insurer Travelers has a central AI team that “lends” engineers to business teams, such as claims or underwriting, for a while. While they’re there, they build the solution and teach the team about AI. Then they go back to the central team and add what’s useful to the shared platform. Mojgan Lefebvre, its chief technology and operations officer, described it in [CIO Dive](https://ciodive.com/news/enterprises-seek-help-deploy-ai-complexity-mounts/826043) (August 2026).
  - The bank Truist posted a job to lead its *Forward Deployed Engineering* function, whose work is managing the relationship with the bank’s own business lines in each deployment ([job post](https://freehire.me/jobs/forward-deployed-engineer-truist-bank-3c2honcu)). It’s a leadership role, not an engineer one, but it shows the bank is building an internal FDE team.
- **What we don’t know yet:** we found no candidate reports on what these interviews are like, so we can’t say which rounds they have.
- **Our reading:** the work looks a lot like the external profile (understand what a non-technical team needs, build, and leave something working), but the “customer” doesn’t buy anything from you: what you need to achieve is that the team wants to use what you built and learns to do it on its own. To practice, the most useful round is the [case study](../../practica/case-study/README.md) (in Spanish), because you’ll have to discover what that team needs.

### 4. External product (a vendor’s customers)

The best-known profile and the one that shows up most in the material: you work at the company that sells the platform (a model, an agent, data software) and deploy it at the customers who buy it. What you learn at one customer flows back into the product.

- **What the material shows:** every process we collected is of this kind, from Palantir and OpenAI to [DevRev and HappyRobot](../entrevistas/por-empresa.md#devrev-and-happyrobot-reports-from-latin-america). Kevin Bai explains it from the seller’s side: you need FDEs when you sell something very technical to a buyer who isn’t, and whatever generalizes goes back into the platform.
- **Rounds that matter most:** it depends on whether the job leans toward profile 1 or 2. These processes tend to be the longest and mix code, design and a customer case.

> [!WARNING]
> **Watch out for the FDE that isn’t an FDE.** The Pragmatic Engineer (03/27/2026) tells the story of an FDE who quit after 4 weeks because the role was “IT services”, with no development. In Argentina, an FDE said on r/devsarg (08/2026) that their job was after-sales support. Before accepting an offer, use the questions below.

## How to read an FDE job post

Three questions for any offer (Simon Allardice, Accenture):

1. **Deployed to whom?** Who do you serve?
2. **Forward of what?** Which product do you take to the customer?
3. **Accountable for what?** Which outcome is yours?

And four to ask the interviewer (FDE Club guide, 11/2026):

1. What percentage of the time is code, and how much is customer meetings?
2. How many customers does an FDE work with at once, and how much travel is there?
3. How does what gets built for one customer make it into the product? Can you give me a recent example?
4. How is an FDE’s success measured here?

## How it differs from other roles

| Role | What they do | The difference from an FDE |
| --- | --- | --- |
| Software engineer | Builds the product | Doesn’t work with a specific customer or own their outcome |
| Solutions architect | Designs the solution for the customer | Usually doesn’t implement it |
| Developer relations | Talks to developers in general | Doesn’t deploy anything at a specific customer |
| AI consultant | Advises | Doesn’t own making it work in production |

## Keep going

- [Glossary](glosario.md): what the jargon you’ll see on this site and in interviews means.
- [What the interviews look like](../entrevistas/README.md): what companies ask and why they reject candidates.
- [Videos about the role](../../material/README.md#videos-sobre-el-rol) (in Spanish): five talks summarized, from Anthropic to Google.
- [O’Reilly book](../../material/libro-fde-oreilly/README.md) (in Spanish): notes on the three published chapters.

---

[← Home](../README.md) · [Glossary →](glosario.md)
