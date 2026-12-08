# Interviews by company

What the FDE interview process looks like at each company, round by round, based on what candidates report. The full set of interviews in a process is called the *loop*. Each company has a summary; click “See the rounds” to open the details. The sources for every company, with type, date and link, are together at the end, in [Sources](#sources).

## All companies at a glance

Which kinds of round show up in the reports for each company. The columns are: **Code**, live programming; **Take-home**, an assignment you do on your own; **Design**, system design; and **Customer**, a case or a simulated conversation with a customer. A check mark (✓) means at least one candidate reported it, not that the company always does it: processes change by team and country. The details and sources for each row are further down.

| Company | Rounds | Code | Take-home | Design | Customer | What sets it apart |
| --- | :---: | :---: | :---: | :---: | :---: | --- |
| [Palantir](#palantir-fdse) | 6 | ✓ | — | — | ✓ | They change the requirements in the middle of the case, and there are behavioral questions in every round |
| [Google](#google-fde) | 5 | ✓ | — | ✓ | — | System design with agents, and fixing code using AI |
| [OpenAI](#openai-fde) | 5 | ✓ | ✓ | ✓ | ✓ | A one-week assignment that you then defend in front of the team |
| [Anthropic](#anthropic-fde-applied-ai) | 6 | ✓ | — | ✓ | ✓ | Building with Claude live; the first call can already rule you out |
| [Scale AI](#scale-ai) | 4 | ✓ | — | ✓ | — | Finding bugs in a huge repository |
| [Sierra](#sierra-agent-engineer) | 4 | ✓ | ✓ | ✓ | — | Presenting your agent to a non-technical audience |
| [ElevenLabs](#elevenlabs) | 5 | ✓ | — | ✓ | ✓ | They expect you to make decisions on your own, without being guided |
| [Wonderful](#wonderful) | 6 | ✓ | — | — | ✓ | For the most sales-oriented job, a simulated conversation with a company’s leadership |
| [Atlassian](#atlassian) | 4 | ✓ | — | ✓ | — | Coding with AI inside an existing repository |
| [Salesforce](#salesforce-agentforce-fde) | 5 | ✓ | — | ✓ | ✓ | Knowing their platform matters as much as the code |
| [DevOps profile](#fde-with-a-devops-profile-unnamed-company) | 4 | ✓ | — | ✓ | ✓ | Infrastructure: getting a service running on Kubernetes |
| [C3 AI](#c3-ai-senior-fde) | 5 | ✓ | — | ✓ | — | Asks for references before the final call |
| [DevRev and HappyRobot](#devrev-and-happyrobot-reports-from-latin-america) | 3 reports | ✓ | ✓ | ✓ | — | Reports from Latin America; at HappyRobot, a take-home of about 15 hours |

## Palantir (FDSE)

Palantir officially says the loop is tailored to each candidate. The reports agree on the pieces: coding, decomposition, learning and hiring manager, with about 15 to 20 minutes of behavioral questions built into every technical round.

<details>
<summary>See the rounds (6)</summary>

1. **Recruiter.** Why Palantir, why FDSE and even why you studied computer science. On the government track, also why you want to work with government. In 2026 reports this first screen was run by an engineer, wasn’t technical and in London lasted 15 minutes: your experience, pros and cons of your previous jobs and questions that can catch you off guard.
2. **Coding screen (Karat or in-house, 30 to 60 min).** Two problems on strings, arrays or graphs, or an object-oriented design exercise in Python. Timing is strict: one candidate was kicked off the platform at 30 minutes. In London (10/2026) it was a HackerRank with 3 questions in 60 minutes, two easy LeetCode-style and one medium.
3. **Short onsite (report from 08/2026).** 20 minutes of decomposition and 20 of coding that wasn’t LeetCode-style. For the decomposition, the candidate recommends covering data entities, core features, technologies, the user’s perspective and edge cases. He was rejected and attributes it to communicating poorly, clarifying little with the interviewer and introducing a bug in the middle of the coding. There were 3 to 4 weeks between one interview and the next.
4. **Decomposition (45 to 60 min).** A vague problem, like assigning hospital rooms or building a supply chain. You model data, APIs, constraints and trade-offs, with almost no code, and they change the requirements halfway through.
5. **Learning (45 min plus behavioral).** They give you a schema and documentation you’ve never seen, and you have to implement functions on the spot.
6. **Hiring manager (60 min).** In-depth questions about your experience plus a technical part similar to the learning round. One candidate was rejected because he didn’t share the company’s mission.

</details>

## Google (FDE)

Google doesn’t publish the FDE loop. There are several 2026 reports and they agree on three things: agent design, DSA coding with open-ended questions afterwards, and Googleyness.

<details>
<summary>See the rounds (5)</summary>

1. **Technical recruiter.** Initial screening.
2. **Agentic system design (about 1 h).** Orchestration, guardrails, what you do if an agent gets stuck in a loop, monitoring and a human in the loop. Another report: design a creative story-writing agent. According to Blind (06/2026), the RRK round (*Role-Related Knowledge*) is system design with a heavy focus on applied agentic systems, and in another report you could choose a workflow approach or an enterprise one.
3. **Coding (DSA).** Up to 3 questions. For example, converting identifiers and then thinking about how to apply it in a migration across a whole repository, or an autocomplete with a Trie.
4. **Debugging with AI tools.** According to Eric Tech: they give you existing code and you fix it using AI.
5. **Googleyness and behavioral.** What you’re like as a person and how you solved real business problems.

</details>

## OpenAI (FDE)

OpenAI publishes a general guide for all roles, not one specific to FDE. The most complete report is from May 2026.

<details>
<summary>See the rounds (5)</summary>

1. **Recruiter or hiring manager.** Experience, motivation and OpenAI’s latest releases. In a report from 02/2025 the 30-minute screen was cut 17 minutes short and the rejection said “lacked signals”. The candidate wrote: “For the first time I didn't receive a single question that allowed me to show alignment to the role”. Bring your stories ready even if they don’t ask for them.
2. **Take-home (1 week).** Semantic search over Amazon products for ChatGPT to use. You hand in the code and a working app.
3. **Defending the take-home with the team.** They ask about the use case, why you made each decision and how specific the search needs to be.
4. **Coding with AI allowed.** An easy multi-step LeetCode problem. They still ask about time and memory complexity. A comment from 04/2026 adds lots of follow-up questions, code-review-style problems and DSA applied to practical cases, for example one solved with two heaps.
5. **Onsite (4 to 6 h).** A panel of about 4 people plus the hiring manager, who look at the same solution from different angles.

</details>

## Anthropic (FDE / Applied AI)

Anthropic doesn’t publish the loop. Officially, AI is not used in live interviews or take-homes unless they say so. The reports vary quite a bit.

<details>
<summary>See the rounds (6)</summary>

1. **Recruiter (you can fail it).** They ask why you want to work at Anthropic. They expect a real reason tied to their mission, not something generic like “Claude is good”.
2. **Practical technical screen.** Python or TypeScript, no DSA. For example, an API client with pagination and retries that you then extend.
3. **Applied AI build.** Building with Claude using tool use, an MCP-style tool server and subagents, writing evals and debugging a failing trace. Another report: modifying an existing agent loop to add tool calls.
4. **Customer discovery case.** An ambiguous enterprise scenario: pilot, security review, rollout and adoption metrics.
5. **Enterprise design.** A fraud review agent with auditing. They expect to see read-only, draft or write modes, human approval, ACLs and an audit trail.
6. **Values (1 h).** With non-technical interviewers. They value you pushing back with arguments when you disagree, instead of saying what you think they want to hear.

</details>

## Scale AI

One full report with an offer on Aced and 4 short reports on Glassdoor. The process was long, with the same bar as for SWE, and the role was defined at the end.

<details>
<summary>See the rounds (4)</summary>

1. **Hard OA.** Online assessment.
2. **Recruiter, non-technical screen and phone coding.** Three calls before the onsite.
3. **5-part onsite.** Company values (which Scale calls its *Credo*), coding, system design, finding bugs in a huge code repository, and the interview with your future boss.
4. **Short variant (Glassdoor, 03/2026).** Recruiter, another 30-minute recruiter call and 45 minutes of live coding with an engineer on the team. Another report with an offer (06/2025) mentions 3 or 4 rounds with 6 or 7 interviews, not very hard technically but very varied.

</details>

## Sierra (Agent Engineer)

Aced’s guide compiles reports. In 2026 Sierra announced it is replacing the coding screen with system design and is testing debugging with AI agents.

<details>
<summary>See the rounds (4)</summary>

1. **Recruiter (30 min).** Motivation, languages and salary range.
2. **Technical screen (60 min).** Detecting circular references in a spreadsheet, in other words, a graph with cycles. Or designing an agentic service, like a subscription cancellation flow.
3. **Take-home.** A support agent for a fictional customer, with an OpenAI key. You choose which features to build and answer questions on observability and metrics.
4. **Onsite.** TypeScript and React debugging (60 min), a presentation of the agent plus a technical topic for a non-technical audience, and the hiring manager.

</details>

## ElevenLabs

It has FDEs in Argentina. Glassdoor has short reports, some with bad experiences. Aced’s guide gives more detail.

<details>
<summary>See the rounds (5)</summary>

1. **Recruiter or fit call.** Your projects and how much you’ve worked without being told what to do.
2. **Coding challenge (CodeSignal, 60 min).** 3 exercises: the first 2 easy and the last one hard, according to a report from Madrid.
3. **Technical interview or case with code.** Design a file permissions system, or solve a customer’s problem with code. One candidate was rejected with the comment “we expected more autonomy”: they wanted him to make the design decisions on his own, without waiting for the interviewer to guide him.
4. **Customer case in Excalidraw.** First understand the customer’s problem by asking questions, then propose a solution the customer can actually start using (according to Aced’s guide). Excalidraw is an online whiteboard for drawing.
5. **With a founder or the CTO.** They ask about projects you led yourself (according to Aced’s guide).

</details>

## Wonderful

The closest thing to an agent consultancy. There are reports from August to November 2026 from Milan, Singapore, Rome and Istanbul, none from Argentina. Several complain about a long, disorganized process.

<details>
<summary>See the rounds (6)</summary>

1. **HR.** A chat about your experience.
2. **Technical (about 1 h).** A project simulation.
3. **Case with a Deployment Strategist (about 1 h).** Decomposition of a problem. For the Deployment Strategist job, it’s a simulated conversation with a company’s leadership: guide them, explore use cases and propose next steps.
4. **CTO.** In one report it lasted under 15 minutes and ended in a rejection with no feedback.
5. **Istanbul variant (FDE, 08/2026).** 30 minutes with someone from hiring, 15 with an FDE and a technical round with a vague business case you had to clarify step by step with questions: “A bank wants to improve its VIP contact service lines. What would you do?”. He was rejected 3 days later with no explanation.
6. **Rome variant (10/2026, role not stated).** Recruiter, live technical round, case study, product demo and meetings with the CTO and the General Manager. He passed the technical parts, but after about 11 minutes with the General Manager he was rejected: they told him he lacked seniority and that his attitude didn’t fit the culture.

</details>

## Atlassian

One recent and very concrete report.

<details>
<summary>See the rounds (4)</summary>

1. **Project discussion.** In depth: what you did yourself, trade-offs and challenges.
2. **Coding with AI in an existing repo (HackerRank).** Validate a security PIN change, then prevent reusing the last 3 PINs and add unit tests from scratch.
3. **Applied AI system design.** An enterprise assistant that answers questions about projects, risks and blockers with data from several tools.
4. **DSA.** Assign tennis courts to bookings while minimizing the number of courts (interval scheduling).

</details>

## Salesforce (Agentforce FDE)

Several reports from 12/2025 to 10/2026 on Reddit and Glassdoor, all anecdotal. They agree on a HackerRank with a prompting part and on knowing the Salesforce platform mattering a lot.

<details>
<summary>See the rounds (5)</summary>

1. **Recruiter.** A short screen. In one report it lasted 3 minutes.
2. **Director or technical manager (30 min).** Your current project, a production problem you’ve had and a few system design questions.
3. **HackerRank.** 4 parts: a prompt engineering task about an agent scenario, easy Python, easy SQL and scenario questions. One report mentions 4 multiple-choice system design questions and one about how you would convince a customer.
4. **Final round.** According to the invitation: show a project, walk through a customer scenario and behavioral. A candidate with an offer had one round with a senior FDE about how he would build an agent and another with a Director that was almost a chat. In another report, 2 managers grill you on your experience, agentic AI and the Salesforce platform.
5. **LLM concepts (report with an offer in Europe).** RAG, vector databases, Agentforce agents and Prompt Builder. Recommends knowing the platform’s new features, like Agentforce Voice (voice agents) and A2A (a protocol for agents to talk to each other).

</details>

## FDE with a DevOps profile (unnamed company)

A single anonymous Reddit comment, but it’s the loop closest to a Python plus Kubernetes background.

<details>
<summary>See the rounds (4)</summary>

1. **Coding challenge.** Parse JSON in Python and deploy an ingress on Kubernetes.
2. **Technical round about one of your projects.** Closer to system design.
3. **Technical round with a customer.** A technical interview in a customer-facing format.
4. **Consulting case.** At the end of the process.

</details>

## C3 AI (Senior FDE)

One report with an offer, about 6 weeks long, plus a short comment.

<details>
<summary>See the rounds (5)</summary>

1. **Screen with the FDE team lead.** Why C3, why FDE, strengths and areas to improve.
2. **Coding.** A medium LeetCode problem with hash maps. Another comment describes a first interview with AI and then a CodePair with sliding window and hash map.
3. **System design.** Design a “Google Cars”, like Google Flights but for cars: data model, OOP, database design and ACID.
4. **Career behavioral.** For example, how your manager would describe you.
5. **References and hiring manager.** Two references and a final call with the hiring manager.

</details>

## DevRev and HappyRobot (reports from Latin America)

The only FDE reports we found from Argentina and Mexico. They are all from Glassdoor and anecdotal.

<details>
<summary>See the reports (3)</summary>

1. **DevRev, Buenos Aires (with an offer, posted 07/2026).** Screening, 2 technical interviews and 1 or 2 behavioral. One of the technical rounds was a medium LeetCode problem on arrays. The process takes a month, and the offer another month.
2. **DevRev, other countries (2026).** DSA with a hash map plus questions on LLM evals, system design, a customer-facing behavioral and a general one. For the Applied AI role, the second technical round was all about AI, for example designing a deduplication store.
3. **HappyRobot (take-home, 06 to 08/2026).** Screening and a big take-home with their voice agent platform. It took one candidate about 15 hours. A report from Mexico City says they asked whether he was willing to work late and on weekends, and wouldn’t share the salary range.

</details>

## Postman, Ramp, Cognition

Loose data points, each from one or two people.

<details>
<summary>See the reports (3)</summary>

1. **Postman (08 to 10/2025).** Hiring manager and 3 onsite rounds: a design case study, then coding part of that solution, and behavioral about uncertainty and customer teams.
2. **Ramp (11/2025).** A chat with the talent team, short technical interviews and an onsite with situational questions. Ramp’s FDE lead says they add an extra stage to see whether you can communicate.
3. **Cognition (09/2026).** Recruiter with judgment questions and a take-home with the Devin API plus a 5-minute demo video, with a very short deadline.

</details>

## A November 2026 handbook

A comparison of what’s on this page with a public handbook from November 2026. It helps to see what matches and what doesn’t; you don’t need it to understand the interviews.

<details>
<summary>See the comparison</summary>

Our own summary, based on bicced, [AI Engineer / FDE Interview Handbook](https://github.com/bicced/ai-engineer-interview-handbook) (`topics/12-companies.md`, CC BY 4.0; updated 11/3/2026, release `v2026.11`). The 113-page PDF is in the [releases](https://github.com/bicced/ai-engineer-interview-handbook/releases/latest/download/ai-engineer-fde-interview-handbook.pdf) (checked 12/6/2026). The loops were read in the Markdown. It doesn’t override the reports above: it’s another source, a compiled one, that sometimes matches and sometimes doesn’t cover the same ground.

**Anthropic.** The official material the handbook cites fits what we already have: no AI in take-homes or live rounds unless Anthropic says so. Job posts (for example an FDE in London, Sep 2026) mention building MCP servers, subagents, *skills* and evals: that matches our “applied AI build” round. What’s *reported* (the handbook marks it low confidence): coding in increasing levels, a take-home based on a fictional customer brief, a role-play of a discovery call with an executive, and a design round focused on an evals *harness*. Here, discovery and enterprise design were already covered; the fictional take-home is not in our reports. One extra data point, at team level (The Register, 10/28/2026): an Anthropic engineering manager stopped doing coding interviews on his team and switched to reviewing prototypes. It’s not company-wide policy.

**OpenAI.** The handbook says the loop **isn’t uniform: it varies by team**. That goes in the same direction as not choosing between the 05/2026 report and Jarvis’s description (8/15/2026). Shapes it reports (medium-low confidence, 2 or 3 reports on prep sites): a take-home of about a week plus a recorded video walking through what you built (one report mentions about 5 hours of building on OpenAI’s APIs); a coding screen *with* an assistant in a Codex environment, where credit goes to narrating complexity, testing and improving what the assistant wrote; or, on other teams, coding and system design back to back, or a deep dive into one of your projects, or a design doc with no code. Then, designing a solution for a customer and defending the build (rate limits, retries, “how do you know it works?”). Titles: FDE and also **AI Deployment Engineer** (Codex, plugins and startups tracks).

Differences from what’s already here: the take-home plus defense and the AI-assisted coding from the May report broadly match (the handbook adds a video explaining what you built and names Codex). It **doesn’t list** the *decomposition interview* from the Ojstersek / Jarvis article (role-play: teammate, then customer) as a fixed onsite round, nor the split “system design + technical deep dive + decomposition + values/HM”. The Altimeter video (11/26/2025) isn’t a source for this loop either: it’s a talk about the work (evals, customer support), not a breakdown of the process. We still don’t pick a single official loop.

**Palantir.** The handbook notes that Palantir doesn’t publish a rubric, and builds the rounds from reports: *decomposition* (the biggest filter: a vague problem, sometimes not technical at all), *re-engineering* (finding real bugs in a large, unfamiliar codebase while ignoring red herrings), *learning* (building something on the spot with a library you don’t know), behavioral and “why Palantir” (including a considered view on working with government and defense). Candidates consistently report that AI tools are not allowed; the handbook clarifies that this is reported, not a published policy.

Differences: *decomposition* and *learning* were already on our list, with more detail on format and reports (recruiter, coding screen / Karat, short 08/2026 onsite, hiring manager). The round the handbook calls *re-engineering* isn’t named that way here; the closest thing is other companies’ coding or debugging rounds. It doesn’t contradict what we have: it adds a name and a focus (real bugs vs. red herrings) worth keeping in mind if it comes up.

The full list of the seven resources, with priority and when to use them in the plan, is in [`material/recursos-externos.md`](../../material/recursos-externos.md) (in Spanish).

</details>

## Sources

Grouped by company. “First-hand report” is a candidate telling their own interview; “second-hand” and “compiled” are sites that summarize other people’s reports.

**Palantir (FDSE)**

- First-hand report, 02/12/2026. Reddit r/InterviewCoderHQ, new grad: https://www.reddit.com/r/InterviewCoderHQ/comments/1r2iu0o/palantir_new_grad_software_engineer_interview/
- First-hand report, 03/15/2026. Reddit r/InterviewCoderHQ, Karat, decomp and behavioral: https://www.reddit.com/r/InterviewCoderHQ/comments/1ruqmm3/palantir_swe_interview_breakdown/
- First-hand report, late 2025, approximate date. Reddit r/csMajors, FDSE Gov, full loop: https://www.reddit.com/r/csMajors/comments/1plags8/palantir_fdse_full_interview_loop_process/
- First-hand report, 06/23/2025. Taro, no offer, “decompose an internal LinkedIn-like system”: https://www.jointaro.com/interviews/companies/palantir/experiences/forward-deployed-software-engineer-united-states-june-23-2025-no-offer-neutral-781aeeb7/
- Official, current. Palantir Getting Hired: https://www.palantir.com/careers/getting-hired/
- Compilation (CC BY 4.0), updated 11/3/2026. bicced, [AI Engineer / FDE Interview Handbook](https://github.com/bicced/ai-engineer-interview-handbook/blob/main/topics/12-companies.md) (`topics/12-companies.md`, Palantir section). Summarizes decomposition, *re-engineering*, learning and behavioral; not a first-hand report. Comparison in [A November 2026 handbook](#a-november-2026-handbook).
- First-hand report, 08/27/2026. Reddit r/csMajors, FDE, no offer: https://www.reddit.com/r/csMajors/comments/1vziug7/interview_experience_with_palantir_fde_aug_2026/
- Glassdoor, first-hand reports (original read), 08/23, 10/30 and 11/19/2026. FDE in London, HackerRank and request balancing: https://www.glassdoor.es/Entrevista/Palantir-Technologies-Forward-Deployed-Engineer-Preguntas-de-entrevista-EI_IE236375.0,21_KO22,47.htm
- Glassdoor, first-hand reports (original read), 02/17/2026 and 09/28/2026. FDSE New Grad: recruiter, technical, learning and decomp, hiring manager: https://www.glassdoor.com.ar/Entrevista/Palantir-Technologies-Forward-Deployed-Software-Engineer-New-Grad-Preguntas-entrevistas-EI_IE236375.0,21_KO22,65.htm

**Google (FDE)**

- First-hand report, 04/17/2026. Reddit r/interviews: https://www.reddit.com/r/interviews/comments/1snwhi7/just_intervieweed_for_the_forward_deployed/
- Second-hand report (Chill Interview), 07/2026. Blind: https://www.teamblind.com/post/google-forward-deployed-engineer-interview-experience-tvnq1sl4
- Second-hand report, 07/2026. Reddit r/Karavine, automotive and Trie: https://www.reddit.com/r/Karavine/comments/1vznnrr/google_forward_deployed_engineer_fde_interview/
- Video, first-hand report, 10/08/2026. Eric Tech: https://www.youtube.com/watch?v=D0eHUcbOpUk
- Blind, anonymous answer, question 06/02/2026, answer 06/28. GenAI FDE L5, “coding is standard, and rrk is system design but focus heavily on applied agentic system”: https://www.teamblind.com/post/google-cloud-genai-forward-deployed-engineer-l5-what-do-they-actually-ask-tq1ilmve
- Blind, first-hand report, 08/28/2026. FDE III, medium LeetCode and GenAI design: https://www.teamblind.com/post/google-fde-forward-deployed-engineer-interview-3018l4ni

**OpenAI (FDE)**

- First-hand report, 05/2026. Aced via toptechtransition: https://experiences.toptechtransition.com/e/openai-forward-deployed-engineer-interview-0b9c09
- Official, current. OpenAI Interview Guide: https://openai.com/interview-guide/
- Glassdoor, neighboring role (AI Deployment Engineer), 08/2025. Cited by fdeinterviewprep, with the question “why would you fail in 6 months?”: https://fdeinterviewprep.com/companies/openai
- Glassdoor, first-hand report (original read), 04/06/2025, interview 02/2025. FDE via referral, screen cut short and rejection: https://www.glassdoor.com/Interview/OpenAI-Forward-Deployed-Engineer-Interview-Questions-EI_IE2210885.0,6_KO7,32.htm
- Reddit comment, anecdotal, 04/12/2026. r/csMajors, code review and two heaps: https://www.reddit.com/r/csMajors/comments/1sjubsj/openai_forward_deployed_engineer/
- Official, no interview data, 10/22/2026. What FDE means at OpenAI: https://openai.com/index/forward-deployed-engineering-means/
- In the words of Colin Jarvis (Global Head of FDE, OpenAI), 8/15/2026, in Gregor Ojstersek, [Inside OpenAI's Forward Deployed Engineer Role](https://newsletter.eng-leadership.com/p/inside-openais-forward-deployed-engineer). Describes a process that starts with a recruiter call and a more detailed interview with an FDE manager or tech lead; the onsite has about 4 interviews: system design, a technical deep dive into a problem you’ve already solved, a *decomposition interview* (role-play: the interviewer first acts as a teammate and then as a customer; you have to prioritize quickly and explain the solution to each one), and values/culture plus hiring manager. It’s another description, from another date, than the 05/2026 report: neither is chosen as “the” official loop. Practice for that format is in [`practica/decomposition-interview/`](../../practica/decomposition-interview/README.md) (in Spanish). The prep advice (a customer support benchmark, levers, eval, iterate) is in [`portfolio/evals-atencion-al-cliente.md`](../../portfolio/evals-atencion-al-cliente.md) (in Spanish).
- Compilation (CC BY 4.0), updated 11/3/2026. bicced, [AI Engineer / FDE Interview Handbook](https://github.com/bicced/ai-engineer-interview-handbook/blob/main/topics/12-companies.md) (`topics/12-companies.md`, OpenAI section). Summarizes loop shapes that *vary by team* (candidate reports, medium-low confidence). Comparison in [A November 2026 handbook](#a-november-2026-handbook).

**Anthropic (FDE / Applied AI)**

- First-hand report, undated and anonymous. AgenticPrep Discuss: https://agenticprep.ai/discuss
- Second-hand report (Chill Interview), 07/06/2026. r/OfferEngineering, data analysis, SQL and XFN: https://www.reddit.com/r/OfferEngineering/comments/1upc38m/anthropic_jun_2026_forward_deployed_engineerfde/
- Glassdoor, first-hand report (original read), 03/18/2026. No offer, 4 weeks, 6 stages: recruiter, hiring manager, agent coding (adding tool calls to an agent loop), role-play or ML system design with an imaginary customer, open-book Python bug fixing in a notebook, and culture fit. Says the technical bar was low, the interviewers were uneven and there seemed to be a hidden rubric: https://www.glassdoor.com/Interview/Anthropic-Forward-Deployed-Engineer-Interview-Questions-EI_IE8109027.0,9_KO10,35.htm
- Glassdoor, neighboring role (Solutions Architect), 11/12/2026. 20 days; the HR screen was mostly about AI ethics and safety, and recommends reading Dario’s essays: https://www.glassdoor.com/Interview/Anthropic-Interview-Questions-E8109027.htm
- Official, 07/10/2025. AI use by candidates: https://www.anthropic.com/candidate-ai-guidance
- Compilation (CC BY 4.0), updated 11/3/2026. bicced, [AI Engineer / FDE Interview Handbook](https://github.com/bicced/ai-engineer-interview-handbook/blob/main/topics/12-companies.md) (`topics/12-companies.md`, Anthropic section). Separates the official from the reported (the latter, low confidence). Comparison in [A November 2026 handbook](#a-november-2026-handbook).

**Scale AI**

- First-hand report (with an offer), interview 08/2025, posted 08/17/2026. Aced: https://www.aced.io/guides/scale-ai-forward-deployed-engineer-interview/experiences
- Glassdoor, first-hand reports (original read), 08/2024, 06/25/2025 and 03/24/2026. https://www.glassdoor.es/Entrevista/Scale-Forward-Deployed-Engineer-Preguntas-de-entrevista-EI_IE1656849.0,5_KO6,31.htm

**Sierra (Agent Engineer)**

- Compiled by a prep site, 11/2026. Aced: https://www.aced.io/guides/sierra-agent-engineer-interview

**ElevenLabs**

- Glassdoor, first-hand reports, 10/2025 and 04/08/2026. https://www.glassdoor.com.ar/Entrevista/ElevenLabs-Forward-Deployed-Engineer-Preguntas-entrevistas-EI_IE9081894.0,10_KO11,36.htm
- Compiled by a prep site, 11/2026. Aced: https://www.aced.io/guides/elevenlabs-forward-deployed-engineer-interview

**Wonderful**

- Glassdoor, first-hand reports, 11/19/2026 and 11/25/2026. https://www.glassdoor.ca/Interview/Wonderful-Interview-Questions-E10999007.htm
- Glassdoor, first-hand reports (original read), 08/18, 10/28 and 11/09/2026. Istanbul, Rome and a decomposition case: https://www.glassdoor.com.ar/Entrevista/Wonderful-Preguntas-entrevistas-E10999007.htm

**Atlassian**

- First-hand report, 11/18/2026. LeetCode Discuss: https://leetcode.com/discuss/post/8617166/atlassian-fde-forward-deployed-engineer-a5xa6/

**Salesforce (Agentforce FDE)**

- First-hand report, Reddit, 12/05/2025. Rejected with no reason given: https://www.reddit.com/r/SalesforceDeveloper/comments/1pesfwp/agentforce_forward_deployed_engineer_interview/
- Reddit comment, with an offer, 12/10/2025. Europe, LLM concepts and the optimistic executive: https://www.reddit.com/r/salesforce/comments/1pit3hy/agentforce_forward_deployed_engineer_final/
- Reddit thread with first-hand comments, 10/17/2026. Final round and offer: https://www.reddit.com/r/salesforce/comments/1x8gwyh/salesforce_forward_deployed_engineer_aiagentforce/
- Glassdoor, first-hand reports (original read), 08/27/2026 and 10/12/2026. Chicago, 4 rounds: https://www.glassdoor.es/Entrevista/Salesforce-Forward-Deployed-Engineer-Preguntas-de-entrevista-EI_IE11159.0,10_KO11,36.htm
- Blind thread, 09 to 11/2025. https://www.teamblind.com/post/salesforce-forward-deployed-engineer-interview-hvwc5kcr

**FDE with a DevOps profile (unnamed company)**

- Reddit comment, anecdotal, 10/09/2026. r/cscareerquestionsEU: https://www.reddit.com/r/cscareerquestionsEU/comments/1x1nuyb/forward_deployed_engineer_interviews/

**C3 AI (Senior FDE)**

- First-hand report, with an offer, 08/15/2026. Reddit r/OfferEngineering: https://www.reddit.com/r/OfferEngineering/comments/1vopzug/c3_ai_senior_forward_deployed_engineer_fde/

**DevRev and HappyRobot (reports from Latin America)**

- Glassdoor, first-hand reports (original read), 06/15, 07/16 and 08/13/2026. DevRev FDE: https://www.glassdoor.com.ar/Entrevista/DevRev-Forward-Deployed-Engineer-Preguntas-entrevistas-EI_IE5463314.0,6_KO7,32.htm
- Glassdoor, first-hand reports (original read), 08/01, 08/16 and 08/26/2026. HappyRobot FDE: https://www.glassdoor.es/Entrevista/HappyRobot-Forward-Deployed-Engineer-Preguntas-de-entrevista-EI_IE10675490.0,10_KO11,36.htm

**Postman, Ramp, Cognition**

- Glassdoor, 08 to 10/2025. Postman: https://www.glassdoor.es/Entrevista/Postman-Forward-Deployed-Engineer-Preguntas-de-entrevista-EI_IE1926052.0,7_KO8,33.htm
- First-hand report, 11/12/2025. Ramp on Taro: https://www.jointaro.com/interviews/companies/ramp/experiences/forward-deployed-engineer-united-states-november-12-2025-no-offer-positive-3c59378d/
- Panel, in the lead’s own words, 05/28/2026. Ramp, OpenAI, Nominal and Dataland (index): https://sameer-goel.com/forward-deployed-engineer/questions/
- First-hand report, 09/2026. Cognition: https://experiences.toptechtransition.com/e/cognition-ai-forward-deployed-engineer-interview-cece5b

---
[← What the interviews look like](README.md) · [Real questions →](preguntas-reales.md)
