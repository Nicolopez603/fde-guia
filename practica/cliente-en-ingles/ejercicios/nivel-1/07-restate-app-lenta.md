[fde](../../../../README.md) › [Práctica](../../../README.md) › [Cliente en inglés](../../README.md) › [Nivel 1 — Básico](../../README.md#nivel-1) › **07. Restate: la app está lenta**

# Calentamiento: «the app is slow» — listen, restate, próximo paso (5–8 min)

Una práctica corta e inventada de actuar una conversación con un cliente (*role-play*) para entrenar la plantilla en inglés, a partir de una queja vaga de una sola frase. No sale de una entrevista real de FDE.

## La situación

*Inventado.* Una persona del lado del cliente con peso en el proyecto (un *stakeholder*) te dice, en inglés: «The app is slow, can you fix it?» (la aplicación anda lenta, ¿la podés arreglar?). Está un poco impaciente. Tenés de 5 a 8 minutos. Grabate.

### Cómo lo ve el cliente

```mermaid
sequenceDiagram
  participant C as Stakeholder
  participant V as Vos
  C->>V: The app is slow, can you fix it?
  V->>C: Preguntas (qué, para quién, desde cuándo, métrica)
  C->>V: Más contexto
  V->>C: Restate + próximo paso fechado

```

## Qué tenés que hacer

No ofrezcas una solución en el primer minuto. Preguntá qué quiere decir «lenta», para quién, desde cuándo y cómo lo miden. Después repetí con tus palabras lo que entendiste (en inglés, *restate*) y proponé un siguiente paso concreto, por ejemplo: «el viernes te traigo un análisis de las 3 pantallas más lentas». Todo en inglés.

**Tiempo:** 5 a 8 minutos. Después, hacé una segunda toma solo en inglés.

## Qué tiene que incluir

- Un resumen de lo que entendiste, de 2 a 4 frases.
- Un número que le pediste al cliente: por ejemplo, cuánto tarda la pantalla en el peor 5% de los casos (el *p95*), en qué pantalla o para qué usuario.
- Un siguiente paso con responsable y fecha.
- Nada de proponer rehacer toda la infraestructura.

**Límites:** 5 a 8 minutos, en inglés. No inventes números de un cliente real.

> [!WARNING]
> **Spoiler.** Si ya intentaste esta consigna, hay un [diálogo modelo](../../ejemplos/01-dialogo-app-lenta.md). Grabá una toma tuya antes.

## Qué suelen evaluar

Si reformulás lo que te dijeron y cerrás con un siguiente paso, no si adivinás qué índice de la base de datos falta.

## Para practicar más

### Preguntas que conviene hacer

Las preguntas van en inglés, porque la conversación es en inglés.

- **«What does slow mean, and on which screen?»** (¿Qué significa «lenta», y en qué pantalla?) «Lenta» puede ser una pantalla que tarda 3 segundos o una que no carga nunca; sin precisarlo, no sabés qué arreglar.
- **«When did it start?»** (¿Desde cuándo pasa?) Si empezó hace poco, probablemente lo causó un cambio reciente, y eso acota muchísimo la búsqueda.
- **«How are you measuring it today?»** (¿Cómo lo están midiendo hoy?) Te da un número para comparar y saber después si mejoró.
- **«Who is affected?»** (¿A quién le pasa?) Si les pasa a todos es un problema del sistema; si les pasa a unos pocos, puede ser su red, su equipo o sus datos.

### Qué te pueden cambiar o repreguntar

Si terminás antes, agregá un caso difícil o una pregunta de seguimiento chica (por ejemplo, que el cliente no tenga ningún número). No hace falta que sea un giro de una entrevista real.

## Para profundizar

Videos que ayudan con esta consigna:

1. **[How to Explain Technical Concepts to Non-Technical Stakeholders](https://www.youtube.com/watch?v=6Fx2dDs4qdU&t=21s)** (EN, ~5 min). Clear English Communication. Empieza en 00:21 (`t=21s`), capítulo «The 3-Step Method Explained». Cómo traducir un dolor técnico a un stakeholder, en inglés, con un método de 3 pasos. El oEmbed de YouTube no devolvió 200; confirmé título, canal, duración y capítulos con los metadatos públicos del video el 27/11/2026.
2. **[FDE Mock Interview: How Would You Tackle SF Homelessness?](https://www.youtube.com/watch?v=fOLS2Hoougo&t=122s)** (EN, ~32 min). Aced (formerly Exponent). Empieza en 02:02 (`t=122s`), capítulo «Clarifying the problem scope». Preguntar antes de «arreglar» un problema vago.

<details>
<summary>Pistas (no es la solución)</summary>

- Un ejemplo de cierre: «If I understand correctly, checkout takes about 8 seconds for some users, and you noticed it last week. I’ll come back on Friday with a one-page profile of the three slowest screens.» (Si entiendo bien, el pago tarda unos 8 segundos para algunos usuarios y lo notaron la semana pasada. El viernes vuelvo con una página que analiza las tres pantallas más lentas.)
- Si te falta una palabra, decilo de otra manera en vez de quedarte callado.

</details>

<details>
<summary>Un esquema posible (solo la estructura)</summary>

1. Pedir permiso para hacer unas preguntas.
2. Las 4 preguntas.
3. Repetir con tus palabras lo que entendiste.
4. El siguiente paso.

</details>

<details>
<summary>De dónde sale esta consigna</summary>

**Etiqueta:** Consigna reconstruida / ejemplo parecido inventado (calentamiento, no sale de una entrevista real de FDE).

**Fuente:** Calentamiento inventado. La [plantilla](../../README.md): listen → restate → options → próximo paso. Primero en español si te trabás, después solo en inglés.

**Lo que reporta la fuente:** No aplica: no es un relato de entrevista. Es un calentamiento de esta ronda.

> [!NOTE]
> **Calentamiento inventado.** No es una consigna que alguien haya reportado en una entrevista real de FDE. Sirve para subir de a poco, no para afirmar que una empresa lo pregunta así.

</details>

---

[← Anterior: Cliente en inglés](../../README.md) · [Siguiente → Presentación corta: por qué FDE](../../../recruiter-screening/ejercicios/nivel-1/01-pitch-why-fde.md)
