[fde](../README.md) › **Silver.dev**

# Silver.dev Interview Ready

Resumen de **cómo Silver describe los procesos de entrevista** (docs públicos de [Interview Ready](https://silver.dev/interview-ready)) y cómo se mapean a los [loops FDE](../entrevistas/README.md). Es un resumen propio, sin relación oficial con Silver: precios, formato y contenido pueden cambiar, así que mirá su sitio. La práctica de cada ronda está en [`../practica/`](../practica/README.md).

## 1. Cómo se arma un proceso, según Silver

Resumen de las docs, no una copia. Fuentes en [Páginas de Silver usadas](#páginas-de-silver-usadas).

Contratar es de alto riesgo para la empresa (salario y costo de oportunidad). El proceso busca **señal**: hard y soft skills, valor de largo plazo y match con el rol. Entrevistar «bien» y dar señales negativas te puede dejar afuera; entrevistar «mal» y dar señales positivas, adentro. Las entrevistas son una competencia por cupos limitados, no un examen donde todos pueden aprobar.

Silver describe dos diseños clásicos:

- **Seed–Serie A:** recruiter screening → take-home → live coding con un challenge del perfil → cultural fit. Procesos más cortos y acomodables.
- **Serie B+:** recruiter screening → technical phone screen (a veces reemplazada por un challenge automático: HackerRank, CodeSignal, CoderByte; suele ser nivel LeetCode easy) → onsite (live coding, system design, challenge del perfil, hiring manager / cultural fit) → oferta.

Tipos que Silver compara:

- **Recruiter screening:** el recruiter intenta adivinar quién va a pasar lo que sigue. No es el filtro técnico. Hay que darle material de venta (impacto, no solo stack), hablar de rangos con transparencia y no pelearse con el proceso.
- **Technical conversation:** un senior evalúa experiencia y cómo hablás de tecnología; Silver avisa que tiene falsos positivos (buena articulación sin nivel técnico).
- **Challenges automáticos:** baratos, objetivos, poco flexibles; suelen ser filtro temprano.
- **Take-home:** Silver lo ubica en 4 a 16 horas. En EE.UU. está mal visto en varias empresas top, que prefieren live coding; hay una justificación para remotos por el handicap de idioma. Evaluarlos es subjetivo y fácil de «hacer trampa» con IA. Gabriel recomienda preferir live coding para evaluar, pero el candidato igual tiene que saber entregarlos bien.
- **System design:** features + no funcionales (escala, reliability). Evalúa comunicación, experiencia en sistemas complejos y bases teóricas. Más importante con el seniority y en Serie B+.
- **Live coding (45–60 min):** LeetCode o desafíos más realistas. Según Silver, es la ronda con pass-rate más bajo y alta señal. Quejarse del live coding, dice, es un error fatal frente a un mercado que lo usa como estándar.
- **Work test:** 1 o 2 semanas pagas; muy realista y caro. No aparece en los relatos FDE que juntamos.
- **Behavioral / hiring manager:** soft skills, storytelling, valores. Puede durar de 15 a 45 minutos.

> [!WARNING]
> La señal, el costo y los pass-rate de la tabla de esas páginas son **cifras de Silver**, no verificadas acá. Ir a la fuente si las necesitás.

En la screening call, el criterio de éxito que publica Silver es que quieran conocerte más: pitch en menos de 3 minutos, setup profesional, haber investigado empresa y producto, no hacer preguntas que se responden con una búsqueda. Si preguntan expectativa salarial, pedir las bandas: es un reality check, no el momento de negociar (eso va al final, con palanca). Ver [`../practica/recruiter-screening/`](../practica/recruiter-screening/).

<h2 id="mapa-silver-fde">2. Mapa: etapas de Silver → loops FDE</h2>

| Etapa según Silver | Dónde aparece en los loops FDE de este repo | Práctica |
| --- | --- | --- |
| Recruiter screening | Casi todos: Palantir, OpenAI, Anthropic, Sierra, ElevenLabs, Salesforce, Scale, Cognition, Wonderful | [`../practica/recruiter-screening/`](../practica/recruiter-screening/) |
| Technical phone screen / challenge automático | Palantir (Karat o HackerRank), ElevenLabs (CodeSignal), Salesforce (HackerRank), Scale (OA), C3 (CodePair) | [`../practica/dsa/`](../practica/dsa/) |
| Live coding / DSA | Google, Palantir, Atlassian, DevRev, Scale live coding | [`../practica/dsa/`](../practica/dsa/) |
| System design (en FDE, a menudo de agentes o LLM apps) | Google (sistemas agénticos), Atlassian, C3 «Google Cars», Anthropic (fraude), Postman, Salesforce | [`../practica/system-design/`](../practica/system-design/) |
| Challenge de perfil / caso / decomposition | Palantir (decomp), Wonderful, Anthropic (discovery), ElevenLabs (Excalidraw), caso de consultoría de un FDE DevOps | [`../practica/case-study/`](../practica/case-study/). El role-play compañero → cliente (OpenAI, artículo de 08/2026) está en [`../practica/decomposition-interview/`](../practica/decomposition-interview/README.md) |
| Take-home | OpenAI (1 semana), Sierra, HappyRobot (hasta ~15 h en un relato), Cognition (Devin + video) | [`../practica/take-home/`](../practica/take-home/) |
| Debugging / repo ajeno | Google (Eric Tech, con IA), Atlassian (repo + tests), Scale (repo gigante), Anthropic (bug fixing en notebook) | [`../practica/debugging/`](../practica/debugging/) |
| Behavioral, values, hiring manager | Palantir (behavioral metido en cada ronda técnica + HM), Googleyness, Anthropic valores, OpenAI (un screen se cortó por falta de alineación) | [`../practica/behavioral-star/`](../practica/behavioral-star/) |
| Cara al cliente / explicación a no técnicos | Sierra, ElevenLabs, roleplay de Anthropic, ronda técnica frente al cliente (loop DevOps) | [`../practica/cliente-en-ingles/`](../practica/cliente-en-ingles/) |

El detalle de cada empresa está en [`../entrevistas/loops-por-empresa.md`](../entrevistas/loops-por-empresa.md). En FDE, la ronda que más se repite como filtro no es solo el LeetCode: es el caso ambiguo de cliente (discovery antes de proponer). Ver [`../entrevistas/README.md`](../entrevistas/README.md).

> [!IMPORTANT]
> Interview Ready está optimizado para backend, frontend, fullstack y mobile, no para FDE. Para FDE conviene complementarlo con práctica de decomposition, evals y casos con cliente.

<h2 id="páginas-de-silver-usadas">3. Páginas de Silver usadas</h2>

Leídas el **27/11/2026** (docs públicas). Se resume, no se copia el texto largo.

1. [Interview Ready (índice)](https://docs.silver.dev/interview-ready)
2. [Entendiendo procesos de entrevistas](https://docs.silver.dev/interview-ready/recruiter-screening/procesos-de-entrevistas)
3. [Cómo se diseñan los procesos de entrevistas](https://docs.silver.dev/interview-ready/recruiter-screening/diseno-de-entrevistas)
4. [Guía de screening call](https://docs.silver.dev/interview-ready/recruiter-screening/guia-de-screening)
5. [Trabajando con recruiters](https://docs.silver.dev/interview-ready/recruiter-screening/trabajando-con-recruiters)
6. [Behavioral I: preguntas clásicas](https://docs.silver.dev/interview-ready/hiring-manager-screening/behavioral-preguntas-clasicas)
7. [Behavioral II: storytelling](https://docs.silver.dev/interview-ready/hiring-manager-screening/behavioral-storytelling)
8. [Guía de takehomes](https://docs.silver.dev/interview-ready/takehomes/guia-de-takehomes)
9. [Automated challenges](https://docs.silver.dev/interview-ready/live-coding/automated-challenges)
10. [System design meta](https://docs.silver.dev/interview-ready/system-design-interviews/system-design-meta)
11. [English / voice coaching](https://docs.silver.dev/interview-ready/career-and-library/english/english)
12. [Negociando salarios](https://docs.silver.dev/interview-ready/manejando-ofertas/negociando-salarios)

También se usan como material de práctica (sin reescribirlas) las lecciones de DSA, take-homes y AI adoption del mismo sitio, enlazadas desde [`../practica/`](../practica/). Currícula: [ir.silver.dev/program-content-3](https://ir.silver.dev/program-content-3). Landing: [silver.dev/interview-ready](https://silver.dev/interview-ready).

---

[← Inicio](../README.md) · [Siguiente → Curso Henry](../curso-henry/README.md)
