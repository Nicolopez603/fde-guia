[fde](../../../../README.md) › [Práctica](../../../README.md) › [System design](../../README.md) › [Nivel 4 — Nivel entrevista FDE real](../../README.md#nivel-4) › **01. Sistemas agénticos**

# Diseño de sistemas agénticos: escala, guardrails, monitoreo y loops

Práctica de diseño de sistemas (unos 45 a 60 minutos) basada en un relato de una entrevista de FDE en Google: cómo coordinar agentes, qué controles les ponés, cómo los vigilás y qué hacés si un agente se queda dando vueltas sin avanzar.

## La situación

*Inventado para practicar; no forma parte del relato.*

Una empresa de logística (no es un cliente real de Google ni sale de un aviso) quiere un agente que, cuando un operador de depósito le hace un pedido, consulte el stock, arme un plan para juntar los productos del pedido (*picking*) y, si hace falta, pida que se repongan productos. Hoy lo hacen a mano en tres herramientas: el sistema de gestión del depósito (*WMS*), un Excel de excepciones y un chat interno. Quien compra la solución no es técnico: le importa que el sistema no «invente» movimientos de stock.

### Cómo lo ve el cliente

```mermaid
flowchart LR
  Op["Operador de depósito"] -->|"pedido"| Ag["Sistema de agentes\n(a diseñar)"]
  WMS["WMS"] --> Ag
  Excel["Excel de excepciones"] --> Ag
  Chat["Chat interno"] --> Ag
  Ag -->|"plan de picking / reposición"| Op
  Ag -.->|"si se traba o se va de loop"| Humano["Humano en el circuito"]

```

## Qué tenés que hacer

Diseñá el sistema de agentes de punta a punta. El entrevistador espera que cubras, como mínimo, los cuatro temas que sí aparecen en el relato: **cómo escala**, **qué controles le ponés para que no haga cosas indebidas** (*guardrails*), **cómo lo vigilás** y **qué hacés si el agente se queda en un ciclo repitiendo pasos sin avanzar** (un *loop*). Según el proceso de Google que recopila este sitio, también: cómo se coordinan los pasos y en qué momento interviene una persona.

Empezá por aclarar qué problema le resuelve al operador y qué entra en la primera versión. No hace falta nombrar ningún producto de Google.

**Tiempo:** 45 a 60 minutos (el proceso habla de alrededor de una hora). Usá los primeros 8 a 10 minutos solo para preguntar y definir el alcance.

## Qué tiene que incluir

*Lo de abajo es del ejemplo inventado, salvo los temas que ya nombra el relato: escala, controles, vigilancia y ciclos.*

**Lo que el sistema hace (requisitos funcionales):**

- El operador hace una pregunta o pide un plan («¿puedo armar el pedido 1842 esta tarde?»).
- El agente consulta herramientas (stock, excepciones, reglas del depósito) y propone un plan.
- Si va a mover o reservar stock, hay tres modos: solo lectura, borrador, y escritura con aprobación.
- Tiene que poder explicar qué datos usó y por qué recomienda lo que recomienda.

**Cómo se tiene que comportar (requisitos no funcionales):**

- Escalar a varios depósitos y a los picos de fin de mes, sin que un agente trabado tire abajo al resto.
- Controles: no inventar existencias y no escribir en el sistema del depósito el primer día.
- Vigilancia: detectar ciclos, herramientas que fallan, tiempo de respuesta y costo por conversación.
- Una persona interviene cuando el sistema no está seguro o cuando la acción no se puede deshacer.

**Límites:**

*Inventados para el ejercicio.*

- Datos: el sistema del depósito permite consultar en cualquier momento, pero las modificaciones se cargan en un proceso de noche. El Excel de excepciones puede estar hasta 12 horas atrasado.
- Tiempo de respuesta: una respuesta útil en menos de 15 segundos para las consultas; el plan de picking puede tardar un poco más si avisa.
- Reglas: no usar datos fuera de los del depósito, y no guardar datos personales de los clientes finales en los registros sin ocultarlos antes.
- Alcance: una prueba piloto en un depósito, no una plataforma mundial el primer mes. El gasto en el modelo no puede descontrolarse si un agente entra en un ciclo.

## Qué suelen evaluar

En los relatos de FDE sobre diseño de sistemas con agentes (y en la [plantilla de esta ronda](../../README.md)) pesa: aclarar antes de dibujar; cuándo usar varios agentes coordinados y cuándo uno solo; controles y permisos; qué pasa cuando el modelo falla; poder ver qué está haciendo el sistema (registros de cada paso, ciclos, costo); y un lanzamiento chico. Las guías generales de diseño de sistemas también marcan la comunicación, el manejo de sistemas complejos y las bases teóricas. El material no incluye una rúbrica oficial de Google.

## Para practicar más

### Preguntas que conviene hacer

- **¿Quién es el usuario y cómo miden hoy si el trabajo sale bien: tiempo para armar pedidos, errores de stock, reclamos?** Te da la métrica para saber si el agente mejora algo.
- **¿El agente solo recomienda, o también puede reservar o mover stock?** Si modifica datos, los controles y las aprobaciones pasan a ser lo más importante del diseño.
- **¿Qué herramientas existen de verdad y cuáles habría que simular en la prueba piloto?** Diseñar contra una conexión que no existe es una forma típica de prometer de más.
- **¿Qué tiene prohibido hacer el agente: escribir en el sistema del depósito, hablar con proveedores, cambiar precios?** Esa lista define los permisos de cada herramienta.
- **¿Qué pasa hoy cuando una persona se traba con un pedido, porque el operador insiste o el dato no cierra?** Ese proceso manual te muestra cómo debería salir el agente de un ciclo.
- **¿Cuántos depósitos, y de qué tamaño, entran en la prueba piloto, y cuántos en un año?** Así sabés cuánto tenés que pensar la escala ahora y cuánto después.

### Qué te pueden cambiar o repreguntar

*Los dos primeros temas sí están en el relato. Los números y el escenario concreto son del ejemplo inventado.*

- El agente entró en un ciclo: llama 40 veces a la misma herramienta y no avanza. ¿Qué cortás, cómo te das cuenta y cómo volvés a un estado seguro?
- De un día para el otro el tráfico se multiplica por 10, porque un depósito grande entra a la prueba piloto. ¿Qué se cae primero?
- Giro de práctica (*inventado*): sistemas no te da permiso para escribir en el sistema del depósito. ¿Cómo cambia la primera versión?
- Giro de práctica (*inventado*): un plan del agente reservó stock que no existía. ¿Cómo lo detectás y cómo evitás que vuelva a pasar?

## Para profundizar

Videos que ayudan con esta consigna:

1. **[Building more effective AI agents](https://www.youtube.com/watch?v=uhJJgc-0iTQ&t=855s)** (EN, ~19 min). Anthropic. Empieza en 14:15 (`t=855s`), capítulo «Common agent failure modes». Fallos típicos de agentes (loops, tools, contexto), cercano a guardrails y monitoreo.
2. **[How We Build Effective Agents: Barry Zhang, Anthropic](https://www.youtube.com/watch?v=D7_ipDqhtwk&t=151s)** (EN, ~15 min). AI Engineer. Empieza en 02:31 (`t=151s`), capítulo «When to build an agent». Cuándo un agente aporta y cuándo no, útil para no over-engineer el diseño.
3. **[I Landed a $530K Forward Deployed Engineer Job Offer at Google](https://www.youtube.com/watch?v=D0eHUcbOpUk&t=529s)** (EN, ~13 min). Eric Tech. Empieza en 08:49 (`t=529s`), capítulo «Google's FDE Interview Rounds». Relato de las rondas de Google FDE. El capítulo habla de las rondas en general; no pude confirmar en los capítulos el minuto exacto del diseño agéntico.

<details>
<summary>Pistas (no es la solución)</summary>

- Separá cuatro etapas: entender el pedido, planificar, usar herramientas y ejecutar. Los ciclos suelen aparecer cuando el agente reintenta una herramienta sin un límite de intentos ni una regla que detecte que no está avanzando.
- Para hablar de controles sirven tres capas: lo que el modelo no puede llamar (permisos), lo que se revisa después de usar una herramienta (por ejemplo, el stock no puede quedar negativo) y lo que necesita la aprobación de una persona (cualquier escritura).
- Vigilancia: un registro de cada conversación con cada llamada a herramientas, un contador de reintentos y una alerta cuando se repite la misma herramienta con los mismos datos varias veces.
- Escala: no hace falta un diseño del tamaño de Twitter. Hablá de colas separadas por depósito, de aislar a un agente que se descontrola para que no afecte a los demás, y del costo (texto procesado y llamadas a herramientas) como un requisito más.
- El primer día: solo lectura y borradores. La escritura, si entra, se activa de forma explícita y con un tope.

</details>

<details>
<summary>Un esquema posible (solo la estructura)</summary>

1. Aclarar el usuario, la métrica y si hay escritura.
2. Primera versión: un depósito, solo lectura y un plan escrito en un documento o ticket; sin escribir en el sistema del depósito.
3. Piezas: la puerta de entrada de los pedidos, el coordinador de pasos, el catálogo de herramientas disponibles, una memoria de corto plazo, los registros de cada paso y una cola de aprobaciones.
4. Permisos: leer, preparar borradores y escribir; permisos separados por depósito; una persona aprueba cuando el impacto supera un límite.
5. Ciclos: un máximo de pasos, un detector de «no está avanzando», un botón para cortar todo y la derivación a una persona.
6. Evaluación: casos como «stock insuficiente», «dato vencido» y «pedido ambiguo»; pruebas que se repiten cada vez que cambia una instrucción.
7. Lanzamiento: un depósito, comparar el plan del agente con lo que hizo el operador, y recién después herramientas que escriben.

</details>

<details>
<summary>De dónde sale esta consigna</summary>

**Etiqueta:** Consigna reconstruida / ejemplo parecido inventado.

**Fuente:** Google, Blind (respuesta anónima), pregunta 02/06/2026, respuesta 28/06/2026; el banco lo data en 07/2026. También el loop de este repo (relatos 2026): diseño de sistemas agénticos, alrededor de 1 h.

- Blind, GenAI FDE L5, «coding is standard, and rrk is system design but focus heavily on applied agentic system»: [teamblind.com/post/…](https://www.teamblind.com/post/google-cloud-genai-forward-deployed-engineer-l5-what-do-they-actually-ask-tq1ilmve)
- Relato de segunda mano (Chill Interview), 07/2026, Blind: [teamblind.com/post/…](https://www.teamblind.com/post/google-forward-deployed-engineer-interview-experience-tvnq1sl4)
- Resumen en [`por-empresa.md`](../../../../entrevistas/por-empresa.md) y en el [banco](../../../../entrevistas/preguntas-reales.md)

**Lo que reporta la fuente (resumen, no texto oficial):** diseño de sistemas agénticos: escalar, guardrails, monitoreo y qué hacer si el agente queda en loop o actúa sin avanzar. Orquestación, humano en el circuito. Según Blind (06/2026), la ronda RRK es system design con mucho foco en agentes aplicados. En otro relato podías elegir un enfoque de workflow o uno enterprise.

</details>

---

[← Anterior: Conciliación en finanzas](10-conciliacion-finanzas.md) · [Siguiente → System design](../../README.md)
