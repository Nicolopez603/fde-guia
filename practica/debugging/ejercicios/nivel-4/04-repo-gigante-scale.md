[fde](../../../../README.md) › [Práctica](../../../README.md) › [Debugging](../../README.md) › [Nivel 4 — Nivel entrevista FDE real](../../README.md#nivel-4) › **04. Repo grande**

# Debuggear un repo gigante (Scale)

Práctica basada en un relato de Scale AI: en la entrevista presencial final (*onsite*), encontrar y arreglar un error en un repositorio enorme. La consigna exacta no está disponible.

## La situación

*Inventado.* Elegí un repositorio de código abierto, o uno tuyo que no conozcas bien (sin claves ni contraseñas). El ejercicio es entrar sin conocerlo, encontrar un error (un *issue* abierto, una prueba que falla o un error que hayas metido vos) y proponer el arreglo más chico posible.

### Cómo lo ve el cliente

```mermaid
flowchart LR
  Repo["Repo grande\n(no lo podés leer entero)"] --> Sintoma["Test rojo / issue / stack"]
  Sintoma --> Vos["Vos, 45 min en frío"]
  Vos -->|"mapa mínimo + repro\n+ fix o plan"| Ent["Entrevistador"]

```

## Qué tenés que hacer

En 45 minutos: ubicarte, reproducir el error, proponer (o hacer) un arreglo mínimo y explicar cómo lo encontraste. No hace falta entender todo el repositorio.

**Tiempo:** 45 minutos.

## Qué tiene que incluir

- Una idea de por qué parte del código entra el error.
- Una forma de reproducirlo.
- Un cambio chico, o un plan de cambio si no te da el tiempo.

**Límites:** 45 minutos. No hace falta un repositorio gigante de verdad: alcanza con uno más grande de lo que podés leer entero. Sin claves ni contraseñas.

## Qué suelen evaluar

La fuente solo describe el formato. En FDE pesa no paralizarse frente a código ajeno y no proponer reescribirlo todo. Mirá la [plantilla](../../README.md).

## Para practicar más

### Preguntas que conviene hacer

- **¿Hay un *issue* o una prueba que falla, o tengo que encontrar el error yo?** Cambia por completo por dónde empezás.
- **¿Puedo preguntarte cómo está organizado el sistema?** Una explicación de dos minutos te ahorra veinte de leer código.
- **¿El objetivo es el arreglo o el diagnóstico?** Si es el diagnóstico, un buen plan vale tanto como el cambio.

### Qué te pueden cambiar o repreguntar

- *Inventado:* la prueba que reproduce el error tarda 10 minutos; tenés que encontrar una forma más chica de reproducirlo.
- La parte del código donde está el error casi no tiene documentación.

## Para profundizar

Videos que ayudan con esta consigna:

1. **[AI Coding Mock Interview (with Senior FAANG Engineer)](https://www.youtube.com/watch?v=ZE_YEn-okfk&t=264s)** (EN, ~36 min). Aced (formerly Exponent). Empieza en 04:24 (`t=264s`), capítulo «Analyzing current flow». Cómo orientarse en un flujo que no escribiste vos.
2. **[Senior Engineer Breaks Down Systems Design Interview](https://www.youtube.com/watch?v=oHyaRvnX2G8&t=47s)** (EN, ~68 min). interviewing.io. Empieza en 00:47 (`t=47s`), capítulo «Interview starts». Una ronda larga frente a un sistema grande: cómo no perderse (es system design, no un repo, pero el modo de navegación sirve).

<details>
<summary>Pistas (no es la solución)</summary>

- Empezá por el README, las pruebas que fallan y el detalle del error, no por la carpeta más grande.
- Buscá en el código el nombre que aparece en el error, en vez de intentar leer todo.
- Proponé el arreglo mínimo y decí qué dejaste sin tocar.

</details>

<details>
<summary>Un esquema posible (solo la estructura)</summary>

1. README, reproducir el error y leer el detalle.
2. Un mapa de cinco líneas: dónde vive la parte que falla.
3. Hipótesis y arreglo mínimo.
4. Qué probarías con más tiempo.

</details>

<details>
<summary>De dónde sale esta consigna</summary>

**Etiqueta:** Consigna reconstruida / ejemplo parecido inventado.

**Fuente:** Scale AI, relato propio, 08/2025 (publicado en un relato de Aced, 17/08/2026, entrevista 08/2025): [aced.io/guides/scale-ai-…](https://www.aced.io/guides/scale-ai-forward-deployed-engineer-interview/experiences). El banco: «Debuggear un repo gigante.» Scale, 08/2025. El loop: onsite de 5 partes, una es debuggear un repo gigante. [`por-empresa.md`](../../../../entrevistas/por-empresa.md).

**Lo que reporta la fuente:** Debuggear un repo gigante. No hay más detalle del bug ni del stack.

</details>

---

[← Anterior: PIN en un repo](../nivel-3/01-pin-repo-atlassian.md) · [Siguiente → Debugging](../../README.md)
