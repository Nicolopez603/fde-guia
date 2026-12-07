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

## Los cuatro perfiles de FDE, en una línea

- **Más cerca del código:** construye integraciones y agentes en producción.
- **Más cerca de ventas:** conversaciones con la dirección del cliente, casos de uso y pilotos.
- **Producto interno:** despliega herramientas para otras áreas de su propia empresa.
- **Producto externo:** despliega la plataforma de su empresa en los clientes que la compran.

No es una clasificación oficial. Cada uno, con lo que muestran los relatos de entrevistas y qué es lectura nuestra, en [Qué es un FDE](rol/README.md#las-distintas-formas-de-ser-fde).

## Cómo se practica

Las entrevistas de FDE combinan nueve tipos de ronda: desde el primer llamado con un recruiter hasta un caso de cliente ambiguo o un take-home. Cada ronda tiene ejercicios en cuatro niveles (de básico a entrevista real) y, en la mayoría, un ejemplo resuelto. El mapa completo está en [Práctica](practica/README.md).

Si tenés poco tiempo, empezá por estas tres cosas:

1. **Tu presentación:** [Tell me about yourself](practica/recruiter-screening/ejercicios/nivel-1/02-tell-me-about-yourself.md) y [una historia con formato STAR](practica/behavioral-star/ejercicios/nivel-1/10-un-star-sin-timer.md).
2. **Un caso de 45 minutos**, con los primeros 10 solo para preguntar: [asignar mesas](practica/case-study/ejercicios/nivel-1/09-asignar-mesas.md).
3. **Una ronda de código** en voz alta: [elementos duplicados](practica/dsa/ejercicios/nivel-1/11-elementos-duplicados.md).

<details>
<summary>Descargarlo, usarlo con Cursor o Claude Code, o colaborar</summary>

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

Todo es Markdown, con diagramas en Mermaid. Si lo leés en GitHub, funciona tal cual. También hay un sitio de documentación (VitePress, carpeta `site/`) que genera la navegación y la búsqueda a partir de las mismas carpetas:

```bash
cd site
npm install
npm run dev     # http://localhost:5173
npm run build   # sale en site/.vitepress/dist
```

Historial de cambios: [Changelog](CHANGELOG.md).

</details>
