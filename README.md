# Entrená para entrevistas de FDE

Un **Forward Deployed Engineer (FDE)** es un ingeniero que se sienta con un cliente (muchas veces no técnico), entiende cómo trabaja de verdad, integra una solución en sus sistemas y se queda a cargo del resultado después de ponerla en producción. No es solo armar un demo, ni un rol de producto genérico.

Este repo reúne **material para prepararse para los procesos de selección de ese rol**: consignas para practicar cada tipo de ronda, ejemplos resueltos, un resumen de cómo son los procesos de varias empresas (con fuentes y fechas) y notas de estudio. Está en español rioplatense y es de uso libre para estudiar.

> [!NOTE]
> Es material de estudio **no oficial**. No tiene relación con las empresas que se nombran (Palantir, OpenAI, Anthropic, Google, etc.). Los procesos de entrevista los cuentan candidatos y cambian seguido: cada dato lleva su fuente y su fecha, y lo que no se pudo confirmar está marcado así.

## Empezá acá

1. **Armá tu presentación.** Grabá un pitch de 60–90 segundos y escribí tu primera historia con el formato STAR (Situation, Task, Action, Result: situación, tarea, acción y resultado), sin cronómetro.
   [Tell me about yourself](practica/recruiter-screening/ejercicios/nivel-1/02-tell-me-about-yourself.md) · [Un STAR escrito](practica/behavioral-star/ejercicios/nivel-1/10-un-star-sin-timer.md)
2. **Hacé un caso de 45 minutos.** Los primeros 10 son solo para preguntar. Arrancá con uno corto: [asignar mesas](practica/case-study/ejercicios/nivel-1/09-asignar-mesas.md).
3. **Seguí una ronda de lo básico a nivel entrevista.** El mapa está abajo y la guía completa en [Práctica](practica/README.md).

## Las 9 rondas

| Ronda | En una frase | Empezá por |
| --- | --- | --- |
| [Recruiter screening](practica/recruiter-screening/README.md) | El primer llamado: quién sos y por qué este rol | [Pitch](practica/recruiter-screening/ejercicios/nivel-1/01-pitch-why-fde.md) y [Tell me about yourself](practica/recruiter-screening/ejercicios/nivel-1/02-tell-me-about-yourself.md) |
| [Behavioral STAR](practica/behavioral-star/README.md) | Historias concretas, con resultado para un cliente o un equipo | [Un STAR sin timer](practica/behavioral-star/ejercicios/nivel-1/10-un-star-sin-timer.md) |
| [Case study](practica/case-study/README.md) | Un problema vago de 45 min; primero preguntar | [Asignar mesas](practica/case-study/ejercicios/nivel-1/09-asignar-mesas.md) |
| [Decomposition interview](practica/decomposition-interview/README.md) | Role-play: priorizar y explicarle el plan a un compañero y después a un cliente | [Hojasur RR.HH.](practica/decomposition-interview/ejercicios/nivel-2/01-hojasur-licencias.md) (25 min) |
| [DSA / live coding](practica/dsa/README.md) | Codear en voz alta, en Python, con reloj | [Elementos duplicados](practica/dsa/ejercicios/nivel-1/11-elementos-duplicados.md) |
| [System design](practica/system-design/README.md) | Diseñar un sistema (a veces con un agente o un modelo de lenguaje) | [Acortador de URLs](practica/system-design/ejercicios/nivel-1/11-acortador-urls.md) (15–20 min) |
| [Debugging](practica/debugging/README.md) | Encontrar y arreglar un fallo, narrando el razonamiento | [Un test rojo](practica/debugging/ejercicios/nivel-1/09-test-rojo-minimo.md) |
| [Cliente en inglés](practica/cliente-en-ingles/README.md) | Escuchar, reformular y dejar un próximo paso, en inglés | [«The app is slow»](practica/cliente-en-ingles/ejercicios/nivel-1/07-restate-app-lenta.md) |
| [Take-home](practica/take-home/README.md) | Entregar un repo que se pueda correr, con README y tests | [Mini CLI](practica/take-home/ejercicios/nivel-1/06-mini-cli.md) |

Cada ronda tiene cuatro niveles (de básico a entrevista real), materiales y, en la mayoría, un ejemplo resuelto. Los ejemplos con solución están marcados con aviso de spoiler en la consigna.

## Qué más hay

- [Entrevistas](entrevistas/README.md): cómo son los procesos por empresa, preguntas reales con fuente, por qué rechazan a los candidatos y casos de práctica.
- [Material](material/README.md): resúmenes de videos y artículos sobre el rol, [siete recursos gratuitos externos](material/recursos-externos.md) y [notas de estudio de un libro](material/libro-fde-oreilly/README.md).
- [Portfolio](portfolio/README.md): un proyecto de evals sobre un benchmark público, para tener algo concreto que contar.

## Cómo instalarlo

```bash
# La más corta (hace falta Node)
npx degit Nicolopez603/fde-publico fde

# Con git
git clone https://github.com/Nicolopez603/fde-publico.git fde

# Sin git ni Node: el script baja el archivo del repo
curl -fsSL https://fde-publico.vercel.app/install.sh | bash
```

El script deja el material en `./fde`. Podés pasar otro directorio. Si esa carpeta ya existe, agregá `--force` para reemplazarla (solo si parece una instalación previa de este repo). Si usás Cursor o Claude Code, también podés copiar las skills de la carpeta `skills/`:

```bash
curl -fsSL https://fde-publico.vercel.app/install.sh | bash -s -- --skills cursor
curl -fsSL https://fde-publico.vercel.app/install.sh | bash -s -- --skills claude
```

Hay tres skills: una para hacer de entrevistador en un role-play de *decomposition interview*, otra para evaluar una respuesta con la rúbrica de la consigna, y otra para correr un case study. En Windows, bajá `install.ps1` (queda en la raíz del repo y también en `https://fde-publico.vercel.app/install.ps1`) y corrélo con `.\install.ps1` (mismos argumentos: un directorio, `-Force`, `-Skills cursor` o `-Skills claude`).

## Cómo leer las etiquetas

- **Relato** o **segunda mano**: lo contó un candidato, o un sitio que republica relatos. No es una fuente oficial.
- **Inventado**: una consigna armada para practicar, con empresas y números ficticios. No es una pregunta real de ninguna empresa.
- **Inspirado en…**: la idea sale de una entrevista pública, de un artículo o de un libro, pero el enunciado es propio.
- Los niveles 1 a 4 son una ruta de este repo, no una escala de ninguna empresa.

## Cómo está armado

Todo es Markdown, con diagramas en Mermaid. Si lo leés en GitHub, funciona tal cual. También hay un sitio de documentación (VitePress, carpeta `site/`) que genera la navegación y la búsqueda a partir de las mismas carpetas:

```bash
cd site
npm install
npm run dev     # http://localhost:5173
npm run build   # sale en site/.vitepress/dist
```

Ver el [Changelog](CHANGELOG.md) para el historial de cambios.
