[fde](../../../../README.md) › [Práctica](../../../README.md) › [Debugging](../../README.md) › [Nivel 2 — Intermedio](../../README.md#nivel-2) › **03. Notebook Python**

# Bug fixing en un notebook de Python, a libro abierto

Práctica de 30–45 min a partir de un relato de Anthropic FDE en Glassdoor (18/03/2026): bug fixing en Python en un notebook, a libro abierto.

**Nivel 2 — Intermedio** · [Ruta de la ronda](../../README.md#nivel-2)

## Contexto del cliente

*Inventado.* Armá o pedí un notebook con un pipeline simple (lectura de un CSV, una transformación, un plot o un score) y un bug sutil (un filtro mal puesto, un setting with copy, un off-by-one, un dtype). A libro abierto: podés buscar docs.

## Para entender la consigna

### Escenario, como lo ve el cliente

```mermaid
flowchart LR
  CSV["CSV de entrada"] --> Nb["Notebook Python"]
  Nb --> Celdas["Celdas de limpieza,\ntransformación, score"]
  Celdas -->|"algo no cierra"| Sintoma["Resultado inesperado"]
  Dev["Vos, a libro abierto"] --> Nb

```

### Videos

1. **[AI Coding Mock Interview (with Senior FAANG Engineer)](https://www.youtube.com/watch?v=ZE_YEn-okfk&t=264s)** (EN, ~36 min). Aced (formerly Exponent). Empieza en 04:24 (`t=264s`), capítulo «Analyzing current flow». Analizar un flujo existente, útil en un notebook que ya «casi» corre.
2. **[I Landed a $530K Forward Deployed Engineer Job Offer at Google](https://www.youtube.com/watch?v=D0eHUcbOpUk&t=529s)** (EN, ~13 min). Eric Tech. Empieza en 08:49 (`t=529s`), capítulo «Google's FDE Interview Rounds». Relato de las rondas de Google FDE (incluye, según este repo, debugging; el capítulo 08:49 es de las rondas en general, no pude confirmar el minuto exacto del debug).

## El pedido

Encontrá el bug, arreglalo en el notebook y dejá constancia de qué lo causaba. No reescribas el análisis de cero si no hace falta.

## Requisitos

Repro en el notebook; fix; una celda o un markdown que explique la causa. Si hay un assert o un resultado esperado, que quede bien.

## Restricciones

30–45 min, a libro abierto. Sin datos reales de clientes. Python.

## Preguntas que deberías hacer

- ¿Hay un resultado esperado o un test?
- ¿Puedo instalar paquetes?
- ¿El notebook es el entregable?

## Qué suele evaluar el entrevistador

El relato solo marca el formato (notebook, Python, open book). Pesan el diagnóstico y la claridad, no un leetcode. Ver [plantilla](../../README.md).

## Giros y repreguntas

- *Inventado:* el bug solo aparece con un NaN o con una fila vacía.
- Te piden que dejes un test fuera del notebook.

## Tiempo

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

<details>
<summary>De dónde sale esta consigna</summary>

**Etiqueta:** Consigna reconstruida / ejemplo parecido inventado.

**Fuente:** Anthropic, Glassdoor, relato propio (original leído), 18/03/2026: [glassdoor.com/Interview/Anthropic-Forward-Deployed-Engineer-…](https://www.glassdoor.com/Interview/Anthropic-Forward-Deployed-Engineer-Interview-Questions-EI_IE8109027.0,9_KO10,35.htm). El loop: una de las 6 etapas fue «bug fixing en Python en un notebook a libro abierto». [`loops-por-empresa.md`](../../../../entrevistas/loops-por-empresa.md).

**Lo que reporta la fuente:** Bug fixing en Python en un notebook a libro abierto. No está el notebook ni el tipo de bug.

</details>

---

[← Anterior: Parsear JSON](../../../dsa/ejercicios/nivel-2/09-parsear-json.md) · [Siguiente → Code review](07-code-review-pr.md)
