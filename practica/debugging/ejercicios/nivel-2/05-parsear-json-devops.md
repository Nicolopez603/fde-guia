[fde](../../../../README.md) › [Práctica](../../../README.md) › [Debugging](../../README.md) › [Nivel 2 — Intermedio](../../README.md#nivel-2) › **05. Parsear JSON**

# Parsear JSON en Python (loop DevOps)

Práctica inspirada en un loop anónimo de FDE con perfil DevOps: parsear JSON en Python. El enunciado exacto no está.

**Nivel 2 — Intermedio** · [Ruta de la ronda](../../README.md#nivel-2)

> [!NOTE]
> **Nivel 2 — Intermedio.** Lo que entrena este nivel y el criterio para subir están en el [README de la ronda](../../README.md#niveles).

## En esta página

- [1. Fuente y etiqueta](#1-fuente-y-etiqueta)
- [2. Contexto del cliente](#2-contexto-del-cliente)
- [Para entender la consigna](#para-entender-la-consigna)
- [3. El pedido](#3-el-pedido)
- [4. Requisitos](#4-requisitos)
- [5. Restricciones](#5-restricciones)
- [6. Preguntas que deberías hacer](#6-preguntas-que-deberías-hacer)
- [7. Qué suele evaluar el entrevistador](#7-qué-suele-evaluar-el-entrevistador)
- [8. Giros y repreguntas](#8-giros-y-repreguntas)
- [9. Tiempo](#9-tiempo)
- [Pistas](#pistas-no-es-la-solución)
- [Esquema de respuesta posible](#esquema-de-respuesta-posible-solo-outline)

## 1. Fuente y etiqueta

**Etiqueta:** Consigna reconstruida / ejemplo parecido inventado.

**Fuente:** FDE sin nombrar, comentario en Reddit r/cscareerquestionsEU, 09/10/2026: [reddit.com/r/cscareerquestionsEU/comments/1x1nuyb/…](https://www.reddit.com/r/cscareerquestionsEU/comments/1x1nuyb/forward_deployed_engineer_interviews/). El banco lo data en 10/2026. Coding challenge: parsear JSON en Python y hacer el deploy de un ingress en Kubernetes (el ingress es el [ejercicio 6](../nivel-3/06-ingress-kubernetes.md)). [`loops-por-empresa.md`](../../../../entrevistas/loops-por-empresa.md).

**Lo que reporta la fuente:** Parsear JSON en Python (junto con un ingress, en el mismo challenge). No hay schema ni casos de error.

> [!IMPORTANT]
> El [banco de preguntas](../../../../entrevistas/preguntas-reales.md) aclara que las fuentes reportan **el tema o un resumen**, no el texto oficial de la entrevista, salvo cuando abajo se cita entre comillas lo que sí aparece. **El resto de esta página es una consigna reconstruida / un ejemplo parecido inventado** para practicar. No afirmamos que la empresa haya pedido estos detalles.

## 2. Contexto del cliente

*Inventado.* Te dan (o armás) payloads de eventos de un deploy o de un ticket, a veces mal formados, con campos opcionales y listas anidadas. Hay que devolver una estructura usable o un error claro.

## Para entender la consigna

> [!NOTE]
> Los videos son de un **problema parecido**, no el enunciado oficial de una empresa ni de este loop. Si hay diagrama, muestra el escenario como lo ve el cliente (o un ejemplo de entrada/salida), **no la solución**.

### Escenario, como lo ve el cliente

```mermaid
flowchart LR
  Eventos["Payloads de eventos\n(a veces mal formados)"] --> Parser["Parser en Python\n(a completar)"]
  Parser -->|"OK"| Obj["Objetos / dicts"]
  Parser -->|"error claro"| Log["Quién consume el evento"]

```

### Videos

1. **[AI Coding Mock Interview (with Senior FAANG Engineer)](https://www.youtube.com/watch?v=ZE_YEn-okfk&t=1261s)** (EN, ~36 min). Aced (formerly Exponent). Empieza en 21:01 (`t=1261s`), capítulo «Error handling», verificado en los capítulos del video el 27/11/2026. Manejo de input malo / errores, el criterio de un parser que no explota.
2. **[API Pagination - Offset and Cursor Pagination Explained - Backend Engineering](https://www.youtube.com/watch?v=mvlzhBgGS4s)** (EN, ~26 min). Caleb Curry. Si el JSON es un contrato de API, ayuda ver cómo se habla de un payload paginado (el video no es un parser).

## 3. El pedido

Escribí un parser en Python: input JSON (string o archivo) → objetos o un dict validado. Manejá JSON inválido, campos faltantes y tipos chinos. Tests de los casos borde.

## 4. Requisitos

Funcionales: parsear el caso feliz; no explotar con JSON roto; documentar qué se hace con un campo ausente.

No funcionales: tests; una función clara, no un script de una línea sin manejo de error.

## 5. Restricciones

30–45 min. Sin librerías raras (la stdlib alcanza). Sin datos reales.

## 6. Preguntas que deberías hacer

- ¿El schema es fijo?
- ¿Qué hago con campos de más?
- ¿Hay que streaming o entra en memoria?

## 7. Qué suele evaluar el entrevistador

El relato solo nombra «parsear JSON en Python». En un perfil DevOps pesa el manejo de error y los bordes, no un parser de JSON a mano (usá json). Ver [plantilla](../../README.md).

## 8. Giros y repreguntas

- Un campo a veces es string y a veces lista.
- Un archivo de 200 MB (*solo hablá de la estrategia; no hace falta el archivo*).

## 9. Tiempo

30–45 min.

<details>
<summary>Pistas (no es la solución)</summary>

- json.loads + validación explícita; no reimplementes el parser.
- Tests: inválido, vacío, campo opcional, tipo inesperado.
- Mensajes de error que ayuden a un compañero.

</details>

<details>
<summary>Esquema de respuesta posible (solo outline)</summary>

1. Fijar el schema mínimo.
2. Parse + validación.
3. Tests de bordes.
4. Qué harías con un archivo grande.

</details>

---

[← Anterior: Leer un stack trace](../nivel-1/10-leer-un-stack-trace.md) · [Siguiente → Notebook Python](03-notebook-anthropic.md)
