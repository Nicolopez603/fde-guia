[fde](../../../../README.md) › [Práctica](../../../README.md) › [DSA / live coding](../../README.md) › [Nivel 2 — Intermedio](../../README.md#nivel-2) › **09. Parsear JSON**

# Parsear JSON en Python (y, aparte, un ingress si podés)

Práctica del ejercicio de programación de un proceso de selección para un perfil DevOps (infraestructura y despliegues), contado de forma anónima en r/cscareerquestionsEU (un foro de Reddit) el 9 de octubre de 2026. El enunciado de abajo es una reconstrucción. La parte de configurar la entrada de tráfico al clúster (el *ingress*) está en la ronda de debugging; acá lo central es leer y validar el JSON.

## La situación

Es el ejercicio de programación de un proceso para un perfil DevOps. Tenés 30 a 45 minutos para leer y validar el JSON. Si te sobra tiempo, o si lo usás como simulacro largo, sumá la parte del *ingress* en papel.

## Qué tenés que hacer

**Enunciado reconstruido (inventado).**

Programá `parse_events(raw: str) -> list[dict]`, una función que recibe un texto en formato JSON con una lista de eventos:

```
{"events": [ {"id": "e1", "type": "deploy", "ok": true, "retries": 0} ]}
```

Reglas (inventadas):

- `id` (un texto no vacío) y `type` (un texto) son obligatorios.
- `ok` es verdadero o falso, y vale `False` si no viene.
- `retries` es un entero mayor o igual a 0, y vale `0` si no viene.

Si el JSON está mal escrito, si falta la clave `events` o si un evento no cumple las reglas, la función tiene que dar un error que diga *qué* falló, no un error genérico que no explica nada. No programes tu propio lector de JSON: usá el que viene con Python y validá encima.

**Ejemplos (inventados):**

```
parse_events('{"events": []}') → []
parse_events('{"events": [{"id": "e1", "type": "deploy"}]}')
  → [{"id": "e1", "type": "deploy", "ok": False, "retries": 0}]
parse_events("{") → error
parse_events('{"events": [{"id": "", "type": "x"}]}') → error (id vacío)
```

### Un ejemplo (no es la solución)

```mermaid
flowchart TB
  OK["events: id e1, type deploy"] --> Out["id, type, ok=false, retries=0"]
  Bad["JSON roto: {"] --> Err["error que dice qué falló"]
  Empty["id vacío"] --> Err2["error de validación"]

```

**Tiempo:** 30 a 45 minutos.

## Qué tiene que incluir

Que resuelva el caso normal, la lista vacía, los valores por defecto, el JSON mal escrito, el id vacío y un tipo inesperado (por ejemplo, `retries` como texto). Y que los mensajes de error sirvan para entender qué pasó.

**Límites:**

**Restricciones inventadas:**

- Hasta 10.000 eventos, y el texto entra entero en memoria.
- Solo la biblioteca estándar de Python, sin instalar paquetes.
- Tomate 30 a 45 minutos con reloj. La parte del *ingress* va aparte, si podés, con el ejercicio de debugging.

## Qué suelen evaluar

El relato solo dice «leer un JSON en Python». Pesan la validación y los casos límite, no escribir un lector de JSON a mano. Mirá la [plantilla](../../README.md).

## Para practicar más

### Preguntas que conviene hacer

- **¿La forma de los datos es siempre la misma, o puede cambiar?** Si puede cambiar, la validación tiene que ser más flexible.
- **Si un evento trae campos que no están en las reglas, ¿es un error o se ignoran?** Las dos opciones son razonables; lo importante es acordarlo antes de programar.
- **Si un evento es inválido, ¿falla todo el lote o se saltea ese evento y se sigue?** Cambia cómo informás los errores y qué devuelve la función.

### Qué te pueden cambiar o repreguntar

- Un campo que a veces viene como texto y a veces como lista.
- «¿Y si el archivo pesa 200 MB?» (la estrategia, no hace falta programarla).

## Para profundizar

Videos que ayudan con esta consigna:

1. **[AI Coding Mock Interview (with Senior FAANG Engineer)](https://www.youtube.com/watch?v=ZE_YEn-okfk&t=1261s)** (EN, ~36 min). Aced (formerly Exponent). Empieza en 21:01 (`t=1261s`), capítulo «Error handling». Mock de coding con manejo de errores (no es un parser de JSON, pero calza el criterio de no explotar con input malo).
2. **[System Design Interview: A Step-By-Step Guide](https://www.youtube.com/watch?v=i7twT3x5yv8&t=99s)** (EN, ~10 min). ByteByteGo. Empieza en 01:39 (`t=99s`), capítulo «Step 1 Understand the Problem». Cómo frenar a leer el contrato antes de implementar, útil en un parser con schema.

<details>
<summary>Pistas (no es la solución)</summary>

- `json.loads` para leer el texto, y después validar cada campo de forma explícita.
- Pruebas con datos inválidos, con la lista vacía, con valores por defecto y con un tipo raro.
- No programes tu propio lector de JSON.

</details>

<details>
<summary>Un esquema posible (solo la estructura)</summary>

1. Acordar la forma de los datos.
2. Leer el JSON y validar.
3. Pruebas.
4. Si hay tiempo: la lista de pasos para revisar el *ingress*.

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
