[fde](../../../../README.md) › [Práctica](../../../README.md) › [DSA / live coding](../../README.md) › [Nivel 3 — Avanzado](../../README.md#nivel-3) › **04. Convertir identificadores**

# Convertir identificadores y usarlo para migrar un repo sin romper APIs ni tests

Práctica basada en un relato de una entrevista de FDE en Google (publicado en Blind, julio de 2026): convertir nombres de variables entre estilos de escritura y después pensar cómo migrar un proyecto entero. El enunciado de abajo es una reconstrucción.

## La situación

Es una entrevista de programación en vivo: primero programás la función, y después hay una conversación de diseño sobre cómo la usarías en un caso real.

## Qué tenés que hacer

**Enunciado reconstruido (inventado).**

Programá `convert(identifier: str, target: str) -> str`, una función que convierte un nombre de variable (un *identificador*) entre tres estilos de escritura: `snake` (`hello_world`, palabras separadas por guion bajo), `camel` (`helloWorld`, cada palabra nueva con mayúscula salvo la primera) y `pascal` (`HelloWorld`, todas las palabras con mayúscula). El nombre de entrada puede venir en cualquiera de los tres estilos. Si no es un identificador válido en alguno de esos estilos (`[A-Za-z_][A-Za-z0-9_]*`), la función tiene que dar un error claro.

**Ejemplos (inventados):**

```
convert("hello_world", "camel")  → "helloWorld"
convert("helloWorld", "snake")   → "hello_world"
convert("HelloWorld", "snake")   → "hello_world"
convert("hello_world", "pascal") → "HelloWorld"
convert("a", "camel")            → "a"
```

**La pregunta de seguimiento (esta sí la reporta el relato):** ¿cómo usarías esta función para cambiar los nombres en todo un repositorio sin romper a quienes usan tu API desde afuera ni las pruebas?

### Un ejemplo (no es la solución)

```mermaid
flowchart LR
  A["hello_world"] -->|"camel"| B["helloWorld"]
  B -->|"snake"| A
  A -->|"pascal"| C["HelloWorld"]

```

**Tiempo:** 35 a 45 minutos entre la función y el seguimiento.

## Qué tiene que incluir

- La función, que funcione con todos los ejemplos.
- Un error explícito cuando la entrada no es válida.
- En el seguimiento, un plan de migración; no hace falta programar la herramienta que migra.

**Límites:**

**Restricciones inventadas:**

- El identificador tiene entre 1 y 1.000 caracteres.
- Solo caracteres ASCII (sin acentos ni otros alfabetos).
- Tomate 20 a 25 minutos para la función y 10 a 15 para el seguimiento.

## Qué suelen evaluar

El relato destaca la segunda parte: llevar la función a una migración real. Pesan los casos límite al separar las palabras y un plan que no rompa las pruebas ni lo que otros usan desde afuera. Mirá la [plantilla](../../README.md).

## Para practicar más

### Preguntas que conviene hacer

- **¿Qué estilos hay que soportar?** Si aparecen otros (por ejemplo, `kebab-case` con guiones), cambia cómo separás las palabras.
- **¿Qué hago con las siglas, como en `HTTPServer`?** Es el caso límite más difícil: no es obvio si son cuatro palabras o una.
- **En la migración, ¿los nombres que usan otros equipos o clientes se cambian, o dejamos el nombre viejo funcionando como alias?** Cambiar un nombre público sin aviso rompe a quien lo usa; un alias da tiempo para adaptarse.

### Qué te pueden cambiar o repreguntar

- Un identificador con números, como `http2Client`.
- «Hay una biblioteca pública (*SDK*) que todavía usa `snake`. ¿Qué hacés?»

## Para profundizar

Videos que ayudan con esta consigna:

1. **[AI Coding Mock Interview (with Senior FAANG Engineer)](https://www.youtube.com/watch?v=ZE_YEn-okfk&t=264s)** (EN, ~36 min). Aced (formerly Exponent). Empieza en 04:24 (`t=264s`), capítulo «Analyzing current flow». Mock de coding donde primero se entiende el flujo y después se extiende, parecido al follow-up de migración.
2. **[System Design Interview: A Step-By-Step Guide](https://www.youtube.com/watch?v=i7twT3x5yv8&t=99s)** (EN, ~10 min). ByteByteGo. Empieza en 01:39 (`t=99s`), capítulo «Step 1 Understand the Problem». Cómo separar el problema chico (la función) de las implicancias de diseño.

<details>
<summary>Pistas (no es la solución)</summary>

- Separá dos pasos: partir el nombre en palabras y escribir esas palabras en el estilo pedido.
- Migración: la función es el centro; alrededor necesitás una herramienta que cambie el código de forma automática (un *codemod*), una lista de los nombres que usan otros desde afuera, alias para que lo viejo siga funcionando, y correr las pruebas de cada paquete.
- No cambies el nombre de algo público el primer día sin antes avisar que el nombre viejo va a dejar de funcionar.

</details>

<details>
<summary>Un esquema posible (solo la estructura)</summary>

1. Partir en palabras, con ejemplos.
2. Programar `convert`.
3. Plan de migración: lista de nombres públicos, alias, pruebas y cambios chicos de a uno.
4. Qué no tocarías.

</details>

<details>
<summary>De dónde sale esta consigna</summary>

**Etiqueta:** Consigna reconstruida / ejemplo parecido inventado.

**Fuente:** Google, Blind, 07/2026, banco: «Convertir identificadores y después usarlo para migrar todo un repo sin romper APIs externas ni tests.» Loop: coding DSA, hasta 3 preguntas, después cómo aplicarlo. Relato de segunda mano (Chill Interview), 07/2026, [Blind](https://www.teamblind.com/post/google-forward-deployed-engineer-interview-experience-tvnq1sl4), en [`por-empresa.md`](../../../../entrevistas/por-empresa.md).

**Lo que reporta la fuente:** Convertir identificadores y usarlo para migrar un repo sin romper APIs externas ni tests. No hay la firma de la conversión ni el estilo (snake/camel).

> [!NOTE]
> El enunciado, los ejemplos y los constraints de esta página son **inventados para practicar**. No son el texto de Palantir, Karat, Google ni de ninguna plataforma oficial.

</details>

---

[← Anterior: Referencias circulares](07-referencias-circulares.md) · [Siguiente → Autocomplete con Trie](05-autocomplete-trie.md)
