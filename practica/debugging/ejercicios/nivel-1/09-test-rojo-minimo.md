[fde](../../../../README.md) › [Práctica](../../../README.md) › [Debugging](../../README.md) › [Nivel 1 — Básico](../../README.md#nivel-1) › **09. Test rojo mínimo**

# Calentamiento: un test unitario rojo (off-by-one)

Un ejercicio inventado de 15 a 20 minutos para aplicar la plantilla de la ronda con un error fácil de ver: reproducir el error, hacer el arreglo más chico posible, ver que la prueba pase y explicar la causa en una frase.

## La situación

Te pasan (o armás vos) una función `slice_first(n, items)` que debería devolver los primeros `n` elementos de una lista, y una prueba automática que falla. El error es del tipo «me pasé o me faltó uno» (en inglés, *off-by-one*). Si podés, resolvelo primero sin ayuda de IA.

### Cómo lo ve el cliente

```mermaid
flowchart LR
  Fn["Función slice_first"] --> Test["Test unitario"]
  Test -->|"hoy: rojo\n(off-by-one)"| Dev["Vos"]
  Dev -->|"repro, fix mínimo, test verde"| Test

```

## Qué tenés que hacer

Hacé fallar la prueba vos mismo (que «quede en rojo»), cambiá lo mínimo para arreglarlo, comprobá que la prueba pase («quede en verde») y escribí en una frase cuál era la causa de fondo. No reorganices el código más allá de lo necesario.

**Tiempo:** 15 a 20 minutos.

## Qué tiene que incluir

- Una prueba que antes fallaba y ahora pasa.
- El arreglo hecho en el código, no en la prueba. La excepción es que la prueba esté mal; en ese caso, lo decís.

**Límites:** 15 a 20 minutos, uno o dos archivos, y nada de contraseñas ni claves en el código.

> [!WARNING]
> **Spoiler.** Si ya intentaste esta consigna, hay una [narración en voz alta y el fix](../../ejemplos/01-test-rojo-pensamiento-en-voz-alta.md). Reproducí el rojo antes.

## Qué suelen evaluar

Si seguís los pasos de la plantilla y si resistís la tentación de reescribir todo.

## Para practicar más

### Preguntas que conviene hacer

- **¿La prueba refleja la regla correcta?** A veces lo que está mal es la prueba, y arreglar el código para que pase empeora las cosas.
- **¿Hay otras partes del código que usan esta función?** Si las hay, tu arreglo las puede afectar, y conviene revisarlas.

### Qué te pueden cambiar o repreguntar

Si terminás antes, agregá un caso límite o una pregunta de seguimiento chica (por ejemplo, qué pasa si `n` es negativo). No hace falta que sea un giro de una entrevista real.

## Para profundizar

Videos que ayudan con esta consigna:

1. **[AI Coding Mock Interview (with Senior FAANG Engineer)](https://www.youtube.com/watch?v=ZE_YEn-okfk&t=1261s)** (EN, ~36 min). Aced (formerly Exponent). Empieza en 21:01 (`t=1261s`), capítulo «Error handling». Mock de coding con manejo de errores y un debrief; no es un off-by-one, pero muestra cómo aislar un fallo.
2. **[AI Coding Mock Interview (with Senior FAANG Engineer)](https://www.youtube.com/watch?v=ZE_YEn-okfk&t=1536s)** (EN, ~36 min). Aced (formerly Exponent). Empieza en 25:36 (`t=1536s`), capítulo «Interview debrief». Qué se evalúa después del arreglo.

<details>
<summary>Pistas (no es la solución)</summary>

- Corré la prueba antes de tocar nada.
- Errores típicos de «me pasé por uno»: usar `<= n` en vez de `< n`, o confundir dónde empieza y dónde termina un rango.
- Sumá una segunda prueba para los extremos: `n=0` y `n` igual al largo de la lista.

</details>

<details>
<summary>Un esquema posible (solo la estructura)</summary>

1. Reproducir el error.
2. Una hipótesis de por qué pasa.
3. El arreglo mínimo.
4. La causa de fondo en una frase.

</details>

<details>
<summary>De dónde sale esta consigna</summary>

**Etiqueta:** Consigna reconstruida / ejemplo parecido inventado (calentamiento, no sale de una entrevista real de FDE).

**Fuente:** Calentamiento inventado. La [plantilla](../../README.md) de esta ronda (reproducir, aislar, arreglar, testear, explicar) es el objetivo. No es una entrevista real de FDE.

**Lo que reporta la fuente:** No aplica: no es un relato de entrevista. Es un calentamiento de esta ronda.

> [!NOTE]
> **Calentamiento inventado.** No es una consigna que alguien haya reportado en una entrevista real de FDE. Sirve para subir de a poco, no para afirmar que una empresa lo pregunta así.

</details>

---

[← Anterior: Debugging](../../README.md) · [Siguiente → Leer un stack trace](10-leer-un-stack-trace.md)
