[fde](../README.md) › [Portfolio](README.md) › **Evals de atención al cliente**

# Proyecto: evals sobre un benchmark de atención al cliente

Un plan para armar, medir e iterar un agente de atención al cliente sobre un **benchmark público**, y poder contarlo en un *technical deep dive* (la ronda en la que te piden un problema que ya resolviste).

Sale del consejo de prep de Colin Jarvis (Global Head of FDE, OpenAI), en Gregor Ojstersek, [Inside OpenAI's Forward Deployed Engineer Role](https://newsletter.eng-leadership.com/p/inside-openais-forward-deployed-engineer) (15/8/2026): agarrá un benchmark práctico (por ejemplo, atención al cliente), preguntate qué palancas tenés, dónde falla y qué cambiar; acotá el problema, armá una primera versión, creá un eval para medir e iterá. Eso, dice, es el corazón del rol y también una forma de prepararse para el deep dive y el system design.

Este documento es un **plan**, no un resultado corrido. No hay scores acá, y no se inventan.

> [!NOTE]
> Si ya tenés un sistema propio en producción, podés aplicar el mismo método ahí (un set fijo, una medición, una palanca por vez). Este proyecto usa un benchmark público para que el trabajo se pueda mostrar sin datos de un cliente.

## En esta página

- [El benchmark](#el-benchmark)
- [Qué vas a hacer](#qué-vas-a-hacer)
- [Entregables](#entregables)
- [Cuándo está terminado](#cuándo-está-terminado)
- [Esfuerzo y costo](#esfuerzo-y-costo)
- [Cómo contarlo en el technical deep dive](#cómo-contarlo-en-el-technical-deep-dive)
- [Material relacionado](#material-relacionado)

## El benchmark

**τ-bench 2** (también escrito *tau2-bench* o τ²-bench), de Sierra Research: un framework para evaluar agentes de atención al cliente que usan tools y hablan con un usuario simulado, en dominios como aerolínea, retail y telecom.

- Repo: [https://github.com/sierra-research/tau2-bench](https://github.com/sierra-research/tau2-bench) — comprobado el 5/12/2026 (HTTP 200; el API de GitHub lo listaba activo, último push el 4/12/2026).
- Leaderboard público: [https://taubench.com](https://taubench.com) (HTTP 200, 5/12/2026).
- Paper: [arXiv:2506.07982](https://arxiv.org/abs/2506.07982).
- Blog de Sierra: [Benchmarking agents in collaborative real-world scenarios](https://sierra.ai/blog/benchmarking-agents-in-collaborative-real-world-scenarios).

El repo original [sierra-research/tau-bench](https://github.com/sierra-research/tau-bench) sigue en línea, pero su README avisa que esas tareas están desactualizadas y apunta al repo actual. Trabajá sobre **tau2-bench**.

En la versión 2.0 (release del 19/10/2026, según las [releases del repo](https://github.com/sierra-research/tau2-bench/releases)), el benchmark de texto `text-v1` cubre 6 idiomas × 3 dominios, 50 tareas fijas por celda (900 llamados a 1 trial). Eso es mucho para un primer pase de portfolio. El propio [getting started](https://github.com/sierra-research/tau2-bench/blob/main/docs/getting-started.md) muestra corridas chicas por dominio, por ejemplo:

```bash
tau2 run --domain airline --agent-llm gpt-4.1 --user-llm gpt-4.1 \
  --num-trials 1 --num-tasks 5
```

Los nombres de modelo y los flags pueden cambiar: antes de correr, mirá el README y el getting started **del commit o del tag que vayas a usar**. Empezá en **texto**, no en voz: la voz pide APIs realtime y más costo.

## Qué vas a hacer

1. **Acotá el problema.** Un dominio (por ejemplo `airline` o `retail`), en inglés o en español, en modo texto. Fijá un set de tareas y no lo cambies entre iteraciones (las mismas IDs, el mismo trial count). Un arranque razonable: 5 tareas para verificar que corre; después un set fijo de 15–20 (o las 50 de un dominio, si el tiempo y el presupuesto te dan). Anotá el tag o el commit del repo.
2. **Primera versión (baseline).** Un agente lo más simple que el framework permita (el del propio repo, o un wrapper mínimo). Corré el set. Guardá el score, los traces y 5–10 fallas leídas a mano: ¿falló la tool, la política, el idioma, una alucinación, un usuario simulado difícil?
3. **Elegí palancas.** Las que nombra el consejo de Colin, en criollo: qué podés cambiar. En este banco, típicamente: el *prompt* / la política que le das al agente, las *tools* (cómo se llaman y qué devuelven), el *retrieval* si el dominio lo usa (por ejemplo conocimiento de banca, si más adelante lo tocás), el **modelo**, y el **costo** (mismo set, menos tokens o un modelo más chico, sin tirar la calidad al piso). **Una palanca por iteración**, o no vas a saber qué movió el número.
4. **Medí de nuevo** sobre el **mismo** set. Anotá antes / después, y lo que no mejoró.
5. **Documentá.** Una tabla, las fallas que arreglaste, una que no pudiste, y las decisiones que no tomarías otra vez.

No persigas el número del leaderboard como si fuera el entregable. El entregable es el **método**: acotar, medir, cambiar una cosa, volver a medir.

## Entregables

Un repo chico (o una carpeta tuya, no hace falta que viva dentro de este repo) con:

1. Un README que explique el recorte (dominio, idioma, tag de tau2-bench, tamaño del set, modelo del agente y del usuario simulado).
2. Cómo reproducir la corrida (comandos; un `--dry-run` primero, como documenta el repo).
3. Resultados del baseline y de cada iteración (tabla; traces o un resumen de traces, sin pegar secretos ni API keys).
4. Un log de palancas: qué cambiaste, por qué, qué pasó.
5. Una página corta (una a dos pantallas) para el deep dive: el problema, el recorte, el antes/después, una falla que te enseñó algo, qué harías con más tiempo.

## Cuándo está terminado

Está **terminado para portfolio** cuando se cumple todo esto:

- El set está fijado y se puede volver a correr.
- Hay un baseline y **al menos dos** iteraciones con una palanca distinta cada una.
- Hay un antes/después en el mismo set, aunque la segunda iteración no haya ganado.
- Leíste fallas a mano (no solo el número agregado).
- Un desconocido podría repetir la corrida leyendo el README, sin escribirte.
- No hay keys, ni datos de un cliente real, ni cifras inventadas.

No hace falta completar las 900 tareas de `text-v1`, ni voz, ni subir al leaderboard (eso es opcional y tiene sus propias reglas en el repo).

## Esfuerzo y costo

**Esfuerzo (orden de magnitud, no un dato de OpenAI ni de Sierra):** el setup, un `--dry-run` y 5 tareas caben en una tarde si el entorno no se pelea. Un baseline documentado en un set fijo de 15–20 tareas, más dos iteraciones y el writeup, es más un trabajo de **varios bloques de fin de semana** que de un solo día. El set de 50 tareas de un dominio, o un idioma más, suma corridas y lectura de traces. No es un número de horas oficial.

**Costo de API:** no invento un total. Cada tarea suele involucrar al menos dos modelos (el agente y el *user simulator*), y a veces un juez. El precio depende del proveedor, del modelo, de cuántos *tokens* salgan por diálogo y de cuántas tareas × trials corras. La voz es otra tarifa. Antes de una corrida grande:

- Mirá la página oficial de precios del proveedor el día que corras. Para OpenAI, la página redirige a [https://openai.com/business/pricing/#api](https://openai.com/business/pricing/#api) (el path `/api/pricing/` dio 308 a esa URL el 5/12/2026). Otros proveedores tienen la suya.
- Empezá con `--dry-run` y con pocas tareas, como documenta el getting started.
- Anotá en el README el modelo y la fecha de la corrida, no un «esto sale X dólares» sacado de memoria.

## Cómo contarlo en el technical deep dive

En el loop que describe el artículo, una de las entrevistas onsite es un *technical deep dive* de un problema que ya resolviste. Este proyecto está pensado para esa sala (también ayuda en system design, cuando hablás de evals).

Una estructura posible, 8–12 min:

1. **El problema, en una frase.** Un agente de atención tiene que seguir una política, usar tools y no inventar, frente a un usuario simulado.
2. **El recorte.** Un dominio, un set fijo, texto, este tag del benchmark. Qué dejaste afuera (voz, los otros dominios).
3. **El baseline y las fallas.** Dos o tres modos de falla reales, no un promedio vacío.
4. **Lo que cambiaste.** Una palanca, el efecto; otra palanca, el efecto. Incluí algo que **no** mejoró.
5. **Cómo lo sabés.** El mismo set, el mismo criterio de éxito del benchmark, más la lectura de traces.
6. **Qué harías en un cliente.** Cómo trasladarías el método (set de casos, palancas, no tocar todo a la vez). Sin inventar un caso real.

En inglés, un arranque posible (ensayalo con tus números, no con cifras de esta página):

«I took a public customer-service benchmark, frozen a task set, and treated it like a customer problem. I shipped a thin baseline, read the failures, and moved one lever at a time. Here's what improved, what didn't, and how I'd apply the same loop if the policy and the tools were the customer's.»

## Material relacionado

- La ronda de [decomposition interview](../practica/decomposition-interview/README.md) (el otro formato que describe el mismo artículo).
- Video de Colin Jarvis en Altimeter Capital, [FDE's Eval Driven Development](https://www.youtube.com/watch?v=cBD7_R-Cizg&t=540s) (09:00, `t=540s`) y [Customer Service across Klarna and T Mobile](https://www.youtube.com/watch?v=cBD7_R-Cizg&t=630s) (10:30, `t=630s`); capítulos verificados el 5/12/2026. Es una charla de 26/11/2025, no el artículo de agosto de 2026; complementa el tema de evals, no reemplaza el plan de arriba.
- System design de esta carpeta, cuando el giro es calidad o costo: por ejemplo [costo de un workload de LLM](../practica/system-design/ejercicios/nivel-3/13-costo-workload-llm.md).

---

[← Portfolio](README.md)
