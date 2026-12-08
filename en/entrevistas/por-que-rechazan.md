# Why candidates get rejected, and what gets praised

What candidates said they were praised for and why they didn’t make it. Each point has two parts:

- **What happened:** what the report says, with its source.
- **How it sounds:** a weak answer and a better one. **These examples are made up** to get the idea across. They use real prompts from the [question bank](preguntas-reales.md), but no source reports the exact wording.

## What got praised

### Adapting when the requirements change

**What happened:** at Palantir, a candidate changed approach twice during the decomposition and still got the offer (Reddit comment, 02/2026). What’s being evaluated is how you react to the change, not getting it right the first time.

**How it sounds** (prompt: [assigning hospital rooms](../../practica/case-study/ejercicios/nivel-3/01-hospital-habitaciones.md), in Spanish; the interviewer adds “now urgency matters more than the department”):

- Weak: “Oh, so this doesn’t work. I’ll start over.”
- Better: “OK. The data model stays the same; what changes is the priority rule. Right now I sort by department; I’ll switch to sorting by urgency and use the department as a tie-breaker. What breaks is that an urgent patient may end up on a floor that isn’t theirs. Is that acceptable?”

### Explaining every decision in terms of what the customer needs

**What happened:** in the defense of OpenAI’s take-home they asked why he made each decision and how specific the search needed to be. What they valued was that he tied every decision to real usage (first-hand report, 05/2026).

**How it sounds** (prompt: semantic search over Amazon products):

- Weak: “I used embeddings because that’s what people use.”
- Better: “People search for things like ‘a gift for someone who runs’. That has no exact keywords, so I used embeddings. For searches with a brand or model, I added an exact-text filter, because there the user does know what they want.”

### Communicating clearly even when the code doesn’t come out

**What happened:** at Google, a candidate didn’t finish the code, but kept explaining his thinking and the interviewer kept guiding him (first-hand report, 04/2026).

**How it sounds:**

- Weak: staying silent for five minutes staring at the editor.
- Better: “I’m stuck on how to traverse the tree without repeating nodes. My idea is to keep the visited ones in a set. If I don’t get there, what’s missing is the empty-root case.”

### Proposing engineering controls, not “a better prompt”

**What happened:** in the design of a fraud agent at Anthropic, they valued proposing concrete controls instead of trusting the model to behave (AgenticPrep, undated).

**How it sounds** (prompt: [fraud review agent with auditing](../../practica/system-design/ejercicios/nivel-4/03-agente-fraude-auditoria.md), in Spanish):

- Weak: “I’ll put in the prompt that it shouldn’t block accounts unless it’s sure.”
- Better: “The agent can only read and propose. Blocking an account needs a person’s approval, and every action is logged with who approved it and why.”

### Disagreeing with arguments in the values round

**What happened:** in Anthropic’s values round they valued the candidate disagreeing with arguments, instead of saying what he assumed they wanted to hear (AgenticPrep, undated).

**How it sounds** (question: “when did you change your mind about something important?”):

- Weak: “I always agree with the company’s mission.”
- Better: “I used to think you should ship fast and fix later. I changed my mind when one of our mistakes cost a customer a week of work. I still prefer shipping fast, but with a plan to roll back.”

### Caring more about the outcome than about what you built

**What happened:** in a panel on 05/28/2026, OpenAI’s FDE lead said he looks for people who can throw away their own work if nobody uses it.

**How it sounds** (question: “tell me about a project you’re proud of”):

- Weak: “I built a very clean microservices architecture.”
- Better: “I built a dashboard nobody opened. I talked to two users, realized what they needed was a daily email with three numbers, and threw the dashboard away.”

## Why they didn’t make it

### Designing before understanding the problem

**What happened:** at Anthropic, a candidate jumped to the architecture without finishing discovery. The feedback was “wanted more discovery depth” (AgenticPrep). It’s the most repeated mistake across all the material.

**How it sounds** (prompt: “A bank wants to improve its VIP contact service lines. What would you do?”, [Wonderful](../../practica/case-study/ejercicios/nivel-2/06-banco-vip.md), in Spanish):

- Weak: “I’d put an AI agent with RAG over the bank’s knowledge base.”
- Better: “Before proposing anything: what does ‘improve’ mean for you, less waiting or more first-call resolution? How many calls are there per day? What happens today when a VIP customer calls?”

### Not showing autonomy

**What happened:** at ElevenLabs, in the design of a permissions system, the feedback was “we expected more autonomy” (Glassdoor, 2025).

**How it sounds:**

- Weak: “Do you want me to do it with roles or with per-file permissions?”
- Better: “I’ll use folder permissions that are inherited, because it’s the simplest thing to explain to a user. If a specific per-file permission is needed later, it can be added on top.”

### Not being aligned with the mission

**What happened:** at Palantir, one candidate was rejected for not being aligned with the mission, for example with defense work on the government track.

**What to do:** before the process, decide whether you really want to work on what that company does. If you have doubts, it’s better to say so honestly than to fake enthusiasm.

### Using the time poorly in a round with a hard cutoff

**What happened:** in Palantir’s coding screen (30 minutes with a hard cutoff), a candidate chatted for 10 minutes before starting and didn’t finish. At Anthropic, another one over-polished the first level of a 4-level exercise and ran out of time (AgenticPrep).

**How it sounds:**

- Weak: making the first level perfect, with every edge case, before looking at the second.
- Better: “This works for the normal case. I’m noting that empty input still needs validating and moving on to level 2; if I have time left, I’ll come back.”

### Rejections with no explanation

**What happened:** several candidates made it to the last interview and were rejected with no feedback (r/cscareerquestions, 2026; Wonderful, 11/2026). It isn’t always something you did wrong: sometimes the job gets closed or they choose someone else.

## Mistakes the prep guides keep repeating

The guides from Aced, FDE Club and Sundeep Teki add mistakes that match the reports:

| Mistake | Weak | Better |
| --- | --- | --- |
| Saying “we” instead of “I” | “We migrated the system in two months.” | “I designed the migration plan and wrote the scripts; the team did the testing.” |
| Going quiet while you think | A long silence | “Give me a minute: I’m comparing two options.” |
| Being vague about how you know it works | “It went well.” | “Support tickets went down from 40 to 15 a week.” |
| Overpromising in the customer role-play | “Yes, we’ll have it by Friday.” | “By Friday I can show you a prototype; the final version depends on getting access to the data.” |
| Telling stories without a measurable result | It ends with “and it turned out fine” | It ends with a number, a date or what changed for the user |

To practice these points (in Spanish): [case study](../../practica/case-study/README.md), [behavioral STAR](../../practica/behavioral-star/README.md) and [customer in English](../../practica/cliente-en-ingles/README.md).

---

[← Real questions](preguntas-reales.md) · [Práctica (in Spanish) →](../../practica/README.md)
