# Banco de preguntas reales

Todas las fuentes reportan solo el tema o un resumen de la pregunta, no el texto exacto. Las que dicen «compilado por Aced» vienen de un banco de un sitio de prep y no tienen un relato puntual atrás: sirven para practicar, pero no son prueba de que se pregunten así.

Hay 77 prompts en total: 12 de case / decomposition, 13 de system design LLM, 23 de coding y debugging, 10 de cliente simulado y 19 de behavioral.

## Case / decomposition

| Pregunta o prompt reportado | Fuente |
| --- | --- |
| Un hospital quiere optimizar la asignación de habitaciones según departamento, urgencia y disponibilidad de médicos. Te cambian los requisitos en el medio. | Palantir, relato propio, 02/2026 |
| Una red de depósitos y rutas con costos y capacidades distintas: minimizar el costo de entrega cubriendo la demanda. ¿Qué pasa si se cae un depósito o se dispara la demanda? | Palantir, relato propio, 02/2026 |
| «Build a system that assigns analysts to investigations based on expertise and availability»: pasarlo a spec con modelos de datos, contratos de API y casos borde. | Palantir, relato propio, 03/2026 |
| Hacer decomposition de un sistema interno tipo LinkedIn. | Palantir, Taro, 06/2025 |
| Varios datasets y diagramas interconectados: diseñar un sistema alrededor de ellos, con diagramas, APIs y UX. | Palantir Gov, relato propio, alrededor de 2025 |
| Una automotriz quiere desplegar agentes de IA en varias áreas del negocio, con requisitos sin definir a propósito. | Google, segunda mano, 07/2026 |
| Simulación de un proyecto y después un caso de decomposition con un Deployment Strategist. | Wonderful, Glassdoor, 11/2026 |
| Conversación simulada con la dirección de una empresa: explorar casos de uso, identificar valor y proponer próximos pasos. | Wonderful, Deployment Strategist, Glassdoor, 11/2026 |
| Escenario enterprise ambiguo: discovery del workflow, scope del piloto, revisión de seguridad, rollout y métricas de adopción. | Anthropic, AgenticPrep, sin fecha |
| «A bank wants to improve its VIP contact service lines. What would you do?» Se espera que lo aclares con preguntas, paso a paso. | Wonderful (Estambul), Glassdoor, 08/2026 |
| Decomp: una pregunta muy general, tipo system design, que podés llevar para cualquier lado explicando tus supuestos. | Palantir FDSE, Glassdoor, sin fecha visible |
| Caso de consultoría al final del proceso. | FDE sin nombrar, r/cscareerquestionsEU, 10/2026 |

