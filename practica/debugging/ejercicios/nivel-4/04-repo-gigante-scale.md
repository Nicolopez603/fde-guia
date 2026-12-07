[fde](../../../../README.md) › [Práctica](../../../README.md) › [Debugging](../../README.md) › [Nivel 4 — Nivel entrevista FDE real](../../README.md#nivel-4) › **04. Repo grande**

# Debuggear un repo gigante (Scale)

Práctica a partir de un relato de Scale AI: en el onsite, debuggear un repo gigante. El enunciado exacto no está.

**Nivel 4 — Nivel entrevista FDE real** · [Ruta de la ronda](../../README.md#nivel-4)

## Contexto del cliente

*Inventado.* Elegí un repo open source o uno tuyo que no conozcas bien (sin secretos). El ejercicio es entrar en frío, ubicar un fallo (un issue abierto, un test rojo, o un bug que vos hayas plantado) y proponer un fix mínimo.

## Para entender la consigna

### Escenario, como lo ve el cliente

```mermaid
flowchart LR
  Repo["Repo grande\n(no lo podés leer entero)"] --> Sintoma["Test rojo / issue / stack"]
  Sintoma --> Vos["Vos, 45 min en frío"]
  Vos -->|"mapa mínimo + repro\n+ fix o plan"| Ent["Entrevistador"]

```

### Videos

1. **[AI Coding Mock Interview (with Senior FAANG Engineer)](https://www.youtube.com/watch?v=ZE_YEn-okfk&t=264s)** (EN, ~36 min). Aced (formerly Exponent). Empieza en 04:24 (`t=264s`), capítulo «Analyzing current flow». Cómo orientarse en un flujo que no escribiste vos.
2. **[Senior Engineer Breaks Down Systems Design Interview](https://www.youtube.com/watch?v=oHyaRvnX2G8&t=47s)** (EN, ~68 min). interviewing.io. Empieza en 00:47 (`t=47s`), capítulo «Interview starts». Una ronda larga frente a un sistema grande: cómo no perderse (es system design, no un repo, pero el modo de navegación sirve).

## El pedido

En 45 min, orientarte, reproducir, proponer (o hacer) un fix mínimo y explicar cómo lo encontraste. No hace falta entender todo el repo.

## Requisitos

Un mapa mental de por dónde entra el fallo; un repro; un cambio chico o un plan de cambio si el timer no da.

## Restricciones

45 min. No hace falta un monorepo de verdad: alcanza uno «más grande de lo que podés leer entero». Sin secretos.

## Preguntas que deberías hacer

- ¿Hay un issue o un test que falle, o tengo que encontrar el bug yo?
- ¿Puedo preguntar al entrevistador por la arquitectura?
- ¿El éxito es el fix o el diagnóstico?

## Qué suele evaluar el entrevistador

La fuente solo dice el formato. En FDE pesa no bloquearse en un repo ajeno y no proponer un rewrite. Ver [plantilla](../../README.md).

## Giros y repreguntas

- *Inventado:* el test de integración tarda 10 min; tenés que encontrar un repro más chico.
- El módulo está mal documentado.

## Tiempo

45 min.

<details>
<summary>Pistas (no es la solución)</summary>

- Empezá por el README, los tests que fallan y el stack trace, no por la carpeta más grande.
- Buscá el símbolo del error, no «leas todo».
- Proponé el fix mínimo y qué no tocaste.

</details>

<details>
<summary>Esquema de respuesta posible (solo outline)</summary>

1. README + repro + stack.
2. Mapa de 5 líneas (dónde vive el módulo).
3. Hipótesis y fix mínimo.
4. Qué testearías con más tiempo.

</details>

<details>
<summary>De dónde sale esta consigna</summary>

**Etiqueta:** Consigna reconstruida / ejemplo parecido inventado.

**Fuente:** Scale AI, relato propio, 08/2025 (publicado en un relato de Aced, 17/08/2026, entrevista 08/2025): [aced.io/guides/scale-ai-…](https://www.aced.io/guides/scale-ai-forward-deployed-engineer-interview/experiences). El banco: «Debuggear un repo gigante.» Scale, 08/2025. El loop: onsite de 5 partes, una es debuggear un repo gigante. [`loops-por-empresa.md`](../../../../entrevistas/loops-por-empresa.md).

**Lo que reporta la fuente:** Debuggear un repo gigante. No hay más detalle del bug ni del stack.

</details>

---

[← Anterior: PIN en un repo](../nivel-3/01-pin-repo-atlassian.md) · [Siguiente → Debugging](../../README.md)
