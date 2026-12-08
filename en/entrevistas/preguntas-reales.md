# Real questions

Every source reports only the topic or a summary of the question, not the exact wording. The ones marked “compiled by Aced” come from a prep site’s question bank and have no specific report behind them: they’re useful for practice, but they’re no proof that the questions are asked that way.

Each question says which company it’s from and how much to trust the source:

- 🟢 **First-hand:** a candidate telling their own interview.
- 🟡 **Second-hand or compiled:** a prep site that summarizes other people’s reports.

When there’s an exercise to practice that question, it has a **Practice (ES) →** link. The exercises are in Spanish.

There are 75 questions in total: 12 case / decomposition, 12 LLM system design, 23 coding and debugging, 10 simulated customer and 18 behavioral.

## Case / decomposition

- **Palantir.** A hospital wants to optimize room assignment by department, urgency and doctor availability. They change the requirements halfway through.  
  🟢 <small>first-hand report, 02/2026</small> · [Practice (ES) →](../../practica/case-study/ejercicios/nivel-3/01-hospital-habitaciones.md)
- **Palantir.** A network of warehouses and routes with different costs and capacities: minimize delivery cost while meeting demand. What happens if a warehouse goes down or demand spikes?  
  🟢 <small>first-hand report, 02/2026</small> · [Practice (ES) →](../../practica/case-study/ejercicios/nivel-3/02-red-depositos.md)
- **Palantir.** “Build a system that assigns analysts to investigations based on expertise and availability”: turn it into a spec with data models, API contracts and edge cases.  
  🟢 <small>first-hand report, 03/2026</small> · [Practice (ES) →](../../practica/case-study/ejercicios/nivel-2/03-analistas-investigaciones.md)
- **Palantir.** Decompose an internal LinkedIn-like system.  
  🟢 <small>Taro, 06/2025</small> · [Practice (ES) →](../../practica/case-study/ejercicios/nivel-2/04-sistema-interno-linkedin.md)
- **Palantir Gov.** Several interconnected datasets and diagrams: design a system around them, with diagrams, APIs and UX.  
  🟢 <small>first-hand report, around 2025</small>
- **Palantir FDSE.** Decomp: a very general, system-design-like question that you can take in any direction as long as you explain your assumptions.  
  🟢 <small>Glassdoor, no visible date</small>
- **Google.** A car maker wants to deploy AI agents across several business areas, with requirements left undefined on purpose.  
  🟡 <small>second-hand, 07/2026</small> · [Practice (ES) →](../../practica/case-study/ejercicios/nivel-4/05-automotriz-agentes.md)
- **Wonderful.** A project simulation and then a decomposition case with a Deployment Strategist.  
  🟢 <small>Glassdoor, 11/2026</small>
- **Wonderful.** A simulated conversation with a company’s leadership: explore use cases, identify value and propose next steps.  
  🟢 <small>Deployment Strategist, Glassdoor, 11/2026</small>
- **Wonderful (Istanbul).** “A bank wants to improve its VIP contact service lines. What would you do?” You’re expected to clarify it with questions, step by step.  
  🟢 <small>Glassdoor, 08/2026</small> · [Practice (ES) →](../../practica/case-study/ejercicios/nivel-2/06-banco-vip.md)
- **Anthropic.** An ambiguous enterprise scenario: workflow discovery, pilot scope, security review, rollout and adoption metrics.  
  🟢 <small>AgenticPrep, undated</small> · [Practice (ES) →](../../practica/case-study/ejercicios/nivel-3/07-discovery-enterprise.md)
- **Unnamed FDE.** A consulting case at the end of the process.  
  🟢 <small>r/cscareerquestionsEU, 10/2026</small>