El formato de *decomposition interview* que describe Colin Jarvis en [Ojstersek, 15/8/2026](https://newsletter.eng-leadership.com/p/inside-openais-forward-deployed-engineer) (el entrevistador hace de compañero de equipo y después de cliente) no es el texto de un prompt de un relato de candidato. La práctica de ese formato está en [`../practica/decomposition-interview/`](../practica/decomposition-interview/README.md).

## System design LLM

| Pregunta o prompt reportado | Fuente |
| --- | --- |
| Diseño de sistemas agénticos: escalar, guardrails, monitoreo y qué hacer si el agente queda en loop o actúa sin avanzar. | Google, Blind, 07/2026 |
| ¿Cómo diseñarías un agente de escritura creativa de historias? | Google, Reddit, 04/2026 |
| Agente de revisión de fraude con requisitos de auditoría. | Anthropic, AgenticPrep, sin fecha |
| Asistente enterprise que responde sobre avances, riesgos y bloqueos con datos de varias herramientas. | Atlassian, LeetCode, 11/2026 |
| Sistema agéntico con un endpoint de API propio, base de datos propia y una interfaz para hacer preguntas sobre los datos procesados. | Postman, Glassdoor, 10/2025 |
| Diseñar un servicio agéntico para un caso de uso, por ejemplo un flujo de cancelación de suscripción. | Sierra, compilado por Aced, 2026 |
| Gestión de reglas de comportamiento de agentes con CRUD, borradores, publicación y rollback (rol SWE, no FDE). | Decagon, segunda mano, 2026 |
| Take-home: búsqueda semántica sobre productos de Amazon para ChatGPT. Defender qué tan específica es la búsqueda según la intención. | OpenAI, relato propio, 05/2026 |
| Diseñar un «Google Cars», como Google Flights pero de autos: modelo de datos, OOP, base de datos y ACID. | C3 AI, Reddit, 08/2026 |
| ¿Cómo construirías un agente determinado? (ronda con un FDE senior) | Salesforce, Reddit, 10/2026 |
| Conceptos de LLM: RAG, bases vectoriales, agentes de Agentforce y Prompt Builder. | Salesforce Europa, Reddit, 12/2025 |
| Diseñar un deduplication store, con foco en IA. | DevRev, Glassdoor, 06/2026 |
| Product system design: «how would you ship x with our models». | Comentario anónimo de un supuesto ex SA de OpenAI, Reddit, 05/2026, sin verificar |

## Coding y debugging

| Pregunta o prompt reportado | Fuente |
| --- | --- |
| Dado un párrafo, encontrar las palabras que aparecen en todas las oraciones. | Palantir, Karat, 02/2026 |
| Camino más corto en una grilla con pesos y celdas restringidas por nivel de acceso. | Palantir, Karat, 02/2026 |
| Learning: con un schema y su documentación, implementar funciones en el momento. | Palantir Gov, alrededor de 2025 |
| Convertir identificadores y después usarlo para migrar todo un repo sin romper APIs externas ni tests. | Google, Blind, 07/2026 |
| Autocomplete con Trie, ordenado lexicográficamente, y después escalabilidad. | Google, segunda mano, 07/2026 |
| Cliente de API con paginación y reintentos que después extendés. | Anthropic, AgenticPrep, sin fecha |
| Modificar un agent loop existente para agregar tool calls y discutir optimización. | Anthropic, Glassdoor, 03/2026 |
| Validar el cambio de PIN en un repo existente, sin reusar los últimos 3, con tests nuevos y asistente de IA. | Atlassian, 11/2026 |
| Asignar canchas de tenis a reservas superpuestas usando la menor cantidad de canchas. | Atlassian, 11/2026 |
| Detectar referencias circulares entre celdas de una planilla. | Sierra, Aced, 2026 |
| Sistema de permisos de archivos con jerarquía y timestamps de los cambios. | ElevenLabs, Glassdoor 10/2025 y Aced |
| Clonar el repo de la empresa, arreglar 3 issues y grabar un video explicando qué hiciste y por qué. | Anu Sharma, 15 entrevistas, 08/2026 |
| Debuggear un repo gigante. | Scale AI, relato propio, 08/2025 |
| Coding challenge: parsear JSON en Python y hacer el deploy de un ingress en Kubernetes. | FDE sin nombrar, r/cscareerquestionsEU, 10/2026 |
| Distribuir requests entre servidores según sus IDs, para que cada servidor tenga una cantidad balanceada. | Palantir FDE Londres, Glassdoor, 08/2026 |
| HackerRank de 60 minutos con 3 preguntas: dos tipo LeetCode fácil y una media. | Palantir FDE Londres, Glassdoor, 10/2026 |
| HackerRank de 4 partes: prompt engineering sobre un agente, Python fácil, SQL fácil y escenarios. | Salesforce, Reddit, 12/2025 y 10/2026 |
| LeetCode medio con hash maps. | C3 AI, Reddit, 08/2026 |
| LeetCode medio parecido a «Subarray Sum Equals K», más preguntas sobre evals de LLM. | DevRev, Glassdoor, 08/2026 |
| DSA aplicado, por ejemplo un problema que se resuelve con dos heaps, y problemas estilo code review. | OpenAI, comentario en Reddit, 04/2026 |
| Take-home: un agente de voz que verifica transportistas, negocia tarifas con un techo oculto y se integra con un TMS legacy por un socket TCP crudo. | HappyRobot, Glassdoor, 08/2026 |
| Take-home de una semana con la plataforma de la empresa: un agente de llamadas que acepta o rechaza rutas de camioneros (a un candidato le llevó unas 15 horas). | HappyRobot, Glassdoor, 08/2026 |
| Live coding de 45 minutos con un ingeniero del equipo. | Scale, Glassdoor, 03/2026 |

## Cliente simulado

| Pregunta o prompt reportado | Fuente |
| --- | --- |
| Caso con código para resolver un problema concreto de un cliente. | ElevenLabs, Glassdoor, 04/2026 |
| Tu cliente más grande pide una feature que no está en el roadmap. ¿Qué hacés? | Cognition, recruiter, 09/2026 |
| Contale a alguien no técnico un tema técnico que elijas. | Sierra, Aced, 2026 |
| Explicale a un VP no técnico por qué el RAG no puede garantizar 100% de precisión. | Compilado por Aced, no es de primera mano |
| El deployment se atrasó 3 semanas y el CTO del cliente está en la llamada. Decíselo. | Compilado por Aced, no es de primera mano |
| Escenario de cliente: cómo convencerías a un cliente. | Salesforce, HackerRank, Reddit, 12/2025 |
| Un ejecutivo demasiado optimista, con requisitos o plazos imposibles: cómo le ponés límites. | Salesforce Europa, Reddit, 12/2025 |
| ¿Cómo medirías el éxito de un agente? | Salesforce Europa, Reddit, 12/2025 |
| Roleplay o ML system design con un cliente imaginario. | Anthropic, Glassdoor, 03/2026 |
| Entrevista técnica en formato de cara al cliente. | FDE sin nombrar, r/cscareerquestionsEU, 10/2026 |

## Behavioral

| Pregunta o prompt reportado | Fuente |
| --- | --- |
| How have you navigated a customer pain in the past? | Ramp, Taro, 11/2025 |
| Tell me about a time you had to push back on a client request. | Mock de Aced con un FDE de Rippling, 08/2026 |
| Are there cases where two parties want different things, and how do you navigate that? | Mock de Aced con un FDE de Rippling, 08/2026 |
| What would be the reason if you failed in six months? | OpenAI AI Deployment Engineer, Glassdoor, 08/2025 |
| Una vez que tuviste que decidir con información incompleta, y tu postura sobre trabajar con gobierno. | Palantir, 02/2026 |
| Por qué Palantir, por qué gobierno y por qué FDSE (te lo preguntan en cada ronda). | Palantir Gov, alrededor de 2025 |
| Cuándo pusieron a prueba tus valores y cuándo cambiaste de opinión sobre algo grande. | Anthropic valores, AgenticPrep |
| Un proyecto con mucho trabajo entre áreas: conflictos y cómo se decidió. | Anthropic, 07/2026 |
| Experiencia en IA y desafíos en proyectos de IA. | Salesforce, Blind, 09/2025 |
| Tu experiencia con IA: qué herramientas usaste, el caso de uso concreto y el resultado. ¿Tenés experiencia con apps de Salesforce? | Salesforce, Glassdoor, 08/2026 |
| Why you wanted to be FDE? | Palantir FDE Londres, Glassdoor, 08/2026 |
| Pros y contras de tu pasantía y tus proyectos anteriores, y por qué Palantir. | Palantir Londres, Glassdoor, 11/2026 |
| Interest in FDSE over SWE, the company, and the sector you choose. | Palantir FDSE New Grad, Glassdoor, 02/2026 |
| Por qué C3, por qué FDE, fortalezas y áreas de mejora. ¿Cómo te describiría tu manager? | C3 AI, Reddit, 08/2026 |
| ¿Qué sabés de Scale? | Scale, Glassdoor, 03/2026 |
| Tell us about the most challenging project. | Scale, Glassdoor (con oferta), 06/2025 |
| Un proyecto donde ayudaste a un cliente y otro donde lideraste la parte técnica. ¿Estás dispuesto a trabajar tarde y los fines de semana? | HappyRobot (Ciudad de México), Glassdoor, 08/2026 |
| ¿Conocés Anthropic? ¿Usás Claude? ¿Por qué Anthropic? ¿Qué te pone nervioso de la IA? | Anthropic, rol vecino no técnico, Glassdoor, 07/2026 |
| ¿Cuánto de tu trabajo era con clientes y cuánto interno? | Stripe, Aced (ese relato tiene partes repetidas, así que es poco confiable) |

---

[← Entrevistas por empresa](por-empresa.md) · [Por qué rechazan y qué elogian →](por-que-rechazan.md)
