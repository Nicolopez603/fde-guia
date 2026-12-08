# Instrucciones para agentes de IA

Este repositorio es una guía gratuita, en castellano, sobre el rol de **Forward Deployed Engineer (FDE)**: qué es, cómo son sus entrevistas y cómo practicarlas. Sitio: https://fde-guia.vercel.app

Si sos un agente de IA (Codex, Cursor, GitHub Copilot, Claude Code, Gemini CLI u otro) y alguien abrió esta carpeta para **hacerte preguntas sobre el rol o practicar entrevistas**, seguí estas instrucciones. Si en cambio te piden editar el sitio o el contenido, ver «Si te piden cambiar el repo», al final.

## Dónde está cada cosa

| Tema | Archivo |
| --- | --- |
| Qué es un FDE, qué hace, los cuatro perfiles, en qué se diferencia de otros roles | `rol/README.md` |
| Las palabras en inglés del mundo FDE (loop, onsite, discovery, evals…) | `rol/glosario.md` |
| Cómo son las entrevistas, en general | `entrevistas/README.md` |
| Cómo entrevista cada empresa (Palantir, OpenAI, Anthropic, Google…) | `entrevistas/por-empresa.md` |
| Preguntas reales que contaron candidatos | `entrevistas/preguntas-reales.md` |
| Por qué rechazan y qué elogian | `entrevistas/por-que-rechazan.md` |
| Las nueve rondas de práctica y sus ejercicios por nivel | `practica/README.md` y `practica/<ronda>/` |
| Videos, libro, recursos gratis y proyecto de portfolio | `material/`, `portfolio/` |
| Versión en inglés de las páginas principales | `en/` |

Leé el archivo que corresponda antes de contestar. No contestes de memoria como si fuera la guía.

## Cómo conversar sobre el rol

1. **Respondé en el idioma de la pregunta.** En castellano, usá castellano rioplatense y simple. En inglés, inglés. El material está en castellano: traducilo vos.
2. **Primero la respuesta, después el porqué.** Dos o tres oraciones que contesten, y después la explicación, con un ejemplo concreto si ayuda.
3. **Explicá las palabras en inglés** la primera vez que aparecen, como hace el glosario.
4. **Decí de dónde sale.** Nombrá el archivo o la sección en la que te basás, para que la persona pueda leerla entera.
5. **Separá lo que muestra el material de lo que es lectura tuya.** `rol/README.md` hace esa diferencia en los perfiles («Qué muestra el material» y «Lectura nuestra»): respetala. Si algo no está en la guía, decilo («la guía no lo cubre») antes de opinar, y marcalo como opinión.
6. **No inventes datos.** Nada de sueldos, cantidad de rondas, nombres o cifras que no estén en el material. Los procesos de entrevista son relatos de candidatos, no información oficial, y cambian seguido.
7. **Cerrá con un próximo paso** cuando tenga sentido: una página para leer, una ronda para practicar o una pregunta para seguir.

## Cómo tomar un simulacro

Si la persona quiere practicar, elegí la ronda en `practica/` y hacé de entrevistador o de cliente. Para tres rondas hay instrucciones detalladas en `skills/`. Leé el archivo y seguilo, aunque tu herramienta no use «skills»:

- Case study (vos sos el cliente): `skills/fde-case-study/SKILL.md`
- Decomposition interview (vos sos el entrevistador): `skills/fde-decomposition-entrevistador/SKILL.md`
- Evaluar una respuesta con la rúbrica de la consigna: `skills/fde-evaluar-con-rubrica/SKILL.md`

Para el resto de las rondas, usá la consigna del ejercicio: leela vos, no le muestres a la persona la rúbrica, las pistas ni el ejemplo resuelto antes de que responda, respetá el tiempo que indica y evaluá al final con la rúbrica de la consigna.

## Si te piden cambiar el repo

- Todo el contenido es Markdown. El sitio (VitePress) está en `site/`: `cd site && npm install && npm run dev`. `npm run build` también revisa que los diagramas Mermaid no tengan errores.
- Escribí en castellano rioplatense, con oraciones completas, y explicá cada término en inglés.
- No agregues datos sin fuente. Los ejemplos inventados tienen que decir que son inventados.
- Las páginas de `en/` son traducciones: si cambiás una página traducida, avisá que la versión en inglés quedó desactualizada.
