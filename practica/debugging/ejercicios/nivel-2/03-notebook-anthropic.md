[fde](../../../../README.md) › [Práctica](../../../README.md) › [Debugging](../../README.md) › [Nivel 2 — Intermedio](../../README.md#nivel-2) › **03. Notebook Python**

# Bug fixing en un notebook de Python, a libro abierto

Práctica de 30–45 min a partir de un relato de Anthropic FDE en Glassdoor (18/03/2026): bug fixing en Python en un notebook, a libro abierto.

**Nivel 2 — Intermedio** · [Ruta de la ronda](../../README.md#nivel-2)

> [!NOTE]
> **Nivel 2 — Intermedio.** Lo que entrena este nivel y el criterio para subir están en el [README de la ronda](../../README.md#niveles).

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

**Fuente:** Anthropic, Glassdoor, relato propio (original leído), 18/03/2026: [glassdoor.com/Interview/Anthropic-Forward-Deployed-Engineer-…](https://www.glassdoor.com/Interview/Anthropic-Forward-Deployed-Engineer-Interview-Questions-EI_IE8109027.0,9_KO10,35.htm). El loop: una de las 6 etapas fue «bug fixing en Python en un notebook a libro abierto». [`loops-por-empresa.md`](../../../../entrevistas/loops-por-empresa.md).

**Lo que reporta la fuente:** Bug fixing en Python en un notebook a libro abierto. No está el notebook ni el tipo de bug.

> [!IMPORTANT]
> El [banco de preguntas](../../../../entrevistas/preguntas-reales.md) aclara que las fuentes reportan **el tema o un resumen**, no el texto oficial de la entrevista, salvo cuando abajo se cita entre comillas lo que sí aparece. **El resto de esta página es una consigna reconstruida / un ejemplo parecido inventado** para practicar. No afirmamos que la empresa haya pedido estos detalles.

## 2. Contexto del cliente

*Inventado.* Armá o pedí un notebook con un pipeline simple (lectura de un CSV, una transformación, un plot o un score) y un bug sutil (un filtro mal puesto, un setting with copy, un off-by-one, un dtype). A libro abierto: podés buscar docs.

## Para entender la consigna

> [!NOTE]
> Los videos son de un **problema parecido**, no el enunciado oficial de una empresa ni de este loop. Si hay diagrama, muestra el escenario como lo ve el cliente (o un ejemplo de entrada/salida), **no la solución**.

### Escenario, como lo ve el cliente

```mermaid
flowchart LR
  CSV["CSV de entrada"] --> Nb["Notebook Python"]
  Nb --> Celdas["Celdas de limpieza,\ntransformación, score"]
  Celdas -->|"algo no cierra"| Sintoma["Resultado inesperado"]
  Dev["Vos, a libro abierto"] --> Nb

```

### Videos

1. **[AI Coding Mock Interview (with Senior FAANG Engineer)](https://www.youtube.com/watch?v=ZE_YEn-okfk&t=264s)** (EN, ~36 min). Aced (formerly Exponent). Empieza en 04:24 (`t=264s`), capítulo «Analyzing current flow», verificado en los capítulos del video el 27/11/2026. Analizar un flujo existente, útil en un notebook que ya «casi» corre.
2. **[I Landed a $530K Forward Deployed Engineer Job Offer at Google](https://www.youtube.com/watch?v=D0eHUcbOpUk&t=529s)** (EN, ~13 min). Eric Tech. Empieza en 08:49 (`t=529s`), capítulo «Google's FDE Interview Rounds», verificado en los capítulos del video el 27/11/2026. Relato de las rondas de Google FDE (incluye, según este repo, debugging; el capítulo 08:49 es de las rondas en general, no pude confirmar el minuto exacto del debug).

## 3. El pedido

Encontrá el bug, arreglalo en el notebook y dejá constancia de qué lo causaba. No reescribas el análisis de cero si no hace falta.

## 4. Requisitos

Repro en el notebook; fix; una celda o un markdown que explique la causa. Si hay un assert o un resultado esperado, que quede bien.

## 5. Restricciones

30–45 min, a libro abierto. Sin datos reales de clientes. Python.

## 6. Preguntas que deberías hacer

- ¿Hay un resultado esperado o un test?
- ¿Puedo instalar paquetes?
- ¿El notebook es el entregable?

## 7. Qué suele evaluar el entrevistador

El relato solo marca el formato (notebook, Python, open book). Pesan el diagnóstico y la claridad, no un leetcode. Ver [plantilla](../../README.md).

## 8. Giros y repreguntas

- *Inventado:* el bug solo aparece con un NaN o con una fila vacía.
- Te piden que dejes un test fuera del notebook.

## 9. Tiempo

30–45 min.

<details>
<summary>Pistas (no es la solución)</summary>

- Corré todo de arriba a abajo antes de editar.
- Isolá la celda que ya no coincide con el esperado.
- Cuidado con estado escondido entre celdas.

</details>

<details>
<summary>Esquema de respuesta posible (solo outline)</summary>

1. Run all y ubicar el síntoma.
2. Aislar la celda.
3. Fix + una nota de causa raíz.
4. Volver a correr de cero.

</details>

---

[← Anterior: Parsear JSON](05-parsear-json-devops.md) · [Siguiente → Code review](07-code-review-pr.md)
