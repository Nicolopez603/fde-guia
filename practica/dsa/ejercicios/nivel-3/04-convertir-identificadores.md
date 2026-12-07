[fde](../../../../README.md) › [Práctica](../../../README.md) › [DSA / live coding](../../README.md) › [Nivel 3 — Avanzado](../../README.md#nivel-3) › **04. Convertir identificadores**

# Convertir identificadores y usarlo para migrar un repo sin romper APIs ni tests

Práctica a partir de un relato de Google FDE (Blind, 07/2026): convertir identificadores y después pensar la migración. El enunciado de abajo es reconstruido.

**Nivel 3 — Avanzado** · [Ruta de la ronda](../../README.md#nivel-3)

## Contexto del cliente

Live coding: primero la función, después una conversación de diseño («cómo lo aplicarías»).

## Para entender la consigna

### Ejemplo de entrada y salida (no es la solución)

```mermaid
flowchart LR
  A["hello_world"] -->|"camel"| B["helloWorld"]
  B -->|"snake"| A
  A -->|"pascal"| C["HelloWorld"]

```

### Videos

1. **[AI Coding Mock Interview (with Senior FAANG Engineer)](https://www.youtube.com/watch?v=ZE_YEn-okfk&t=264s)** (EN, ~36 min). Aced (formerly Exponent). Empieza en 04:24 (`t=264s`), capítulo «Analyzing current flow». Mock de coding donde primero se entiende el flujo y después se extiende, parecido al follow-up de migración.
2. **[System Design Interview: A Step-By-Step Guide](https://www.youtube.com/watch?v=i7twT3x5yv8&t=99s)** (EN, ~10 min). ByteByteGo. Empieza en 01:39 (`t=99s`), capítulo «Step 1 Understand the Problem». Cómo separar el problema chico (la función) de las implicancias de diseño.

## El pedido

**Enunciado reconstruido (inventado).**

Implementá `convert(identifier: str, target: str) -> str` que convierte un identificador entre `snake` (`hello_world`), `camel` (`helloWorld`) y `pascal` (`HelloWorld`). El input puede venir en cualquiera de los tres. Si el string no es un identificador válido (`[A-Za-z_][A-Za-z0-9_]*` ya en uno de esos estilos), lanzá un error claro.

**Ejemplos (inventados):**

```
convert("hello_world", "camel")  → "helloWorld"
convert("helloWorld", "snake")   → "hello_world"
convert("HelloWorld", "snake")   → "hello_world"
convert("hello_world", "pascal") → "HelloWorld"
convert("a", "camel")            → "a"
```

**Seguimiento (el que reporta la fuente):** ¿cómo usarías esto para migrar un repo entero sin romper APIs externas ni tests?

## Requisitos

La función correcta en los ejemplos; un error explícito en input inválido. En el seguimiento: un plan (no hace falta codear el migrador).

## Restricciones

**Constraints inventados:**

- `1 <= len(identifier) <= 10^3`
- Sin Unicode; solo ASCII.
- Timer: 20–25 min la función, 10–15 min el seguimiento de migración.

## Preguntas que deberías hacer

- ¿Cuáles estilos hay que soportar?
- ¿Acrónimos (`HTTPServer`)?
- ¿Las APIs públicas se renombran o se deja un alias?

## Qué suele evaluar el entrevistador

El relato destaca el *después*: aplicar la función a una migración real. Pesan bordes de parsing y un plan que no rompa tests ni contratos públicos. [Plantilla](../../README.md).

## Giros y repreguntas

- Un identificador con dígitos (`http2Client`).
- «Hay un SDK público que todavía usa snake. ¿Qué hacés?»

## Tiempo

35–45 min (función + seguimiento).

<details>
<summary>Pistas (no es la solución)</summary>

- Separá «parsear a tokens» de «renderizar el estilo».
- Migración: el convertidor es el núcleo; alrededor, un codemod, un inventario de símbolos públicos, aliases de compatibilidad, y correr tests en cada paquete.
- No renombres un endpoint público el día uno sin deprecation.

</details>

<details>
<summary>Esquema de respuesta posible (solo outline)</summary>

1. Tokens + ejemplos.
2. Implementar convert.
3. Plan de migración: inventario, aliases, tests, PR chicos.
4. Qué no tocarías.

</details>

<details>
<summary>De dónde sale esta consigna</summary>

**Etiqueta:** Consigna reconstruida / ejemplo parecido inventado.

**Fuente:** Google, Blind, 07/2026, banco: «Convertir identificadores y después usarlo para migrar todo un repo sin romper APIs externas ni tests.» Loop: coding DSA, hasta 3 preguntas, después cómo aplicarlo. Relato de segunda mano (Chill Interview), 07/2026, [Blind](https://www.teamblind.com/post/google-forward-deployed-engineer-interview-experience-tvnq1sl4), en [`loops-por-empresa.md`](../../../../entrevistas/loops-por-empresa.md).

**Lo que reporta la fuente:** Convertir identificadores y usarlo para migrar un repo sin romper APIs externas ni tests. No hay la firma de la conversión ni el estilo (snake/camel).

> [!NOTE]
> El enunciado, los ejemplos y los constraints de esta página son **inventados para practicar**. No son el texto de Palantir, Karat, Google ni de ninguna plataforma oficial.

</details>

---

[← Anterior: Referencias circulares](07-referencias-circulares.md) · [Siguiente → Autocomplete con Trie](05-autocomplete-trie.md)
