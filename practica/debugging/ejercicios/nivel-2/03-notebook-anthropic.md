[fde](../../../../README.md) › [Práctica](../../../README.md) › [Debugging](../../README.md) › [Nivel 2 — Intermedio](../../README.md#nivel-2) › **03. Notebook Python**

# Bug fixing en un notebook de Python, a libro abierto

Práctica de 30 a 45 minutos basada en un relato de una entrevista de FDE en Anthropic, publicado en Glassdoor el 18 de marzo de 2026: arreglar errores en Python dentro de un *notebook* (un documento que mezcla código y resultados, como Jupyter), con permiso para consultar documentación.

## La situación

*Inventado.* Armá, o pedí, un *notebook* con un proceso simple: leer un archivo CSV, transformar los datos y hacer un gráfico o calcular un puntaje. En algún lado hay un error difícil de ver: un filtro mal puesto, un cambio que se aplica sobre una copia en vez de sobre los datos originales (el aviso *SettingWithCopy* de pandas), un «me pasé por uno» o un tipo de dato equivocado. Podés buscar en la documentación.

### Cómo lo ve el cliente

```mermaid
flowchart LR
  CSV["CSV de entrada"] --> Nb["Notebook Python"]
  Nb --> Celdas["Celdas de limpieza,\ntransformación, score"]
  Celdas -->|"algo no cierra"| Sintoma["Resultado inesperado"]
  Dev["Vos, a libro abierto"] --> Nb

```

## Qué tenés que hacer

Encontrá el error, arreglalo en el *notebook* y dejá escrito qué lo causaba. No rehagas el análisis desde cero si no hace falta.

**Tiempo:** 30 a 45 minutos.

## Qué tiene que incluir

- El error reproducido en el *notebook*.
- El arreglo.
- Una celda de texto que explique la causa.
- Si hay una comprobación automática o un resultado esperado, que ahora dé bien.

**Límites:** 30 a 45 minutos, con documentación a mano y en Python. Nada de datos reales de clientes.

## Qué suelen evaluar

El relato solo describe el formato: *notebook*, Python y documentación permitida. Pesan cómo llegás al diagnóstico y qué tan claro lo explicás; no es un problema de algoritmos tipo LeetCode. Mirá la [plantilla](../../README.md).

## Para practicar más

### Preguntas que conviene hacer

- **¿Hay un resultado esperado o una prueba contra la que comparar?** Sin eso, no sabés cuándo terminaste.
- **¿Puedo instalar paquetes?** Si no, tenés que arreglarlo con lo que ya está instalado.
- **¿Lo que entrego es el *notebook* mismo?** Te dice dónde tiene que quedar el arreglo y la explicación.

### Qué te pueden cambiar o repreguntar

- *Inventado:* el error solo aparece cuando hay un valor vacío (`NaN`) o una fila vacía.
- Te piden que dejes una prueba automática fuera del *notebook*.

## Para profundizar

Videos que ayudan con esta consigna:

1. **[AI Coding Mock Interview (with Senior FAANG Engineer)](https://www.youtube.com/watch?v=ZE_YEn-okfk&t=264s)** (EN, ~36 min). Aced (formerly Exponent). Empieza en 04:24 (`t=264s`), capítulo «Analyzing current flow». Analizar un flujo existente, útil en un notebook que ya «casi» corre.
2. **[I Landed a $530K Forward Deployed Engineer Job Offer at Google](https://www.youtube.com/watch?v=D0eHUcbOpUk&t=529s)** (EN, ~13 min). Eric Tech. Empieza en 08:49 (`t=529s`), capítulo «Google's FDE Interview Rounds». Relato de las rondas de Google FDE (incluye, según este repo, debugging; el capítulo 08:49 es de las rondas en general, no pude confirmar el minuto exacto del debug).

<details>
<summary>Pistas (no es la solución)</summary>

- Ejecutá todas las celdas de arriba a abajo antes de cambiar nada.
- Encontrá la primera celda cuyo resultado ya no coincide con lo esperado.
- Ojo con el estado escondido: variables que quedaron de ejecutar celdas en otro orden.

</details>

<details>
<summary>Un esquema posible (solo la estructura)</summary>

1. Ejecutar todo y ubicar dónde se ve el problema.
2. Aislar la celda que lo causa.
3. Arreglar y dejar una nota con la causa.
4. Volver a ejecutar todo desde cero.

</details>

<details>
<summary>De dónde sale esta consigna</summary>

**Etiqueta:** Consigna reconstruida / ejemplo parecido inventado.

**Fuente:** Anthropic, Glassdoor, relato propio (original leído), 18/03/2026: [glassdoor.com/Interview/Anthropic-Forward-Deployed-Engineer-…](https://www.glassdoor.com/Interview/Anthropic-Forward-Deployed-Engineer-Interview-Questions-EI_IE8109027.0,9_KO10,35.htm). El loop: una de las 6 etapas fue «bug fixing en Python en un notebook a libro abierto». [`por-empresa.md`](../../../../entrevistas/por-empresa.md).

**Lo que reporta la fuente:** Bug fixing en Python en un notebook a libro abierto. No está el notebook ni el tipo de bug.

</details>

---

[← Anterior: Parsear JSON](../../../dsa/ejercicios/nivel-2/09-parsear-json.md) · [Siguiente → Code review](07-code-review-pr.md)
