# Por qué rechazan y qué elogian

Lo que los candidatos contaron que les elogiaron y por qué quedaron afuera. Cada punto tiene dos partes:

- **Qué pasó:** lo que dice el relato, con su fuente.
- **Cómo suena:** un ejemplo de respuesta floja y otra mejor. **Estos ejemplos son inventados** para que se entienda la idea. Usan consignas reales del [banco de preguntas](preguntas-reales.md), pero ninguna fuente cuenta las frases textuales.

## Lo que destacaron

### Adaptarse cuando te cambian los requisitos

**Qué pasó:** en Palantir, un candidato cambió de enfoque dos veces durante la decomposition y le dieron la oferta igual (comentario en Reddit, 02/2026). Lo que se evalúa es cómo reaccionás al cambio, no acertar a la primera.

**Cómo suena** (consigna: [asignar habitaciones en un hospital](../practica/case-study/ejercicios/nivel-3/01-hospital-habitaciones.md); el entrevistador agrega «ahora la urgencia pesa más que el departamento»):

- Floja: «Uh, entonces esto no sirve. Empiezo de nuevo.»
- Mejor: «Bien. El modelo de datos sigue igual; lo que cambia es la regla de prioridad. Hoy ordeno por departamento; paso a ordenar por urgencia y uso el departamento para desempatar. Lo que se rompe es que un paciente urgente puede quedar en un piso que no es el suyo. ¿Eso es aceptable?»

### Explicar cada decisión con lo que necesita el cliente

**Qué pasó:** en la defensa del take-home de OpenAI le preguntaron por qué tomó cada decisión y qué tan específica tenía que ser la búsqueda. Lo que valoraron fue que atara cada decisión al uso real (relato propio, 05/2026).

**Cómo suena** (consigna: búsqueda semántica sobre productos de Amazon):

- Floja: «Usé embeddings porque es lo que se usa.»
- Mejor: «La gente busca cosas como "algo para regalar a alguien que corre". Eso no tiene palabras clave exactas, por eso usé embeddings. Para búsquedas con marca o modelo, sumé un filtro por texto exacto, porque ahí el usuario sí sabe lo que quiere.»

### Comunicar con claridad aunque el código no salga

**Qué pasó:** en Google, a un candidato no le salió el código completo, pero fue explicando lo que pensaba y el entrevistador lo fue guiando (relato propio, 04/2026).

**Cómo suena:**

- Floja: quedarte en silencio cinco minutos mirando el editor.
- Mejor: «Estoy trabado en cómo recorrer el árbol sin repetir nodos. Mi idea es guardar los visitados en un set. Si no llego, lo que falta es el caso de la raíz vacía.»

### Proponer controles de ingeniería, no «un mejor prompt»

**Qué pasó:** en el diseño de un agente de fraude en Anthropic, valoraron proponer controles concretos en lugar de confiar en que el modelo se porte bien (AgenticPrep, sin fecha).

**Cómo suena** (consigna: [agente de revisión de fraude con auditoría](../practica/system-design/ejercicios/nivel-4/03-agente-fraude-auditoria.md)):

- Floja: «Le pongo en el prompt que no bloquee cuentas sin estar seguro.»
- Mejor: «El agente solo puede leer y proponer. Bloquear una cuenta necesita que una persona apruebe, y cada acción queda registrada con quién la aprobó y por qué.»

### Discrepar con argumentos en la ronda de valores

**Qué pasó:** en la ronda de valores de Anthropic valoraron que el candidato discrepara con argumentos, en lugar de decir lo que suponía que querían escuchar (AgenticPrep, sin fecha).

**Cómo suena** (pregunta: «¿cuándo cambiaste de opinión sobre algo importante?»):

- Floja: «Siempre estoy de acuerdo con la misión de la empresa.»
- Mejor: «Pensaba que había que lanzar rápido y corregir después. Cambié de idea cuando un error nuestro le costó una semana de trabajo a un cliente. Hoy sigo prefiriendo lanzar rápido, pero con un plan para volver atrás.»

### Que te importe más el resultado que lo que construiste

**Qué pasó:** en un panel del 28/05/2026, el líder de FDE de OpenAI dijo que busca gente capaz de tirar su propio trabajo si nadie lo usa.