The *decomposition interview* format that Colin Jarvis describes in [Ojstersek, 8/15/2026](https://newsletter.eng-leadership.com/p/inside-openais-forward-deployed-engineer) (the interviewer acts as a teammate and then as a customer) isn’t a prompt from a candidate report. Practice for that format is in [`practica/decomposition-interview/`](../../practica/decomposition-interview/README.md) (in Spanish).

## LLM system design

- **Google.** Agentic system design: scaling, guardrails, monitoring and what to do if the agent gets stuck in a loop or keeps acting without making progress.  
  🟡 <small>Blind, 07/2026</small> · [Practice (ES) →](../../practica/system-design/ejercicios/nivel-4/01-sistemas-agenticos-google.md)
- **Google.** How would you design a creative story-writing agent?  
  🟢 <small>Reddit, 04/2026</small> · [Practice (ES) →](../../practica/system-design/ejercicios/nivel-2/02-agente-historias.md)
- **Anthropic.** A fraud review agent with auditing requirements.  
  🟢 <small>AgenticPrep, undated</small> · [Practice (ES) →](../../practica/system-design/ejercicios/nivel-4/03-agente-fraude-auditoria.md)
- **Atlassian.** An enterprise assistant that answers questions about progress, risks and blockers with data from several tools.  
  🟢 <small>LeetCode, 11/2026</small> · [Practice (ES) →](../../practica/system-design/ejercicios/nivel-3/04-asistente-enterprise-atlassian.md)
- **Postman.** An agentic system with its own API endpoint, its own database and an interface to ask questions about the processed data.  
  🟢 <small>Glassdoor, 10/2025</small>
- **Sierra.** Design an agentic service for a use case, for example a subscription cancellation flow.  
  🟡 <small>compiled by Aced, 2026</small> · [Practice (ES) →](../../practica/system-design/ejercicios/nivel-2/08-cancelacion-suscripcion.md)
- **Decagon.** Managing agent behavior rules with CRUD, drafts, publishing and rollback (SWE role, not FDE).  
  🟡 <small>second-hand, 2026</small>
- **OpenAI.** Take-home: semantic search over Amazon products for ChatGPT. Defend how specific the search is depending on intent.  
  🟢 <small>first-hand report, 05/2026</small> · [Practice (ES) →](../../practica/system-design/ejercicios/nivel-3/06-busqueda-semantica-amazon.md)
- **C3 AI.** Design a “Google Cars”, like Google Flights but for cars: data model, OOP, database and ACID.  
  🟢 <small>Reddit, 08/2026</small> · [Practice (ES) →](../../practica/system-design/ejercicios/nivel-2/05-google-cars.md)
- **Salesforce.** How would you build a given agent? (round with a senior FDE)  
  🟢 <small>Reddit, 10/2026</small>
- **Salesforce Europe.** LLM concepts: RAG, vector databases, Agentforce agents and Prompt Builder.  
  🟢 <small>Reddit, 12/2025</small>
- **DevRev.** Design a deduplication store, with a focus on AI.  
  🟢 <small>Glassdoor, 06/2026</small> · [Practice (ES) →](../../practica/system-design/ejercicios/nivel-2/07-deduplication-store.md)

## Coding and debugging

- **Palantir.** Given a paragraph, find the words that appear in every sentence.  
  🟢 <small>Karat, 02/2026</small> · [Practice (ES) →](../../practica/dsa/ejercicios/nivel-2/01-palabras-en-todas-las-oraciones.md)
- **Palantir.** Shortest path in a weighted grid with cells restricted by access level.  
  🟢 <small>Karat, 02/2026</small> · [Practice (ES) →](../../practica/dsa/ejercicios/nivel-3/02-camino-mas-corto-grilla.md)
- **Palantir Gov.** Learning: given a schema and its documentation, implement functions on the spot.  
  🟢 <small>around 2025</small>
- **Palantir FDE London.** Distribute requests across servers by their IDs, so each server gets a balanced amount.  
  🟢 <small>Glassdoor, 08/2026</small> · [Practice (ES) →](../../practica/dsa/ejercicios/nivel-2/03-balancear-requests.md)
- **Palantir FDE London.** A 60-minute HackerRank with 3 questions: two easy LeetCode-style and one medium.  
  🟢 <small>Glassdoor, 10/2026</small> · [Practice (ES) →](../../practica/dsa/ejercicios/nivel-4/10-simulacro-60-min.md)
- **Google.** Convert identifiers and then use that to migrate a whole repo without breaking external APIs or tests.  
  🟡 <small>Blind, 07/2026</small> · [Practice (ES) →](../../practica/dsa/ejercicios/nivel-3/04-convertir-identificadores.md)
- **Google.** Autocomplete with a Trie, sorted lexicographically, and then scalability.  
  🟡 <small>second-hand, 07/2026</small> · [Practice (ES) →](../../practica/dsa/ejercicios/nivel-3/05-autocomplete-trie.md)
- **Anthropic.** An API client with pagination and retries that you then extend.  
  🟢 <small>AgenticPrep, undated</small> · [Practice (ES) →](../../practica/dsa/ejercicios/nivel-2/06-cliente-api-paginacion.md)
- **Anthropic.** Modify an existing agent loop to add tool calls and discuss optimization.  
  🟢 <small>Glassdoor, 03/2026</small>
- **Atlassian.** Validate a PIN change in an existing repo, without reusing the last 3, with new tests and an AI assistant.  
  🟢 <small>11/2026</small> · [Practice (ES) →](../../practica/debugging/ejercicios/nivel-3/01-pin-repo-atlassian.md)
- **Atlassian.** Assign tennis courts to overlapping bookings using the fewest courts.  
  🟢 <small>11/2026</small> · [Practice (ES) →](../../practica/dsa/ejercicios/nivel-3/08-canchas-de-tenis.md)
- **Sierra.** Detect circular references between cells in a spreadsheet.  
  🟡 <small>Aced, 2026</small> · [Practice (ES) →](../../practica/dsa/ejercicios/nivel-3/07-referencias-circulares.md)
- **ElevenLabs.** A file permissions system with a hierarchy and timestamps for changes.  
  🟡 <small>Glassdoor 10/2025 and Aced</small>
- **Several companies.** Clone the company’s repo, fix 3 issues and record a video explaining what you did and why.  
  🟢 <small>Anu Sharma, 15 interviews, 08/2026</small>
- **Scale AI.** Debug a giant repo.  
  🟢 <small>first-hand report, 08/2025</small> · [Practice (ES) →](../../practica/debugging/ejercicios/nivel-4/04-repo-gigante-scale.md)
- **Scale.** 45 minutes of live coding with an engineer on the team.  
  🟢 <small>Glassdoor, 03/2026</small>
- **Unnamed FDE.** Coding challenge: parse JSON in Python and deploy an ingress on Kubernetes.  
  🟢 <small>r/cscareerquestionsEU, 10/2026</small> · [Practice (ES) →](../../practica/debugging/ejercicios/nivel-3/06-ingress-kubernetes.md)
- **Salesforce.** A 4-part HackerRank: prompt engineering on an agent, easy Python, easy SQL and scenarios.  
  🟢 <small>Reddit, 12/2025 and 10/2026</small>
- **C3 AI.** A medium LeetCode problem with hash maps.  
  🟢 <small>Reddit, 08/2026</small>
- **DevRev.** A medium LeetCode problem similar to “Subarray Sum Equals K”, plus questions about LLM evals.  
  🟢 <small>Glassdoor, 08/2026</small>
- **OpenAI.** Applied DSA, for example a problem solved with two heaps, and code-review-style problems.  
  🟢 <small>Reddit comment, 04/2026</small>
- **HappyRobot.** Take-home: a voice agent that verifies carriers, negotiates rates with a hidden ceiling and integrates with a legacy TMS over a raw TCP socket.  
  🟢 <small>Glassdoor, 08/2026</small>
- **HappyRobot.** A one-week take-home on the company’s platform: a calling agent that accepts or rejects truckers’ routes (it took one candidate about 15 hours).  
  🟢 <small>Glassdoor, 08/2026</small>

## Simulated customer

- **ElevenLabs.** A case with code to solve a specific customer problem.  
  🟢 <small>Glassdoor, 04/2026</small>
- **Cognition.** Your biggest customer asks for a feature that’s not on the roadmap. What do you do?  
  🟢 <small>recruiter, 09/2026</small>
- **Sierra.** Explain a technical topic of your choice to someone non-technical.  
  🟡 <small>Aced, 2026</small>
- **Prep site (Aced).** Explain to a non-technical VP why RAG can’t guarantee 100% accuracy.  
  🟡 <small>Compiled by Aced, not first-hand</small> · [Practice (ES) →](../../practica/cliente-en-ingles/ejercicios/nivel-3/04-evals-no-tecnico.md)
- **Prep site (Aced).** The deployment is 3 weeks late and the customer’s CTO is on the call. Tell them.  
  🟡 <small>Compiled by Aced, not first-hand</small>
- **Salesforce.** Customer scenario: how would you convince a customer.  
  🟢 <small>HackerRank, Reddit, 12/2025</small>
- **Salesforce Europe.** An overly optimistic executive with impossible requirements or deadlines: how do you set limits.  
  🟢 <small>Reddit, 12/2025</small>
- **Salesforce Europe.** How would you measure an agent’s success?  
  🟢 <small>Reddit, 12/2025</small>
- **Anthropic.** Role-play or ML system design with an imaginary customer.  
  🟢 <small>Glassdoor, 03/2026</small>
- **Unnamed FDE.** A technical interview in a customer-facing format.  
  🟢 <small>r/cscareerquestionsEU, 10/2026</small>

## Behavioral

- **Ramp.** How have you navigated a customer pain in the past?  
  🟢 <small>Taro, 11/2025</small>
- **Rippling (Aced mock).** Tell me about a time you had to push back on a client request.  
  🟡 <small>Aced mock with a Rippling FDE, 08/2026</small> · [Practice (ES) →](../../practica/behavioral-star/ejercicios/nivel-3/11-pushback-stakeholder.md)
- **Rippling (Aced mock).** Are there cases where two parties want different things, and how do you navigate that?  
  🟡 <small>Aced mock with a Rippling FDE, 08/2026</small>
- **OpenAI AI Deployment Engineer.** What would be the reason if you failed in six months?  
  🟢 <small>Glassdoor, 08/2025</small>
- **Palantir.** A time you had to decide with incomplete information, and your stance on working with government.  
  🟢 <small>02/2026</small>
- **Palantir Gov.** Why Palantir, why government and why FDSE (they ask it in every round).  
  🟢 <small>around 2025</small> · [Practice (ES) →](../../practica/behavioral-star/ejercicios/nivel-3/04-why-palantir-fdse.md)
- **Palantir FDE London.** Why you wanted to be FDE?  
  🟢 <small>Glassdoor, 08/2026</small> · [Practice (ES) →](../../practica/recruiter-screening/ejercicios/nivel-1/01-pitch-why-fde.md)
- **Palantir London.** Pros and cons of your internship and previous projects, and why Palantir.  
  🟢 <small>Glassdoor, 11/2026</small>
- **Palantir FDSE New Grad.** Interest in FDSE over SWE, the company, and the sector you choose.  
  🟢 <small>Glassdoor, 02/2026</small> · [Practice (ES) →](../../practica/recruiter-screening/ejercicios/nivel-3/04-fdse-over-swe.md)
- **Anthropic values.** When your values were tested, and when you changed your mind about something big.  
  🟢 <small>AgenticPrep</small>
- **Anthropic.** A project with a lot of cross-team work: conflicts and how decisions were made.  
  🟢 <small>07/2026</small>
- **Anthropic.** Do you know Anthropic? Do you use Claude? Why Anthropic? What makes you nervous about AI?  
  🟢 <small>neighboring non-technical role, Glassdoor, 07/2026</small> · [Practice (ES) →](../../practica/behavioral-star/ejercicios/nivel-4/05-why-anthropic-ia.md)
- **Salesforce.** AI experience and challenges in AI projects.  
  🟢 <small>Blind, 09/2025</small>
- **Salesforce.** Your experience with AI: which tools you used, the specific use case and the result. Do you have experience with Salesforce apps?  
  🟢 <small>Glassdoor, 08/2026</small>
- **C3 AI.** Why C3, why FDE, strengths and areas to improve. How would your manager describe you?  
  🟢 <small>Reddit, 08/2026</small>
- **Scale.** What do you know about Scale?  
  🟢 <small>Glassdoor, 03/2026</small>
- **Scale.** Tell us about the most challenging project.  
  🟢 <small>Glassdoor (with an offer), 06/2025</small>
- **HappyRobot (Mexico City).** A project where you helped a customer and another where you led the technical side. Are you willing to work late and on weekends?  
  🟢 <small>Glassdoor, 08/2026</small>

---

[← Interviews by company](por-empresa.md) · [Why candidates get rejected →](por-que-rechazan.md)
