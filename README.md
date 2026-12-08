# Forward Deployed Engineer, explicado

Un **Forward Deployed Engineer (FDE)** es un ingeniero de software que trabaja pegado al cliente: entiende su problema, construye la solución dentro de sus sistemas y se queda a cargo hasta que funciona. El rol nació en Palantir y creció mucho con las empresas de IA.

Este sitio explica **qué es el rol, cómo son sus entrevistas y cómo practicarlas**, en español y gratis.

> [!NOTE]
> Material de estudio **no oficial**, sin relación con las empresas que se nombran. Los procesos de entrevista los cuentan candidatos y cambian seguido.

## Por dónde empezar

| Si querés… | Andá a |
| --- | --- |
| Entender qué hace un FDE y qué tipos de FDE hay | [Qué es un FDE](rol/README.md) |
| Saber cómo entrevistan Palantir, OpenAI, Google y otras | [Cómo son las entrevistas](entrevistas/README.md) |
| Entender las palabras en inglés que vas a escuchar (loop, onsite, discovery…) | [Glosario](rol/glosario.md) |
| Practicar para una entrevista | [Práctica](practica/README.md) |
| Leer más: videos, un libro, recursos gratis, un proyecto de portfolio | [Recursos](material/README.md) |
| Hacerle preguntas sobre la guía a ChatGPT, Claude, Gemini u otro asistente | [Conversar con un agente](agente/README.md) |

## Los cuatro perfiles de FDE, en una línea

- **Más cerca del código:** construye integraciones y agentes en producción.
- **Más cerca de ventas:** conversaciones con la dirección del cliente, casos de uso y pilotos.
- **Producto interno:** despliega herramientas para otras áreas de su propia empresa.
- **Producto externo:** despliega la plataforma de su empresa en los clientes que la compran.

No es una clasificación oficial. Cada uno, con lo que muestran los relatos de entrevistas y qué es lectura nuestra, en [Qué es un FDE](rol/README.md#las-distintas-formas-de-ser-fde).

## Cómo se practica

Las entrevistas de FDE combinan nueve tipos de ronda: desde el primer llamado con un recruiter hasta un caso de cliente ambiguo o un take-home. Cada ronda tiene ejercicios en cuatro niveles (de básico a entrevista real) y, en la mayoría, un ejemplo resuelto. El mapa completo está en [Práctica](practica/README.md).

## Preguntale a un agente

¿Preferís preguntar en vez de leer? Podés conversar sobre esta guía con el asistente de IA que ya uses (ChatGPT, Claude, Gemini, Copilot, Cursor, Codex u otro): le preguntás «¿qué es un FDE?» o «¿cómo entrevista Palantir?», te contesta con lo que dice la guía, te dice de qué página lo saca y vos repreguntás. También puede hacerte de entrevistador para practicar. Cómo hacerlo, en el chat o con un agente en tu computadora, en [Conversar con un agente](agente/README.md).

<details>
<summary>Descargarlo, instalar las skills o colaborar</summary>

Podés [descargar las páginas principales en un archivo de texto](https://fde-guia.vercel.app/llms-full.txt) sin instalar nada ni tener cuenta de GitHub. Para guardarlo desde una terminal:

```bash
curl -fL https://fde-guia.vercel.app/llms-full.txt -o fde-guia.txt
```

**Repositorio completo, ejercicios y skills.** Necesitás una cuenta de GitHub con acceso al [repositorio privado](https://github.com/Nicolopez603/fde-guia). Si tenés Git configurado con esa cuenta, elegí una de estas opciones:

```bash
# Clonar el repositorio
git clone https://github.com/Nicolopez603/fde-guia.git fde

# Instalar una copia en macOS o Linux con tus credenciales de Git
curl -fsSL https://fde-guia.vercel.app/install.sh | bash
```

**Sin Git ni Node.** Con tu cuenta autorizada abierta en GitHub, [descargá el archivo de la rama principal](https://github.com/Nicolopez603/fde-guia/archive/refs/heads/main.tar.gz). En macOS o Linux, desde la carpeta de la descarga:

```bash
curl -fsSLO https://fde-guia.vercel.app/install.sh
FDE_TARBALL=./fde-guia-main.tar.gz bash install.sh
```

En Windows, descargá el mismo archivo y corré en PowerShell:

```powershell
Invoke-WebRequest https://fde-guia.vercel.app/install.ps1 -OutFile install.ps1
$env:FDE_TARBALL = ".\fde-guia-main.tar.gz"
.\install.ps1
```

El script deja el material en `./fde`. Podés pasar otro directorio. Si esa carpeta ya existe, agregá `--force` para reemplazarla (solo si parece una instalación previa de este repo). Si usás Cursor o Claude Code, también podés copiar las skills de la carpeta `skills/`:

```bash
curl -fsSL https://fde-guia.vercel.app/install.sh | bash -s -- --skills cursor
curl -fsSL https://fde-guia.vercel.app/install.sh | bash -s -- --skills claude
```

Hay tres skills: una para hacer de entrevistador en un role-play de *decomposition interview*, otra para evaluar una respuesta con la rúbrica de la consigna, y otra para correr un case study. Cualquier otro agente (Codex, Copilot, Gemini CLI…) las puede usar igual, porque `AGENTS.md` le indica que lea esos archivos; más detalle en [Conversar con un agente](agente/README.md). En Windows, bajá `install.ps1` (queda en la raíz del repo y también en `https://fde-guia.vercel.app/install.ps1`) y corrélo con `.\install.ps1` (mismos argumentos: un directorio, `-Force`, `-Skills cursor` o `-Skills claude`).

Todo es Markdown, con diagramas en Mermaid. Si lo leés en GitHub, funciona tal cual. También hay un sitio de documentación (VitePress, carpeta `site/`) que genera la navegación y la búsqueda a partir de las mismas carpetas:

```bash
cd site
npm install
npm run dev     # http://localhost:5173
npm run build   # sale en site/.vitepress/dist
```

Historial de cambios: [Changelog](CHANGELOG.md).

</details>
