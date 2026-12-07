[fde](../README.md) › **Práctica**

# Práctica de entrevistas FDE

Acá se **practica** cada tipo de ronda, no solo se lee. Cada carpeta tiene consignas (de básico a nivel entrevista), una plantilla, materiales, un log en `intentos/` y un ejemplo resuelto.

Los ejercicios con fuente de empresa son **resúmenes de relatos**, no el enunciado oficial. Los de LeetCode o NeetCode, y los calentamientos, están etiquetados como práctica general o inventados.

## Empezá acá

1. **Pitch y un STAR.** [Tell me about yourself](recruiter-screening/ejercicios/nivel-1/02-tell-me-about-yourself.md) y [un STAR escrito, sin timer](behavioral-star/ejercicios/nivel-1/10-un-star-sin-timer.md).
2. **Un case de 45 min.** Los primeros 10 minutos, solo preguntas. Empezá por [asignar mesas](case-study/ejercicios/nivel-1/09-asignar-mesas.md).
3. **Seguí una ronda**, de nivel 1 a 4. El criterio «pasá al siguiente cuando…» está en cada carpeta.

## Las 9 rondas

| Ronda | En una frase | Empezá por | Ejemplo resuelto |
| --- | --- | --- | --- |
| [Recruiter screening](recruiter-screening/README.md) | El primer llamado: quién sos y por qué este rol | [Pitch](recruiter-screening/ejercicios/nivel-1/01-pitch-why-fde.md) y [Tell me about yourself](recruiter-screening/ejercicios/nivel-1/02-tell-me-about-yourself.md) | — |
| [Behavioral STAR](behavioral-star/README.md) | Historias concretas, con resultado para un cliente o un equipo | [Un STAR sin timer](behavioral-star/ejercicios/nivel-1/10-un-star-sin-timer.md) | — |
| [Case study](case-study/README.md) | Un problema vago de 45 min; primero preguntar | [Asignar mesas](case-study/ejercicios/nivel-1/09-asignar-mesas.md) | [Conciliación en finanzas](case-study/ejemplos/) |
| [Decomposition interview](decomposition-interview/README.md) | Role-play: priorizar y explicarle el mismo plan a un compañero y a un cliente | [Hojasur RR.HH.](decomposition-interview/ejercicios/nivel-2/01-hojasur-licencias.md) (25 min) | [FaroLogística](decomposition-interview/ejemplos/01-farologistica-demoras.md) (spoiler) |
| [DSA / live coding](dsa/README.md) | Codear en voz alta, en Python, con reloj | [Elementos duplicados](dsa/ejercicios/nivel-1/11-elementos-duplicados.md) | [Solución explicada](dsa/ejemplos/) |
| [System design](system-design/README.md) | Diseñar un sistema (a veces con un agente o un LLM) | [Acortador de URLs](system-design/ejercicios/nivel-1/11-acortador-urls.md) (15–20 min) | [Diseño resuelto](system-design/ejemplos/) (spoiler) |
| [Debugging](debugging/README.md) | Encontrar y arreglar un fallo, narrando el razonamiento | [Un test rojo](debugging/ejercicios/nivel-1/09-test-rojo-minimo.md) | [Pensamiento en voz alta](debugging/ejemplos/) |
| [Cliente en inglés](cliente-en-ingles/README.md) | Escuchar, reformular y dejar un próximo paso, en inglés | [«The app is slow»](cliente-en-ingles/ejercicios/nivel-1/07-restate-app-lenta.md) | [Diálogo modelo](cliente-en-ingles/ejemplos/) |
| [Take-home](take-home/README.md) | Entregar un repo que se pueda correr, con README y tests | [Mini CLI](take-home/ejercicios/nivel-1/06-mini-cli.md) | [Estructura de entrega](take-home/ejemplos/) |

Cada ronda tiene cuatro niveles (ruta de este repo, no una rúbrica de empresa). Los ejercicios viven en `ejercicios/nivel-N/`. Los ejemplos de **solución** (por ejemplo un diagrama de diseño) están solo en `ejemplos/`, con aviso de spoiler en la consigna.

## Orden sugerido

No hace falta hacer las nueve rondas en paralelo. Un orden posible:

1. Recruiter y behavioral (en español y después en inglés).
2. Case study, dos por semana, con timer, grabados. Cuando ya tengas un par, sumá una [decomposition interview](decomposition-interview/README.md) (role-play compañero → cliente).
3. Live coding en Python (formato + las 20 easy del curso, práctica general).
4. System design de apps con LLM o agentes, debugging de código ajeno, y take-home corto si aparece. En paralelo, el [proyecto de evals](../portfolio/evals-atencion-al-cliente.md) (un benchmark público, medir, iterar).
5. Cliente en inglés, varias veces por semana, junto con las historias.

Al final, el foco pasa a procesos completos (caso, coding, diseño, comportamiento y un cierre en inglés).

## Fuentes de los niveles

La progresión se apoya en [Interview Ready](https://docs.silver.dev/interview-ready) (recruiter y behavioral primero; live coding easy; system design más adelante; challenges de 15 vs. 45 min), el [roadmap de NeetCode](https://neetcode.io/roadmap), el [System Design Primer](https://github.com/donnemartin/system-design-primer) y [Hello Interview](https://www.hellointerview.com/learn/system-design/in-a-hurry/introduction). Cómo Silver arma los procesos: [`../silver-dev/README.md`](../silver-dev/README.md).

Registrá cada sesión en `intentos/` de la ronda. Si te vas a la solución sin preguntar, o te trabás en silencio, anotalo: es lo que las fuentes marcan como motivo de rechazo. Ver [`../entrevistas/por-que-rechazan.md`](../entrevistas/por-que-rechazan.md).

---

[← Entrevistas](../entrevistas/README.md) · [Recruiter screening →](recruiter-screening/README.md)
