# Materiales — system design

Recursos para la ronda de diseño de sistemas. En FDE suele mezclar lo clásico (servidores, bases de datos, colas) con el diseño de agentes de IA, así que la tabla tiene de las dos cosas.

## Lo clásico

| Recurso | Qué es | Gratis o pago | Para qué te sirve |
| --- | --- | --- | --- |
| [System Design Primer](https://github.com/donnemartin/system-design-primer) | Un repositorio con una guía completa de diseño de sistemas | Gratis | Repasa las piezas básicas (APIs, cachés, colas) para no llegar en blanco; no cubre agentes |
| [ByteByteGo](https://bytebytego.com/) | Un boletín y un curso con diagramas de sistemas | Tiene una parte gratis y una paga | Los diagramas ayudan a entender rápido cómo se conectan las piezas |
| [*Grokking the System Design Interview*](https://www.educative.io/courses/grokking-the-system-design-interview) (Educative) | Un curso sobre la entrevista de diseño | Pago | Enseña el formato de la entrevista paso a paso; tampoco cubre agentes |
| [Hello Interview](https://www.hellointerview.com/) | Una plataforma para practicar entrevistas | Pago, con un desafío gratis | Conviene si la empresa que te interesa le da mucho peso a esta ronda |

## Diseño con modelos de IA y agentes

| Recurso | Qué es | Gratis o pago | Para qué te sirve |
| --- | --- | --- | --- |
| [Anthropic, *Building effective agents*](https://www.anthropic.com/engineering/building-effective-agents) | Un artículo sobre los patrones más simples para armar agentes | Gratis | Te da los patrones con nombre para explicar tu diseño, y recomienda empezar llamando directo a la API del modelo, sin librerías que agreguen capas encima |
| [Anthropic, *Effective context engineering*](https://www.anthropic.com/engineering/effective-context-engineering-for-ai-agents) | Un artículo sobre qué información darle al modelo y cuál dejar afuera | Gratis | Calza con las rondas de diseño con agentes de Google y Anthropic |
| [OpenAI, guía de agentes](https://developers.openai.com/api/docs/guides/agents) | La documentación oficial de OpenAI | Gratis | Muestra cómo piensa los agentes una empresa cuyo producto vas a integrar |
| [OpenAI, guía de evaluaciones](https://developers.openai.com/api/docs/guides/evals) | La documentación oficial de OpenAI | Gratis | Para incluir en tu diseño cómo vas a medir si funciona, no solo qué instrucciones le das al modelo |
| [Chip Huyen, *AI Engineering*](https://huyenchip.com/books/) | Un libro sobre cómo construir productos con modelos de IA | Pago | Cubre búsqueda con documentos propios (RAG), evaluaciones, agentes y puesta en producción, que es el tipo de diseño que te piden |
| [Arize, *evaluation pipeline*](https://arize.com/glossary/evaluation-pipeline/) | Una entrada de glosario | Gratis | Te da el vocabulario para hablar de evaluaciones |
| [Sundeep Teki, guía de entrevistas FDE 2026](https://www.sundeepteki.org/advice/the-definitive-guide-to-forward-deployed-engineer-interviews-in-2026) | Una guía en inglés sobre todas las rondas | Gratis | Muestra cómo se ve esta ronda en entrevistas de FDE |

[roadmap.sh tiene un mapa de FDE](https://roadmap.sh/forward-deployed-engineer) que sirve como lista para chequear qué te falta. Podés saltear las ramas más profundas de frontend, backend, Spark y Kubernetes: no es lo que suele pedir esta ronda.

## Dentro de este sitio

- **Notas del libro de FDE de O'Reilly, capítulo 2:** las cuatro piezas de cualquier sistema con un modelo (el modelo, las acciones que puede hacer, el conocimiento que consulta y dónde corre) y cómo pensar el costo cuando la factura está a nombre del cliente. Está en [lo que corrés en el cliente](../../material/libro-fde-oreilly/02-el-deployment-stack.md).
- **Ejercicio para practicarlo:** [calcular el costo de un uso de un modelo de lenguaje](ejercicios/nivel-3/13-costo-workload-llm.md). El caso es inventado.

## Para practicar en vivo

Pizarras, editores compartidos para programar, simulacros con otra persona y grabadores: están todos juntos en [herramientas para practicar](../../material/herramientas.md).
