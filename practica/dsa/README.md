[Práctica](../README.md) › **DSA / live coding**

# Algoritmos y programación en vivo (DSA y live coding)

*DSA* son las siglas en inglés de «estructuras de datos y algoritmos». En esta ronda se evalúa si podés escribir código que funcione con el reloj corriendo, si contás lo que vas pensando mientras programás, y si usás o no usás IA según lo que permitan las reglas. Se suelen describir dos formatos: una entrevista de programación en vivo de 45 a 60 minutos, y pruebas automáticas en plataformas como HackerRank o CodeSignal, que se usan como primer filtro, casi siempre con problemas fáciles y un reloj estricto.

## Empezá acá

1. [¿Hay elementos duplicados?](ejercicios/nivel-1/11-elementos-duplicados.md)
2. [Two Sum: dos números que suman un valor](ejercicios/nivel-1/12-two-sum.md)
3. [Paréntesis válidos](ejercicios/nivel-1/13-parentesis-validos.md)

Son calentamientos inventados, del nivel de los problemas fáciles de NeetCode; no salen de una entrevista real de FDE. Hay una [solución explicada](ejemplos/01-elementos-duplicados.md) del primero (es spoiler).

## Ruta (del nivel 1 al 4)

Los niveles son una ruta que armamos para este sitio, no una rúbrica de ninguna empresa. Cada ejercicio aclara si es un calentamiento o práctica general.

<a id="nivel-1"></a>

### Nivel 1. Básico

Practicás la forma: repetir el enunciado, hacer un ejemplo a mano y decir la complejidad. Son problemas fáciles con listas, diccionarios y pilas.

1. [Elementos duplicados](ejercicios/nivel-1/11-elementos-duplicados.md)
2. [Two Sum](ejercicios/nivel-1/12-two-sum.md)
3. [Paréntesis válidos](ejercicios/nivel-1/13-parentesis-validos.md)

**Pasá al nivel 2 cuando** resuelvas los tres en Python, en un editor simple o en un documento, en unos 20 a 25 minutos cada uno, diciendo en voz alta los casos límite y la complejidad. Después, sumá más problemas fáciles del [recorrido de NeetCode](https://neetcode.io/roadmap).

<a id="nivel-2"></a>

### Nivel 2. Intermedio

Un problema de 25 a 35 minutos, parecido a los de una primera entrevista técnica de FDE: manejo de texto, una API, leer un JSON o repartir pedidos entre servidores. Contá lo que vas pensando.

1. [Palabras que están en todas las oraciones](ejercicios/nivel-2/01-palabras-en-todas-las-oraciones.md)
2. [Leer y validar un JSON en Python](ejercicios/nivel-2/09-parsear-json.md)
3. [Cliente de una API que devuelve datos por páginas](ejercicios/nivel-2/06-cliente-api-paginacion.md)
4. [Repartir pedidos entre servidores](ejercicios/nivel-2/03-balancear-requests.md)

**Pasá al nivel 3 cuando** en 60 minutos termines dos problemas de este nivel, con sus casos límite, sin quedarte 10 minutos callado (según el proceso que recopila este sitio, eso fue motivo de rechazo en una entrevista de programación de Palantir).

<a id="nivel-3"></a>

### Nivel 3. Avanzado

Grafos, intervalos de tiempo, árboles de prefijos, y la pregunta de seguimiento «¿cómo lo usarías en un caso real?».

1. [Canchas de tenis](ejercicios/nivel-3/08-canchas-de-tenis.md)
2. [Referencias circulares](ejercicios/nivel-3/07-referencias-circulares.md)
3. [Convertir nombres de variables](ejercicios/nivel-3/04-convertir-identificadores.md)
4. [Autocompletado con un árbol de prefijos](ejercicios/nivel-3/05-autocomplete-trie.md)
5. [Camino más barato en una grilla](ejercicios/nivel-3/02-camino-mas-corto-grilla.md)

**Pasá al nivel 4 cuando** en 40 a 45 minutos llegues a un algoritmo correcto, sepas su complejidad y puedas responder una pregunta de seguimiento sobre diseño o escala.

<a id="nivel-4"></a>

### Nivel 4. Como en una entrevista de FDE

El formato de una prueba automática: 3 problemas en 60 minutos, dos fáciles y uno intermedio, como en los relatos de Palantir Londres y de ElevenLabs con CodeSignal. El reloj no perdona.

1. [Simulacro de 60 minutos](ejercicios/nivel-4/10-simulacro-60-min.md)

**Ya estás listo cuando**, al menos dos veces, termines los dos fáciles dentro de la hora y dejes el intermedio con una idea correcta, aunque no esté perfecto.

Para practicar más (son sitios externos, no ejercicios de este sitio): el [recorrido de NeetCode](https://neetcode.io/roadmap) y el [plan de estudio del Tech Interview Handbook](https://www.techinterviewhandbook.org/coding-interview-study-plan/). Un problema como «Subarray Sum Equals K» se *parece* a lo que contó alguien sobre DevRev, pero el enunciado de LeetCode no es el oficial de esa empresa.

## Plantilla (45 a 60 minutos)

1. Repetí el enunciado con tus palabras, hacé un ejemplo y preguntá las restricciones: cuántos datos pueden llegar, si hay límite de memoria, si podés modificar la entrada.
2. Proponé la solución por fuerza bruta y decí su complejidad.
3. Mejorala, programala y revisá los casos límite.
4. Decí la complejidad final, en tiempo y en memoria. Te la preguntan aunque esté permitido usar IA.
5. Si sobra tiempo, una prueba o un recorrido a mano con un ejemplo.

En una entrevista de 30 minutos con corte estricto, no te quedes 10 hablando. Cómo es esta ronda en cada empresa (Palantir, Google, ElevenLabs y otras): [preguntas reales](../../entrevistas/preguntas-reales.md). Materiales: [`materiales.md`](materiales.md). Para anotar cada práctica: [plantilla de registro](../log-de-intentos.md).

---

[← Recruiter screening](../recruiter-screening/README.md) · [System design →](../system-design/README.md)
