[fde](../../../../README.md) › [Práctica](../../../README.md) › [Take-home](../../README.md) › [Nivel 2 — Intermedio](../../README.md#nivel-2) › **05. Calidad de código**

# Take-home corto: calidad de código + demo (formato Cognition)

Práctica basada en un relato de Cognition (septiembre de 2026): un trabajo para hacer en casa con la API de Devin (su agente que programa) y un video de demostración de 5 minutos, con muy poco tiempo para entregarlo. Las tareas exactas no están disponibles.

## La situación

*Inventado para practicar, sin exigir la API de Devin* (puede que no la tengas disponible o que no quieras usarla). Es una entrega corta en la que importa la calidad: una función chica, pruebas, un README y un video o un ejemplo resuelto de 5 minutos. Si practicás con la API de otro agente que programa, dejalo escrito: no es «lo que pidió Cognition».

### Cómo lo ve el cliente

```mermaid
flowchart LR
  Brief["Take-home corto\n+ poco plazo"] --> Vos["Vos"]
  Vos --> Repo["Repo que corre\n+ tests + README"]
  Vos --> Demo["Demo / video de 5 min"]
  Repo --> Review["Quien lo evalúa"]
  Demo --> Review

```

## Qué tenés que hacer

Con poco tiempo, entregá algo que funcione, que se vea prolijo y que puedas explicar en 5 minutos. Priorizá la calidad (claridad, pruebas, casos límite) por encima de la cantidad de cosas que hace. Grabá o ensayá la demostración.

**Tiempo:** unas 4 horas, más una demostración de 5 minutos.

## Qué tiene que incluir

- El caso normal funcionando.
- Al menos un caso límite con su prueba.
- Un README de una página.
- Un guion para la demostración de 5 minutos.
- Ninguna clave en el repositorio.

**Límites:** ponete un tope de 4 horas. El README de la ronda dice «unas 4 horas, con foco en la calidad del código»; el relato habla de «muy poco plazo» sin decir cuántas horas. Para este simulacro no necesitás la API de Devin.

## Qué suelen evaluar

El relato destaca la demostración corta y el poco tiempo. Siguen valiendo los criterios de [esta ronda](../../README.md): que funcione, que se entienda y que no se entregue roto. No hay una rúbrica de Cognition.

## Para practicar más

### Preguntas que conviene hacer

- **¿El video es obligatorio?** Si lo es, reservá tiempo para grabarlo; un buen trabajo con un video apurado deja una mala impresión.
- **¿Hay criterios de calidad escritos?** Si los hay, son tu lista de control antes de entregar.
- **¿Puedo hacer menos cosas de las que pide la consigna?** Casi siempre conviene entregar menos funciones bien hechas, pero es mejor confirmarlo.

### Qué te pueden cambiar o repreguntar

- Te queda una hora: ¿qué entregás?
- En la demostración te preguntan por un error que no mostraste.

## Para profundizar

Videos que ayudan con esta consigna:

1. **[How to Prepare for a Product/Technical Take Home Interview](https://www.youtube.com/watch?v=YrrW-pVMDEU&t=185s)** (EN, ~4 min). Aced (formerly Exponent). Empieza en 03:05 (`t=185s`), capítulo «Expect to answer follow-up questions». Take-home corto + defensa / demo: este capítulo insiste en las preguntas de follow-up.
2. **[How to Prepare for a Product/Technical Take Home Interview](https://www.youtube.com/watch?v=YrrW-pVMDEU&t=60s)** (EN, ~4 min). Aced (formerly Exponent). Empieza en 01:00 (`t=60s`), capítulo «Understand your assignment». Recortar alcance y entregar algo que se pueda explicar.

<details>
<summary>Pistas (no es la solución)</summary>

- Recortá el alcance desde el primer día.
- La demostración: el problema, lo que funciona, un caso límite y lo que falta.
- Mostrar en el video una prueba que falla y después pasa queda muy bien.

</details>

<details>
<summary>Un esquema posible (solo la estructura)</summary>

1. El alcance mínimo.
2. Programar y probar.
3. El guion de 5 minutos.
4. Tu propia revisión: qué no llegaste a hacer.

</details>

<details>
<summary>De dónde sale esta consigna</summary>

**Etiqueta:** Consigna reconstruida / ejemplo parecido inventado.

**Fuente:** Cognition, relato propio, 09/2026, toptechtransition: [experiences.toptechtransition.com/e/cognition-ai-…](https://experiences.toptechtransition.com/e/cognition-ai-forward-deployed-engineer-interview-cece5b). El loop: «un take-home con la API de Devin más un video demo de 5 minutos, con muy poco plazo.» [`por-empresa.md`](../../../../entrevistas/por-empresa.md).

**Lo que reporta la fuente:** Take-home con la API de Devin y un video demo de 5 minutos, con muy poco plazo. No están las consignas de las tareas ni el plazo exacto en horas.

</details>

---

[← Anterior: Cliente de API](04-api-client-anthropic.md) · [Siguiente → Features en un repo](../nivel-3/02-features-repo-sierra.md)
