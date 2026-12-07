[Práctica](../README.md) › **Debugging**

# Debugging

Si podés reproducir un problema, aislarlo, arreglarlo sin romper el resto, y explicar la causa. En FDE es el trabajo del día a día (integración con sistemas del cliente, operación después del go-live). En entrevistas aparece como ronda propia o mezclada con live coding / take-home.

## Empezá acá

1. [Un test unitario rojo (off-by-one)](ejercicios/nivel-1/09-test-rojo-minimo.md)
2. [Leer un stack trace y señalar la línea](ejercicios/nivel-1/10-leer-un-stack-trace.md)

Hay una [narración en voz alta y el fix](ejemplos/01-test-rojo-pensamiento-en-voz-alta.md) del primero (spoiler; reproducí el rojo antes).

## Ruta (nivel 1 → 4)

Los niveles son una ruta de este repo, no una rúbrica de empresa.

**Nivel 1 — Básico.** La plantilla en chiquito: reproducir, aislar, un fix mínimo, un test. 15–20 min. Es un calentamiento: no sale de una entrevista real de FDE.

1. [Test rojo mínimo](ejercicios/nivel-1/09-test-rojo-minimo.md)
2. [Leer un stack trace](ejercicios/nivel-1/10-leer-un-stack-trace.md)

Pasá al 2 cuando: en 20 min dejás un test que fallaba y ahora pasa, y explicás la causa raíz en una frase.

**Nivel 2 — Intermedio.** Un bug o un review en un artefacto realista (notebook, JSON, un PR, un issue tuyo), 30–45 min.

1. [Parsear JSON](../dsa/ejercicios/nivel-2/09-parsear-json.md): la consigna está en DSA; acá practicá los errores y el JSON mal formado
2. [Bug en un notebook, a libro abierto](ejercicios/nivel-2/03-notebook-anthropic.md)
3. [Code review de un PR](ejercicios/nivel-2/07-code-review-pr.md)
4. [Un issue tuyo, como si fuera una ronda](ejercicios/nivel-2/08-issue-propio.md)

Pasá al 3 cuando: llegás a un fix o a un review accionable, con un test o un repro, y lo logueás, dos veces.

**Nivel 3 — Avanzado.** Código ajeno, a veces con IA: extender un repo, un ingress, explicar la causa aunque hayas usado un asistente.

1. [Debug con IA y explicar la causa](ejercicios/nivel-3/02-debug-con-ia-google.md)
2. [Un ingress que no rutea](ejercicios/nivel-3/06-ingress-kubernetes.md)
3. [Repo existente: cambio de PIN y tests](ejercicios/nivel-3/01-pin-repo-atlassian.md)

Pasá al 4 cuando: en 45–60 min entregás el cambio mínimo + tests o un diagnóstico, y podés explicar el arreglo si te «apagan» la IA.

**Nivel 4 — Entrevista FDE.** Entrar en frío a un repo que no podés leer entero (formato Scale).

1. [Debuggear un repo gigante](ejercicios/nivel-4/04-repo-gigante-scale.md)

Pasá cuando: en 45 min tenés un mapa de 5 líneas, un repro y un cambio chico o un plan defendible, sin proponer un rewrite.

## Plantilla

1. **Reproducir:** qué esperabas, qué viste, cómo lo disparás de forma estable.
2. **Aislar:** reducir inputs, leer logs/traces, formar una hipótesis.
3. **Arreglar:** el cambio mínimo; no refactors de más si el timer corre.
4. **Testear:** un test que falle sin el fix y pase con él; regresiones.
5. **Explicar:** causa raíz en una frase, y cómo lo vigilarías en producción (log, alerta, eval).

Relatos (Palantir, Google, Anthropic, Scale, etc.): [preguntas reales](../../entrevistas/preguntas-reales.md) y [loops](../../entrevistas/por-empresa.md). Materiales: [`materiales.md`](materiales.md). Log: [plantilla de log](../log-de-intentos.md).

---

[← Decomposition interview](../decomposition-interview/README.md) · [Behavioral STAR →](../behavioral-star/README.md)
