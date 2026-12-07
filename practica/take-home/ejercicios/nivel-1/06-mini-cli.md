[fde](../../../../README.md) › [Práctica](../../../README.md) › [Take-home](../../README.md) › [Nivel 1 — Básico](../../README.md#nivel-1) › **06. Mini CLI + README**

# Calentamiento: un CLI de 60–90 min con README y un test

Un trabajo para hacer en casa (*take-home*) chico e inventado, para practicar lo que se espera de cualquier entrega: que funcione, que tenga un README (el archivo que explica cómo usarlo), al menos una prueba, nada de claves ni contraseñas, y nunca mandar algo que no arranca. No es un take-home real de FDE.

## La situación

Te ponés vos mismo una consigna chica, como si tuvieras que entregarla mañana.

### Cómo lo ve el cliente

```mermaid
flowchart LR
  Dev["Vos"] --> CLI["CLI validate-config"]
  JSON["Archivo JSON\n(name, retries)"] --> CLI
  CLI -->|"exit 0 o 1\n+ mensaje"| User["Quien lo corre\nen una máquina limpia"]
  README["README + tests"] --> User

```

## Qué tenés que hacer

**Enunciado inventado.**

Escribí un programa de línea de comandos (un *CLI*, que se usa desde la terminal), en Python o TypeScript, llamado `validate-config`. Tiene que leer un archivo JSON de configuración con dos campos, `name` (un texto no vacío) y `retries` (un entero mayor o igual a 0). Si el archivo es válido, el programa termina con código 0; si no, termina con código 1 y muestra un mensaje claro en la salida de errores (*stderr*). Entregá:

- un README que explique cómo correrlo en una computadora recién instalada;
- un archivo `.env.example` con las variables de configuración, si hicieran falta (para este ejercicio no hace falta ninguna clave de API);
- al menos dos pruebas: una con un archivo válido y otra con uno inválido.

**Tiempo:** 60 a 90 minutos, más 10 minutos para revisar tu propia entrega preguntándote: «¿esto lo mandaría así?».

## Qué tiene que incluir

- Que funcione siguiendo los pasos del README.
- Que las pruebas pasen.
- Ninguna clave ni contraseña en el código.
- Que maneje bien un archivo que no existe y un JSON mal escrito.

**Límites:** 60 a 90 minutos. Usá la biblioteca estándar o lo mínimo indispensable. Si no llega a quedar prolijo, que por lo menos funcione.

> [!WARNING]
> **Spoiler.** Si ya intentaste esta consigna, hay una [estructura de entrega modelo](../../ejemplos/01-estructura-entrega-mini-cli.md). Armá la tuya antes si vas a cronometrar las 60–90 min.

## Qué suelen evaluar

Los criterios de esta ronda: que funcione, que se entienda y que no esté roto. No es una rúbrica de ninguna empresa.

## Para practicar más

### Preguntas que conviene hacer

- **¿Lo que importa es el programa, o también cómo se instala y se distribuye?** Si importa la instalación, tenés que dedicarle tiempo a que arranque en cualquier computadora, no solo en la tuya.
- **¿Puedo usar pytest u otra herramienta de pruebas que ya conozca?** Usar una herramienta conocida te ahorra tiempo; conviene saber si está permitido.

### Qué te pueden cambiar o repreguntar

Si terminás antes, agregá un caso límite o una variante chica (por ejemplo, un campo opcional nuevo). No hace falta que sea un giro de una entrevista real.

## Para profundizar

Videos que ayudan con esta consigna:

1. **[How to Prepare for a Product/Technical Take Home Interview](https://www.youtube.com/watch?v=YrrW-pVMDEU&t=60s)** (EN, ~4 min). Aced (formerly Exponent). Empieza en 01:00 (`t=60s`), capítulo «Understand your assignment». Cómo leer un take-home y no sub-entregar el README. El video es de producto/técnico en general, no de este CLI.
2. **[How to Prepare for a Product/Technical Take Home Interview](https://www.youtube.com/watch?v=YrrW-pVMDEU&t=185s)** (EN, ~4 min). Aced (formerly Exponent). Empieza en 03:05 (`t=185s`), capítulo «Expect to answer follow-up questions». Vas a tener que defender lo que mandaste.

<details>
<summary>Pistas (no es la solución)</summary>

- El README es el producto: tiene que tener un bloque de comandos que se pueda copiar, pegar y que funcione.
- Una prueba con un JSON mal escrito vale más que una opción extra que nadie pidió.
- Si se te acaba el tiempo, sacá funciones, no pruebas.

</details>

<details>
<summary>Un esquema posible (solo la estructura)</summary>

1. Cómo se llama el programa y qué recibe.
2. La validación.
3. Las pruebas.
4. El README.
5. Tu propia revisión.

</details>

<details>
<summary>De dónde sale esta consigna</summary>

**Etiqueta:** Consigna reconstruida / ejemplo parecido inventado (calentamiento, no sale de una entrevista real de FDE).

**Fuente:** Calentamiento inventado. Criterios de [esta ronda](../../README.md) (calidad, README, que se pueda correr). El plazo de 4–16 h que algunas guías atribuyen a los take-homes no aplica acá: es un calentamiento de 60–90 min.

**Lo que reporta la fuente:** No aplica: no es un relato de entrevista. Es un calentamiento de esta ronda.

> [!NOTE]
> **Calentamiento inventado.** No es una consigna que alguien haya reportado en una entrevista real de FDE. Sirve para subir de a poco, no para afirmar que una empresa lo pregunta así.

</details>

---

[← Anterior: Take-home](../../README.md) · [Siguiente → Cliente de API](../nivel-2/04-api-client-anthropic.md)
