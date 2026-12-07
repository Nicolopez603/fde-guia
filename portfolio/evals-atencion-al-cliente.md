[fde](../README.md) › [Portfolio](README.md) › **Evals de atención al cliente**

# Proyecto: medir y mejorar un agente de atención al cliente

Un plan para armar un agente de atención al cliente, medir qué tan bien funciona sobre una **prueba pública** y mejorarlo paso a paso. Una prueba así, con tareas fijas y una forma fija de puntuar, se llama *benchmark*. La idea es tener algo concreto que contar en el *technical deep dive*, la ronda en la que te piden que expliques en detalle un problema que ya resolviste.

La idea sale del consejo que da Colin Jarvis, que dirige el equipo FDE de OpenAI, en la entrevista de Gregor Ojstersek [*Inside OpenAI's Forward Deployed Engineer Role*](https://newsletter.eng-leadership.com/p/inside-openais-forward-deployed-engineer) (agosto de 2026). Su consejo: tomá una prueba práctica, por ejemplo de atención al cliente; preguntate qué cosas podés ajustar, dónde falla y qué cambiarías; acotá el problema, armá una primera versión, creá una forma de medirla y mejorala de a poco. Según él, eso es el corazón del rol y también una buena forma de prepararse para el *technical deep dive* y para la ronda de diseño de sistemas.

Esta página es un **plan**, no un resultado. No hay puntajes acá, y no hay que inventarlos.

> [!NOTE]
> Si ya tenés un sistema propio funcionando, podés aplicar el mismo método ahí: un conjunto fijo de casos, una medición y un cambio por vez. Este proyecto usa una prueba pública para que puedas mostrar el trabajo sin datos de ningún cliente.

## En esta página

- [La prueba pública](#la-prueba-publica)
- [Qué vas a hacer](#que-vas-a-hacer)
- [Qué tenés que entregar](#que-tenes-que-entregar)
- [Cuándo está terminado](#cuando-esta-terminado)
- [Cuánto trabajo y cuánta plata lleva](#cuanto-trabajo-y-cuanta-plata-lleva)
- [Cómo contarlo en la entrevista](#como-contarlo-en-la-entrevista)
- [Material relacionado](#material-relacionado)

## La prueba pública

Vamos a usar **τ-bench 2** (también escrito *tau2-bench* o τ²-bench), de Sierra Research. Es un conjunto de herramientas para evaluar agentes de atención al cliente: el agente tiene que usar herramientas (por ejemplo, consultar una reserva) y conversar con un usuario simulado por otro modelo, en rubros como aerolíneas, comercio minorista y telefonía.

- Repositorio: [sierra-research/tau2-bench](https://github.com/sierra-research/tau2-bench).
- Tabla pública de resultados: [taubench.com](https://taubench.com).
- Artículo académico: [arXiv:2506.07982](https://arxiv.org/abs/2506.07982).
- Publicación de Sierra que lo presenta: [*Benchmarking agents in collaborative real-world scenarios*](https://sierra.ai/blog/benchmarking-agents-in-collaborative-real-world-scenarios).

El repositorio original, [sierra-research/tau-bench](https://github.com/sierra-research/tau-bench), sigue publicado, pero su README avisa que esas tareas quedaron viejas y manda al repositorio nuevo. Trabajá con **tau2-bench**.

En la versión 2.0, publicada en octubre de 2026 según la [lista de versiones del repositorio](https://github.com/sierra-research/tau2-bench/releases), la prueba de texto completa (`text-v1`) cubre 6 idiomas y 3 rubros, con 50 tareas fijas en cada combinación: 900 conversaciones si corrés cada tarea una sola vez. Es mucho para una primera pasada. La propia [guía de inicio](https://github.com/sierra-research/tau2-bench/blob/main/docs/getting-started.md) muestra corridas chicas de un solo rubro, por ejemplo:

```bash
tau2 run --domain airline --agent-llm gpt-4.1 --user-llm gpt-4.1 \
  --num-trials 1 --num-tasks 5
```

Este comando corre 5 tareas del rubro aerolíneas, una vez cada una, usando el mismo modelo para el agente y para el usuario simulado. Los nombres de los modelos y de las opciones pueden cambiar: antes de correr, mirá el README y la guía de inicio **de la versión exacta que vayas a usar**. Empezá con texto y no con voz, porque la voz necesita otras APIs y cuesta más.

## Qué vas a hacer

1. **Acotá el problema.** Elegí un rubro (por ejemplo, aerolíneas o comercio), un idioma (inglés o castellano) y solo texto. Elegí un conjunto de tareas y no lo cambies entre una prueba y otra: las mismas tareas, la misma cantidad de repeticiones. Un buen arranque es correr 5 tareas para ver que todo funciona y después fijar un conjunto de 15 a 20 (o las 50 de un rubro, si te dan el tiempo y la plata). Anotá qué versión del repositorio usaste.
2. **Armá una primera versión, que va a ser tu punto de partida.** Usá el agente más simple que permita la herramienta (el que trae el repositorio, o uno mínimo hecho por vos). Corré el conjunto de tareas. Guardá el puntaje, el registro paso a paso de cada conversación y entre 5 y 10 fallas leídas a mano. Para cada falla, preguntate por qué pasó: ¿falló una herramienta, el agente no siguió la política, se confundió con el idioma, inventó algo, o el usuario simulado era difícil?
3. **Elegí qué ajustar.** Es lo que Colin llama las «palancas»: las cosas que podés cambiar. En esta prueba suelen ser: las instrucciones y la política que le das al agente; las herramientas (cómo se llaman y qué devuelven); la búsqueda de información, si el rubro la usa; el **modelo**; y el **costo** (resolver las mismas tareas con menos texto procesado o con un modelo más chico, sin que la calidad se desplome). **Cambiá una sola cosa por vez**; si no, no vas a saber qué cambio movió el resultado.
4. **Volvé a medir** con **el mismo** conjunto de tareas. Anotá el antes y el después, y también lo que no mejoró.
5. **Documentalo.** Una tabla con los resultados, las fallas que arreglaste, una que no pudiste arreglar y las decisiones que no volverías a tomar.

No persigas el número de la tabla pública como si fuera el objetivo. Lo que mostrás es el **método**: acotar, medir, cambiar una cosa y volver a medir.

## Qué tenés que entregar

Un repositorio chico (o una carpeta tuya; no hace falta que esté dentro de este sitio) con:

1. Un README que explique el recorte: rubro, idioma, versión de tau2-bench, cantidad de tareas y qué modelo usaste para el agente y para el usuario simulado.
2. Cómo repetir la corrida: los comandos, empezando por una prueba en seco (`--dry-run`, que muestra qué haría sin gastar), como indica el repositorio.
3. Los resultados de la primera versión y de cada cambio, en una tabla, con los registros de las conversaciones o un resumen de ellos. Nunca pegues claves de API ni otros secretos.
4. Un registro de cambios: qué cambiaste, por qué y qué pasó.
5. Una página corta, de una o dos pantallas, para la entrevista: el problema, el recorte, el antes y el después, una falla que te enseñó algo y qué harías con más tiempo.

## Cuándo está terminado

Está **listo para mostrar** cuando se cumple todo esto:

- El conjunto de tareas está fijo y se puede volver a correr.
- Hay una primera versión y **al menos dos** cambios, cada uno sobre una cosa distinta.
- Hay un antes y un después sobre las mismas tareas, aunque el segundo cambio no haya mejorado nada.
- Leíste fallas a mano, además de mirar el número final.
- Alguien que no te conoce podría repetir la corrida leyendo solo el README, sin tener que escribirte.
- No hay claves, ni datos de un cliente real, ni números inventados.

No hace falta correr las 900 conversaciones de `text-v1`, ni probar voz, ni subir tu resultado a la tabla pública (eso es opcional y tiene sus propias reglas en el repositorio).

## Cuánto trabajo y cuánta plata lleva

**Trabajo.** Es una estimación nuestra, no un dato de OpenAI ni de Sierra. Instalar todo, hacer una prueba en seco y correr 5 tareas entra en una tarde, si el entorno no da problemas. Una primera versión documentada con 15 a 20 tareas fijas, dos cambios y la explicación escrita se parece más a varios fines de semana que a un solo día. Pasar a las 50 tareas de un rubro, o sumar un idioma, agrega corridas y más registros para leer.

**Plata.** No damos un total, porque depende de demasiadas cosas. Cada tarea usa por lo menos dos modelos (el agente y el usuario simulado), y a veces un tercero que hace de juez. El precio depende del proveedor, del modelo, de cuánto texto se genera en cada conversación y de cuántas tareas y repeticiones corras. La voz se cobra aparte. Antes de una corrida grande:

- Mirá la página oficial de precios del proveedor el mismo día que vayas a correr. La de OpenAI es [openai.com/business/pricing](https://openai.com/business/pricing/#api), y cada proveedor tiene la suya.
- Empezá con la prueba en seco y con pocas tareas, como indica la guía de inicio.
- Anotá en el README qué modelo usaste y en qué fecha, en vez de un «esto sale tantos dólares» de memoria.

## Cómo contarlo en la entrevista

En el proceso de OpenAI que describe el artículo, una de las entrevistas finales es el *technical deep dive* de un problema que ya resolviste. Este proyecto está pensado para esa entrevista, y también ayuda en diseño de sistemas cuando te preguntan cómo medirías la calidad.

Una forma de contarlo en 8 a 12 minutos:

1. **El problema, en una frase.** Un agente de atención al cliente tiene que seguir una política, usar herramientas y no inventar, mientras habla con un usuario simulado.
2. **El recorte.** Un rubro, un conjunto fijo de tareas, solo texto y esta versión de la prueba. Qué dejaste afuera (la voz, los otros rubros).
3. **La primera versión y cómo fallaba.** Dos o tres tipos de falla concretos, no solo un promedio.
4. **Qué cambiaste.** Un cambio y su efecto, otro cambio y su efecto. Incluí algo que **no** mejoró.
5. **Cómo sabés que mejoró.** Las mismas tareas, el mismo criterio de éxito de la prueba y la lectura de los registros.
6. **Qué harías con un cliente real.** Cómo llevarías el mismo método: un conjunto de casos, cosas para ajustar, y no cambiar todo a la vez. Sin inventar un caso real.

Un posible arranque en inglés, para ensayar con tus propios resultados y no con números de esta página:

*"I took a public customer-service benchmark, froze a set of tasks, and treated it like a customer problem. I built a simple first version, read the failures, and changed one thing at a time. Here's what improved, what didn't, and how I'd use the same loop if the policy and the tools were the customer's."*

(«Tomé una prueba pública de atención al cliente, fijé un conjunto de tareas y lo traté como si fuera el problema de un cliente. Armé una primera versión simple, leí las fallas y cambié una cosa por vez. Les cuento qué mejoró, qué no, y cómo usaría el mismo método si la política y las herramientas fueran las del cliente.»)

## Material relacionado

- La [decomposition interview](../practica/decomposition-interview/README.md), el otro formato que describe el mismo artículo.
- La charla de Colin Jarvis en Altimeter Capital (noviembre de 2025), anterior al artículo. Conviene ver dos partes: [desde el minuto 9](https://www.youtube.com/watch?v=cBD7_R-Cizg&t=540s), sobre desarrollar guiándose por evaluaciones, y [desde el minuto 10:30](https://www.youtube.com/watch?v=cBD7_R-Cizg&t=630s), sobre los casos de atención al cliente de Klarna y T-Mobile. Complementa el tema, no reemplaza este plan.
- En diseño de sistemas, cuando el caso gira hacia calidad o costo: por ejemplo, el ejercicio de [calcular el costo de un uso de un modelo de lenguaje](../practica/system-design/ejercicios/nivel-3/13-costo-workload-llm.md).

---

[← Portfolio](README.md)
