# Entrevistas por empresa

Cómo es el proceso de entrevista de FDE en cada empresa, ronda por ronda, según lo que cuentan los candidatos. En inglés, al conjunto de entrevistas de un proceso se le dice *loop*; por eso lo vas a ver en algunos relatos. Cada empresa tiene un resumen; tocá «Ver las rondas» para abrir el detalle. Las fuentes de todas las empresas, con tipo, fecha y enlace, están juntas al final, en [Fuentes](#fuentes).

## Todas las empresas de un vistazo

Qué tipo de ronda aparece en los relatos de cada empresa. Las columnas son: **Código**, programar en vivo; **Para casa**, un trabajo para hacer por tu cuenta; **Diseño**, diseño de sistemas; y **Cliente**, un caso o una conversación simulada con un cliente. Una marca (✓) quiere decir que al menos un candidato la contó, no que la empresa la haga siempre: los procesos cambian según el equipo y el país. El detalle y las fuentes de cada fila están más abajo.

| Empresa | Rondas | Código | Para casa | Diseño | Cliente | Lo que la distingue |
| --- | :---: | :---: | :---: | :---: | :---: | --- |
| [Palantir](#palantir-fdse) | 6 | ✓ | — | — | ✓ | Te cambian los requisitos en medio del caso, y hay preguntas de comportamiento en cada ronda |
| [Google](#google-fde) | 5 | ✓ | — | ✓ | — | Diseño de sistemas con agentes, y arreglar código usando IA |
| [OpenAI](#openai-fde) | 5 | ✓ | ✓ | ✓ | ✓ | Un trabajo de una semana que después defendés frente al equipo |
| [Anthropic](#anthropic-fde-applied-ai) | 6 | ✓ | — | ✓ | ✓ | Construir con Claude en vivo; el primer llamado ya puede dejarte afuera |
| [Scale AI](#scale-ai) | 4 | ✓ | — | ✓ | — | Encontrar errores en un repositorio enorme |
| [Sierra](#sierra-agent-engineer) | 4 | ✓ | ✓ | ✓ | — | Presentar tu agente a un público no técnico |
| [ElevenLabs](#elevenlabs) | 5 | ✓ | — | ✓ | ✓ | Esperan que tomes las decisiones por tu cuenta, sin que te guíen |
| [Wonderful](#wonderful) | 6 | ✓ | — | — | ✓ | Para el puesto más cercano a ventas, una conversación simulada con la dirección de una empresa |
| [Atlassian](#atlassian) | 4 | ✓ | — | ✓ | — | Programar con IA dentro de un repositorio que ya existe |
| [Salesforce](#salesforce-agentforce-fde) | 5 | ✓ | — | ✓ | ✓ | Conocer su plataforma pesa tanto como el código |
| [Perfil DevOps](#fde-con-perfil-devops-empresa-sin-nombrar) | 4 | ✓ | — | ✓ | ✓ | Infraestructura: poner en marcha un servicio en Kubernetes |
| [C3 AI](#c3-ai-senior-fde) | 5 | ✓ | — | ✓ | — | Pide referencias antes de la llamada final |
| [DevRev y HappyRobot](#devrev-y-happyrobot-relatos-de-latam) | 3 relatos | ✓ | ✓ | ✓ | — | Relatos de Latinoamérica; en HappyRobot, un trabajo para casa de unas 15 horas |

## Palantir (FDSE)

Palantir dice oficialmente que el loop se arma a medida de cada candidato. Los relatos coinciden en las piezas: coding, decomposition, learning y hiring manager, con unos 15 a 20 minutos de behavioral metidos en cada ronda técnica.

<details>
<summary>Ver las rondas (6)</summary>

1. **Recruiter.** Por qué Palantir, por qué FDSE y hasta por qué estudiaste sistemas. En el track de gobierno, también por qué querés trabajar con gobierno. En relatos de 2026 este primer screen lo hizo un ingeniero, no fue técnico y en Londres duró 15 minutos: tu experiencia, pros y contras de tus trabajos anteriores y preguntas que te pueden agarrar desprevenido.
2. **Coding screen (Karat o propio, 30 a 60 min).** Dos problemas de strings, arrays o grafos, o un ejercicio de OOD en Python. El tiempo es estricto: a uno lo sacaron de la plataforma a los 30 minutos. En Londres (10/2026) fue un HackerRank de 3 preguntas en 60 minutos, dos tipo LeetCode fácil y una media.
3. **Onsite corto (relato de 08/2026).** 20 minutos de decomp y 20 de coding que no era estilo LeetCode. Para la decomp, el candidato recomienda cubrir entidades de datos, funcionalidades centrales, tecnologías, la mirada del usuario y casos borde. Lo rechazaron y él lo atribuye a que se comunicó mal, aclaró poco con el entrevistador y metió un bug en medio del coding. Entre una entrevista y otra pasaron 3 a 4 semanas.
4. **Decomposition (45 a 60 min).** Un problema vago, como asignar habitaciones de hospital o armar una cadena de suministro. Modelás datos, APIs, restricciones y trade-offs, casi sin código, y te cambian los requisitos en el medio.
5. **Learning (45 min más behavioral).** Te dan un schema y documentación que no conocés, y tenés que implementar funciones en el momento.
6. **Hiring manager (60 min).** Preguntas en profundidad sobre tu experiencia más una parte técnica que se parece al learning. A uno de los candidatos lo rechazaron porque no compartía la misión de la empresa.

</details>

## Google (FDE)

Google no publica el loop de FDE. Hay varios relatos de 2026 y coinciden en tres cosas: diseño de agentes, coding de DSA con preguntas abiertas después y Googleyness.

<details>
<summary>Ver las rondas (5)</summary>

1. **Recruiter técnico.** Screening inicial.
2. **Diseño de sistemas agénticos (alrededor de 1 h).** Orquestación, guardrails, qué hacés si un agente entra en loop, monitoreo y humano en el circuito. Otro relato: diseñar un agente creativo de escritura de historias. Según Blind (06/2026), la ronda RRK (*Role-Related Knowledge*, conocimiento específico del puesto) es system design con mucho foco en sistemas agénticos aplicados, y en otro relato podías elegir un enfoque de workflow o uno enterprise.
3. **Coding (DSA).** Hasta 3 preguntas. Por ejemplo, convertir identificadores y después pensar cómo aplicarlo en una migración de todo un repositorio, o un autocomplete con Trie.
4. **Debugging con herramientas de IA.** Según Eric Tech: te dan código existente y lo arreglás usando IA.
5. **Googleyness y behavioral.** Cómo sos como persona y cómo resolviste problemas reales de negocio.

</details>

## OpenAI (FDE)

OpenAI publica una guía general para todos los roles, no una específica de FDE. El relato más completo es de mayo de 2026.

<details>
<summary>Ver las rondas (5)</summary>

1. **Recruiter o hiring manager.** Experiencia, motivación y lo último que sacó OpenAI. En un relato de 02/2025 el screen de 30 minutos se cortó 17 minutos antes y el rechazo decía «lacked signals» (no mostró señales suficientes de que encajaba). El candidato escribió: «For the first time I didn't receive a single question that allowed me to show alignment to the role» (por primera vez no me hicieron ni una pregunta que me dejara mostrar que encajaba con el puesto). Llevá tus historias listas aunque no te las pidan.
2. **Take-home (1 semana).** Búsqueda semántica sobre productos de Amazon para que ChatGPT la use. Se entrega el código y una app andando.
3. **Defensa del take-home con el equipo.** Te preguntan por el caso de uso, por qué tomaste cada decisión y qué tan específica tiene que ser la búsqueda.
4. **Coding con IA habilitada.** Un LeetCode fácil de varios pasos. Igual te preguntan por la complejidad en tiempo y en memoria. Un comentario de 04/2026 suma muchas repreguntas, problemas estilo code review y DSA aplicado a casos prácticos, por ejemplo uno que se resolvía con dos heaps.
5. **Onsite (4 a 6 h).** Un panel de unas 4 personas más el hiring manager, que mira la misma solución desde distintos ángulos.

</details>

## Anthropic (FDE / Applied AI)

Anthropic no publica el loop. Lo oficial es que no se usa IA en entrevistas en vivo ni en take-homes salvo que lo indiquen. Los relatos varían bastante entre sí.

<details>
<summary>Ver las rondas (6)</summary>

1. **Recruiter (se puede reprobar).** Te preguntan por qué querés trabajar en Anthropic. Esperan una razón real ligada a su misión, no algo genérico como «Claude es bueno».
2. **Screen técnico práctico.** Python o TypeScript, sin DSA. Por ejemplo, un cliente de API con paginación y reintentos que después extendés.
3. **Build de IA aplicada.** Construir con Claude usando tool use, un servidor de tools tipo MCP y subagentes, escribir evals y debuggear un trace que falla. Otro relato: modificar un agent loop existente para sumar tool calls.
4. **Caso de discovery con cliente.** Escenario enterprise ambiguo: piloto, revisión de seguridad, rollout y métricas de adopción.
5. **Diseño enterprise.** Un agente de revisión de fraude con auditoría. Se espera ver read-only, draft o write, aprobación humana, ACL y audit trail.
6. **Valores (1 h).** Con entrevistadores no técnicos. Valoran que discrepes con argumentos cuando no estás de acuerdo, en lugar de decir lo que creés que quieren escuchar.

</details>

## Scale AI

Un relato completo con oferta en Aced y 4 relatos cortos en Glassdoor. El proceso fue largo y con el mismo listón que SWE, y el rol se definió al final.

<details>
<summary>Ver las rondas (4)</summary>

1. **OA difícil.** Assessment online.
2. **Recruiter, screen no técnico y coding por teléfono.** Tres llamadas antes del onsite.
3. **Onsite de 5 partes.** Valores de la empresa (que Scale llama *Credo*), coding, system design, encontrar errores en un repositorio de código enorme, y la entrevista con quien sería tu jefe.
4. **Variante corta (Glassdoor, 03/2026).** Recruiter, otra llamada de 30 minutos con recruiter y 45 minutos de live coding con un ingeniero del equipo. Otro relato con oferta (06/2025) habla de 3 o 4 rondas con 6 o 7 entrevistas, no muy difíciles en lo técnico pero muy variadas.

</details>

## Sierra (Agent Engineer)

La guía de Aced compila relatos. Sierra anunció en 2026 que cambia el screen de coding por system design y que prueba debugging con agentes de IA.

<details>
<summary>Ver las rondas (4)</summary>

1. **Recruiter (30 min).** Motivación, lenguajes y rango salarial.
2. **Screen técnico (60 min).** Detectar referencias circulares en una planilla, es decir, un grafo con ciclos. O diseñar un servicio agéntico, como un flujo de cancelación de suscripción.
3. **Take-home.** Un agente de soporte para un cliente ficticio, con una key de OpenAI. Elegís qué features hacer y respondés preguntas de observabilidad y métricas.
4. **Onsite.** Debugging de TypeScript y React (60 min), presentación del agente más un tema técnico para público no técnico, y hiring manager.

</details>

## ElevenLabs

Tiene FDE en Argentina. En Glassdoor hay relatos cortos y con experiencias malas. La guía de Aced da más detalle.

<details>
<summary>Ver las rondas (5)</summary>

1. **Recruiter o charla de encaje (*fit call*).** Tus proyectos y cuánto trabajaste sin que te dijeran qué hacer.
2. **Coding challenge (CodeSignal, 60 min).** 3 ejercicios: los 2 primeros fáciles y el último difícil, según un relato de Madrid.
3. **Entrevista técnica o caso con código.** Diseñar un sistema de permisos de archivos, o resolver con código un problema de un cliente. A un candidato lo rechazaron con el comentario «esperaban más autonomía»: querían que tomara las decisiones de diseño por su cuenta, sin esperar a que el entrevistador lo guiara.
4. **Caso con cliente en Excalidraw.** Primero entender el problema del cliente haciendo preguntas, y después proponer una solución que el cliente pueda empezar a usar de verdad (según la guía de Aced). Excalidraw es una pizarra online para dibujar.
5. **Con un fundador o el CTO.** Te preguntan por proyectos que lideraste vos (según la guía de Aced).

</details>

## Wonderful

Es lo más parecido a una consultora de agentes, como Laburen. Hay relatos de agosto a noviembre de 2026 de Milán, Singapur, Roma y Estambul, ninguno de Argentina. Varios se quejan de un proceso largo y desordenado.

<details>
<summary>Ver las rondas (6)</summary>

1. **HR.** Charla sobre tu experiencia.
2. **Técnica (alrededor de 1 h).** Simulación de un proyecto.
3. **Caso con un Deployment Strategist (alrededor de 1 h).** Decomposition de un problema. Para Deployment Strategist es una conversación simulada con la dirección de una empresa: guiarla, explorar casos de uso y proponer próximos pasos.
4. **CTO.** En un relato duró menos de 15 minutos y terminó en rechazo sin feedback.
5. **Variante de Estambul (FDE, 08/2026).** 30 minutos con una persona de hiring, 15 con un FDE y una técnica con un caso de negocio vago que tenías que ir aclarando con preguntas paso a paso: «A bank wants to improve its VIP contact service lines. What would you do?». Lo rechazaron 3 días después sin explicación.
6. **Variante de Roma (10/2026, rol no indicado).** Recruiter, técnica en vivo, case study, demo de producto y reuniones con el CTO y el General Manager. Pasó las partes técnicas, pero después de unos 11 minutos con el General Manager lo rechazaron: le dijeron que le faltaba experiencia (*seniority*) y que su actitud no encajaba con la cultura.

</details>

## Atlassian

Un relato reciente y muy concreto.

<details>
<summary>Ver las rondas (4)</summary>

1. **Discusión de proyectos.** En profundidad: qué hiciste vos, trade-offs y desafíos.
2. **Coding con IA en un repo existente (HackerRank).** Validar el cambio de PIN de seguridad, después impedir que se reusen los últimos 3 PIN y agregar tests unitarios desde cero.
3. **System design de IA aplicada.** Un asistente enterprise que responde sobre proyectos, riesgos y bloqueos con datos de varias herramientas.
4. **DSA.** Asignar canchas de tenis a reservas minimizando la cantidad de canchas (scheduling de intervalos).

</details>

## Salesforce (Agentforce FDE)

Varios relatos de 12/2025 a 10/2026 en Reddit y Glassdoor, todos anecdóticos. Coinciden en un HackerRank con una parte de prompts y en que pesa conocer la plataforma Salesforce.

<details>
<summary>Ver las rondas (5)</summary>

1. **Recruiter.** Screen corto. En un relato duró 3 minutos.
2. **Director o manager técnico (30 min).** Tu proyecto actual, un problema de producción que hayas tenido y algunas preguntas de system design.
3. **HackerRank.** 4 partes: una tarea de prompt engineering sobre un escenario de agente, Python fácil, SQL fácil y preguntas de escenario. Un relato menciona 4 preguntas de system design en multiple choice y una de cómo convencerías a un cliente.
4. **Ronda final.** Según la invitación: mostrar un proyecto, recorrer un escenario de cliente y behavioral. Un candidato con oferta tuvo una ronda con un FDE senior sobre cómo armaría un agente y otra con un Director que fue casi charla. En otro relato, 2 managers te aprietan sobre tu experiencia, IA agéntica y la plataforma Salesforce.
5. **Conceptos de LLM (relato con oferta en Europa).** RAG, bases vectoriales, agentes de Agentforce y Prompt Builder. Recomienda conocer las novedades de la plataforma, como Agentforce Voice (agentes por voz) y A2A (un protocolo para que agentes se comuniquen entre sí).

</details>

## FDE con perfil DevOps (empresa sin nombrar)

Un solo comentario anónimo en Reddit, pero es el loop más parecido a tu background: Python más Kubernetes.

<details>
<summary>Ver las rondas (4)</summary>

1. **Coding challenge.** Parsear JSON en Python y hacer el deploy de un ingress en Kubernetes.
2. **Técnica sobre un proyecto tuyo.** Más parecida a system design.
3. **Técnica con un cliente.** Una entrevista técnica en formato de cara al cliente.
4. **Caso de consultoría.** Al final del proceso.

</details>

## C3 AI (Senior FDE)

Un relato con oferta, de unas 6 semanas, más un comentario corto.

<details>
<summary>Ver las rondas (5)</summary>

1. **Screen con el líder del equipo de FDE.** Por qué C3, por qué FDE, fortalezas y áreas de mejora.
2. **Coding.** Un LeetCode medio con hash maps. Otro comentario cuenta una primera entrevista con IA y después un CodePair de sliding window y hash map.
3. **System design.** Diseñar un «Google Cars», como Google Flights pero de autos: modelo de datos, OOP, diseño de base de datos y ACID.
4. **Behavioral de trayectoria.** Por ejemplo, cómo te describiría tu manager.
5. **Referencias y hiring manager.** Dos referencias y una llamada final con el hiring manager.

</details>

## DevRev y HappyRobot (relatos de LatAm)

Los únicos relatos de FDE que encontré desde Argentina y México. Todos son de Glassdoor y anecdóticos.

<details>
<summary>Ver los relatos (3)</summary>

1. **DevRev, Buenos Aires (con oferta, publicado 07/2026).** Screening, 2 entrevistas técnicas y 1 o 2 behavioral. Una de las técnicas fue un LeetCode medio de arrays. El proceso tarda un mes y la oferta, otro mes más.
2. **DevRev, otros países (2026).** DSA con hash map más preguntas de evals de LLM, system design, un behavioral de cara al cliente y otro general. En el rol de Applied AI, la segunda técnica fue toda sobre IA, por ejemplo diseñar un deduplication store.
3. **HappyRobot (take-home, 06 a 08/2026).** Screening y un take-home grande con su plataforma de agentes de voz. A un candidato le llevó unas 15 horas. Un relato de Ciudad de México dice que le preguntaron si estaba dispuesto a trabajar tarde y los fines de semana, y que no le quisieron dar el rango salarial.

</details>

## Postman, Ramp, Cognition

Datos sueltos, cada uno de una o dos personas.

<details>
<summary>Ver los relatos (3)</summary>

1. **Postman (08 a 10/2025).** Hiring manager y 3 onsite: un case study de diseño, después codear una parte de esa solución, y behavioral sobre incertidumbre y equipos del cliente.
2. **Ramp (11/2025).** Una charla con el equipo de selección (*talent*), entrevistas técnicas cortas y onsite con preguntas situacionales. El líder de FDE de Ramp dice que suman una etapa extra para ver si sabés comunicar.
3. **Cognition (09/2026).** Recruiter con preguntas de criterio y un take-home con la API de Devin más un video demo de 5 minutos, con muy poco plazo.

</details>

## Un handbook de noviembre de 2026

Comparación de lo que está en esta página con un handbook público de noviembre de 2026. Sirve para ver qué coincide y qué no; no hace falta para entender las entrevistas.

<details>
<summary>Ver la comparación</summary>

Resumen propio, a partir de bicced, [AI Engineer / FDE Interview Handbook](https://github.com/bicced/ai-engineer-interview-handbook) (`topics/12-companies.md`, CC BY 4.0; actualizado el 3/11/2026, release `v2026.11`). El PDF de 113 páginas está en los [releases](https://github.com/bicced/ai-engineer-interview-handbook/releases/latest/download/ai-engineer-fde-interview-handbook.pdf) (comprobado el 6/12/2026). Los loops se leyeron en el Markdown; no hace falta transcribir el PDF. No pisa los relatos de arriba: es otra fuente, compilada, que a veces coincide y a veces no cubre lo mismo.

**Anthropic.** Lo oficial que cita el handbook encaja con lo que ya tenemos: no usar IA en take-homes ni en rondas en vivo, salvo que Anthropic lo diga. En avisos (por ejemplo un FDE en Londres, sep 2026) aparece construir servidores MCP, subagentes, *skills* y evals: eso pega con nuestra ronda de «build de IA aplicada». Lo *reportado* (el handbook lo marca de confianza baja): coding en niveles que van subiendo, un take-home a partir de un brief de cliente ficticio, un role-play de llamada de discovery con un ejecutivo, y una ronda de diseño centrada en un *harness* de evals. Acá el discovery y el diseño enterprise ya estaban; el take-home ficticio no está en nuestros relatos. Un dato extra, de team (The Register, 28/10/2026): un engineering manager de Anthropic dejó de hacer coding interviews en su equipo y pasó a revisar prototipos. No es política de toda la empresa.

**OpenAI.** El handbook dice que el loop **no es uniforme: varía por equipo**. Eso va en la misma dirección que no elegir entre el relato de 05/2026 y la descripción de Jarvis (15/8/2026). Formas que reporta (confianza media-baja, 2 o 3 relatos en sitios de prep): un take-home de aproximadamente una semana más un video grabado recorriendo lo armado (un relato habla de unas 5 horas de build sobre las APIs de OpenAI); un screen de coding *con* un asistente en un entorno Codex, donde el crédito está en narrar complejidad, testear y mejorar lo que escribió el asistente; o, en otros equipos, coding y system design seguidos, o un deep dive de un proyecto tuyo, o un design doc sin código. Después, diseño de una solución para un cliente y defensa del build (límites de tasa, reintentos, «¿cómo sabés que funciona?»). Títulos: FDE y también **AI Deployment Engineer** (tracks de Codex, plugins, startups).

Diferencias con lo que ya está acá: el take-home + defensa y el coding con IA del relato de mayo encajan en líneas generales (el handbook suma un video explicando lo que armaste y nombra Codex). **No lista** la *decomposition interview* del artículo de Ojstersek / Jarvis (role-play compañero → cliente) como ronda fija del onsite, ni el corte «system design + technical deep dive + decomposition + values/HM». El video de Altimeter (26/11/2025) tampoco es fuente de este loop: es una charla sobre el trabajo (evals, atención al cliente), no un desglose del proceso. El handbook tampoco lo usa para armar las rondas. Seguimos sin elegir un único loop oficial.

**Palantir.** El handbook recuerda que Palantir no publica una rúbrica, y arma las rondas a partir de relatos: *decomposition* (el filtro más grande: problema vago, a veces nada técnico), *re-engineering* (encontrar bugs de verdad en un codebase grande y desconocido, e ignorar pistas falsas), *learning* (armar algo con una librería que no conocés, en el momento), behavioral y «por qué Palantir» (incluida una mirada considerada sobre el trabajo con gobierno y defensa). Candidatos, de forma consistente, cuentan que no dejan usar herramientas de IA; el handbook aclara que eso está reportado, no es una política publicada.

Diferencias: *decomposition* y *learning* ya estaban en nuestra lista, con más detalle de formato y de relatos (recruiter, coding screen / Karat, onsite corto de 08/2026, hiring manager). La ronda que el handbook llama *re-engineering* acá no está nombrada así; lo más cercano es el coding o el debugging de otras empresas. No contradice lo que tenemos: agrega un nombre y un foco (bugs reales vs. pistas falsas) que conviene tener en cuenta si aparece.

La lista completa de los siete recursos, con prioridad y cuándo usarlos en el plan, está en [`../material/recursos-externos.md`](../material/recursos-externos.md).

</details>

## Fuentes

Agrupadas por empresa. «Relato propio» es un candidato contando su entrevista; «segunda mano» y «compilado» son sitios que resumen relatos de otros.

**Palantir (FDSE)**

- Relato propio, 12/02/2026. Reddit r/InterviewCoderHQ, new grad: https://www.reddit.com/r/InterviewCoderHQ/comments/1r2iu0o/palantir_new_grad_software_engineer_interview/
- Relato propio, 15/03/2026. Reddit r/InterviewCoderHQ, Karat, decomp y behavioral: https://www.reddit.com/r/InterviewCoderHQ/comments/1ruqmm3/palantir_swe_interview_breakdown/
- Relato propio, fines de 2025, fecha aproximada. Reddit r/csMajors, FDSE Gov, loop completo: https://www.reddit.com/r/csMajors/comments/1plags8/palantir_fdse_full_interview_loop_process/
- Relato propio, 23/06/2025. Taro, sin oferta, «decompose an internal LinkedIn-like system»: https://www.jointaro.com/interviews/companies/palantir/experiences/forward-deployed-software-engineer-united-states-june-23-2025-no-offer-neutral-781aeeb7/
- Oficial, vigente. Palantir Getting Hired: https://www.palantir.com/careers/getting-hired/
- Compilación (CC BY 4.0), actualizada 3/11/2026. bicced, [AI Engineer / FDE Interview Handbook](https://github.com/bicced/ai-engineer-interview-handbook/blob/main/topics/12-companies.md) (`topics/12-companies.md`, sección Palantir). Resume decomposition, *re-engineering*, learning y behavioral; no es un relato de primera mano. Contraste en [Un handbook de noviembre de 2026](#un-handbook-de-noviembre-de-2026).
- Relato propio, 27/08/2026. Reddit r/csMajors, FDE, sin oferta: https://www.reddit.com/r/csMajors/comments/1vziug7/interview_experience_with_palantir_fde_aug_2026/
- Glassdoor, relatos propios (original leído), 23/08, 30/10 y 19/11/2026. FDE en Londres, HackerRank y balanceo de requests: https://www.glassdoor.es/Entrevista/Palantir-Technologies-Forward-Deployed-Engineer-Preguntas-de-entrevista-EI_IE236375.0,21_KO22,47.htm
- Glassdoor, relatos propios (original leído), 17/02/2026 y 28/09/2026. FDSE New Grad: recruiter, técnica, learning y decomp, hiring manager: https://www.glassdoor.com.ar/Entrevista/Palantir-Technologies-Forward-Deployed-Software-Engineer-New-Grad-Preguntas-entrevistas-EI_IE236375.0,21_KO22,65.htm

**Google (FDE)**

- Relato propio, 17/04/2026. Reddit r/interviews: https://www.reddit.com/r/interviews/comments/1snwhi7/just_intervieweed_for_the_forward_deployed/
- Relato de segunda mano (Chill Interview), 07/2026. Blind: https://www.teamblind.com/post/google-forward-deployed-engineer-interview-experience-tvnq1sl4
- Relato de segunda mano, 07/2026. Reddit r/Karavine, automotriz y Trie: https://www.reddit.com/r/Karavine/comments/1vznnrr/google_forward_deployed_engineer_fde_interview/
- Video, relato propio, 08/10/2026. Eric Tech: https://www.youtube.com/watch?v=D0eHUcbOpUk
- Blind, respuesta anónima, pregunta 02/06/2026, respuesta 28/06. GenAI FDE L5, «coding is standard, and rrk is system design but focus heavily on applied agentic system»: https://www.teamblind.com/post/google-cloud-genai-forward-deployed-engineer-l5-what-do-they-actually-ask-tq1ilmve
- Blind, relato propio, 28/08/2026. FDE III, LeetCode medio y diseño GenAI: https://www.teamblind.com/post/google-fde-forward-deployed-engineer-interview-3018l4ni

**OpenAI (FDE)**

- Relato propio, 05/2026. Aced vía toptechtransition: https://experiences.toptechtransition.com/e/openai-forward-deployed-engineer-interview-0b9c09
- Oficial, vigente. OpenAI Interview Guide: https://openai.com/interview-guide/
- Glassdoor, rol vecino (AI Deployment Engineer), 08/2025. Citado por fdeinterviewprep, con la pregunta «¿por qué fallarías en 6 meses?»: https://fdeinterviewprep.com/companies/openai
- Glassdoor, relato propio (original leído), 06/04/2025, entrevista 02/2025. FDE por referido, screen recortado y rechazo: https://www.glassdoor.com/Interview/OpenAI-Forward-Deployed-Engineer-Interview-Questions-EI_IE2210885.0,6_KO7,32.htm
- Comentario en Reddit, anecdótico, 12/04/2026. r/csMajors, code review y dos heaps: https://www.reddit.com/r/csMajors/comments/1sjubsj/openai_forward_deployed_engineer/
- Comentario anónimo sin verificar (dice ser ex SA de OpenAI), 05/2026. Coding práctico (conectar APIs, tareas chicas de infra), product system design («how would you ship x with our models») y take-homes de 4 a 8 horas, nivel prototipo y con README claro: https://www.reddit.com/r/cscareerquestionsuk/comments/1tb3g2d/anyone_been_through_interviews_for_ai_fde/
- Oficial, sin datos de entrevistas, 22/10/2026. What FDE means at OpenAI: https://openai.com/index/forward-deployed-engineering-means/
- Palabra de Colin Jarvis (Global Head of FDE, OpenAI), 15/8/2026, en Gregor Ojstersek, [Inside OpenAI's Forward Deployed Engineer Role](https://newsletter.eng-leadership.com/p/inside-openais-forward-deployed-engineer). Describe un proceso que arranca con un llamado de recruiter y una entrevista más detallada con un manager o tech lead de FDE; el onsite tiene unas 4 entrevistas: system design, un technical deep dive de un problema que ya resolviste, una *decomposition interview* (role-play: el entrevistador primero hace de compañero de equipo y después de cliente; hay que priorizar rápido y explicar la solución a cada uno), y values/culture más hiring manager. Es otra descripción, de otra fecha, que el relato de 05/2026: no se elige una como «el» loop oficial. La práctica de ese formato está en [`../practica/decomposition-interview/`](../practica/decomposition-interview/README.md). El consejo de prep (un benchmark de atención al cliente, palancas, eval, iterar) está en [`../portfolio/evals-atencion-al-cliente.md`](../portfolio/evals-atencion-al-cliente.md).
- Compilación (CC BY 4.0), actualizada 3/11/2026. bicced, [AI Engineer / FDE Interview Handbook](https://github.com/bicced/ai-engineer-interview-handbook/blob/main/topics/12-companies.md) (`topics/12-companies.md`, sección OpenAI). Resume formas de loop que *varían por equipo* (relatos de candidatos, confianza media-baja). Contraste en [Un handbook de noviembre de 2026](#un-handbook-de-noviembre-de-2026).

**Anthropic (FDE / Applied AI)**

- Relato propio, sin fecha y anónimo, s/f. AgenticPrep Discuss: https://agenticprep.ai/discuss
- Relato de segunda mano (Chill Interview), 06/07/2026. r/OfferEngineering, análisis de datos, SQL y XFN: https://www.reddit.com/r/OfferEngineering/comments/1upc38m/anthropic_jun_2026_forward_deployed_engineerfde/
- Glassdoor, relato propio (original leído), 18/03/2026. Sin oferta, 4 semanas, 6 etapas: recruiter, hiring manager, coding de agentes (sumar tool calls a un agent loop), roleplay o ML system design con un cliente imaginario, bug fixing en Python en un notebook a libro abierto y culture fit. Dice que el listón técnico fue bajo, que los entrevistadores fueron dispares y que parecía haber una rúbrica oculta: https://www.glassdoor.com/Interview/Anthropic-Forward-Deployed-Engineer-Interview-Questions-EI_IE8109027.0,9_KO10,35.htm
- Glassdoor, rol vecino (Solutions Architect), 12/11/2026. 20 días; el screen de HR fue sobre todo de ética y seguridad de IA, y recomienda leer los ensayos de Dario: https://www.glassdoor.com/Interview/Anthropic-Interview-Questions-E8109027.htm
- Oficial, 10/07/2025. Uso de IA por candidatos: https://www.anthropic.com/candidate-ai-guidance
- Compilación (CC BY 4.0), actualizada 3/11/2026. bicced, [AI Engineer / FDE Interview Handbook](https://github.com/bicced/ai-engineer-interview-handbook/blob/main/topics/12-companies.md) (`topics/12-companies.md`, sección Anthropic). Separa lo oficial de lo reportado (esto último, confianza baja). Contraste en [Un handbook de noviembre de 2026](#un-handbook-de-noviembre-de-2026).

**Scale AI**

- Relato propio (con oferta), entrevista 08/2025, publicado 17/08/2026. Aced: https://www.aced.io/guides/scale-ai-forward-deployed-engineer-interview/experiences
- Glassdoor, relatos propios (original leído), 08/2024, 25/06/2025 y 24/03/2026. https://www.glassdoor.es/Entrevista/Scale-Forward-Deployed-Engineer-Preguntas-de-entrevista-EI_IE1656849.0,5_KO6,31.htm

**Sierra (Agent Engineer)**

- Compilado por sitio de prep, 11/2026. Aced: https://www.aced.io/guides/sierra-agent-engineer-interview

**ElevenLabs**

- Glassdoor, relatos propios, 10/2025 y 08/04/2026. https://www.glassdoor.com.ar/Entrevista/ElevenLabs-Forward-Deployed-Engineer-Preguntas-entrevistas-EI_IE9081894.0,10_KO11,36.htm
- Compilado por sitio de prep, 11/2026. Aced: https://www.aced.io/guides/elevenlabs-forward-deployed-engineer-interview

**Wonderful**

- Glassdoor, relatos propios, 19/11/2026 y 25/11/2026. https://www.glassdoor.ca/Interview/Wonderful-Interview-Questions-E10999007.htm
- Glassdoor, relatos propios (original leído), 18/08, 28/10 y 09/11/2026. Estambul, Roma y un caso de decomposition: https://www.glassdoor.com.ar/Entrevista/Wonderful-Preguntas-entrevistas-E10999007.htm

**Atlassian**

- Relato propio, 18/11/2026. LeetCode Discuss: https://leetcode.com/discuss/post/8617166/atlassian-fde-forward-deployed-engineer-a5xa6/

**Salesforce (Agentforce FDE)**

- Relato propio, Reddit, 05/12/2025. Rechazado sin motivo: https://www.reddit.com/r/SalesforceDeveloper/comments/1pesfwp/agentforce_forward_deployed_engineer_interview/
- Comentario en Reddit, con oferta, 10/12/2025. Europa, conceptos de LLM y el ejecutivo optimista: https://www.reddit.com/r/salesforce/comments/1pit3hy/agentforce_forward_deployed_engineer_final/
- Hilo de Reddit con comentarios propios, 17/10/2026. Ronda final y oferta: https://www.reddit.com/r/salesforce/comments/1x8gwyh/salesforce_forward_deployed_engineer_aiagentforce/
- Glassdoor, relatos propios (original leído), 27/08/2026 y 12/10/2026. Chicago, 4 rondas: https://www.glassdoor.es/Entrevista/Salesforce-Forward-Deployed-Engineer-Preguntas-de-entrevista-EI_IE11159.0,10_KO11,36.htm
- Hilo de Blind, 09 a 11/2025. https://www.teamblind.com/post/salesforce-forward-deployed-engineer-interview-hvwc5kcr

**FDE con perfil DevOps (empresa sin nombrar)**

- Comentario en Reddit, anecdótico, 09/10/2026. r/cscareerquestionsEU: https://www.reddit.com/r/cscareerquestionsEU/comments/1x1nuyb/forward_deployed_engineer_interviews/

**C3 AI (Senior FDE)**

- Relato propio, con oferta, 15/08/2026. Reddit r/OfferEngineering: https://www.reddit.com/r/OfferEngineering/comments/1vopzug/c3_ai_senior_forward_deployed_engineer_fde/

**DevRev y HappyRobot (relatos de LatAm)**

- Glassdoor, relatos propios (original leído), 15/06, 16/07 y 13/08/2026. DevRev FDE: https://www.glassdoor.com.ar/Entrevista/DevRev-Forward-Deployed-Engineer-Preguntas-entrevistas-EI_IE5463314.0,6_KO7,32.htm
- Glassdoor, relatos propios (original leído), 01/08, 16/08 y 26/08/2026. HappyRobot FDE: https://www.glassdoor.es/Entrevista/HappyRobot-Forward-Deployed-Engineer-Preguntas-de-entrevista-EI_IE10675490.0,10_KO11,36.htm

**Postman, Ramp, Cognition**

- Glassdoor, 08 a 10/2025. Postman: https://www.glassdoor.es/Entrevista/Postman-Forward-Deployed-Engineer-Preguntas-de-entrevista-EI_IE1926052.0,7_KO8,33.htm
- Relato propio, 12/11/2025. Ramp en Taro: https://www.jointaro.com/interviews/companies/ramp/experiences/forward-deployed-engineer-united-states-november-12-2025-no-offer-positive-3c59378d/
- Panel, palabra del líder, 28/05/2026. Ramp, OpenAI, Nominal y Dataland (índice): https://sameer-goel.com/forward-deployed-engineer/questions/
- Relato propio, 09/2026. Cognition: https://experiences.toptechtransition.com/e/cognition-ai-forward-deployed-engineer-interview-cece5b

---
[← Cómo son las entrevistas](README.md) · [Banco de preguntas reales →](preguntas-reales.md)
