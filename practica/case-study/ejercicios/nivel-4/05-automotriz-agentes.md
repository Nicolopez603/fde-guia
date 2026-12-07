[fde](../../../../README.md) › [Práctica](../../../README.md) › [Case study](../../README.md) › [Nivel 4 — Nivel entrevista FDE real](../../README.md#nivel-4) › **05. Automotriz y agentes**

# Automotriz: agentes de IA en varias áreas, requisitos indefinidos

Un caso de 45 minutos a partir de un relato de segunda mano sobre Google: una automotriz quiere usar agentes de IA en varias áreas, y los requisitos están sin definir a propósito.

## La situación

*Inventado para practicar.* Una automotriz (genérica) dice «queremos agentes de IA en toda la compañía»: postventa, fábrica, ventas y finanzas. No hay una sola persona a cargo ni una forma de medir el éxito. El ejercicio consiste justamente en no aceptar el «toda la compañía» y en averiguar, preguntando, por dónde conviene empezar.

### Cómo lo ve el cliente

```mermaid
flowchart LR
  Dir["Dirección de la automotriz"] -->|"queremos agentes en varias áreas"| Vos["Vos, en un caso vago"]
  Area1["Área 1\n(requisitos no definidos)"] -.-> Vos
  Area2["Área 2"] -.-> Vos
  Vos -->|"preguntas, un piloto, un no-goal"| Dir

```

## Qué tenés que hacer

Tratá el caso como una tarea de entender el problema y partirlo en piezas, no como el diseño de diez agentes. Aclará qué áreas hay, dónde está el valor, cuál sería una prueba acotada y qué queda afuera. Que los requisitos estén indefinidos es parte de lo que cuenta el relato: tenés que preguntar.

**Tiempo:** 45 minutos. Los primeros 10, solo para preguntar.

## Qué tiene que incluir

Una prueba concreta, una vez que acotaste el problema. Un ejemplo (*inventado*), si el entrevistador no te lleva para otro lado: una sola área, como postventa (pedir un turno en el taller o consultar cómo va un reclamo), con una persona que revisa lo que hace el agente y sin escribir en los sistemas centrales el primer día.

**Límites** (*inventados*): cada área tiene sus propios sistemas viejos y no hay un lugar central con todos los datos. La velocidad de respuesta no es lo importante al principio. Hay datos de clientes y de la fábrica que no se deben mezclar. La prueba dura unas semanas; no es un lanzamiento en todo el país.

## Qué suelen evaluar

El relato dice que los requisitos vienen indefinidos a propósito: lo que se evalúa es cómo averiguás el problema, no cuántos agentes se te ocurren. En otra empresa (Anthropic), un candidato recibió como devolución «wanted more discovery depth» (querían que indagara más) en un caso parecido. Ver la [guía de la ronda](../../README.md).

## Para practicar más

### Preguntas que conviene hacer

- **¿Quién paga esto y qué problema le duele esta semana?** Esa persona es la que va a decidir si la prueba funcionó.
- **¿Hay un área con más datos y un responsable claro?** Es el mejor lugar para empezar.
- **¿Qué está prohibido?** Por ejemplo, datos de los autos, precios o datos de empleados. Define qué no podés tocar.
- **¿Cómo sabrían que la prueba funcionó?** Sin esto, cualquier resultado se puede discutir.
- **¿Ya probaron algún chatbot y qué pasó?** Si falló antes, conviene saber por qué.

### Qué te pueden cambiar o repreguntar

- El director quiere «las cuatro áreas a la vez». ¿Cómo le decís que no, con un plan concreto?
- Un cambio (*inventado*): sistemas no da acceso a los datos de la fábrica. ¿Qué prueba sigue siendo posible?

## Para profundizar

Videos que ayudan con esta consigna:

1. **[How We Build Effective Agents: Barry Zhang, Anthropic](https://www.youtube.com/watch?v=D7_ipDqhtwk&t=151s)** (EN, ~15 min). AI Engineer. Empieza en 02:31 (`t=151s`), capítulo «When to build an agent». Requisitos indefinidos: cuándo un agente tiene sentido en un área del negocio y cuándo no.
2. **[FDE Mock Interview: How Would You Tackle SF Homelessness?](https://www.youtube.com/watch?v=fOLS2Hoougo&t=122s)** (EN, ~32 min). Aced (formerly Exponent). Empieza en 02:02 (`t=122s`), capítulo «Clarifying the problem scope». Cómo explorar un caso amplio sin diseñarlo todo el día uno.
3. **[I Landed a $530K Forward Deployed Engineer Job Offer at Google](https://www.youtube.com/watch?v=D0eHUcbOpUk&t=529s)** (EN, ~13 min). Eric Tech. Empieza en 08:49 (`t=529s`), capítulo «Google's FDE Interview Rounds». Contexto de una ronda FDE en Google (el capítulo es general; no confirmé el minuto de la automotriz).

<details>
<summary>Pistas (no es la solución)</summary>

- Elegí un área con una tarea que se pueda medir y dejá las demás en una lista de pendientes a la vista.
- Para cada sistema, anotá si el agente solo puede leer, si puede proponer borradores o si puede escribir. Así no prometés de más.
- Cerrá con una prueba, una forma de medirla y una fecha.

</details>

<details>
<summary>Un esquema posible (solo la estructura)</summary>

1. Preguntas: qué duele, quién es el responsable, qué está prohibido.
2. Elegir un área y cómo medir el éxito.
3. Una primera versión de 1 o 2 semanas, que solo lee.
4. Riesgos y cómo comprobar que responde bien.
5. Qué no se hace ahora.

</details>

<details>
<summary>De dónde sale esta consigna</summary>

**Etiqueta:** Consigna reconstruida / ejemplo parecido inventado.

**Fuente:** Google, segunda mano, 07/2026. Reddit r/Karavine (automotriz y Trie): [reddit.com/r/Karavine/comments/1vznnrr/…](https://www.reddit.com/r/Karavine/comments/1vznnrr/google_forward_deployed_engineer_fde_interview/). [banco](../../../../entrevistas/preguntas-reales.md).

**Lo que reporta la fuente:** Una automotriz quiere desplegar agentes de IA en varias áreas del negocio, con requisitos sin definir a propósito. No lista las áreas ni el enunciado oficial. Es relato de segunda mano.

</details>

---

[← Anterior: Red de clínicas](08-red-de-clinicas.md) · [Siguiente → Case study](../../README.md)
