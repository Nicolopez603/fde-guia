[fde](../../../../README.md) › [Práctica](../../../README.md) › [System design](../../README.md) › [Nivel 4 — Nivel entrevista FDE real](../../README.md#nivel-4) › **01. Sistemas agénticos**

# Diseño de sistemas agénticos: escala, guardrails, monitoreo y loops

Práctica de system design (unos 45–60 min) a partir de un relato de Google FDE: orquestación de agentes, guardrails, monitoreo y qué hacer si el agente entra en loop o actúa sin avanzar.

**Nivel 4 — Nivel entrevista FDE real** · [Ruta de la ronda](../../README.md#nivel-4)

> [!NOTE]
> **Nivel 4 — Nivel entrevista FDE real.** Lo que entrena este nivel y el criterio para subir están en el [README de la ronda](../../README.md#niveles).

## En esta página

- [1. Fuente y etiqueta](#1-fuente-y-etiqueta)
- [2. Contexto del cliente](#2-contexto-del-cliente)
- [Para entender la consigna](#para-entender-la-consigna)
- [3. El pedido](#3-el-pedido)
- [4. Requisitos](#4-requisitos)
- [5. Restricciones](#5-restricciones)
- [6. Preguntas que deberías hacer](#6-preguntas-que-deberías-hacer)
- [7. Qué suele evaluar el entrevistador](#7-qué-suele-evaluar-el-entrevistador)
- [8. Giros y repreguntas](#8-giros-y-repreguntas)
- [9. Tiempo](#9-tiempo)
- [Pistas](#pistas-no-es-la-solución)
- [Esquema de respuesta posible](#esquema-de-respuesta-posible-solo-outline)

## 1. Fuente y etiqueta

**Etiqueta:** Consigna reconstruida / ejemplo parecido inventado.

**Fuente:** Google, Blind (respuesta anónima), pregunta 02/06/2026, respuesta 28/06/2026; el banco lo data en 07/2026. También el loop de este repo (relatos 2026): diseño de sistemas agénticos, alrededor de 1 h.

- Blind, GenAI FDE L5, «coding is standard, and rrk is system design but focus heavily on applied agentic system»: [teamblind.com/post/…](https://www.teamblind.com/post/google-cloud-genai-forward-deployed-engineer-l5-what-do-they-actually-ask-tq1ilmve)
- Relato de segunda mano (Chill Interview), 07/2026, Blind: [teamblind.com/post/…](https://www.teamblind.com/post/google-forward-deployed-engineer-interview-experience-tvnq1sl4)
- Resumen en [`loops-por-empresa.md`](../../../../entrevistas/loops-por-empresa.md) y en el [banco](../../../../entrevistas/preguntas-reales.md)

**Lo que reporta la fuente (resumen, no texto oficial):** diseño de sistemas agénticos: escalar, guardrails, monitoreo y qué hacer si el agente queda en loop o actúa sin avanzar. Orquestación, humano en el circuito. Según Blind (06/2026), la ronda RRK es system design con mucho foco en agentes aplicados. En otro relato podías elegir un enfoque de workflow o uno enterprise.

> [!IMPORTANT]
> El [banco de preguntas](../../../../entrevistas/preguntas-reales.md) aclara que las fuentes reportan **el tema o un resumen**, no el texto oficial de la entrevista. Abajo se cita exactamente lo que sí está en la fuente. **El resto de esta página es una consigna reconstruida / un ejemplo parecido inventado** para que puedas practicar. No afirmamos que la empresa haya pedido estos detalles.

## 2. Contexto del cliente

*Inventado para practicar; no forma parte del relato.*

Una empresa de logística (no es un cliente real de Google ni un aviso de un loop) quiere un agente que, frente a un pedido de un operador de depósito, consulte stock, arme un plan de picking y, si hace falta, dispare una reposición. Hoy lo hacen a mano en tres herramientas (WMS, un Excel de excepciones y un chat interno). El comprador no es técnico: le importa que no se «inventen» movimientos de stock.

## Para entender la consigna

> [!NOTE]
> Los videos son de un **problema parecido**, no el enunciado oficial de una empresa ni de este loop. Si hay diagrama, muestra el escenario como lo ve el cliente (o un ejemplo de entrada/salida), **no la solución**.

### Escenario, como lo ve el cliente

```mermaid
flowchart LR
  Op["Operador de depósito"] -->|"pedido"| Ag["Sistema de agentes\n(a diseñar)"]
  WMS["WMS"] --> Ag
  Excel["Excel de excepciones"] --> Ag
  Chat["Chat interno"] --> Ag
  Ag -->|"plan de picking / reposición"| Op
  Ag -.->|"si se traba o se va de loop"| Humano["Humano en el circuito"]

```

### Videos

1. **[Building more effective AI agents](https://www.youtube.com/watch?v=uhJJgc-0iTQ&t=855s)** (EN, ~19 min). Anthropic. Empieza en 14:15 (`t=855s`), capítulo «Common agent failure modes», verificado en los capítulos del video el 27/11/2026. Fallos típicos de agentes (loops, tools, contexto), cercano a guardrails y monitoreo.
2. **[How We Build Effective Agents: Barry Zhang, Anthropic](https://www.youtube.com/watch?v=D7_ipDqhtwk&t=151s)** (EN, ~15 min). AI Engineer. Empieza en 02:31 (`t=151s`), capítulo «When to build an agent», verificado en los capítulos del video el 27/11/2026. Cuándo un agente aporta y cuándo no, útil para no over-engineer el diseño.
3. **[I Landed a $530K Forward Deployed Engineer Job Offer at Google](https://www.youtube.com/watch?v=D0eHUcbOpUk&t=529s)** (EN, ~13 min). Eric Tech. Empieza en 08:49 (`t=529s`), capítulo «Google's FDE Interview Rounds», verificado en los capítulos del video el 27/11/2026. Relato de las rondas de Google FDE. El capítulo habla de las rondas en general; no pude confirmar en los capítulos el minuto exacto del diseño agéntico.

## 3. El pedido

Diseñá el sistema agéntico de punta a punta. El entrevistador espera que cubras, como mínimo, lo que sí aparece en la fuente: **cómo escala**, **qué guardrails ponés**, **cómo lo monitoreás** y **qué hacés si el agente entra en loop o actúa sin avanzar**. También, según el loop de este repo: orquestación y humano en el circuito.

Empezá por aclarar el job-to-be-done y un MVP. No hace falta nombrar un producto de Google.

## 4. Requisitos

*Los de abajo son del ejemplo inventado, salvo los temas que la fuente ya nombra (escala, guardrails, monitoreo, loops).*

Funcionales:

- El operador hace una pregunta o pide un plan («¿puedo armar el pedido 1842 esta tarde?»).
- El agente consulta herramientas (stock, excepciones, reglas de depósito) y propone un plan.
- Si va a mover o reservar stock, hay un modo lectura, un modo borrador y un modo escritura con aprobación.
- Tiene que poder explicarse: qué datos usó y por qué recomienda eso.

No funcionales:

- Escalar a varios depósitos y a picos de fin de mes, sin que un loop de un agente tire abajo el resto.
- Guardrails: no inventar existencias; no escribir en el WMS el día uno.
- Monitoreo: detectar loops, tools que fallan, latencia y costo por conversación.
- Humano en el circuito cuando la confianza es baja o el impacto es irreversible.

## 5. Restricciones

*Inventadas para el ejercicio.*

- Datos: el WMS tiene API de lectura; la escritura es un batch de noche. El Excel de excepciones está desfasado hasta 12 h.
- Latencia: una respuesta útil en menos de 15 s para consultas; el plan de picking puede tardar un poco más si avisa.
- Compliance: no salir de los datos del depósito; no loguear datos personales de clientes finales en traces sin redactor.
- Presupuesto: un piloto en un depósito, no una plataforma global el primer mes. El costo de tokens no puede irse de control si un agente entra en loop.

## 6. Preguntas que deberías hacer

- ¿Quién es el usuario y cómo miden hoy el éxito (tiempo de picking, errores de stock, tickets)?
- ¿El agente solo recomienda, o también reserva / mueve stock?
- ¿Qué tools existen de verdad y cuáles habría que simular en el piloto?
- ¿Qué está prohibido (escribir en el WMS, hablar con proveedores, cambiar precios)?
- ¿Qué pasa hoy cuando hay un loop humano (el operador insiste, el dato no cierra)?
- ¿Cuántos depósitos y de qué tamaño es el piloto vs. el diseño a 12 meses?

## 7. Qué suele evaluar el entrevistador

En los relatos FDE de system design de agentes (y en la [plantilla de esta ronda](../../README.md)) pesa: aclarar antes de dibujar; orquestación vs. un solo agente; guardrails y permisos; qué pasa cuando el modelo falla; observabilidad (traces, loops, costo); un rollout chico. Silver, en [System design meta](https://docs.silver.dev/interview-ready/system-design-interviews/system-design-meta), marca comunicación, sistemas complejos y bases teóricas. No hay una rúbrica oficial de Google en este repo.

## 8. Giros y repreguntas

*Los dos primeros temas sí están en la fuente. Los números y el escenario concreto son del ejemplo inventado.*

- El agente entró en un loop: llama 40 veces a la misma tool y no avanza. ¿Qué cortás, cómo lo ves y cómo volvés a un estado seguro?
- De un día para el otro el tráfico se multiplica por 10 (un depósito grande entra al piloto). ¿Qué se cae primero?
- Giro de práctica (*inventado*): IT no da escritura en el WMS. ¿Cómo cambia el MVP?
- Giro de práctica (*inventado*): un plan del agente reservó stock que no existía. ¿Cómo lo detectás y cómo lo evitás la próxima?

## 9. Tiempo

45–60 min (el loop habla de alrededor de 1 h). Los primeros 8–10 min, solo para preguntar y fijar alcance.

<details>
<summary>Pistas (no es la solución)</summary>

- Separá percepción (entender el pedido), planificación, tools y ejecución. El loop suele nacer cuando reintentás una tool sin tope ni criterio de «no progreso».
- Guardrails de tres capas sirve para hablar: lo que el modelo no debería poder invocar (permisos), lo que se valida después de la tool (el stock no puede ser negativo) y lo que pide un humano (escritura).
- Monitoreo: un trace por conversación (spans de cada tool), un contador de reintentos y una alerta de «mismo tool + mismo argumento N veces».
- Escala: no hace falta un diseño de Twitter. Hablá de colas por depósito, isolation si un agente se descontrola, y de costo (tokens / tool calls) como un no funcional más.
- El día uno: solo lectura + borrador. La escritura, si entra, es opt-in y con tope.

</details>

<details>
<summary>Esquema de respuesta posible (solo outline)</summary>

1. Aclarar usuario, métrica y si hay escritura.
2. MVP: un depósito, solo lectura y un plan en un doc o ticket; sin escribir en el WMS.
3. Componentes: gateway, orquestador, registry de tools, store de memoria corta, traces, cola de aprobación.
4. Permisos: read / draft / write; ACL por depósito; humano si el impacto pasa un umbral.
5. Loops: máximo de pasos, detector de no progreso, kill switch, fallback a un humano.
6. Evals: casos de «stock insuficiente», «dato vencido», «pedido ambiguo»; regresiones cuando cambia un prompt.
7. Rollout: un depósito, métrica de precisión del plan vs. lo que hizo el operador, después herramientas de escritura.

</details>

---

[← Anterior: Conciliación en finanzas](10-conciliacion-finanzas.md) · [Siguiente → System design](../../README.md)
