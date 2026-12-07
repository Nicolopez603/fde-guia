[fde](../../../../README.md) › [Práctica](../../../README.md) › [DSA / live coding](../../README.md) › [Nivel 2 — Intermedio](../../README.md#nivel-2) › **09. Parsear JSON**

# Parsear JSON en Python (y, aparte, un ingress si podés)

Práctica del coding challenge de un loop DevOps anónimo (r/cscareerquestionsEU, 09/10/2026). El enunciado de abajo es reconstruido. El ingress está en debugging; acá el núcleo es el parser.

**Nivel 2 — Intermedio** · [Ruta de la ronda](../../README.md#nivel-2)

## Contexto del cliente

Coding challenge de un loop con perfil DevOps. 30–45 min para el parser. Si te queda tiempo o es un simulacro largo, sumá el ingress en papel.

## Para entender la consigna

### Ejemplo de entrada y salida (no es la solución)

```mermaid
flowchart TB
  OK["events: id e1, type deploy"] --> Out["id, type, ok=false, retries=0"]
  Bad["JSON roto: {"] --> Err["error que dice qué falló"]
  Empty["id vacío"] --> Err2["error de validación"]

```

### Videos

1. **[AI Coding Mock Interview (with Senior FAANG Engineer)](https://www.youtube.com/watch?v=ZE_YEn-okfk&t=1261s)** (EN, ~36 min). Aced (formerly Exponent). Empieza en 21:01 (`t=1261s`), capítulo «Error handling». Mock de coding con manejo de errores (no es un parser de JSON, pero calza el criterio de no explotar con input malo).
2. **[System Design Interview: A Step-By-Step Guide](https://www.youtube.com/watch?v=i7twT3x5yv8&t=99s)** (EN, ~10 min). ByteByteGo. Empieza en 01:39 (`t=99s`), capítulo «Step 1 Understand the Problem». Cómo frenar a leer el contrato antes de implementar, útil en un parser con schema.

## El pedido

**Enunciado reconstruido (inventado).**

Escribí `parse_events(raw: str) -> list[dict]` que acepta un string JSON con una lista de eventos:

```
{"events": [ {"id": "e1", "type": "deploy", "ok": true, "retries": 0} ]}
```

Reglas (inventadas): `id` (str no vacío) y `type` (str) son obligatorios; `ok` es bool y default `False` si falta; `retries` es int `>= 0` y default `0`. Si el JSON está mal formado, o no hay clave `events`, o un evento no cumple, lanzá un error que diga *qué* falló (no un stack mudo). No reimplementes el parser de JSON: usá la stdlib y validá.

**Ejemplos (inventados):**

```
parse_events('{"events": []}') → []
parse_events('{"events": [{"id": "e1", "type": "deploy"}]}')
  → [{"id": "e1", "type": "deploy", "ok": False, "retries": 0}]
parse_events("{") → error
parse_events('{"events": [{"id": "", "type": "x"}]}') → error (id vacío)
```

## Requisitos

Caso feliz, lista vacía, defaults, JSON roto, id vacío, tipo inesperado (`retries` como string). Mensajes de error útiles.

## Restricciones

**Constraints inventados:**

- Hasta 10^4 eventos, payload que entra en memoria.
- Solo stdlib.
- Timer: 30–45 min. Ingress: aparte, si podés, con el ejercicio de debugging.

## Preguntas que deberías hacer

- ¿El schema es fijo?
- ¿Campos de más: error o se ignoran?
- ¿Un evento inválido tumba todo o se salta?

## Qué suele evaluar el entrevistador

El relato solo nombra «parsear JSON en Python». Pesan validación y bordes, no un parser a mano. [Plantilla](../../README.md).

## Giros y repreguntas

- Un campo a veces string y a veces lista.
- «¿Y un archivo de 200 MB?» (estrategia, no el archivo).

## Tiempo

30–45 min.

<details>
<summary>Pistas (no es la solución)</summary>

- json.loads + validación explícita.
- Tests de inválido, vacío, default, tipo chino.
- No reimplementes JSON.

</details>

<details>
<summary>Esquema de respuesta posible (solo outline)</summary>

1. Fijar el schema.
2. Parse + validación.
3. Tests.
4. Si hay tiempo: checklist del ingress.

</details>

<details>
<summary>De dónde sale esta consigna</summary>

**Etiqueta:** Consigna reconstruida / ejemplo parecido inventado.

**Fuente:** FDE sin nombrar, r/cscareerquestionsEU, 09/10/2026: [hilo](https://www.reddit.com/r/cscareerquestionsEU/comments/1x1nuyb/forward_deployed_engineer_interviews/). Banco (lo data en 10/2026): parsear JSON en Python y deploy de un ingress. El ingress, como diagnóstico, es [`../../debugging/ejercicios/06-ingress-kubernetes.md`](../../../debugging/ejercicios/nivel-3/06-ingress-kubernetes.md); el parser también está en [`../../debugging/ejercicios/05-parsear-json-devops.md`](09-parsear-json.md). Esta página es el *problema de código* con ejemplos.

**Lo que reporta la fuente:** Parsear JSON en Python (y un ingress, en el mismo challenge). No hay schema oficial.

> [!NOTE]
> El enunciado, los ejemplos y los constraints de esta página son **inventados para practicar**. No son el texto de Palantir, Karat, Google ni de ninguna plataforma oficial.

</details>

---

[← Anterior: Palabras en todas las oraciones](01-palabras-en-todas-las-oraciones.md) · [Siguiente → Cliente de API](06-cliente-api-paginacion.md)
