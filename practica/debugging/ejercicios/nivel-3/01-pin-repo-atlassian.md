[fde](../../../../README.md) › [Práctica](../../../README.md) › [Debugging](../../README.md) › [Nivel 3 — Avanzado](../../README.md#nivel-3) › **01. PIN en un repo**

# Repo existente: cambio de PIN, últimos 3 y tests

Práctica de debugging / extensión en un repo ajeno, a partir de un relato de Atlassian FDE (11/2026).

**Nivel 3 — Avanzado** · [Ruta de la ronda](../../README.md#nivel-3)

> [!NOTE]
> **Nivel 3 — Avanzado.** Lo que entrena este nivel y el criterio para subir están en el [README de la ronda](../../README.md#niveles).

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

**Fuente:** Atlassian, relato propio, 18/11/2026, LeetCode Discuss: [leetcode.com/discuss/post/8617166/…](https://leetcode.com/discuss/post/8617166/atlassian-fde-forward-deployed-engineer-a5xa6/). El loop: coding con IA en un repo existente (HackerRank): validar el cambio de PIN, impedir que se reusen los últimos 3 y agregar tests unitarios desde cero. [banco](../../../../entrevistas/preguntas-reales.md); [`loops-por-empresa.md`](../../../../entrevistas/loops-por-empresa.md).

**Lo que reporta la fuente:** Validar el cambio de PIN de seguridad, después impedir que se reusen los últimos 3 PIN y agregar tests unitarios desde cero, en un repo existente, con asistente de IA. No está el repo ni los tests oficiales.

> [!IMPORTANT]
> El [banco de preguntas](../../../../entrevistas/preguntas-reales.md) aclara que las fuentes reportan **el tema o un resumen**, no el texto oficial de la entrevista, salvo cuando abajo se cita entre comillas lo que sí aparece. **El resto de esta página es una consigna reconstruida / un ejemplo parecido inventado** para practicar. No afirmamos que la empresa haya pedido estos detalles.

## 2. Contexto del cliente

*Inventado.* Te pasan un repo chico (podés armar uno de práctica) con un flujo de «cambiar PIN» de 4 dígitos. Algunos tests ya existen y fallan, o faltan. Podés usar IA si en tu simulacro lo habilitás, como en el relato.

## Para entender la consigna

> [!NOTE]
> Los videos son de un **problema parecido**, no el enunciado oficial de una empresa ni de este loop. Si hay diagrama, muestra el escenario como lo ve el cliente (o un ejemplo de entrada/salida), **no la solución**.

### Escenario, como lo ve el cliente

```mermaid
flowchart LR
  User["Usuario"] -->|"cambiar PIN"| Repo["Repo existente"]
  Repo --> Hist["Historial de PIN\n(últimos 3 no se reusan)"]
  Tests["Tests: algunos fallan\no faltan"] --> Dev["Vos + IA si aplica"]
  Dev --> Repo

```

### Videos

1. **[AI Coding Mock Interview (with Senior FAANG Engineer)](https://www.youtube.com/watch?v=ZE_YEn-okfk&t=264s)** (EN, ~36 min). Aced (formerly Exponent). Empieza en 04:24 (`t=264s`), capítulo «Analyzing current flow», verificado en los capítulos del video el 27/11/2026. Extender un flujo existente y no reescribir el repo.
2. **[AI Coding Mock Interview (with Senior FAANG Engineer)](https://www.youtube.com/watch?v=ZE_YEn-okfk&t=1261s)** (EN, ~36 min). Aced (formerly Exponent). Empieza en 21:01 (`t=1261s`), capítulo «Error handling», verificado en los capítulos del video el 27/11/2026. Tests y bordes cuando agregás una regla (acá, los últimos 3 PIN).

## 3. El pedido

Hacé pasar el cambio de PIN, implementá que no se puedan reusar los últimos 3, y agregá tests unitarios desde cero para eso. No rompas el resto. Explicá la causa de lo que estaba roto.

## 4. Requisitos

Funcionales: el PIN nuevo es válido (4 dígitos, o la regla que fijes); distinto de los últimos 3; se persiste. Tests que fallen sin el fix y pasen con él.

No funcionales: cambio mínimo; no refactors de más si hay timer.

## 5. Restricciones

*Inventadas, más «repo existente + IA» de la fuente.* Tiempo de ronda tipo live: 45–60 min. No subas secretos. El historial de PINs puede estar incompleto: aclará el comportamiento.

## 6. Preguntas que deberías hacer

- ¿El PIN es numérico de 4? ¿Hay hashing?
- ¿«Últimos 3» es por usuario?
- ¿Puedo usar IA? ¿Me van a preguntar igual por el fix?
- ¿Hay tests que no debo tocar?

## 7. Qué suele evaluar el entrevistador

En el relato es extensión + tests en código ajeno, con IA. La [plantilla de debugging](../../README.md): reproducir, aislar, arreglar, testear, explicar.

## 8. Giros y repreguntas

- Un test de un caso borde (PIN igual al anteúltimo) sigue rojo.
- *Inventado:* el historial tiene PINs repetidos o nulos.

## 9. Tiempo

45–60 min.

<details>
<summary>Pistas (no es la solución)</summary>

- Reproducí primero: corrê los tests, leé el fallo.
- Guardá los últimos 3 en una estructura explícita; el caso «primer PIN de la cuenta» hay que definir.
- No reescribas el repo.

</details>

<details>
<summary>Esquema de respuesta posible (solo outline)</summary>

1. Correr tests y reproducir.
2. Fix del cambio de PIN.
3. Regla de los últimos 3 + tests nuevos.
4. Regresión.
5. Explicar causa raíz en una frase.

</details>

---

[← Anterior: Ingress](06-ingress-kubernetes.md) · [Siguiente → Repo grande](../nivel-4/04-repo-gigante-scale.md)
