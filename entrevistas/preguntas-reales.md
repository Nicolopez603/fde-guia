# Banco de preguntas reales

Todas las fuentes reportan solo el tema o un resumen de la pregunta, no el texto exacto. Las que dicen «compilado por Aced» vienen de un banco de un sitio de prep y no tienen un relato puntual atrás: sirven para practicar, pero no son prueba de que se pregunten así.

Cada pregunta dice de qué empresa es y cuánto confiar en la fuente:

- 🟢 **Primera mano:** un candidato contando su propia entrevista.
- 🟡 **Segunda mano o compilado:** un sitio de preparación que resume relatos de otros.
- ⚪ **Sin verificar:** un comentario suelto o un relato con partes dudosas.

Cuando hay un ejercicio para practicar esa pregunta, tiene el link **Practicar →**.

Hay 77 preguntas en total: 12 de case / decomposition, 13 de system design LLM, 23 de coding y debugging, 10 de cliente simulado y 19 de behavioral.

## Case / decomposition

- **Palantir.** Un hospital quiere optimizar la asignación de habitaciones según departamento, urgencia y disponibilidad de médicos. Te cambian los requisitos en el medio.  
  🟢 <small>relato propio, 02/2026</small> · [Practicar →](../practica/case-study/ejercicios/nivel-3/01-hospital-habitaciones.md)
- **Palantir.** Una red de depósitos y rutas con costos y capacidades distintas: minimizar el costo de entrega cubriendo la demanda. ¿Qué pasa si se cae un depósito o se dispara la demanda?  
  🟢 <small>relato propio, 02/2026</small> · [Practicar →](../practica/case-study/ejercicios/nivel-3/02-red-depositos.md)
- **Palantir.** «Build a system that assigns analysts to investigations based on expertise and availability»: pasarlo a spec con modelos de datos, contratos de API y casos borde.  
  🟢 <small>relato propio, 03/2026</small> · [Practicar →](../practica/case-study/ejercicios/nivel-2/03-analistas-investigaciones.md)
- **Palantir.** Hacer decomposition de un sistema interno tipo LinkedIn.  
  🟢 <small>Taro, 06/2025</small> · [Practicar →](../practica/case-study/ejercicios/nivel-2/04-sistema-interno-linkedin.md)
- **Palantir Gov.** Varios datasets y diagramas interconectados: diseñar un sistema alrededor de ellos, con diagramas, APIs y UX.  
  🟢 <small>relato propio, alrededor de 2025</small>
- **Palantir FDSE.** Decomp: una pregunta muy general, tipo system design, que podés llevar para cualquier lado explicando tus supuestos.  
  🟢 <small>Glassdoor, sin fecha visible</small>
- **Google.** Una automotriz quiere desplegar agentes de IA en varias áreas del negocio, con requisitos sin definir a propósito.  
  🟡 <small>segunda mano, 07/2026</small> · [Practicar →](../practica/case-study/ejercicios/nivel-4/05-automotriz-agentes.md)
- **Wonderful.** Simulación de un proyecto y después un caso de decomposition con un Deployment Strategist.  
  🟢 <small>Glassdoor, 11/2026</small>
- **Wonderful.** Conversación simulada con la dirección de una empresa: explorar casos de uso, identificar valor y proponer próximos pasos.  
  🟢 <small>Deployment Strategist, Glassdoor, 11/2026</small>
- **Wonderful (Estambul).** «A bank wants to improve its VIP contact service lines. What would you do?» Se espera que lo aclares con preguntas, paso a paso.  
  🟢 <small>Glassdoor, 08/2026</small> · [Practicar →](../practica/case-study/ejercicios/nivel-2/06-banco-vip.md)
- **Anthropic.** Escenario enterprise ambiguo: discovery del workflow, scope del piloto, revisión de seguridad, rollout y métricas de adopción.  
  🟢 <small>AgenticPrep, sin fecha</small> · [Practicar →](../practica/case-study/ejercicios/nivel-3/07-discovery-enterprise.md)
- **FDE sin nombrar.** Caso de consultoría al final del proceso.  
  🟢 <small>r/cscareerquestionsEU, 10/2026</small>