**Cómo suena** (pregunta: «contame un proyecto del que estés orgulloso»):

- Floja: «Armé una arquitectura de microservicios muy prolija.»
- Mejor: «Armé un dashboard que nadie abría. Hablé con dos usuarios, me di cuenta de que lo que necesitaban era un mail diario con tres números, y tiré el dashboard.»

## Por qué quedaron afuera

### Diseñar antes de entender el problema

**Qué pasó:** en Anthropic, un candidato saltó a la arquitectura sin terminar el discovery. El feedback fue «wanted more discovery depth» (AgenticPrep). Es el error que más se repite en todo el material.

**Cómo suena** (consigna: «A bank wants to improve its VIP contact service lines. What would you do?», [Wonderful](../practica/case-study/ejercicios/nivel-2/06-banco-vip.md)):

- Floja: «Pondría un agente de IA con RAG sobre la base de conocimiento del banco.»
- Mejor: «Antes de proponer algo: ¿qué significa "mejorar" para ustedes, menos espera o más resolución en la primera llamada? ¿Cuántas llamadas hay por día? ¿Qué pasa hoy cuando un cliente VIP llama?»

### No mostrar autonomía

**Qué pasó:** en ElevenLabs, en el diseño de un sistema de permisos, el feedback fue «esperaban más autonomía» (Glassdoor, 2025).

**Cómo suena:**

- Floja: «¿Querés que lo haga con roles o con permisos por archivo?»
- Mejor: «Voy a usar permisos por carpeta que se heredan, porque es lo más simple de explicarle a un usuario. Si después hace falta un permiso puntual por archivo, se agrega encima.»

### No estar alineado con la misión

**Qué pasó:** en Palantir, uno de los candidatos quedó afuera por no estar alineado con la misión, por ejemplo con el trabajo de defensa en el track de gobierno.

**Qué hacer:** antes del proceso, decidí si de verdad te sirve trabajar en lo que hace esa empresa. Si dudás, es mejor decirlo con honestidad que fingir entusiasmo.

### Usar mal el tiempo de una ronda con corte estricto

**Qué pasó:** en el coding screen de Palantir (30 minutos con corte estricto), un candidato charló 10 minutos antes de arrancar y no llegó. En Anthropic, otro pulió de más el primer nivel de un ejercicio de 4 niveles y se quedó sin tiempo (AgenticPrep).

**Cómo suena:**

- Floja: dejar el primer nivel perfecto, con todos los casos borde, antes de mirar el segundo.
- Mejor: «Esto anda para el caso normal. Anoto que falta validar la entrada vacía y paso al nivel 2; si me sobra tiempo, vuelvo.»

### Rechazos sin explicación

**Qué pasó:** varios candidatos llegaron a la última entrevista y los rechazaron sin feedback (r/cscareerquestions, 2026; Wonderful, 11/2026). No siempre es algo que hiciste mal: a veces el puesto se cierra o eligen a otra persona.

## Errores que repiten las guías de preparación

Las guías de Aced, FDE Club y Sundeep Teki suman errores que coinciden con los relatos:

| Error | Floja | Mejor |
| --- | --- | --- |
| Decir «nosotros» en vez de «yo» | «Migramos el sistema en dos meses.» | «Yo diseñé el plan de migración y escribí los scripts; el equipo hizo las pruebas.» |
| Quedarte callado mientras pensás | Silencio largo | «Dame un minuto: estoy comparando dos opciones.» |
| Ser vago sobre cómo sabés que funciona | «Anduvo bien.» | «Bajaron los tickets de soporte de 40 a 15 por semana.» |
| Prometer de más en el role-play con el cliente | «Sí, lo tenemos para el viernes.» | «Para el viernes puedo mostrarte un prototipo; la versión final depende de que nos den acceso a los datos.» |
| Contar historias sin un resultado medible | Termina en «y quedó bien» | Termina con un número, una fecha o lo que cambió para el usuario |

Para practicar estos puntos: [case study](../practica/case-study/README.md), [behavioral STAR](../practica/behavioral-star/README.md) y [cliente en inglés](../practica/cliente-en-ingles/README.md).

---

[← Banco de preguntas reales](preguntas-reales.md) · [Práctica →](../practica/README.md)
