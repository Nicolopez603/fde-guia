[Práctica](../README.md) › **Decomposition interview**

# Decomposition interview (role-play)

Una ronda en la que **desarmás un problema en partes**, decidís en voz alta qué va primero y le explicás el mismo plan a dos públicos distintos. No es lo mismo que el [case study](../case-study/README.md) de 45 minutos, donde el foco es indagar antes de diseñar. Acá el formato es una conversación actuada (*role-play*).

La fuente es Gregor Ojstersek, [Inside OpenAI's Forward Deployed Engineer Role](https://newsletter.eng-leadership.com/p/inside-openais-forward-deployed-engineer) (15/8/2026), entrevista a Colin Jarvis (Global Head of FDE, OpenAI). En ese artículo, la etapa final de entrevistas (el *onsite*) tiene unas 4 entrevistas: diseño de sistemas, una charla técnica en profundidad sobre un problema que ya resolviste (*technical deep dive*), la **decomposition interview**, y una sobre valores y cultura junto con quien sería tu jefe. En la decomposition, el entrevistador primero hace de **compañero de equipo** y después de **cliente**. El candidato tiene que priorizar rápido y explicarle la solución a cada uno. Colin dice que a quien viene de ingeniería más tradicional esto le puede resultar incómodo, justamente porque hay que decidir qué importa primero.

Esta carpeta **no es el enunciado oficial** de OpenAI. Las consignas son inventadas, etiquetadas, para ensayar ese formato.

## Empezá acá

1. Leé [qué evalúa y cómo prepararla](#qué-evalúa) (un minuto).
2. Pedile a alguien que haga de entrevistador con el guion (está en cada consigna, debajo de un spoiler). Si practicás solo, leé el guion en otra pestaña y cronometrá igual.
3. Arrancá por [Hojasur RR.HH.](ejercicios/nivel-2/01-hojasur-licencias.md) (25 min). Después, [FaroLogística](ejercicios/nivel-3/02-farologistica-demoras.md) (45 min).

Hay un [ejemplo resuelto](ejemplos/01-farologistica-demoras.md) de FaroLogística (spoiler: cronometrá el ejercicio antes).

## Ruta (nivel 2 → 4)

Los niveles son una ruta de este repo, no una rúbrica de empresa. No hay nivel 1: el formato ya pide cambiar de registro a mitad de camino.

<a id="nivel-2"></a>

**Nivel 2 — Intermedio.** Un solo problema, un cambio de prioridad chico. 25 min.

1. [Licencias mal derivadas (Hojasur RR.HH.)](ejercicios/nivel-2/01-hojasur-licencias.md)

Pasá al 3 cuando: en 25 min priorizás en voz alta, le explicás el mismo recorte al compañero y al cliente, y no te trabás cuando te piden algo para esta semana.

<a id="nivel-3"></a>

**Nivel 3 — Avanzado.** Giro a mitad (por ejemplo, se cae un permiso). 45 min.

1. [Avisos de demora (FaroLogística)](ejercicios/nivel-3/02-farologistica-demoras.md)

Pasá al 4 cuando: el cambio de prioridad no te hace tirar el plan entero, y el cliente se va con un próximo paso concreto.

<a id="nivel-4"></a>

**Nivel 4 — Como en una entrevista de FDE.** Dos dolores a la vez y un veto a mitad de ronda. 45 min.

1. [Reclamos y un corte (Alba Energía)](ejercicios/nivel-4/03-alba-energia-reclamos.md)

Pasá cuando: dos simulacros de 45 min, uno en inglés en la fase cliente, con el cambio de registro audible.

## Qué evalúa

Rúbrica de **práctica de este repo**, no una rúbrica oficial de OpenAI ni de otra empresa.

| Se mira | Se ve bien | Se ve flojo |
| --- | --- | --- |
| Priorizar | Decís qué entra esta semana, qué queda afuera, y por qué | Querés resolver todo, o no decís el recorte en voz alta |
| Compañero de equipo | Hablás de trade-offs, evals, riesgos y un recorte técnico | Te vas a un diseño enorme, o no decís cómo sabrías que funciona |
| Cliente | Misma idea, en su idioma; un próximo paso con dueño y fecha | Jerga, o un plan que el cliente no podría repetir |
| Giro | Reformulás y ajustás; no tirás todo | Te trabás, o prometés lo que el giro acaba de prohibir |

### Las 7 señales de la guía externa

Otra rúbrica, publicada y citada, no oficial de OpenAI: [pingananth/fde-decomp-interview-guide](https://github.com/pingananth/fde-decomp-interview-guide) (MIT; leída el 6/12/2026). Está pensada sobre todo para un *decomposition* clásico (problema vago, sin el role-play compañero → cliente). No reemplaza la tabla de arriba; la usamos como contraste. Resumen en palabras propias:

1. **Aclarar antes de resolver.** Débil: proponer una solución en los primeros dos minutos. El fallo que más marca la guía es saltar a «armaría un dashboard». Eso pega con nuestro «preguntas primero» y con no irse al build.
2. **Descomponer sin solaparse y sin dejar huecos** (en inglés lo llaman MECE). Acá es más explícito que en nuestra tabla: no basta priorizar, también hay que partir el problema en pedazos que no se pisen.
3. **Manejar supuestos.** Decir qué estás asumiendo, y qué pasaría si no es así.
4. **Trade-offs en voz alta.** Encaja con la fase de compañero de equipo.
5. **Casos borde y modos de falla.** Encaja con «cómo sabrías que funciona» y con no vender un plan frágil.
6. **Mapear restricciones.** Datos, acceso, compliance, tiempo: lo que no se puede tocar. Encaja con el giro (no prometás lo que acaba de quedar prohibido) y con el recorte.
7. **Narrar bajo presión.** Seguir pensando en voz alta cuando el problema se complica. Complementa el cambio de registro audible y el «no te trabés» del giro.

La guía no es un checklist de sí/no: ubica cada señal en débil / adecuado / fuerte, y dice que la mayoría queda «adecuado» en cuatro o cinco y «débil» en el resto. Para practicarlo: en los primeros minutos no ofrezcas un dashboard ni un sistema; preguntá. El resto, con las consignas de esta carpeta.

El consejo de prep de Colin, en el mismo artículo, es más amplio que esta ronda (también sirve para el *technical deep dive* y el system design): agarrá un problema de referencia práctico (por ejemplo, atención al cliente), preguntate qué palancas tenés, dónde falla y qué cambiar; acotá el problema, armá una primera versión, medí con una evaluación y mejoralo de a poco. Eso está armado como proyecto en [`../../portfolio/evals-atencion-al-cliente.md`](../../portfolio/evals-atencion-al-cliente.md).

## Plantilla (en la sala)

1. **Aclarar (unos minutos):** quién duele, cómo lo hacen hoy, qué es éxito esta semana, qué está fuera. No propongas un dashboard ni una solución en los primeros dos minutos (antipatrón de la [guía de *decomposition*](https://github.com/pingananth/fde-decomp-interview-guide); ver [arriba](#las-7-señales-de-la-guía-externa)).
2. **Recorte:** una primera versión; qué no se toca.
3. **Fase compañero:** el cómo (flujo, tools, dónde entra un humano, cómo lo medís).
4. **Cambio de registro:** el mismo plan, sin el despiece interno, con un próximo paso.
5. **Si te cambian la prioridad:** repetí el destino, ajustá el recorte, no reescribas todo.

Materiales: [`materiales.md`](materiales.md). Log: [plantilla de log](../log-de-intentos.md).

---

[← Case study](../case-study/README.md) · [Debugging →](../debugging/README.md)
