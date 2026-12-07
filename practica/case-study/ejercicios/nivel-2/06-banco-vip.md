[fde](../../../../README.md) › [Práctica](../../../README.md) › [Case study](../../README.md) › [Nivel 2 — Intermedio](../../README.md#nivel-2) › **06. Banco VIP**

# «A bank wants to improve its VIP contact service lines. What would you do?»

Un caso de 45 minutos a partir de un relato de Wonderful en Estambul (Glassdoor). La pregunta entre comillas es la que reportó el candidato. También hay una [versión para practicar en inglés, como conversación con el cliente](../../../cliente-en-ingles/ejercicios/nivel-3/01-banco-vip.md).

## La situación

*Inventado a partir de la pregunta del relato.* Un banco (genérico) quiere «mejorar» las líneas de atención para sus clientes VIP: el teléfono, y quizás el chat o el gerente de cuenta. Nadie dice qué está mal: puede ser la espera, la calidad de la atención, los horarios o un sistema automático que no deriva bien. Por eso hay que preguntar.

### Cómo lo ve el cliente

```mermaid
flowchart LR
  VIP["Cliente VIP"] -->|"llama"| Linea["Líneas de contacto VIP\n(hoy, poco claras)"]
  Linea --> Retail["Cola retail\n(a veces cae acá)"]
  Linea --> AgenteVIP["Agente VIP"]
  Gerente["Gerente del banco"] -.->|"mejorar las líneas VIP"| Caso["Caso vago a aclarar"]

```

## Qué tenés que hacer

Respondé la pregunta del relato: «A bank wants to improve its VIP contact service lines. What would you do?» (un banco quiere mejorar sus líneas de atención VIP; ¿qué harías?).

No propongas un centro de atención nuevo en el primer minuto. Primero aclará qué línea, qué clientes cuentan como VIP, cómo se mide la mejora y cuál sería el primer paso.

**Tiempo:** 45 minutos. Los primeros 10, solo para preguntar. (En el relato, esta parte venía después de un par de llamadas más cortas.)

## Qué tiene que incluir

Una propuesta acotada que salga de tus preguntas. Un ejemplo (*inventado*, no está en el relato): bajar la espera del teléfono VIP en cierto horario, o separar a un grupo de clientes de la línea general, siempre con una persona que sigue siendo responsable del caso.

**Límites** (*inventados*): el banco casi nunca te da acceso a sus sistemas centrales el primer día; puede haber un sistema de clientes y grabaciones de llamadas. Son datos financieros y de identidad, con controles estrictos. Empezá por una línea o un grupo de clientes, no por todo el banco.

## Qué suelen evaluar

El propio relato dice que se espera que aclares el problema con preguntas, paso a paso. Es un caso para entender el problema, no para dibujar una arquitectura. Usá los primeros 10 minutos para preguntar.

## Para practicar más

### Preguntas que conviene hacer

- **¿Qué es un cliente VIP para ustedes y cuántos hay?** Diez mil clientes no se atienden igual que cien.
- **¿Qué significa «mejorar»?** Puede ser menos espera, más clientes satisfechos, resolver todo en la primera llamada o gastar menos. Cada objetivo lleva a una solución distinta.
- **¿Cómo lo miden hoy y cuánto da?** Sin un número de partida no vas a poder mostrar que mejoró.
- **¿Qué canales hay y cuál es el que más falla?** Así sabés por dónde empezar.
- **¿Qué está prohibido?** Por ejemplo, que un sistema automático informe saldos. Eso limita lo que podés proponer.

### Qué te pueden cambiar o repreguntar

- Un cambio (*inventado*): «queremos un agente de voz que resuelva el 80% de las llamadas». ¿Cómo bajás esa expectativa y proponés una prueba más chica?
- Un cambio (*inventado*): la línea VIP se cae los viernes. ¿Cambia lo que elegiste resolver primero?

## Para profundizar

Videos que ayudan con esta consigna:

1. **[FDE Mock Interview: How Would You Tackle SF Homelessness?](https://www.youtube.com/watch?v=fOLS2Hoougo&t=122s)** (EN, ~32 min). Aced (formerly Exponent). Empieza en 02:02 (`t=122s`), capítulo «Clarifying the problem scope». Caso vago, 10 min de preguntas: este mock es el más cercano en formato (el tema no es un banco).
2. **[What is a Forward Deployed Engineer? (with Founding Rippling FDE)](https://www.youtube.com/watch?v=Ck-LeYlAVbY&t=549s)** (EN, ~38 min). Aced (formerly Exponent). Empieza en 09:09 (`t=549s`), capítulo «Discovery and strategy». Cómo se ve el discovery en un FDE.

<details>
<summary>Pistas (no es la solución)</summary>

- «Mejorar» no es un requisito: convertilo en algo que se pueda medir.
- Una línea VIP suele fallar por la verificación de identidad, por la espera o porque el sistema automático no pasa la llamada al gerente. Preguntá cuál es el caso.
- Cerrá con una prueba acotada (un grupo de clientes, un canal) y un próximo paso con fecha.

</details>

<details>
<summary>Un esquema posible (solo la estructura)</summary>

1. Preguntas: quién es VIP, cómo se mide, qué canal, qué está prohibido.
2. Cómo funciona hoy.
3. Qué parte resolvés primero y una primera versión.
4. Riesgos: controles del banco, verificación de identidad.
5. Próximo paso.

</details>

<details>
<summary>De dónde sale esta consigna</summary>

**Etiqueta:** Consigna original (según fuente) en la pregunta citada; el resto, reconstruida / ejemplo parecido inventado.

**Fuente:** Wonderful (Estambul), FDE, Glassdoor, relato propio (original leído), 18/08/2026 (el banco lo data en 08/2026). [glassdoor.com.ar/Entrevista/Wonderful-…](https://www.glassdoor.com.ar/Entrevista/Wonderful-Preguntas-entrevistas-E10999007.htm). El loop: 30 min con hiring, 15 con un FDE y una técnica con un caso de negocio vago que tenías que ir aclarando con preguntas paso a paso. Lo rechazaron 3 días después sin explicación. Ver [`por-empresa.md`](../../../../entrevistas/por-empresa.md).

**Lo que reporta la fuente:** «A bank wants to improve its VIP contact service lines. What would you do?» Se espera que lo aclares con preguntas, paso a paso.

</details>

---

[← Anterior: Sistema interno tipo LinkedIn](04-sistema-interno-linkedin.md) · [Siguiente → Discovery enterprise](../nivel-3/07-discovery-enterprise.md)
