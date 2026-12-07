[fde](../../../../README.md) › [Práctica](../../../README.md) › [Debugging](../../README.md) › [Nivel 3 — Avanzado](../../README.md#nivel-3) › **02. Debug con IA**

# Arreglar código existente usando IA y explicar la causa

Práctica de encontrar y arreglar errores con ayuda de herramientas de IA, basada en el relato de Eric Tech (un creador de contenido) sobre una ronda de FDE en Google.

## La situación

*Inventado.* Elegí un programa o un servicio chico (por ejemplo, uno que lee un formato de texto, o un agente que llama a una herramienta en un ciclo) y metele vos un error real. En el simulacro podés usar un asistente de IA. Lo que marca el relato es que la IA está permitida; aun así, tenés que entender el arreglo.

### Cómo lo ve el cliente

```mermaid
flowchart LR
  Codigo["Código existente\ncon un bug"] --> Vos["Vos"]
  IA["Asistente de IA\n(permitido en el relato)"] -.-> Vos
  Vos -->|"repro + fix + causa raíz"| Ent["Entrevistador\nque puede apagar la IA"]

```

## Qué tenés que hacer

Reproducí el error, usá IA si querés, llegá a un arreglo y explicá la causa de fondo como si después el entrevistador te sacara el asistente y te pidiera explicarlo solo.

**Tiempo:** 30 a 45 minutos.

## Qué tiene que incluir

- Un error que se pueda reproducir.
- El arreglo más chico posible.
- Una explicación en una frase.
- Una prueba, o una forma de reproducirlo, que ahora pase.

**Límites:** 30 a 45 minutos con reloj. No pegues código secreto en el asistente. Si la IA inventa un arreglo que no funciona, la responsabilidad de lo que entregás es tuya.

## Qué suelen evaluar

El relato es breve: código de otra persona e IA permitida. En FDE (y en este sitio) pesa que expliques la causa, no solo que pegues el arreglo. Mirá la [plantilla](../../README.md).

## Para practicar más

### Preguntas que conviene hacer

- **¿Puedo usar cualquier modelo de IA?** Algunas empresas solo permiten el propio, y conviene saberlo antes de empezar.
- **¿Hay pruebas automáticas?** Son tu forma de comprobar que el arreglo funciona, con o sin IA.
- **¿Me evalúan por el arreglo, por la explicación o por las dos cosas?** Te dice dónde poner el tiempo si no llegás a todo.

### Qué te pueden cambiar o repreguntar

- *Inventado:* el entrevistador pregunta «¿qué hubiera pasado en producción?» y «¿cómo lo vigilarías para enterarte si vuelve a pasar?».
- La IA te sugiere reorganizar mucho código. ¿Aceptás?

## Para profundizar

Videos que ayudan con esta consigna:

1. **[I Landed a $530K Forward Deployed Engineer Job Offer at Google](https://www.youtube.com/watch?v=D0eHUcbOpUk&t=529s)** (EN, ~13 min). Eric Tech. Empieza en 08:49 (`t=529s`), capítulo «Google's FDE Interview Rounds». Relato de las rondas de Google FDE. Este repo lo cita para el debugging con IA; el capítulo 08:49 cubre las rondas, no el minuto exacto del debug.
2. **[AI Coding Mock Interview (with Senior FAANG Engineer)](https://www.youtube.com/watch?v=ZE_YEn-okfk&t=264s)** (EN, ~36 min). Aced (formerly Exponent). Empieza en 04:24 (`t=264s`), capítulo «Analyzing current flow». Mock de coding con un ingeniero: igual tenés que entender el arreglo.

<details>
<summary>Pistas (no es la solución)</summary>

- Pedile a la IA que te proponga posibles causas, no que te dé el arreglo a ciegas.
- Una prueba que falle antes del arreglo y pase después te deja la explicación servida.
- Si no entendés el arreglo, no lo entregues.

</details>

<details>
<summary>Un esquema posible (solo la estructura)</summary>

1. Reproducir el error.
2. Posibles causas (con o sin IA).
3. El arreglo mínimo y una prueba.
4. La causa de fondo y cómo lo vigilarías.

</details>

<details>
<summary>De dónde sale esta consigna</summary>

**Etiqueta:** Consigna reconstruida / ejemplo parecido inventado.

**Fuente:** Google, video, relato propio, 08/10/2026. Eric Tech: [youtube.com/watch?v=D0eHUcbOpUk](https://www.youtube.com/watch?v=D0eHUcbOpUk). El loop de este repo: «Debugging con herramientas de IA. Según Eric Tech: te dan código existente y lo arreglás usando IA.» [`por-empresa.md`](../../../../entrevistas/por-empresa.md).

**Lo que reporta la fuente:** Te dan código existente y lo arreglás usando IA. No está el bug ni el lenguaje.

</details>

---

[← Anterior: Issue propio](../nivel-2/08-issue-propio.md) · [Siguiente → Ingress](06-ingress-kubernetes.md)
