[fde](../../../../README.md) › [Práctica](../../../README.md) › [Debugging](../../README.md) › [Nivel 1 — Básico](../../README.md#nivel-1) › **10. Leer un stack trace**

# Calentamiento: leer un stack trace y señalar la línea

Un ejercicio inventado de 15 a 20 minutos: te dan el detalle de un error, el listado de funciones que se estaban ejecutando cuando el programa falló (el *stack trace*, o *traceback* en Python), y tenés que decir *dónde* y *por qué* falló antes de proponer un arreglo.

## La situación

Un programa corto (*script*) de 20 a 40 líneas falla cuando recibe una lista vacía o un valor nulo (`None`). Tenés el detalle del error y el archivo.

### Cómo lo ve el cliente

```mermaid
flowchart TB
  Run["Se corre el script"] --> Boom["Excepción"]
  Boom --> Trace["Stack trace"]
  Trace --> Stdlib["Frames de librería"]
  Trace --> TuCodigo["Frames de tu código"]
  TuCodigo --> Causa["¿Dónde nació el error?"]

```

## Qué tenés que hacer

Señalá cuál de las líneas del detalle importa (cada línea es un *frame*: una función que se estaba ejecutando), cuál es la causa de fondo y cuál es el arreglo más chico. Dejá una prueba, o una línea que reproduzca el error.

**Tiempo:** 15 a 20 minutos.

## Qué tiene que incluir

- No te quedes con la última línea del detalle si el error se originó antes.
- Una frase que explique la causa.

**Límites:** 15 a 20 minutos, con un programa chico, no un repositorio enorme.

## Qué suelen evaluar

Si leés el detalle del error con método, en vez de adivinar.

## Para practicar más

### Preguntas que conviene hacer

- **¿Que llegue una lista vacía es algo esperable, o es un error de la función que la está mandando?** Si es esperable, el arreglo va acá; si no, el problema está en quien llama a la función, y arreglarlo acá solo lo esconde.

### Qué te pueden cambiar o repreguntar

Si terminás antes, agregá un caso límite o una pregunta de seguimiento chica. No hace falta que sea un giro de una entrevista real.

## Para profundizar

Videos que ayudan con esta consigna:

1. **[AI Coding Mock Interview (with Senior FAANG Engineer)](https://www.youtube.com/watch?v=ZE_YEn-okfk&t=264s)** (EN, ~36 min). Aced (formerly Exponent). Empieza en 04:24 (`t=264s`), capítulo «Analyzing current flow». Cómo leer un flujo que ya existe antes de tocar código.
2. **[AI Coding Mock Interview (with Senior FAANG Engineer)](https://www.youtube.com/watch?v=ZE_YEn-okfk&t=1261s)** (EN, ~36 min). Aced (formerly Exponent). Empieza en 21:01 (`t=1261s`), capítulo «Error handling». Error handling en un mock en vivo.

<details>
<summary>Pistas (no es la solución)</summary>

- Buscá la línea del detalle que corresponde a *tu* código, no a la biblioteca estándar de Python.
- Reproducí el error con el dato más chico posible (lista vacía, `None`).
- Decí por qué elegís una de estas dos opciones: frenar el caso raro al principio de la función (una *guard clause*), o arreglar a quien la llama.

</details>

<details>
<summary>Un esquema posible (solo la estructura)</summary>

1. Leer el detalle del error.
2. Reproducirlo con lo mínimo.
3. Arreglarlo.
4. La causa de fondo.

</details>

<details>
<summary>De dónde sale esta consigna</summary>

**Etiqueta:** Consigna reconstruida / ejemplo parecido inventado (calentamiento, no sale de una entrevista real de FDE).

**Fuente:** Calentamiento inventado de esta ronda. No es un relato FDE. Prepara el músculo que después usás en el notebook o en un repo ajeno.

**Lo que reporta la fuente:** No aplica: no es un relato de entrevista. Es un calentamiento de esta ronda.

> [!NOTE]
> **Calentamiento inventado.** No es una consigna que alguien haya reportado en una entrevista real de FDE. Sirve para subir de a poco, no para afirmar que una empresa lo pregunta así.

</details>

---

[← Anterior: Test rojo mínimo](09-test-rojo-minimo.md) · [Siguiente → Parsear JSON](../../../dsa/ejercicios/nivel-2/09-parsear-json.md)
