[fde](../README.md) › [Recursos](README.md) › **Recursos externos**

# Recursos gratis para preparar FDE

Siete repositorios públicos que Reyhan Merekar juntó en una publicación de LinkedIn como lista de material gratis, más el recorrido de aprendizaje de FDE que armó Anthropic (sección 8). Los revisamos en diciembre de 2026.

Esta página es un **resumen nuestro**: qué es cada uno, para qué ronda de este sitio sirve y en qué momento de la preparación conviene usarlo (al empezar, mientras practicás las rondas o cuando ya tengas un proyecto). No copiamos el contenido de esos repositorios; si hay alguna cita, es corta.

Los ordenamos por prioridad:

- **Imprescindible:** se usa directamente en la práctica de una ronda de este sitio.
- **Útil:** suma, pero no reemplaza lo que ya está acá.
- **Opcional:** sirve cuando estés trabajando en un proyecto o en el día a día del puesto, no para el primer mes de preparación.

## Vista rápida

| Recurso | Prioridad | Para qué te sirve en este sitio | Cuándo usarlo |
| --- | --- | --- | --- |
| [Guía de decomposition (#3)](#_3-guia-de-decomposition) | Imprescindible | La [decomposition interview](../practica/decomposition-interview/README.md) y el [case study](../practica/case-study/README.md) | Desde el principio, junto con los simulacros de esas rondas |
| [Manual de entrevistas (#4)](#_4-handbook-de-entrevistas) | Útil | Los procesos de cada empresa en [entrevistas por empresa](../entrevistas/por-empresa.md), diseño de sistemas y evaluaciones | Al empezar, para conocer los procesos y las preguntas; después, para los temas técnicos |
| [Cuadernos en Colab (#2)](#_2-notebooks-en-colab) | Útil | La parte técnica: usar modelos por API, búsqueda en documentos propios (RAG), evaluaciones, agentes y puesta en producción | Al empezar, para no llegar en blanco a los temas técnicos; después, como lugar para practicar |
| [Awesome FDE Roadmap (#1)](#_1-awesome-fde-roadmap) | Útil | El case study y el relevamiento inicial de un cliente: el marco C.A.S.E. y la plantilla de *site survey* | Al practicar un caso de 45 minutos o el relevamiento de una «primera semana» |
| [The FDE Handbook (#7)](#_7-the-fde-handbook) | Útil | El trabajo en el cliente: relevar, llevar a producción y entregar | Cuando armes un proyecto completo, de principio a fin |
| [Skills de rpraharaj (#6)](#_6-skills-de-rpraharaj) | Opcional | Debugging, trabajo para casa o cualquier repositorio ajeno | Cuando tengas código real delante, no para leer de corrido |
| [FDEstack (#5)](#_5-fdestack) | Opcional | El día a día con Claude Code: relevar, definir el alcance, armar una prueba de concepto | Si ya usás Claude Code en un proyecto o con un cliente |
| [Recorrido Claude FDE de Anthropic (#8)](#_8-claude-forward-deployed-engineer-learning-path) | Útil | La parte técnica: Claude Code, MCP, *skills*, evaluaciones y cómo se entrega un piloto | Para la base técnica, junto con los [cuadernos en Colab](#_2-notebooks-en-colab) y el [proyecto de portfolio](../portfolio/evals-atencion-al-cliente.md) |

## 1. Awesome FDE Roadmap

[pierpaolo28/Awesome-FDE-Roadmap](https://github.com/pierpaolo28/Awesome-FDE-Roadmap), con licencia MIT (se puede reusar libremente).

Es una guía larga en un solo archivo: las herramientas que usa un FDE, un plan de estudio por etapas, una guía técnica (muy centrada en Google Cloud) y una sección de entrevistas. Sirve sobre todo por dos partes concretas, no para leerla entera:

- **El marco C.A.S.E.**, cuatro pasos para resolver un caso: aclarar (qué datos hay, qué reglas de seguridad aplican y qué quiere decir «terminado»), armar el flujo, marcar lo que el producto no resuelve solo y tenés que construir vos, y definir cómo vas a evaluar el resultado. Está en la [sección del marco C.A.S.E.](https://github.com/pierpaolo28/Awesome-FDE-Roadmap#-the-case-framework-for-fde-interviews).
- **Plantillas para copiar**, sobre todo la de ***site survey***: un relevamiento de la primera semana en el cliente que pregunta de dónde salen los datos, qué restricciones hay, qué le falta al producto y qué logro chico se puede mostrar en la segunda semana. Está en la [sección de plantillas](https://github.com/pierpaolo28/Awesome-FDE-Roadmap#-artifact-templates-copy-paste).

**Cuándo usarlo.** En un [case study](../practica/case-study/README.md), *después* de los primeros 10 minutos de preguntas, para no saltar directo a dibujar un sistema. La plantilla de relevamiento sirve para practicar (por ejemplo, junto con el ejercicio del [documento de alcance de una página](../practica/case-study/ejercicios/nivel-3/11-sow-una-pagina.md)), no para recitarla en una entrevista. Un aviso: varios ejemplos están pensados para Google Cloud, y no todas las empresas usan esas herramientas.

## 2. Notebooks en Colab

[calmrocks/ai-engineer-notebooks](https://github.com/calmrocks/ai-engineer-notebooks), con licencia MIT.

Son cuadernos de Google Colab (código que se corre en el navegador, sin instalar nada) que no dependen de ninguna librería en particular. Siguen este orden: cómo preparar el entorno y cuidar el gasto, cómo usar los modelos por API (instrucciones, respuestas con formato fijo, herramientas y respuestas que llegan de a partes), evaluaciones básicas, búsqueda en documentos propios (RAG), evaluaciones más serias, agentes (con uno escrito desde cero), cómo ajustar un modelo, seguridad, operación, cómo servir un modelo en producción, diseño de sistemas y un proyecto final. Cada cuaderno instala lo que necesita y termina con ejercicios.

**Cuándo usarlo.** Es el mejor lugar gratis de esta lista para practicar la parte técnica, aunque no reemplaza un plan de estudio completo. Al empezar, hacé por lo menos los cuadernos de API, RAG, evaluaciones y agentes, en paralelo con el [proyecto de portfolio](../portfolio/evals-atencion-al-cliente.md). Más adelante, volvé cuando un tema te quede flojo en la práctica. Vas a necesitar una clave de API de algún proveedor de modelos: no la guardes en ningún repositorio público.

## 3. Guía de decomposition

[pingananth/fde-decomp-interview-guide](https://github.com/pingananth/fde-decomp-interview-guide), con licencia MIT.

Es una guía corta para las rondas de *decomposition* (partir un problema vago en partes) y de simulación con un cliente. Trae una lista de **siete cosas que mira el entrevistador**, un método de cinco pasos, preguntas de práctica y notas por empresa. El error que más señala es proponer una solución en los **primeros dos minutos** sin haber aclarado el problema; el ejemplo que usa es «armaría un tablero».

La ronda de este sitio ya tiene su propia lista de qué se evalúa (priorizar, hablar con el compañero, hablar con el cliente y adaptarse cuando cambia el caso). La comparación entre las dos está en la [página de la decomposition interview](../practica/decomposition-interview/README.md#las-7-senales-de-la-guia-externa).

**Cuándo usarlo.** Es imprescindible para ensayar la [decomposition interview](../practica/decomposition-interview/README.md), y también sirve para un [case study](../practica/case-study/README.md) al estilo de Palantir, con un problema vago y sin la parte de actuar de compañero y de cliente. Leé la lista una vez y después practicá con nuestros ejercicios; no hace falta memorizarla.

## 4. Handbook de entrevistas

[bicced/ai-engineer-interview-handbook](https://github.com/bicced/ai-engineer-interview-handbook), con licencia CC BY 4.0 (se puede reusar si citás al autor).

Es un manual de entrevistas con 12 temas, desde qué es el rol hasta cómo entrevista cada empresa, más un banco de preguntas y tarjetas para repasar. También hay una [versión en PDF de 113 páginas](https://github.com/bicced/ai-engineer-interview-handbook/releases/latest/download/ai-engineer-fde-interview-handbook.pdf). Los procesos por empresa están en el archivo [`topics/12-companies.md`](https://github.com/bicced/ai-engineer-interview-handbook/blob/main/topics/12-companies.md).

Cubre modelos de lenguaje, cómo escribirles instrucciones, búsqueda en documentos propios (RAG), agentes y MCP (el estándar para conectar modelos con herramientas), evaluaciones, puesta en producción, diseño de sistemas, preguntas de comportamiento para FDE, una guía por tipo de ronda y los procesos de Anthropic, OpenAI, Palantir y otras. Separa lo que dicen las empresas de lo que cuentan los candidatos, y pone fecha a cada fuente. Un resumen de lo que dice sobre esas tres empresas, y en qué se diferencia de lo que ya está en este sitio, está en [entrevistas por empresa](../entrevistas/por-empresa.md#un-handbook-de-noviembre-de-2026).

**Cuándo usarlo.** Al empezar, para conocer los procesos y ensayar preguntas en voz alta. Más adelante, para los temas de RAG, agentes y evaluaciones. No reemplaza los relatos de candidatos que ya tenemos: es otra fuente, armada a partir de muchas, de noviembre de 2026.

## 5. FDEstack

[Dan-Cleary/fdestack](https://github.com/Dan-Cleary/fdestack), con licencia MIT. Es el más viejo de los siete: no se actualiza desde mayo de 2026.

Es un paquete de *skills* para Claude Code, es decir, instrucciones listas que le enseñan a Claude a hacer una tarea. Está pensado para el trabajo en el cliente: entender el contexto, relevar, definir el alcance, explicar el valor, armar una prueba de concepto, integrar, ordenar los problemas por urgencia y hacer un repaso al final. Guarda todo en un repositorio tuyo, no en un servicio externo.

**Cuándo usarlo.** Es opcional y no es material para la primera semana de preparación. Si ya usás Claude Code en un proyecto propio o con un cliente, te puede ayudar a ordenar las notas y no perder el hilo.

## 6. Skills de rpraharaj

[rpraharaj/forward-deployed-engineer](https://github.com/rpraharaj/forward-deployed-engineer), con licencia MIT.

Son **50** *skills* de Claude Code agrupadas en **7 paquetes**. El más grande es el básico (`fde-core`); los demás cubren datos, migraciones, operación, plataforma, IA y producto. Están pensadas para entrar a un código que no conocés y llevar el trabajo hasta que quede funcionando en producción, en distintas tecnologías. Según su autor, las probó contra tres proyectos con tecnologías distintas sin preparación previa.

**Cuándo usarlo.** Es opcional. Sirve cuando tengas delante un repositorio ajeno: un ejercicio de debugging, un trabajo para casa o un proyecto propio. No hace falta instalar las 50 juntas; si te hacen falta, empezá por el paquete básico.

## 7. The FDE Handbook

[RichardXu001/the-fde-handbook](https://github.com/RichardXu001/the-fde-handbook), con una licencia propia que no es MIT ni CC.

Es un libro gratis de Richard Xu (许良), en inglés y en chino, con 28 capítulos: el rol, el relevamiento con el cliente, cómo pasar de un prototipo a producción, bases de ingeniería, cómo lograr que el cliente lo adopte y cómo dejárselo para que lo opere solo, el negocio y los equipos. El PDF en inglés está en el repositorio: [`The-FDE-Handbook-Richard-Xu.pdf`](https://github.com/RichardXu001/the-fde-handbook/blob/master/The-FDE-Handbook-Richard-Xu.pdf). La parte de dejarle el sistema al cliente (en inglés, *handoff*) está en la cuarta parte, sobre todo en el capítulo 17.

**Licencia (importante).** Permite leerlo, estudiarlo, citarlo y compartirlo sin fines comerciales, siempre nombrando a Richard Xu. Para usarlo con fines comerciales hace falta su permiso por escrito. Por eso en este sitio solo hay un resumen y el enlace, no el libro.

**Cuándo usarlo.** Como lectura de fondo, junto con las [notas del libro de O'Reilly](libro-fde-oreilly/README.md), cuando quieras entender el trabajo real con el cliente más allá de la entrevista, por ejemplo mientras armás un proyecto completo. No sirve para conocer los procesos de entrevista de cada empresa.

## 8. Claude Forward Deployed Engineer learning path

[Claude Forward Deployed Engineer learning path](https://anthropic-partners.skilljar.com/path/claude-fde), de Anthropic Partner Academy. Lo revisamos en diciembre de 2026.

Es un recorrido de Anthropic para quienes trabajan como FDE con Claude. Son **11 cursos** a tu ritmo, unas **9,5 horas** (~575 minutos) en total. Son gratis, pero **el recorrido completo solo está abierto a quienes son parte de la Claude Partner Network**, la red de empresas socias de Anthropic. Termina con un plan de piloto: definir un punto de partida medido y acordar las métricas antes de empezar a construir. No da una certificación ni una insignia propia de FDE; lleva hacia el examen *Claude Certified Developer - Foundations* (CCDV-F).

**8 de los 11 cursos son gratis y públicos** en [Claude Academy](https://anthropic.skilljar.com/), así que los podés hacer sin ser socio:

| # | Curso | Duración |
| --- | --- | --- |
| 1 | AI Capabilities and Limitations | 60 min |
| 2 | AI Fluency for Builders | 45 min |
| 4 | Choosing the right Claude model | 10 min |
| 5 | Claude Platform 101 | 90 min |
| 6 | Claude Code 101 | 60 min |
| 7 | Claude Code in Action | 60 min |
| 8 | Introduction to Model Context Protocol | 60 min |
| 9 | Introduction to agent skills | 30 min |

**3 cursos son solo para socios:**

| # | Curso | Duración |
| --- | --- | --- |
| 3 | Claude Platform and Model Foundations | 60 min |
| 10 | Delivery Methodology | 40 min |
| 11 | Driving enterprise adoption of Claude | 60 min |

Ojo con el foco: 9 de los 11 cursos coinciden con el recorrido *Claude Developer*. Solo los dos últimos (~100 minutos) son propios de FDE: cómo entregar un piloto y cómo lograr que una empresa adopte Claude.

**Dos cursos públicos más que recomendamos**, también en Claude Academy. No están en el recorrido, pero vienen muy bien para el trabajo de FDE: *Introduction to evals* (~1 hora), sobre cómo medir qué tan bien responde un modelo o un agente, y *Tool use with the Messages API* (~1,5 horas), sobre cómo hacer que el modelo use herramientas.

**Para qué te sirve en este sitio.** Para la parte técnica que aparece en un [trabajo para casa](../practica/take-home/README.md) o en un diseño con agentes: usar Claude Code, conectar el modelo con herramientas mediante MCP y armar *skills* (instrucciones listas para una tarea). El curso de evaluaciones acompaña el [proyecto de portfolio](../portfolio/evals-atencion-al-cliente.md). La idea del plan de piloto (medir el punto de partida y acordar las métricas antes de construir) sirve para practicar en un [case study](../practica/case-study/README.md). No es una lista de preguntas de entrevista.

**Cuándo usarlo.** Es útil para la base técnica, junto con los [cuadernos en Colab](#_2-notebooks-en-colab). Si no sos socio, con los 8 cursos públicos y los dos extras ya cubrís lo más útil.

**Fuentes.** [Anthropic Partner Academy, recorrido Claude FDE](https://anthropic-partners.skilljar.com/path/claude-fde) y el [catálogo público de Anthropic Academy](https://anthropic.skilljar.com/). El contenido y qué cursos son solo para socios se verificaron con dos reseñas públicas de diciembre de 2026: [AI Codex](https://www.aicodex.to/articles/claude-fde-learning-path) y [Cred Farmer](https://credfarmer.com/blog/claude-forward-deployed-engineer-certification). Es material de Anthropic; este resumen no tiene relación oficial con ellos.

## Cómo no ahogarse con tanto material

1. **Al empezar:** la [guía de decomposition](#_3-guia-de-decomposition) junto con los ejercicios de este sitio; el [manual de entrevistas](#_4-handbook-de-entrevistas) para conocer los procesos y las preguntas; y los [cuadernos de Colab](#_2-notebooks-en-colab) un rato por semana.
2. **Mientras practicás:** los cuadernos y el manual en los temas de la ronda que estés practicando; el [Roadmap](#_1-awesome-fde-roadmap) y el [libro de Xu](#_7-the-fde-handbook) cuando practiques el relevamiento con un cliente o cómo dejarle un sistema funcionando.
3. **Los dos paquetes de *skills* (#5 y #6):** solo si ya estás trabajando en un repositorio o con un cliente.
4. **El [recorrido de Anthropic (#8)](#_8-claude-forward-deployed-engineer-learning-path):** cuando quieras afianzar la parte técnica (Claude Code, MCP, *skills* y evaluaciones). Si no sos socio, alcanza con los cursos públicos.

---

[← Recursos](README.md) · [Libro FDE →](libro-fde-oreilly/README.md)
