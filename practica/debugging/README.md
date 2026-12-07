[Práctica](../README.md) › **Debugging**

# Debugging (encontrar y arreglar errores)

En esta ronda se evalúa si podés reproducir un problema, aislarlo, arreglarlo sin romper otra cosa y explicar por qué pasaba. Para un FDE es trabajo de todos los días: conectar con los sistemas del cliente y mantener todo funcionando después de que el sistema sale a producción. En las entrevistas aparece como una ronda propia o mezclada con la programación en vivo o con el trabajo para hacer en casa.

## Empezá acá

1. [Una prueba que falla por «me pasé por uno»](ejercicios/nivel-1/09-test-rojo-minimo.md)
2. [Leer el detalle de un error y señalar la línea que importa](ejercicios/nivel-1/10-leer-un-stack-trace.md)

Hay una [narración en voz alta con el arreglo](ejemplos/01-test-rojo-pensamiento-en-voz-alta.md) del primero. Es spoiler: reproducí el error antes de leerla.

## Ruta (del nivel 1 al 4)

Los niveles son una ruta que armamos para este sitio, no una rúbrica de ninguna empresa.

<a id="nivel-1"></a>

### Nivel 1. Básico

La plantilla en chiquito: reproducir, aislar, hacer el arreglo mínimo y dejar una prueba, en 15 a 20 minutos. Es un calentamiento; no sale de una entrevista real de FDE.

1. [Una prueba que falla](ejercicios/nivel-1/09-test-rojo-minimo.md)
2. [Leer el detalle de un error](ejercicios/nivel-1/10-leer-un-stack-trace.md)

**Pasá al nivel 2 cuando** en 20 minutos dejes pasando una prueba que fallaba y puedas explicar la causa de fondo en una frase.

<a id="nivel-2"></a>

### Nivel 2. Intermedio

Un error o una revisión sobre algo parecido a lo real (un *notebook*, un JSON, un pedido de cambios, un problema de un proyecto tuyo), en 30 a 45 minutos.

1. [Leer y validar un JSON](../dsa/ejercicios/nivel-2/09-parsear-json.md): la consigna está en la ronda de algoritmos; acá concentrate en los errores y en el JSON mal escrito
2. [Un error en un *notebook*, con documentación a mano](ejercicios/nivel-2/03-notebook-anthropic.md)
3. [Revisar un pedido de cambios](ejercicios/nivel-2/07-code-review-pr.md)
4. [Un problema de un proyecto tuyo, como si fuera una ronda](ejercicios/nivel-2/08-issue-propio.md)

**Pasá al nivel 3 cuando**, dos veces, llegues a un arreglo o a una revisión con comentarios accionables, con una prueba o una forma de reproducir el error, y lo anotes en tu registro.

<a id="nivel-3"></a>

### Nivel 3. Avanzado

Código de otra persona, a veces con IA permitida: ampliar un repositorio, arreglar la entrada de tráfico de un clúster, y explicar la causa aunque te haya ayudado un asistente.

1. [Arreglar con IA y explicar la causa](ejercicios/nivel-3/02-debug-con-ia-google.md)
2. [Un *ingress* que no deja pasar el tráfico](ejercicios/nivel-3/06-ingress-kubernetes.md)
3. [Repositorio existente: cambio de PIN y pruebas](ejercicios/nivel-3/01-pin-repo-atlassian.md)

**Pasá al nivel 4 cuando** en 45 a 60 minutos entregues el cambio mínimo con sus pruebas, o un diagnóstico, y puedas explicar el arreglo aunque te saquen la IA.

<a id="nivel-4"></a>

### Nivel 4. Como en una entrevista de FDE

Entrar sin conocerlo a un repositorio demasiado grande para leerlo entero, con el formato que se reportó en Scale AI.

1. [Encontrar un error en un repositorio gigante](ejercicios/nivel-4/04-repo-gigante-scale.md)

**Ya estás listo cuando** en 45 minutos tengas un mapa de cinco líneas de dónde está cada cosa, una forma de reproducir el error y un cambio chico o un plan que puedas defender, sin proponer reescribirlo todo.

## Plantilla

1. **Reproducir:** qué esperabas, qué pasó, y cómo hacer que pase siempre.
2. **Aislar:** achicar los datos de entrada, leer los registros, y armar una hipótesis.
3. **Arreglar:** el cambio mínimo; si el reloj corre, nada de reorganizar código de más.
4. **Probar:** una prueba que falle sin el arreglo y pase con él, y comprobar que no se rompió otra cosa.
5. **Explicar:** la causa de fondo en una frase, y cómo lo vigilarías en producción (un registro, una alerta o una evaluación).

Relatos de esta ronda (Palantir, Google, Anthropic, Scale y otras): [preguntas reales](../../entrevistas/preguntas-reales.md) y [entrevistas por empresa](../../entrevistas/por-empresa.md). Materiales: [`materiales.md`](materiales.md). Para anotar cada práctica: [plantilla de registro](../log-de-intentos.md).

---

[← Decomposition interview](../decomposition-interview/README.md) · [Behavioral STAR →](../behavioral-star/README.md)
