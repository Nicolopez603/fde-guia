[fde](../../README.md) › [Material](../README.md) › **Libro FDE (O'Reilly)**

# Notas: *The Forward Deployed Engineer* (Paden Gayle)

Apuntes de los **3 capítulos publicados** (early release) de Paden Gayle, *The Forward Deployed Engineer* (O'Reilly). La versión completa está prevista para **diciembre de 2027**: [página del libro](https://learning.oreilly.com/library/view/the-forward-deployed/0642572416485/).

Estas páginas son **notas propias**, pensadas para alguien que arranca sin contexto. **No está el texto del libro** en este repo (ni el PDF ni una paráfrasis párrafo por párrafo). Si hay una cita, es corta y va con atribución.

> [!WARNING]
> Early release: el autor todavía puede cambiar nombres y ejemplos. Las notas siguen solo los tres capítulos que ya salieron.

## Cómo leerlo

Empezá por el [capítulo 1](01-el-founder-en-una-empresa-ajena.md) si todavía te cuesta decir, en una frase, qué es un FDE y qué no es. El [capítulo 2](02-el-deployment-stack.md) es el de system design con un modelo de lenguaje. El [capítulo 3](03-discovery-y-scoping.md) es el de case study y de cómo decir que no.

En cada capítulo, arriba está **En 30 segundos**. Después hay un ejemplo cotidiano por idea, y un dibujo cuando aclara. Al final, frases en inglés para la entrevista y cómo llevarlo a tu experiencia.

Cuando termines, practicá las consignas inventadas (están etiquetadas así): [SOW de una página](../../practica/case-study/ejercicios/nivel-3/11-sow-una-pagina.md), [costo de un workload de LLM](../../practica/system-design/ejercicios/nivel-3/13-costo-workload-llm.md) y [pushback a un stakeholder](../../practica/behavioral-star/ejercicios/nivel-3/11-pushback-stakeholder.md).

## Capítulos

| Capítulo | En una frase | Ronda con la que más encaja |
| --- | --- | --- |
| [1. El founder en una empresa ajena](01-el-founder-en-una-empresa-ajena.md) | Te hacés cargo del resultado, en un lugar que no controlás | Recruiter, behavioral, cliente en inglés |
| [2. El deployment stack](02-el-deployment-stack.md) | Qué corrés en la casa del cliente, y cómo no romperle la factura | System design LLM |
| [3. Discovery y scoping](03-discovery-y-scoping.md) | Sacás lo que necesitan, lo dejás por escrito y recién ahí construís | Case study, behavioral, system design |

## Qué no está acá

No hay transcripción, PDF ni extractos largos. Los videos sobre el rol siguen en el [README de material](../README.md). Los capítulos 4 en adelante (datos, build, seguridad, carrera) todavía no salieron en este early release.

## Mini glosario

La primera vez que un término en inglés aparece en un capítulo, va explicado. Acá está junto, en criollo:

| Término | En criollo |
| --- | --- |
| **FDE** (*Forward Deployed Engineer*) | Ingeniero que entra al ambiente del cliente, construye ahí y se queda hasta que el resultado funciona. |
| **Engagement** | El trabajo con un cliente concreto, de punta a punta: no es un ticket suelto. |
| **Discovery** | Averiguar qué tiene que existir. El cliente suele tener un demo y un dolor, no una lista de requisitos. |
| **Scope / alcance** | Qué entra, qué queda afuera, y cómo se va a chequear que está listo. |
| **SOW** (*statement of work*) | El documento de alcance que firman. En este libro, es la *spec*: ahí queda asentado, por escrito, qué se va a hacer. |
| **MSA** (*master service agreement*) | El contrato grande (plata, legal, IP). No es el SOW. |
| **Go-live / deploy** | Que el sistema corra de verdad en el ambiente del cliente, no solo en tu laptop. |
| **Handoff** | Pasarle el problema a otra persona y desentenderte. El FDE no trabaja así. |
| **Working set** | Las cuatro cajas que un sistema con modelo precisa para trabajar: modelo, acciones, conocimiento y runtime. |
| **Runtime** | Dónde corre el código de verdad: servidores, colas, secretos, logs, reinicios. |
| **LLM / modelo** | El modelo de lenguaje al que le mandás texto y te devuelve texto. Es un servicio externo: cuesta, tarda y puede fallar. |
| **Tokens** | Pedacitos de texto que el proveedor cobra. Más texto de entrada o de salida, más cara la call. |
| **Ventana de contexto** | La mochila del modelo: cuánto texto puede ver de una vez. Si la llenás de basura, suben costo y latencia, y baja la calidad. |
| **Right-size** | Ponerle a cada paso el modelo del tamaño que hace falta: no el más grande en todos lados. |
| **Agente** | El modelo decide el próximo paso ahí nomás, mientras corre. |
| **Worker** | El camino lo fijaste vos al diseñar. El modelo es una pieza adentro de esos pasos. |
| **Vendor** | Un proveedor o una herramienta de afuera. Uno nuevo suele tardar meses en ser aprobado. |
| **Procurement** | El proceso de compras y legal para aprobar a ese vendor. |
| **Change order** | Una orden de cambio: el pedido nuevo se escribe y se acuerda, no se cuela en el piloto de esta semana. |
| **Metered billing** | El proveedor te cobra por cada uso (por *token* de entrada y de salida), no a una tarifa fija. |
| **Fluent failure** | El modelo se equivoca con la misma seguridad y el mismo formato que cuando acierta. No tira un error visible. |
| **Engagement arc** | Las etapas del trabajo con un cliente (averiguar, acordar el alcance, construir, poner en marcha, cuidar la relación). Ninguna se cierra del todo. |

---

[← Material](../README.md) · [Capítulo 1 →](01-el-founder-en-una-empresa-ajena.md)
