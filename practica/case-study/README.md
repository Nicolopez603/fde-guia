[Práctica](../README.md) › **Case study**

# Case study (caso de 45 minutos)

En esta ronda te plantean un problema vago de un cliente y se evalúa si sabés aclararlo **antes** de proponer cómo construir algo: quiénes son los usuarios, qué datos hay, qué restricciones existen, qué entra en una primera versión y cómo se va a medir el éxito. También si te adaptás cuando te cambian los requisitos en el medio. En los relatos de entrevistas de FDE es la ronda que más se repite como filtro. A un candidato de Anthropic lo rechazaron con el comentario «wanted more discovery depth»: querían que hubiera indagado más a fondo en el problema antes de proponer una solución.

Hacelo con reloj: 45 minutos, y los primeros **10, solo para preguntar**.

La *decomposition interview* de OpenAI (donde el entrevistador primero hace de compañero de equipo y después de cliente) es otra ronda distinta, con su propia sección: [Decomposition interview](../decomposition-interview/README.md).

## Empezá acá

1. [Asignar mesas en un restaurante (20 a 25 minutos)](ejercicios/nivel-1/09-asignar-mesas.md)
2. [Ordenar los pedidos de ayuda de un equipo de soporte](ejercicios/nivel-1/10-priorizar-tickets.md)

Son calentamientos inventados. Hay un [ejemplo resuelto paso a paso](ejemplos/01-conciliacion-finanzas.md) del caso inventado de conciliación financiera (es spoiler: hacé el caso con reloj antes). La consigna está en [System design, nivel 4](../system-design/ejercicios/nivel-4/10-conciliacion-finanzas.md).

## Ruta (del nivel 1 al 4)

Los niveles son una ruta que armamos para este sitio, no una rúbrica de ninguna empresa.

<a id="nivel-1"></a>

### Nivel 1. Básico

Practicás los primeros 10 minutos: solo preguntas, identificar las piezas principales del problema y un alcance chico. Son 20 a 25 minutos.

1. [Asignar mesas](ejercicios/nivel-1/09-asignar-mesas.md)
2. [Ordenar pedidos de soporte](ejercicios/nivel-1/10-priorizar-tickets.md)

**Pasá al nivel 2 cuando**, grabándote, en 20 a 25 minutos hagas las preguntas, repitas el problema con tus palabras y dejes un modelo con 4 piezas, sin proponer un sistema gigante.

<a id="nivel-2"></a>

### Nivel 2. Intermedio

Convertir un pedido en una especificación: qué datos hay, qué operaciones ofrece el sistema y cuáles son los casos difíciles. Son 45 minutos, con los primeros 10 solo para preguntar.

1. [Asignar analistas a investigaciones](ejercicios/nivel-2/03-analistas-investigaciones.md)
2. [Un sistema interno parecido a LinkedIn](ejercicios/nivel-2/04-sistema-interno-linkedin.md)
3. [Atención telefónica VIP de un banco](ejercicios/nivel-2/06-banco-vip.md)

**Pasá al nivel 3 cuando** cierres la especificación en 45 minutos, con tus supuestos por escrito y dos casos difíciles, sin que el entrevistador te tenga que empujar a preguntar.

<a id="nivel-3"></a>

### Nivel 3. Avanzado

Un cambio a mitad del caso, algo que falla, o una indagación en una empresa grande. Que Palantir cambie los requisitos en el medio sí está en la fuente.

1. [Indagación en una empresa grande](ejercicios/nivel-3/07-discovery-enterprise.md)
2. [Hospital: asignar habitaciones](ejercicios/nivel-3/01-hospital-habitaciones.md)
3. [Red de depósitos y rutas](ejercicios/nivel-3/02-red-depositos.md)
4. [Una propuesta de trabajo de una página](ejercicios/nivel-3/11-sow-una-pagina.md) (inspirado en el libro, consigna inventada)

**Pasá al nivel 4 cuando**, al menos dos veces, te cambien un requisito y puedas repetirlo con tus palabras y ajustar el modelo en voz alta, sin tirar todo.

<a id="nivel-4"></a>

### Nivel 4. Como en una entrevista de FDE

Un caso vago a propósito, o el caso inventado largo con un cambio en el medio, al estilo de los 45 minutos de Palantir.

1. [Red de clínicas](ejercicios/nivel-4/08-red-de-clinicas.md) (caso inventado)
2. [Automotriz: agentes en varias áreas](ejercicios/nivel-4/05-automotriz-agentes.md)

**Ya estás listo cuando** hagas dos casos de 45 minutos seguidos, grabados, con 10 minutos de preguntas al principio y un siguiente paso concreto al final.

## Plantilla

**Aclarar → alcance → diseño → riesgos → evaluación → lanzamiento**

1. **Aclarar (10 minutos):** qué quiere decir el problema en concreto, quién lo mide, cómo lo resuelven hoy, qué queda afuera y quién decide si salió bien.
2. **Alcance:** una primera versión de 1 a 2 semanas, y qué no se toca (por ejemplo, no modificar el sistema central del cliente).
3. **Diseño:** las piezas principales, las conexiones o archivos que hacen falta, el recorrido y en qué momento interviene una persona.
4. **Riesgos:** datos duplicados, cambios de último momento, situaciones que el guion no contempla, normas que cumplir.
5. **Evaluación:** cómo sabés que funciona (un conjunto de casos, cuántos aciertos, y que no empeore con los cambios).
6. **Lanzamiento:** una prueba piloto, un número para medirla y un siguiente paso con fecha.

No saltes directo a cómo construirlo. Si te cuesta arrancar, el marco de cuatro pasos C.A.S.E. (aclarar, armar el recorrido, marcar qué le falta al producto y definir cómo lo evaluás) del [Awesome FDE Roadmap](https://github.com/pierpaolo28/Awesome-FDE-Roadmap#-the-case-framework-for-fde-interviews) sirve *después* de esos 10 minutos de preguntas, no en lugar de preguntar. Para practicar el relevamiento de la primera semana en un cliente (por ejemplo, junto con la [propuesta de una página](ejercicios/nivel-3/11-sow-una-pagina.md)), el mismo README tiene una plantilla de *site survey*: datos, restricciones, qué falta y un primer logro chico. Está en sus [Artifact Templates](https://github.com/pierpaolo28/Awesome-FDE-Roadmap#-artifact-templates-copy-paste); usala para practicar ese documento, no para recitarla en la entrevista. Un resumen y en qué momento del plan conviene usarla: [`../../material/recursos-externos.md`](../../material/recursos-externos.md).

Preguntas que reportaron los candidatos: [banco de preguntas](../../entrevistas/preguntas-reales.md) (sección de case study y decomposition). Materiales: [`materiales.md`](materiales.md). Para anotar cada práctica: [plantilla de registro](../log-de-intentos.md).

---

[← System design](../system-design/README.md) · [Decomposition interview →](../decomposition-interview/README.md)
