[fde](../README.md) › **Conversar con un agente**

# Conversá con un agente sobre FDE

Además de leer la guía, podés **hacerle preguntas a un asistente de IA que la tiene a mano**: «¿qué es un FDE, explicado para alguien que no programa?», «¿cómo entrevista Palantir?», «vengo de soporte técnico, ¿qué perfil me queda más cerca?». El asistente busca la respuesta en estas mismas páginas, te dice de cuál sale y vos repreguntás lo que no quedó claro, como en una charla. También puede hacerte de entrevistador para practicar.

Sirve con el asistente que ya uses: ChatGPT, Claude, Gemini, Copilot, Cursor, Codex u otro. Hay dos formas, según cómo lo uses: en el navegador o el celular (opción 1) o con un agente instalado en tu computadora (opción 2).

## Opción 1: en cualquier chat, sin instalar nada

Sirve para ChatGPT, Claude, Gemini o cualquier chat que acepte archivos.

1. **Bajá el archivo con la guía:** <a href="https://fde-guia.vercel.app/llms-full.txt" download>llms-full.txt</a>. Tiene las páginas principales (qué es un FDE, el glosario, las entrevistas por empresa, las preguntas reales y el mapa de práctica) en un solo archivo de texto, con instrucciones para el asistente al principio.
2. **Subilo al chat**, con el botón de adjuntar archivo.
3. **Escribí tu primera pregunta.** Por ejemplo:

   > Usá el archivo que te subí para contestarme. ¿Qué es un Forward Deployed Engineer, explicado para alguien que no programa?

¿Por qué un archivo y no el link al sitio? Porque no todos los chats pueden abrir páginas web, y los que pueden a veces leen solo una parte. Con el archivo, el asistente tiene todo el texto delante.

El nombre `llms-full.txt` sigue una convención de la web: `llms.txt` es un índice del sitio pensado para que lo lean los modelos de IA (LLM, por *large language model*), y `llms-full.txt` es el contenido completo. El índice también está publicado: [llms.txt](https://fde-guia.vercel.app/llms.txt).

## Opción 2: con un agente en tu computadora

Sirve para agentes que leen archivos de tu computadora: Codex, Cursor, GitHub Copilot, Claude Code, Gemini CLI y otros. Tiene una ventaja sobre la opción 1: el agente puede leer **todo** el repositorio, incluidos todos los ejercicios de práctica con sus rúbricas.

1. **Bajá la guía.** Para descargar todos los ejercicios y las skills, necesitás una cuenta de GitHub con acceso al [repositorio privado fde-guia](https://github.com/Nicolopez603/fde-guia). Si solo querés hacer preguntas, podés abrir [el archivo público de la guía](https://fde-guia.vercel.app/llms-full.txt) con tu agente. Con Git configurado para esa cuenta, elegí una forma de instalar el repositorio completo:

   ```bash
   # Con git
   git clone https://github.com/Nicolopez603/fde-guia.git fde

   # Con el instalador, en macOS o Linux
   curl -fsSL https://fde-guia.vercel.app/install.sh | bash
   ```

   En Windows, en PowerShell:

   ```powershell
   irm https://fde-guia.vercel.app/install.ps1 -OutFile install.ps1
   .\install.ps1
   ```

   Las tres dejan la guía en una carpeta llamada `fde`. Sin Git ni Node, podés bajar [el archivo del repositorio](https://github.com/Nicolopez603/fde-guia/archive/refs/heads/main.tar.gz) con tu sesión iniciada y extraerlo en una carpeta llamada `fde`.

2. **Abrí la carpeta `fde` en tu agente.** En un editor como Cursor o VS Code con Copilot, abrí la carpeta. En un agente de terminal, entrá a la carpeta y arrancalo ahí (por ejemplo, `cd fde` y después `codex`, `claude` o `gemini`).

3. **Preguntá lo que quieras**, en castellano o en inglés.

La carpeta trae un archivo `AGENTS.md`, que es un estándar abierto: un archivo de instrucciones que muchos agentes leen solos al abrir una carpeta. El de esta guía le explica al agente dónde está cada tema, que conteste con lo que dice la guía y diga de qué página lo saca, que avise cuando algo no está en vez de inventarlo, y cómo tomarte un simulacro. Si tu agente no lo lee solo, empezá la charla con «Leé AGENTS.md».

## Preguntas para arrancar

- ¿Qué es un FDE, explicado para alguien que no programa?
- ¿En qué se diferencia de un ingeniero de software común o de un sales engineer?
- ¿Cuáles son los cuatro perfiles de FDE? Vengo de soporte técnico, ¿cuál me queda más cerca?
- ¿Cómo es la entrevista de Palantir? ¿Y la de OpenAI?
- ¿Qué es una «decomposition interview»?
- ¿Por qué rechazan a los candidatos y qué elogian los entrevistadores?
- Tengo dos semanas: armame un plan para practicar con esta guía.

## Para practicar con el agente

Pedile que haga de entrevistador o de cliente. Algunos pedidos que funcionan bien:

- «Haceme de entrevistador en un case study de nivel 1. No me muestres la rúbrica hasta que termine.»
- «Tomame un recruiter screening de 15 minutos, como el simulacro de nivel 4.»
- «Te paso mi respuesta a este ejercicio. Evaluala con la rúbrica de la consigna, sin reescribírmela.»

Con la opción 2, el agente encuentra solo la consigna y la rúbrica. Con la opción 1, el archivo trae el mapa de las rondas pero no los ejercicios completos, así que el simulacro va a ser más libre.

> [!TIP]
> **Extra para Claude Code y Cursor:** la carpeta `skills/` trae tres instrucciones detalladas para practicar (case study, decomposition interview y evaluar con rúbrica) en el formato de «skills» que usan esas dos herramientas. Para instalarlas, agregá `--skills claude` o `--skills cursor` al instalador (en Windows, `-Skills claude` o `-Skills cursor`). Los demás agentes igual pueden usarlas: `AGENTS.md` les dice que lean esos archivos.

## Qué esperar del asistente

- **Contesta con lo que dice la guía.** Si algo no está, te lo avisa antes de dar una opinión propia.
- **No es información oficial.** Igual que la guía, se basa en relatos de candidatos, y los procesos de entrevista cambian seguido.
- **Puede equivocarse.** Si una respuesta te importa (por ejemplo, para preparar una entrevista concreta), abrí la página que cita y leela entera.
