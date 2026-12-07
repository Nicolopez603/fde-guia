[Práctica](../README.md) › **Case study**

# Case study / decomposition (45 min)

Si podés aclarar un problema vago de cliente **antes** de proponer arquitectura: usuarios, datos, restricciones, MVP, métrica, y adaptarte cuando te cambian los requisitos. En los relatos FDE es la ronda que más se repite como filtro. Un candidato de Anthropic recibió «wanted more discovery depth».

Cronometrá 45 min. Los primeros **10, solo para preguntar**.

La *decomposition interview* de OpenAI (role-play: primero compañero de equipo, después cliente) es otra ronda, con su propia carpeta: [`../decomposition-interview/`](../decomposition-interview/README.md).

## Empezá acá

1. [Asignar mesas en un restaurante (20–25 min)](ejercicios/nivel-1/09-asignar-mesas.md)
2. [Priorizar tickets de un soporte L1](ejercicios/nivel-1/10-priorizar-tickets.md)

Son calentamientos inventados. Hay un [ejemplo resuelto paso a paso](ejemplos/01-conciliacion-finanzas.md) del caso inventado de conciliación financiera (spoiler; cronometrá el caso antes). El enunciado está en [System design, nivel 4](../system-design/ejercicios/nivel-4/10-conciliacion-finanzas.md).

## Ruta (nivel 1 → 4)

Los niveles son una ruta de este repo, no una rúbrica de empresa.

**Nivel 1 — Básico.** Los primeros 10 minutos: solo preguntas, entidades y un alcance chico. 20–25 min.

1. [Asignar mesas](ejercicios/nivel-1/09-asignar-mesas.md)
2. [Priorizar tickets](ejercicios/nivel-1/10-priorizar-tickets.md)

Pasá al 2 cuando: en 20–25 min hacés discovery, reformulás el dolor y dejás un modelo de 4 entidades, grabado, sin proponer un sistema gigante.

**Nivel 2 — Intermedio.** Pasar un pedido a una spec (datos, API, bordes). 45 min, los primeros 10 solo preguntas.

1. [Asignar analistas a investigaciones](ejercicios/nivel-2/03-analistas-investigaciones.md)
2. [Sistema interno tipo LinkedIn](ejercicios/nivel-2/04-sistema-interno-linkedin.md)
3. [Líneas VIP de un banco](ejercicios/nivel-2/06-banco-vip.md)

Pasá al 3 cuando: cerrás la spec en 45 min, con supuestos escritos y dos casos borde, sin que te empujen a preguntar.

**Nivel 3 — Avanzado.** Giro a mitad de caso, una falla, o discovery enterprise. El cambio de requisitos en Palantir sí está en la fuente.

1. [Discovery enterprise](ejercicios/nivel-3/07-discovery-enterprise.md)
2. [Hospital: habitaciones](ejercicios/nivel-3/01-hospital-habitaciones.md)
3. [Red de depósitos y rutas](ejercicios/nivel-3/02-red-depositos.md)
4. [SOW de una página](ejercicios/nivel-3/11-sow-una-pagina.md) (inspirado en el libro, consigna inventada)

Pasá al 4 cuando: si te cambian un requisito, reformulás y ajustás el modelo en voz alta, sin tirar todo, al menos dos veces.

**Nivel 4 — Entrevista FDE.** Caso vago a propósito, o el caso inventado largo con giro (estilo Palantir 45 min).

1. [Red de clínicas](ejercicios/nivel-4/08-red-de-clinicas.md) (caso inventado)
2. [Automotriz: agentes en varias áreas](ejercicios/nivel-4/05-automotriz-agentes.md)

Pasá cuando: dos casos de 45 min seguidos, grabados, con 10 min de preguntas al inicio y un próximo paso concreto al cierre.

## Plantilla

**Aclarar → scope → diseño → riesgos → evals → rollout**

1. **Aclarar (10 min):** qué significa el dolor, quién lo mide, cómo lo hacen hoy, qué está fuera de alcance, quién declara el éxito.
2. **Scope:** MVP de 1–2 semanas; qué no se toca (p. ej. sin escritura en el sistema core).
3. **Diseño:** entidades, APIs o exports, flujo, dónde entra un humano.
4. **Riesgos:** duplicados, cambios del mismo día, respuestas fuera de script, compliance.
5. **Evals:** cómo sabés que funciona (set de casos, precisión, regresiones).
6. **Rollout:** piloto, métrica, próximo paso con fecha.

No saltes a la arquitectura. Si te traba el arranque, el marco de cuatro pasos C.A.S.E. (aclarar, armar el flujo, marcar el hueco del producto, definir cómo lo evaluás) del [Awesome FDE Roadmap](https://github.com/pierpaolo28/Awesome-FDE-Roadmap#-the-case-framework-for-fde-interviews) sirve *después* de esos 10 minutos de preguntas, no en lugar de preguntar. Para un discovery tipo «primera semana» (por ejemplo, junto al [SOW de una página](ejercicios/nivel-3/11-sow-una-pagina.md)), la plantilla de *site survey* (relevamiento: datos, restricciones, hueco, un logro chico) está en las [Artifact Templates](https://github.com/pierpaolo28/Awesome-FDE-Roadmap#-artifact-templates-copy-paste) del mismo README: usala para practicar el artefacto, no para recitarla en la sala. Resumen y cuándo encaja en el plan: [`../../material/recursos-externos.md`](../../material/recursos-externos.md).

Preguntas que reportaron los candidatos: [banco de preguntas](../../entrevistas/preguntas-reales.md) (Case / decomposition). Materiales: [`materiales.md`](materiales.md). Log: [plantilla de log](../log-de-intentos.md).

---

[← System design](../system-design/README.md) · [Decomposition interview →](../decomposition-interview/README.md)
