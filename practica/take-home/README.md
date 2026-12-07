[Práctica](../README.md) › **Take-home**

# Take-home

Si entregás algo que se puede correr en una máquina limpia, con README, tests y decisiones escritas, en el tiempo que te dieron. Silver describe take-homes de unas 4–16 h (cifra de Silver) y una hora de review. Fuente: [Guía de takehomes](https://docs.silver.dev/interview-ready/takehomes/guia-de-takehomes).

Si no corre, no lo mandes.

## Empezá acá

1. [CLI de 60–90 min con README y un test](ejercicios/nivel-1/06-mini-cli.md)

Hay una [estructura de entrega modelo](ejemplos/01-estructura-entrega-mini-cli.md) (spoiler; armá la tuya antes si vas a cronometrar).

## Ruta (nivel 1 → 4)

Los niveles son una ruta de este repo, no una rúbrica de empresa.

**Nivel 1 — Básico.** Un entregable chico y completo: un CLI, README y tests, en 60–90 min. Calentamiento inventado.

1. [Mini CLI `validate-config`](ejercicios/nivel-1/06-mini-cli.md)

Pasá al 2 cuando: otra persona podría seguir solo el README y correr los tests en una máquina limpia.

**Nivel 2 — Intermedio.** Un entregable de 2–6 h, acotado: un cliente de API, o un take-home corto con demo de 5 min (formato Cognition; el plazo corto está en el relato).

1. [Cliente de una API](ejercicios/nivel-2/04-api-client-anthropic.md)
2. [Calidad de código + demo](ejercicios/nivel-2/05-calidad-cognition.md)

Pasá al 3 cuando: el repo corre, el README alcanza, y ensayás un walkthrough de 5 min sin leer el código línea por línea.

**Nivel 3 — Avanzado.** 4–8 h: elegir features, un agente con tools, observabilidad, y un self-review de 1 h.

1. [Features en un repo de soporte agéntico + review](ejercicios/nivel-3/02-features-repo-sierra.md)
2. [Agente de recetas con tools](ejercicios/nivel-3/01-agente-recetas-elevenlabs.md)

Pasá al 4 cuando: recortás alcance a tiempo, las features que prometiste cierran, y el self-review nombra lo débil con honestidad.

**Nivel 4 — Entrevista FDE.** Take-home largo + defensa (búsqueda semántica / intención, formato OpenAI). 8–15 h de práctica y una defensa de 30–45 min.

1. [Búsqueda semántica sobre productos](ejercicios/nivel-4/03-busqueda-semantica-amazon.md)

Pasá cuando: el prototipo corre, hay un eval set chico, y en la defensa explicás especificidad vs. recall sin esconder fallos.

## Plantilla

1. **Aclarar** el brief: qué es MVP, qué queda afuera, supuestos por escrito.
2. **README:** cómo correrlo, arquitectura en un párrafo, decisiones y trade-offs, límites conocidos.
3. **Código que corre** en un paso (`make`, script, o docker-compose mínimo).
4. **Tests** de lo crítico (tools, edge cases, un eval chico si es un agente).
5. **Notas de review:** qué harías con más tiempo.
6. Antes de enviar: cloná en limpio y seguí el README.

Materiales: [`materiales.md`](materiales.md). Log: [`intentos/LOG.template.md`](intentos/LOG.template.md).

---

[← Cliente en inglés](../cliente-en-ingles/README.md) · [Portfolio →](../../portfolio/README.md)
