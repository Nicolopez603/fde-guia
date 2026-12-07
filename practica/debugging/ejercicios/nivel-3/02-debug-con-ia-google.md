[fde](../../../../README.md) › [Práctica](../../../README.md) › [Debugging](../../README.md) › [Nivel 3 — Avanzado](../../README.md#nivel-3) › **02. Debug con IA**

# Arreglar código existente usando IA y explicar la causa

Práctica de debugging con herramientas de IA, a partir del relato de Eric Tech sobre una ronda de Google FDE.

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

**Fuente:** Google, video, relato propio, 08/10/2026. Eric Tech: [youtube.com/watch?v=D0eHUcbOpUk](https://www.youtube.com/watch?v=D0eHUcbOpUk). El loop de este repo: «Debugging con herramientas de IA. Según Eric Tech: te dan código existente y lo arreglás usando IA.» [`loops-por-empresa.md`](../../../../entrevistas/loops-por-empresa.md).

**Lo que reporta la fuente:** Te dan código existente y lo arreglás usando IA. No está el bug ni el lenguaje.

> [!IMPORTANT]
> El [banco de preguntas](../../../../entrevistas/preguntas-reales.md) aclara que las fuentes reportan **el tema o un resumen**, no el texto oficial de la entrevista, salvo cuando abajo se cita entre comillas lo que sí aparece. **El resto de esta página es una consigna reconstruida / un ejemplo parecido inventado** para practicar. No afirmamos que la empresa haya pedido estos detalles.

## 2. Contexto del cliente

*Inventado.* Elegí un script o un servicio chico (por ejemplo un parser, o un agent loop que llama una tool) con un bug real que vos hayas introducido. En el simulacro podés usar un asistente de IA. El punto de la fuente es que la IA está permitida; igual tenés que entender el arreglo.

## Para entender la consigna

> [!NOTE]
> Los videos son de un **problema parecido**, no el enunciado oficial de una empresa ni de este loop. Si hay diagrama, muestra el escenario como lo ve el cliente (o un ejemplo de entrada/salida), **no la solución**.

### Escenario, como lo ve el cliente

```mermaid
flowchart LR
  Codigo["Código existente\ncon un bug"] --> Vos["Vos"]
  IA["Asistente de IA\n(permitido en el relato)"] -.-> Vos
  Vos -->|"repro + fix + causa raíz"| Ent["Entrevistador\nque puede apagar la IA"]

```

### Videos

1. **[I Landed a $530K Forward Deployed Engineer Job Offer at Google](https://www.youtube.com/watch?v=D0eHUcbOpUk&t=529s)** (EN, ~13 min). Eric Tech. Empieza en 08:49 (`t=529s`), capítulo «Google's FDE Interview Rounds», verificado en los capítulos del video el 27/11/2026. Relato de las rondas de Google FDE. Este repo lo cita para el debugging con IA; el capítulo 08:49 cubre las rondas, no el minuto exacto del debug.
2. **[AI Coding Mock Interview (with Senior FAANG Engineer)](https://www.youtube.com/watch?v=ZE_YEn-okfk&t=264s)** (EN, ~36 min). Aced (formerly Exponent). Empieza en 04:24 (`t=264s`), capítulo «Analyzing current flow», verificado en los capítulos del video el 27/11/2026. Mock de coding con un ingeniero: igual tenés que entender el arreglo.

## 3. El pedido

Reproducí el fallo, usá IA si querés, llegá a un fix, y explicá la causa raíz como si el entrevistador te apagara el asistente después.

## 4. Requisitos

Un fallo reproducible; un fix mínimo; una explicación en una frase; un test o un repro que quede verde.

## 5. Restricciones

Timer 30–45 min. No pegues código secreto. Si la IA alucina un fix, vos sos dueño de lo que entregás.

## 6. Preguntas que deberías hacer

- ¿Puedo usar cualquier modelo?
- ¿Hay tests?
- ¿El criterio es el fix, la explicación, o ambos?

## 7. Qué suele evaluar el entrevistador

El relato es breve: código ajeno + IA. En FDE (y en este repo) pesa explicar la causa, no solo pegar el parche. Ver [plantilla](../../README.md).

## 8. Giros y repreguntas

- *Inventado:* el entrevistador pregunta «¿qué hubiera pasado en producción?» y «¿cómo lo vigilarías?».
- La IA sugiere un refactor grande. ¿Lo aceptás?

## 9. Tiempo

30–45 min.

<details>
<summary>Pistas (no es la solución)</summary>

- Pedile a la IA que proponga hipótesis, no el parche a ciegas.
- Un test que falle antes y pase después te salva la explicación.
- Si no entendés el fix, no lo entregues.

</details>

<details>
<summary>Esquema de respuesta posible (solo outline)</summary>

1. Repro.
2. Hipótesis (con o sin IA).
3. Fix mínimo + test.
4. Causa raíz y un monitor.

</details>

---

[← Anterior: Issue propio](../nivel-2/08-issue-propio.md) · [Siguiente → Ingress](06-ingress-kubernetes.md)
