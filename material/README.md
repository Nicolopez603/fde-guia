[fde](../README.md) › **Material**

# Material

Videos sobre el rol de FDE, notas de estudio de *The Forward Deployed Engineer* (Paden Gayle, O'Reilly) y una [lista de recursos externos](recursos-externos.md) (siete repos gratis que aparecieron en un post de LinkedIn). Sirve para armar vocabulario y llevar ideas a las consignas; no reemplaza un simulacro cronometrado.

## Recursos externos (siete repos)

Resumen propio de siete repositorios públicos (roadmap, notebooks, guía de *decomposition*, handbook de entrevistas, dos packs de *skills* para Claude Code y un libro gratis de *handoff*). Prioridad, para qué ronda sirven y cuándo usarlos en el plan (Silver hasta el 25/1; Henry del 26/1 al 23/4/2027): [`recursos-externos.md`](recursos-externos.md).

## Libro (O'Reilly, early release)

Notas propias de los **3 capítulos publicados** de Paden Gayle, *The Forward Deployed Engineer* (la versión completa está prevista para diciembre de 2027). En este repo **no está el texto del libro** ni el PDF.

Índice: [`libro-fde-oreilly/`](libro-fde-oreilly/README.md) · [Cap. 1](libro-fde-oreilly/01-el-founder-en-una-empresa-ajena.md) · [Cap. 2](libro-fde-oreilly/02-el-deployment-stack.md) · [Cap. 3](libro-fde-oreilly/03-discovery-y-scoping.md).

Ejercicios inventados que salen de esas notas: [SOW de una página](../practica/case-study/ejercicios/nivel-3/11-sow-una-pagina.md), [costo de un workload de LLM](../practica/system-design/ejercicios/nivel-3/13-costo-workload-llm.md), [pushback a un stakeholder](../practica/behavioral-star/ejercicios/nivel-3/11-pushback-stakeholder.md).

## Artículo y video (OpenAI / Colin Jarvis)

- Gregor Ojstersek, [Inside OpenAI's Forward Deployed Engineer Role](https://newsletter.eng-leadership.com/p/inside-openais-forward-deployed-engineer) (15/8/2026), entrevista a Colin Jarvis. De ahí salen la [decomposition interview](../practica/decomposition-interview/README.md) (role-play compañero → cliente) y el consejo de prep que arma el [proyecto de evals](../portfolio/evals-atencion-al-cliente.md). Parte del artículo es de suscriptores pagos.
- [Colin Jarvis: Trust. Product. Impact.](https://www.youtube.com/watch?v=cBD7_R-Cizg) — Altimeter Capital, 26/11/2025 (~40 min). Capítulos verificados el 5/12/2026: [09:00 FDE's Eval Driven Development](https://www.youtube.com/watch?v=cBD7_R-Cizg&t=540s); [10:30 Customer Service across Klarna and T Mobile](https://www.youtube.com/watch?v=cBD7_R-Cizg&t=630s).

## Videos sobre FDE

Resumen de **5 videos sobre el rol**: qué dice cada uno y para qué sirve al entrenar. Las transcripciones y el PDF no están en este repo.

> [!NOTE]
> La transcripción del video 1 (Kevin Bai) es la **oficial y corregida** de la charla. Las otras cuatro son **subtítulos automáticos** de YouTube y a veces confunden «FDE» con «FTE» o con «PhD». Los sueldos y porcentajes que aparecen son afirmaciones de cada orador, no datos verificados acá.

## 1. Comparación

| Video | Quién habla | Foco | Sirve para |
| --- | --- | --- | --- |
| 1. FDE 101 | Kevin Bai, Anthropic, ex Rippling y Palantir (17:48) | Por qué existe el FDE y cuándo una empresa lo necesita | Entender el modelo de negocio y explicar el rol con las palabras correctas |
| 2. Cómo ser FDE en 2026 | Tech With Tim (11:34) | Skills, camino rápido y cómo es la entrevista | Armar el plan de portfolio y ensayar entrevistas |
| 3. Qué es un FDE | Caleb Curry (13:41) | Definición, diferencia con otros roles y cómo prepararte | Vocabulario y un proyecto técnico concreto |
| 4. La verdad sobre los FDE | Simon Allardice, Accenture (9:48) | Qué significa FDE de verdad, y un filtro de tres preguntas | Leer ofertas sin comprar el título de oído |
| 5. Oferta de Google | Eric Tech (12:49) | Su relato: skills, ronda de entrevistas y por qué dijo que no | Ver un loop de big tech y los argumentos en contra del rol |

<h2 id="kevin-bai">2. Kevin Bai — FDE 101</h2>

[YouTube](https://www.youtube.com/watch?v=KwhgfwOSToQ). Transcripción oficial. Charla del AI Engineer World's Fair 2026, desde el lado de quien vende software. Bai está en applied AI de Anthropic, armó el equipo de FDE de Rippling (primero en entrar; llegaron a unas 25 personas en un año) y antes pasó por Palantir.

- Solo hace falta FDE cuando vendés algo muy técnico a un comprador que no lo es (el caso Foundry). GitHub o Datadog los usan engineers; Rippling, Jira o Slack se configuran.
- Se vende un **resultado**, no software ni horas.
- Si cada FDE construye desde cero, no tenés función de FDE: tenés un **dev shop**. El modelo FDE ensambla con primitives de una plataforma. Lo exclusivo del cliente queda en su implementación; lo generalizable va a la plataforma.
- Las cifras de contrato promedio (Palantir USD 4 M, etc.) son de Bai, dichas de memoria, sin método ni fecha: sirven para su argumento, no como ranking verificado.
- Definición: «A FDE is nothing more than a customer-facing software engineer» (16:59).

Momentos: [01:47](https://www.youtube.com/watch?v=KwhgfwOSToQ&t=107s) Foundry; [04:03](https://www.youtube.com/watch?v=KwhgfwOSToQ&t=243s) el cuadro comprador/producto; [07:19](https://www.youtube.com/watch?v=KwhgfwOSToQ&t=439s) dev shop; [16:56](https://www.youtube.com/watch?v=KwhgfwOSToQ&t=1016s) el perfil.

<h2 id="tech-with-tim">3. Tech With Tim — cómo ser FDE en 2026</h2>

[YouTube](https://www.youtube.com/watch?v=vLlIBT0HSSc). Subtítulos automáticos. Guía de carrera; tiene sponsoreo de DataCamp (afiliados). El FDE vive en el hueco entre el demo y la realidad del cliente (sistemas viejos, datos raros, compliance). Mitad ingeniero, mitad consultor, mitad product owner.

Tres buckets: software engineering real; IA aplicada (APIs, RAG, agentes, evals); skills de cliente (descomponer lo vago, lenguaje del cliente, ownership). El tercero es el que filtra. Camino: 2 o 3 proyectos de deployment de punta a punta; repeticiones frente a no técnicos; apuntar también a empresas de IA más chicas. En el CV: «ownership de punta a punta» e «impacto medible».

Sobre la entrevista: unas 5 rondas en 3 a 6 semanas (según Tim). El case study ambiguo de 45 minutos sería la ronda con menor tasa de aprobación, cerca del 40%, y la que más pesa: **es su cifra, no está verificada acá** (tampoco el «más de 1.000%» de ofertas). Mitad juicio / mitad técnica es una estimación a ojo de Tim. Consejo: aclarar antes de resolver; STAR para behavioral.

<h2 id="caleb-curry">4. Caleb Curry — qué es un FDE</h2>

[YouTube](https://www.youtube.com/watch?v=YbeJxi0Ju1A). Subtítulos automáticos. El término existiría desde ~2011; lo tomaron en masa las empresas de IA. El FDE desarrolla y deploya **dentro** del código del cliente. Lo diferencia de DevRel, solutions architect (normalmente no implementa) y AI consultant. Es intermediario entre el cliente y el equipo de producto.

Preparación: fundamentos de código; IA aplicada (no deep learning); una web con chat y RAG; MCP; deployar software y que otros lo usen. No casarse con el título.

<h2 id="accenture">5. Accenture (Simon Allardice) — la verdad sobre los FDE</h2>

[YouTube](https://www.youtube.com/watch?v=EuomPSCJf5k). Subtítulos automáticos. Aclara la sigla: no todas las organizaciones hablan de lo mismo. «Forward deployed» es lenguaje militar; Palantir lo usó hace unos 15 años. El FDE se sienta con quien tiene el problema, construye y se queda hasta que funciona con datos reales: aconsejar no alcanza; hay que hacerse cargo del resultado. La IA no define el rol, pero hace que una persona pueda cubrir ese arco.

Tres preguntas para leer cualquier oferta: **¿Deployed to whom?** **¿Forward of what?** **¿Accountable de qué?**

<h2 id="eric-tech">6. Eric Tech — la oferta de Google</h2>

[YouTube](https://www.youtube.com/watch?v=D0eHUcbOpUk). Subtítulos automáticos. Relato personal: se presenta como senior con siete años en Amazon y Microsoft; dice que consiguió una oferta senior L5 de Google por USD 530 mil de compensación total en un rol de FDE y que la rechazó. **Todo eso es lo que cuenta él**, no está verificado acá. También hay sponsoreo de DataCamp.

Cuatro skill sets: software engineering, integración de IA, infraestructura, consulting. Cita un estudio del MIT de 2025 (~95% de empresas sin retorno real de IA): es su cita, no contrastada. Loop de Google que describe: LeetCode; debugging de código existente con IA; system design más behavioral STAR. No promete más detalle hasta una parte dos.

Por qué dijo que no (según él): era presencial; siente que el rol está sobrevendido; duda de que dure (compara con prompt engineering en 2023). A favor: experiencia real, aprender de gente senior, trabajo con gente y problemas de negocio.

## 7. Hilo común

Los cinco coinciden: el rol nació en Palantir, creció con la IA y existe por el hueco entre un demo y un sistema real. Es un ingeniero que habla con el cliente y se hace cargo del resultado. Los sueldos y porcentajes de los videos son de EE.UU. y de cada orador: marco, no promesa.

---

[← Portfolio](../portfolio/README.md) · [Siguiente → Silver.dev](../silver-dev/README.md)
