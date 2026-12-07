[fde](../../../../README.md) › [Práctica](../../../README.md) › [Debugging](../../README.md) › [Nivel 3 — Avanzado](../../README.md#nivel-3) › **01. PIN en un repo**

# Repo existente: cambio de PIN, últimos 3 y tests

Práctica de arreglar y ampliar código en un repositorio que no escribiste vos, basada en un relato de una entrevista de FDE en Atlassian (noviembre de 2026).

## La situación

*Inventado.* Te pasan un repositorio chico (podés armar uno de práctica) con la función de «cambiar el PIN» de 4 dígitos. Algunas pruebas automáticas fallan y otras directamente no existen. Como en el relato, podés usar IA si la habilitás en tu simulacro.

### Cómo lo ve el cliente

```mermaid
flowchart LR
  User["Usuario"] -->|"cambiar PIN"| Repo["Repo existente"]
  Repo --> Hist["Historial de PIN\n(últimos 3 no se reusan)"]
  Tests["Tests: algunos fallan\no faltan"] --> Dev["Vos + IA si aplica"]
  Dev --> Repo

```

## Qué tenés que hacer

Hacé que funcione el cambio de PIN, agregá la regla de que no se puedan repetir los últimos 3 PIN y escribí desde cero las pruebas para esa regla. No rompas nada más, y explicá qué era lo que estaba roto.

**Tiempo:** 45 a 60 minutos.

## Qué tiene que incluir

**Lo que tiene que funcionar:** el PIN nuevo es válido (4 dígitos, o la regla que acuerdes); es distinto de los últimos 3; y queda guardado. Las pruebas tienen que fallar sin tu arreglo y pasar con él.

**Además:** que el cambio sea el mínimo; si hay reloj, nada de reorganizar código de más.

**Límites:** *Inventados, salvo lo de «repositorio existente e IA permitida», que sí está en el relato.* Es una ronda en vivo de 45 a 60 minutos. No subas contraseñas ni claves. El historial de PIN puede estar incompleto: aclarás qué hace el sistema en ese caso.

## Qué suelen evaluar

En el relato, la tarea es ampliar código ajeno y escribir pruebas, con IA. La [plantilla de debugging](../../README.md) lo resume: reproducir, aislar, arreglar, probar y explicar.

## Para practicar más

### Preguntas que conviene hacer

- **¿El PIN son siempre 4 números? ¿Se guarda cifrado?** Si se guarda cifrado (con un *hash*), no podés comparar el PIN nuevo con los viejos de forma directa, y eso cambia cómo implementás la regla.
- **¿Los «últimos 3» son por usuario?** Parece obvio, pero define cómo guardás el historial.
- **¿Puedo usar IA? ¿Igual me van a preguntar cómo funciona el arreglo?** Casi siempre sí, así que tenés que entender lo que entregás aunque lo haya escrito la IA.
- **¿Hay pruebas que no tengo que tocar?** Si cambiás una prueba que define el comportamiento esperado, puede parecer que hiciste trampa.

### Qué te pueden cambiar o repreguntar

- Una prueba de un caso límite (un PIN igual al penúltimo) sigue fallando.
- *Inventado:* el historial tiene PIN repetidos o vacíos.

## Para profundizar

Videos que ayudan con esta consigna:

1. **[AI Coding Mock Interview (with Senior FAANG Engineer)](https://www.youtube.com/watch?v=ZE_YEn-okfk&t=264s)** (EN, ~36 min). Aced (formerly Exponent). Empieza en 04:24 (`t=264s`), capítulo «Analyzing current flow». Extender un flujo existente y no reescribir el repo.
2. **[AI Coding Mock Interview (with Senior FAANG Engineer)](https://www.youtube.com/watch?v=ZE_YEn-okfk&t=1261s)** (EN, ~36 min). Aced (formerly Exponent). Empieza en 21:01 (`t=1261s`), capítulo «Error handling». Tests y bordes cuando agregás una regla (acá, los últimos 3 PIN).

<details>
<summary>Pistas (no es la solución)</summary>

- Primero reproducí: corré las pruebas y leé por qué fallan.
- Guardá los últimos 3 PIN en una estructura clara. Hay que definir qué pasa con el primer PIN de una cuenta nueva.
- No reescribas el repositorio.

</details>

<details>
<summary>Un esquema posible (solo la estructura)</summary>

1. Correr las pruebas y reproducir el error.
2. Arreglar el cambio de PIN.
3. La regla de los últimos 3 y sus pruebas nuevas.
4. Comprobar que no se rompió nada más.
5. La causa de fondo en una frase.

</details>

<details>
<summary>De dónde sale esta consigna</summary>

**Etiqueta:** Consigna reconstruida / ejemplo parecido inventado.

**Fuente:** Atlassian, relato propio, 18/11/2026, LeetCode Discuss: [leetcode.com/discuss/post/8617166/…](https://leetcode.com/discuss/post/8617166/atlassian-fde-forward-deployed-engineer-a5xa6/). El loop: coding con IA en un repo existente (HackerRank): validar el cambio de PIN, impedir que se reusen los últimos 3 y agregar tests unitarios desde cero. [banco](../../../../entrevistas/preguntas-reales.md); [`por-empresa.md`](../../../../entrevistas/por-empresa.md).

**Lo que reporta la fuente:** Validar el cambio de PIN de seguridad, después impedir que se reusen los últimos 3 PIN y agregar tests unitarios desde cero, en un repo existente, con asistente de IA. No está el repo ni los tests oficiales.

</details>

---

[← Anterior: Ingress](06-ingress-kubernetes.md) · [Siguiente → Repo grande](../nivel-4/04-repo-gigante-scale.md)
