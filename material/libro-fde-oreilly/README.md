[fde](../../README.md) › [Recursos](../README.md) › **Libro FDE (O'Reilly)**

# Notas: *The Forward Deployed Engineer* (Paden Gayle)

Apuntes de los **3 capítulos publicados** en la versión anticipada (*early release*) del libro de Paden Gayle, *The Forward Deployed Engineer* (O'Reilly). La versión completa está prevista para **diciembre de 2027**: [página del libro](https://learning.oreilly.com/library/view/the-forward-deployed/0642572416485/).

Estas páginas son **notas propias**, pensadas para alguien que arranca sin contexto. **No está el texto del libro** en este repo (ni el PDF ni una paráfrasis párrafo por párrafo). Si hay una cita, es corta y va con atribución.

> [!WARNING]
> Es una versión anticipada: el autor todavía puede cambiar nombres y ejemplos. Las notas siguen solo los tres capítulos que ya salieron.

## Cómo leerlo

Empezá por el [capítulo 1](01-el-founder-en-una-empresa-ajena.md) si todavía te cuesta decir, en una frase, qué es un FDE y qué no es. El [capítulo 2](02-el-deployment-stack.md) es el que sirve para diseñar sistemas con un modelo de lenguaje. El [capítulo 3](03-discovery-y-scoping.md) es el del case study y el de cómo decir que no.

En cada capítulo, arriba está **En 30 segundos**. Después hay un ejemplo cotidiano por idea, y un dibujo cuando aclara. Al final, frases en inglés para la entrevista y cómo llevarlo a tu experiencia.

Cuando termines, practicá las consignas inventadas (están etiquetadas así): [SOW de una página](../../practica/case-study/ejercicios/nivel-3/11-sow-una-pagina.md), [calcular el costo de un uso de un modelo de lenguaje](../../practica/system-design/ejercicios/nivel-3/13-costo-workload-llm.md) y [decirle que no a alguien del cliente](../../practica/behavioral-star/ejercicios/nivel-3/11-pushback-stakeholder.md).

## Capítulos

| Capítulo | En una frase | Ronda con la que más encaja |
| --- | --- | --- |
| [1. El fundador en una empresa ajena](01-el-founder-en-una-empresa-ajena.md) | Te hacés cargo del resultado en un lugar que no controlás | Recruiter screening, behavioral y cliente en inglés |
| [2. Lo que corrés en el cliente](02-el-deployment-stack.md) | Qué piezas corrés en la casa del cliente y cómo no dispararle la factura | System design con modelos de lenguaje |
| [3. Averiguar y recortar el alcance](03-discovery-y-scoping.md) | Averiguás lo que necesitan, lo dejás por escrito y recién ahí construís | Case study, behavioral y system design |

## Qué no está acá

No hay transcripción, PDF ni extractos largos. Los videos sobre el rol siguen en el [README de material](../README.md). Los capítulos 4 en adelante (datos, construcción, seguridad y carrera) todavía no salieron en la versión anticipada.

## Mini glosario

La primera vez que un término en inglés aparece en un capítulo, va explicado. Acá están todos juntos:

| Término | Qué quiere decir |
| --- | --- |
| **FDE** (*Forward Deployed Engineer*) | Ingeniero que entra al entorno del cliente, construye ahí y se queda hasta que el resultado funciona. |
| **Engagement** | Todo el trabajo con un cliente concreto, de principio a fin; no una tarea suelta. |
| **Discovery** | Averiguar qué tiene que existir. El cliente suele tener una demo y un problema, no una lista de requisitos. |
| **Scope / alcance** | Qué entra, qué queda afuera y cómo se va a comprobar que está terminado. |
| **SOW** (*statement of work*) | El documento de alcance que firman. Para el libro, es la especificación: ahí queda por escrito qué se va a hacer. |
| **MSA** (*master service agreement*) | El contrato marco, que cubre lo legal: pagos, responsabilidades y propiedad intelectual. No es el SOW. |
| **Go-live / deploy** | Que el sistema funcione de verdad en el entorno del cliente, no solo en tu computadora. |
| **Handoff** | Pasarle el problema a otra persona y desentenderte. El FDE no trabaja así. |
| **Working set** | Las cuatro piezas que necesita un sistema con un modelo: el modelo, las acciones, el conocimiento y el lugar donde corre. |
| **Runtime** | Dónde funciona el código de verdad: servidores, colas de tareas, claves guardadas, registros y reinicios. |
| **LLM / modelo** | El modelo de lenguaje al que le mandás texto y te devuelve texto. Es un servicio externo: cuesta, tarda y puede fallar. |
| **Tokens** | Pedacitos de texto que el proveedor cobra. Cuanto más texto entra o sale, más cara es cada llamada. |
| **Ventana de contexto** | La mochila del modelo: cuánto texto puede leer de una vez. Si la llenás de cosas que no hacen falta, suben el costo y la demora, y baja la calidad. |
| **Right-size** | Usar en cada paso un modelo del tamaño que hace falta, no el más grande en todos lados. |
| **Agente** | El modelo decide el próximo paso mientras está funcionando. |
| **Worker** | Un proceso fijo: el camino lo definiste vos al diseñar, y el modelo es una pieza dentro de esos pasos. |
| **Vendor** | Un proveedor externo. Aprobar uno nuevo suele llevar meses. |
| **Procurement** | El proceso de compras y legales para aprobar a ese proveedor. |
| **Change order** | Una orden de cambio: el pedido nuevo se escribe y se acuerda aparte, en vez de colarse en la prueba piloto de esta semana. |
| **Metered billing** | El proveedor te cobra por cada uso (por *token* de entrada y de salida), no a una tarifa fija. |
| **Fluent failure** | El modelo se equivoca con la misma seguridad y el mismo formato que cuando acierta. No tira un error visible. |
| **Engagement arc** | Las etapas del trabajo con un cliente (averiguar, acordar el alcance, construir, poner en marcha, cuidar la relación). Ninguna se cierra del todo. |

---

[← Recursos](../README.md) · [Capítulo 1 →](01-el-founder-en-una-empresa-ajena.md)