El formato de *decomposition interview* que describe Colin Jarvis en [Ojstersek, 15/8/2026](https://newsletter.eng-leadership.com/p/inside-openais-forward-deployed-engineer) (el entrevistador hace de compañero de equipo y después de cliente) no es el texto de un prompt de un relato de candidato. La práctica de ese formato está en [`../practica/decomposition-interview/`](../practica/decomposition-interview/README.md).

## System design LLM

- **Google.** Diseño de sistemas agénticos: escalar, guardrails, monitoreo y qué hacer si el agente queda en loop o actúa sin avanzar.  
  🟡 <small>Blind, 07/2026</small> · [Practicar →](../practica/system-design/ejercicios/nivel-4/01-sistemas-agenticos-google.md)
- **Google.** ¿Cómo diseñarías un agente de escritura creativa de historias?  
  🟢 <small>Reddit, 04/2026</small> · [Practicar →](../practica/system-design/ejercicios/nivel-2/02-agente-historias.md)
- **Anthropic.** Agente de revisión de fraude con requisitos de auditoría.  
  🟢 <small>AgenticPrep, sin fecha</small> · [Practicar →](../practica/system-design/ejercicios/nivel-4/03-agente-fraude-auditoria.md)
- **Atlassian.** Asistente enterprise que responde sobre avances, riesgos y bloqueos con datos de varias herramientas.  
  🟢 <small>LeetCode, 11/2026</small> · [Practicar →](../practica/system-design/ejercicios/nivel-3/04-asistente-enterprise-atlassian.md)
- **Postman.** Sistema agéntico con un endpoint de API propio, base de datos propia y una interfaz para hacer preguntas sobre los datos procesados.  
  🟢 <small>Glassdoor, 10/2025</small>
- **Sierra.** Diseñar un servicio agéntico para un caso de uso, por ejemplo un flujo de cancelación de suscripción.  
  🟡 <small>compilado por Aced, 2026</small> · [Practicar →](../practica/system-design/ejercicios/nivel-2/08-cancelacion-suscripcion.md)
- **Decagon.** Gestión de reglas de comportamiento de agentes con CRUD, borradores, publicación y rollback (rol SWE, no FDE).  
  🟡 <small>segunda mano, 2026</small>
- **OpenAI.** Take-home: búsqueda semántica sobre productos de Amazon para ChatGPT. Defender qué tan específica es la búsqueda según la intención.  
  🟢 <small>relato propio, 05/2026</small> · [Practicar →](../practica/system-design/ejercicios/nivel-3/06-busqueda-semantica-amazon.md)
- **OpenAI.** Product system design: «how would you ship x with our models».  
  ⚪ <small>Comentario anónimo de un supuesto ex SA de OpenAI, Reddit, 05/2026, sin verificar</small> · [Practicar →](../practica/system-design/ejercicios/nivel-3/09-ship-x-con-nuestros-modelos.md)
- **C3 AI.** Diseñar un «Google Cars», como Google Flights pero de autos: modelo de datos, OOP, base de datos y ACID.  
  🟢 <small>Reddit, 08/2026</small> · [Practicar →](../practica/system-design/ejercicios/nivel-2/05-google-cars.md)
- **Salesforce.** ¿Cómo construirías un agente determinado? (ronda con un FDE senior)  
  🟢 <small>Reddit, 10/2026</small>
- **Salesforce Europa.** Conceptos de LLM: RAG, bases vectoriales, agentes de Agentforce y Prompt Builder.  
  🟢 <small>Reddit, 12/2025</small>
- **DevRev.** Diseñar un deduplication store, con foco en IA.  
  🟢 <small>Glassdoor, 06/2026</small> · [Practicar →](../practica/system-design/ejercicios/nivel-2/07-deduplication-store.md)

## Coding y debugging

- **Palantir.** Dado un párrafo, encontrar las palabras que aparecen en todas las oraciones.  
  🟢 <small>Karat, 02/2026</small> · [Practicar →](../practica/dsa/ejercicios/nivel-2/01-palabras-en-todas-las-oraciones.md)
- **Palantir.** Camino más corto en una grilla con pesos y celdas restringidas por nivel de acceso.  
  🟢 <small>Karat, 02/2026</small> · [Practicar →](../practica/dsa/ejercicios/nivel-3/02-camino-mas-corto-grilla.md)
- **Palantir Gov.** Learning: con un schema y su documentación, implementar funciones en el momento.  
  🟢 <small>alrededor de 2025</small>
- **Palantir FDE Londres.** Distribuir requests entre servidores según sus IDs, para que cada servidor tenga una cantidad balanceada.  
  🟢 <small>Glassdoor, 08/2026</small> · [Practicar →](../practica/dsa/ejercicios/nivel-2/03-balancear-requests.md)
- **Palantir FDE Londres.** HackerRank de 60 minutos con 3 preguntas: dos tipo LeetCode fácil y una media.  
  🟢 <small>Glassdoor, 10/2026</small> · [Practicar →](../practica/dsa/ejercicios/nivel-4/10-simulacro-60-min.md)
- **Google.** Convertir identificadores y después usarlo para migrar todo un repo sin romper APIs externas ni tests.  
  🟡 <small>Blind, 07/2026</small> · [Practicar →](../practica/dsa/ejercicios/nivel-3/04-convertir-identificadores.md)
- **Google.** Autocomplete con Trie, ordenado lexicográficamente, y después escalabilidad.  
  🟡 <small>segunda mano, 07/2026</small> · [Practicar →](../practica/dsa/ejercicios/nivel-3/05-autocomplete-trie.md)
- **Anthropic.** Cliente de API con paginación y reintentos que después extendés.  
  🟢 <small>AgenticPrep, sin fecha</small> · [Practicar →](../practica/dsa/ejercicios/nivel-2/06-cliente-api-paginacion.md)
- **Anthropic.** Modificar un agent loop existente para agregar tool calls y discutir optimización.  
  🟢 <small>Glassdoor, 03/2026</small>
- **Atlassian.** Validar el cambio de PIN en un repo existente, sin reusar los últimos 3, con tests nuevos y asistente de IA.  
  🟢 <small>11/2026</small> · [Practicar →](../practica/debugging/ejercicios/nivel-3/01-pin-repo-atlassian.md)
- **Atlassian.** Asignar canchas de tenis a reservas superpuestas usando la menor cantidad de canchas.  
  🟢 <small>11/2026</small> · [Practicar →](../practica/dsa/ejercicios/nivel-3/08-canchas-de-tenis.md)
- **Sierra.** Detectar referencias circulares entre celdas de una planilla.  
  🟡 <small>Aced, 2026</small> · [Practicar →](../practica/dsa/ejercicios/nivel-3/07-referencias-circulares.md)
- **ElevenLabs.** Sistema de permisos de archivos con jerarquía y timestamps de los cambios.  
  🟡 <small>Glassdoor 10/2025 y Aced</small>
- **Varias empresas.** Clonar el repo de la empresa, arreglar 3 issues y grabar un video explicando qué hiciste y por qué.  
  🟢 <small>Anu Sharma, 15 entrevistas, 08/2026</small>
- **Scale AI.** Debuggear un repo gigante.  
  🟢 <small>relato propio, 08/2025</small> · [Practicar →](../practica/debugging/ejercicios/nivel-4/04-repo-gigante-scale.md)
- **Scale.** Live coding de 45 minutos con un ingeniero del equipo.  
  🟢 <small>Glassdoor, 03/2026</small>
- **FDE sin nombrar.** Coding challenge: parsear JSON en Python y hacer el deploy de un ingress en Kubernetes.  
  🟢 <small>r/cscareerquestionsEU, 10/2026</small> · [Practicar →](../practica/debugging/ejercicios/nivel-3/06-ingress-kubernetes.md)
- **Salesforce.** HackerRank de 4 partes: prompt engineering sobre un agente, Python fácil, SQL fácil y escenarios.  
  🟢 <small>Reddit, 12/2025 y 10/2026</small>
- **C3 AI.** LeetCode medio con hash maps.  
  🟢 <small>Reddit, 08/2026</small>
- **DevRev.** LeetCode medio parecido a «Subarray Sum Equals K», más preguntas sobre evals de LLM.  
  🟢 <small>Glassdoor, 08/2026</small>
- **OpenAI.** DSA aplicado, por ejemplo un problema que se resuelve con dos heaps, y problemas estilo code review.  
  🟢 <small>comentario en Reddit, 04/2026</small>
- **HappyRobot.** Take-home: un agente de voz que verifica transportistas, negocia tarifas con un techo oculto y se integra con un TMS legacy por un socket TCP crudo.  
  🟢 <small>Glassdoor, 08/2026</small>
- **HappyRobot.** Take-home de una semana con la plataforma de la empresa: un agente de llamadas que acepta o rechaza rutas de camioneros (a un candidato le llevó unas 15 horas).  
  🟢 <small>Glassdoor, 08/2026</small>

## Cliente simulado

- **ElevenLabs.** Caso con código para resolver un problema concreto de un cliente.  
  🟢 <small>Glassdoor, 04/2026</small>
- **Cognition.** Tu cliente más grande pide una feature que no está en el roadmap. ¿Qué hacés?  
  🟢 <small>recruiter, 09/2026</small>
- **Sierra.** Contale a alguien no técnico un tema técnico que elijas.  
  🟡 <small>Aced, 2026</small>
- **Sitio de preparación (Aced).** Explicale a un VP no técnico por qué el RAG no puede garantizar 100% de precisión.  
  🟡 <small>Compilado por Aced, no es de primera mano</small> · [Practicar →](../practica/cliente-en-ingles/ejercicios/nivel-3/04-evals-no-tecnico.md)
- **Sitio de preparación (Aced).** El deployment se atrasó 3 semanas y el CTO del cliente está en la llamada. Decíselo.  
  🟡 <small>Compilado por Aced, no es de primera mano</small>
- **Salesforce.** Escenario de cliente: cómo convencerías a un cliente.  
  🟢 <small>HackerRank, Reddit, 12/2025</small>
- **Salesforce Europa.** Un ejecutivo demasiado optimista, con requisitos o plazos imposibles: cómo le ponés límites.  
  🟢 <small>Reddit, 12/2025</small>
- **Salesforce Europa.** ¿Cómo medirías el éxito de un agente?  
  🟢 <small>Reddit, 12/2025</small>
- **Anthropic.** Roleplay o ML system design con un cliente imaginario.  
  🟢 <small>Glassdoor, 03/2026</small>
- **FDE sin nombrar.** Entrevista técnica en formato de cara al cliente.  
  🟢 <small>r/cscareerquestionsEU, 10/2026</small>

## Behavioral

- **Ramp.** How have you navigated a customer pain in the past?  
  🟢 <small>Taro, 11/2025</small>
- **Rippling (mock de Aced).** Tell me about a time you had to push back on a client request.  
  🟡 <small>Mock de Aced con un FDE de Rippling, 08/2026</small> · [Practicar →](../practica/behavioral-star/ejercicios/nivel-3/11-pushback-stakeholder.md)
- **Rippling (mock de Aced).** Are there cases where two parties want different things, and how do you navigate that?  
  🟡 <small>Mock de Aced con un FDE de Rippling, 08/2026</small>
- **OpenAI AI Deployment Engineer.** What would be the reason if you failed in six months?  
  🟢 <small>Glassdoor, 08/2025</small>
- **Palantir.** Una vez que tuviste que decidir con información incompleta, y tu postura sobre trabajar con gobierno.  
  🟢 <small>02/2026</small>
- **Palantir Gov.** Por qué Palantir, por qué gobierno y por qué FDSE (te lo preguntan en cada ronda).  
  🟢 <small>alrededor de 2025</small> · [Practicar →](../practica/behavioral-star/ejercicios/nivel-3/04-why-palantir-fdse.md)
- **Palantir FDE Londres.** Why you wanted to be FDE?  
  🟢 <small>Glassdoor, 08/2026</small> · [Practicar →](../practica/recruiter-screening/ejercicios/nivel-1/01-pitch-why-fde.md)
- **Palantir Londres.** Pros y contras de tu pasantía y tus proyectos anteriores, y por qué Palantir.  
  🟢 <small>Glassdoor, 11/2026</small>
- **Palantir FDSE New Grad.** Interest in FDSE over SWE, the company, and the sector you choose.  
  🟢 <small>Glassdoor, 02/2026</small> · [Practicar →](../practica/recruiter-screening/ejercicios/nivel-3/04-fdse-over-swe.md)
- **Anthropic valores.** Cuándo pusieron a prueba tus valores y cuándo cambiaste de opinión sobre algo grande.  
  🟢 <small>AgenticPrep</small>
- **Anthropic.** Un proyecto con mucho trabajo entre áreas: conflictos y cómo se decidió.  
  🟢 <small>07/2026</small>
- **Anthropic.** ¿Conocés Anthropic? ¿Usás Claude? ¿Por qué Anthropic? ¿Qué te pone nervioso de la IA?  
  🟢 <small>rol vecino no técnico, Glassdoor, 07/2026</small> · [Practicar →](../practica/behavioral-star/ejercicios/nivel-4/05-why-anthropic-ia.md)
- **Salesforce.** Experiencia en IA y desafíos en proyectos de IA.  
  🟢 <small>Blind, 09/2025</small>
- **Salesforce.** Tu experiencia con IA: qué herramientas usaste, el caso de uso concreto y el resultado. ¿Tenés experiencia con apps de Salesforce?  
  🟢 <small>Glassdoor, 08/2026</small>
- **C3 AI.** Por qué C3, por qué FDE, fortalezas y áreas de mejora. ¿Cómo te describiría tu manager?  
  🟢 <small>Reddit, 08/2026</small>
- **Scale.** ¿Qué sabés de Scale?  
  🟢 <small>Glassdoor, 03/2026</small>
- **Scale.** Tell us about the most challenging project.  
  🟢 <small>Glassdoor (con oferta), 06/2025</small>
- **HappyRobot (Ciudad de México).** Un proyecto donde ayudaste a un cliente y otro donde lideraste la parte técnica. ¿Estás dispuesto a trabajar tarde y los fines de semana?  
  🟢 <small>Glassdoor, 08/2026</small>
- **Stripe.** ¿Cuánto de tu trabajo era con clientes y cuánto interno?  
  ⚪ <small>Aced (ese relato tiene partes repetidas, así que es poco confiable)</small>

---

[← Entrevistas por empresa](por-empresa.md) · [Por qué rechazan y qué elogian →](por-que-rechazan.md)
