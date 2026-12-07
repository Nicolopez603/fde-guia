[fde](../../../../README.md) › [Práctica](../../../README.md) › [Cliente en inglés](../../README.md) › [Nivel 3 — Avanzado](../../README.md#nivel-3) › **04. Evals a un no técnico**

# Explicale a un stakeholder no técnico qué es un eval y por qué no deployás escritura el día uno

Práctica en inglés para explicar a alguien no técnico qué hace falta para que un sistema de IA funcione bien en el cliente después de lanzarlo. Esta consigna exacta no aparece en el banco de preguntas, pero hay otras parecidas: explicarle algo técnico a alguien que no es técnico, o por qué buscar en documentos antes de responder (*RAG*) no garantiza acertar el 100% de las veces.

## La situación

*Inventado.* Un director de operaciones, que no es técnico, quiere que el agente «ya escriba en el sistema de verdad», es decir, que modifique datos en el sistema central de la empresa. Tenés de 10 a 15 minutos, en inglés, para explicarle qué es una evaluación (un *eval*) y por qué el primer día el agente solo lee o prepara borradores, sin modificar el sistema central.

### Cómo lo ve el cliente

```mermaid
sequenceDiagram
  participant D as Director de operaciones
  participant V as Vos
  D->>V: I want the agent writing to the core on day one
  V->>D: Qué es un eval, en una analogía
  V->>D: Por qué el día uno es lectura o borrador
  V->>D: Piloto y próximo paso

```

## Qué tenés que hacer

En inglés y sin términos técnicos innecesarios, explicá qué es una evaluación, qué mide, por qué una demostración no alcanza, y por qué para dejar que el agente modifique el sistema central hay que esperar a cumplir un criterio: que una persona revise, que la evaluación dé un puntaje acordado o que haya pasado una prueba piloto. Cerrá con un siguiente paso.

**Tiempo:** 10 a 15 minutos. Grabate.

## Qué tiene que incluir

- Una comparación corta con algo cotidiano.
- Un ejemplo de lo que podría salir mal si el agente modifica datos desde el primer día.
- Cómo sería una prueba piloto segura.
- Nada de prometer que acierta el 100% de las veces.

**Límites:** 10 a 15 minutos, en inglés. Sin datos de un empleador ni de un sistema real, y sin números inventados del tipo «la evaluación dio 99%».

## Qué suelen evaluar

Si traducís el riesgo a un plan que el director entienda, no si das una clase sobre evaluaciones. La [plantilla](../../README.md): reformular, opciones y siguiente paso.

## Para practicar más

### Preguntas que conviene hacer

Las preguntas van en inglés, porque la conversación es en inglés.

- **«What does "write to the core" mean for you today?»** (¿Qué significa para vos «escribir en el sistema central»?) Puede ser cambiar un dato menor o aprobar un pago; el riesgo es muy distinto.
- **«Who approves a change, and what is the cost of a bad write?»** (¿Quién aprueba un cambio hoy, y qué cuesta un dato mal cargado?) Te permite hablar del riesgo con sus propios números, en vez de con los tuyos.
- **«What would make you comfortable going from draft to write?»** (¿Qué necesitarías ver para pasar de borradores a dejarlo escribir?) Convierte el «no» en un camino acordado, con criterios que él mismo eligió.

### Qué te pueden cambiar o repreguntar

- «Our vendor said the model is accurate enough» (nuestro proveedor dice que el modelo es lo bastante preciso).
- «Just put a human at the end» (poné una persona que revise al final). ¿Alcanza con eso, y cómo dejás registro de lo que revisó?

## Para profundizar

Videos que ayudan con esta consigna:

1. **[How to Explain Technical Concepts to Non-Technical Stakeholders](https://www.youtube.com/watch?v=6Fx2dDs4qdU&t=21s)** (EN, ~5 min). Clear English Communication. Empieza en 00:21 (`t=21s`), capítulo «The 3-Step Method Explained». Explicar un concepto técnico a alguien no técnico, en inglés. El oEmbed de YouTube no devolvió 200; confirmé título, canal, duración y capítulos con los metadatos públicos del video el 27/11/2026.
2. **[AI Engineer System Design Interview: Design a RAG System](https://www.youtube.com/watch?v=Gvqu0YXxlto&t=588s)** (EN, ~11 min). DataInterview. Empieza en 09:48 (`t=588s`), capítulo «Follow-up 2: Evaluation». Qué es un eval, para después traducirlo sin jerga.

<details>
<summary>Pistas (no es la solución)</summary>

- Una evaluación es como un examen chico que se puede tomar una y otra vez, no «probamos un par de ejemplos».
- El primer día, el agente lee y sugiere. Escribe con aprobación cuando la evaluación y el registro de lo que hace lo respaldan.
- No digas «hallucination» sin explicarlo: «it can invent a number that looks real» (puede inventar un número que parece real).

</details>

<details>
<summary>Un esquema posible (solo la estructura)</summary>

1. Repetir con tus palabras el pedido de dejarlo escribir.
2. Qué es una evaluación, con una comparación.
3. El riesgo de escribir desde el primer día.
4. La prueba piloto (leer y preparar borradores, después escribir con aprobación) y el siguiente paso.

</details>

<details>
<summary>De dónde sale esta consigna</summary>

**Etiqueta:** Consigna reconstruida / ejemplo parecido inventado.

**Fuente:** Lista de esta ronda: [`../README.md`](../../README.md). Preguntas vecinas en el banco (Cliente simulado): «Contale a alguien no técnico un tema técnico que elijas» (Sierra, Aced, 2026); «Explicale a un VP no técnico por qué el RAG no puede garantizar 100% de precisión» (compilado Aced, no es de primera mano). Aced no es prueba de que una empresa lo pregunte así.

**Lo que reporta la fuente:** Este enunciado (eval + no escribir en el core el día uno) es práctica de esta ronda. Las vecinas de Aced están marcadas como compilado / no primera mano cuando corresponde.

</details>

---

[← Anterior: Typical day](../../../behavioral-star/ejercicios/nivel-2/08-typical-day-salesforce.md) · [Siguiente → Banco VIP](01-banco-vip.md)
