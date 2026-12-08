[fde](../README.md) › **Cómo son las entrevistas**

# Cómo son las entrevistas de FDE

Lo que cuentan los candidatos y lo poco que publican las empresas: qué rondas hay, qué preguntan y por qué rechazan. Para practicar cada ronda, andá a [Práctica](../practica/README.md).

## Lo más importante

> [!IMPORTANT]
> **La ronda que más filtra no es la de código.** Casi todos los relatos tienen un caso ambiguo de cliente, y el error que más se repite es proponer la solución antes de preguntar. Un candidato de Anthropic recibió como feedback «wanted more discovery depth».

- **El código sigue estando y es práctico:** Python, programación orientada a objetos, APIs con reintentos, repos existentes y cada vez más rondas con IA habilitada.
- **En las empresas de IA aparece construir un agente**, escribir evals y depurar una traza que falla.
- **Las preguntas de comportamiento están metidas dentro de cada ronda técnica** (Palantir, ElevenLabs), no solo al final.
- **Los take-homes pueden ser pesados:** un candidato de HappyRobot dijo que le llevó unas 15 horas. Preguntá el alcance antes de empezar.
- **Los procesos duran de 2 semanas a 2 meses.**

### El recorrido típico

No hay un proceso único, pero en las [entrevistas por empresa](por-empresa.md) se repite esta forma. El orden y la cantidad de rondas cambian según la empresa.

```mermaid
flowchart LR
  R["1. Primer llamado<br/>quién sos y por qué FDE"] --> F["2. Filtro técnico<br/>código o take-home"]
  F --> O["3. Ronda final<br/>caso, diseño y código"]
  O --> J["4. Cierre<br/>jefe, fundador o valores"]
  J --> Of["Oferta"]
```

1. **Primer llamado:** con un recruiter o con un ingeniero. Te preguntan quién sos, por qué FDE y por qué esa empresa.
2. **Filtro técnico:** programación en vivo, una prueba online con reloj o un trabajo para hacer en casa (*take-home*).
3. **Ronda final** (en inglés, *onsite*): varias entrevistas seguidas que mezclan un caso con cliente, diseño de sistemas, código o debugging.
4. **Cierre:** con quien sería tu jefe (*hiring manager*), un fundador o una entrevista sobre los valores de la empresa.

El comportamiento no tiene una sola parada: en Palantir y ElevenLabs las preguntas sobre tu experiencia aparecen dentro de cada ronda técnica.

## En esta sección

| Página | Para qué te sirve |
| --- | --- |
| [Entrevistas por empresa](por-empresa.md) | Ronda por ronda, cómo entrevistan Palantir, Google, OpenAI, Anthropic, Sierra y otras |
| [Banco de preguntas reales](preguntas-reales.md) | 75 preguntas reportadas por candidatos, ordenadas por tipo de ronda |
| [Por qué rechazan y qué elogian](por-que-rechazan.md) | Los errores que más se repiten y lo que los entrevistadores destacaron |

Antes de aceptar una oferta, revisá [cómo leer un aviso de FDE](../rol/README.md#como-leer-un-aviso-de-fde) y las preguntas para hacerle al entrevistador.

## Cómo leer las fuentes

Cada dato lleva su origen al pie de cada empresa. «Relato propio» es alguien contando su entrevista; «segunda mano» es un sitio que republica relatos; «compilado» es un sitio de preparación que arma guías. Casi ninguna empresa publica oficialmente su proceso de FDE.

## ¿Hiciste una entrevista de FDE?

Contala. Casi todo lo que hay en esta sección sale de relatos de candidatos, así que el tuyo le sirve a la próxima persona. Completá [este formulario](https://github.com/Nicolopez603/fde-guia/issues/new?template=relato-entrevista.yml): te pregunta la empresa, cuándo fue, las rondas en orden y qué te hubiera servido saber antes. El formulario está en el repositorio privado y requiere una cuenta de GitHub con acceso. Antes de sumarlo al sitio lo leemos y lo marcamos como «relato propio». No incluyas preguntas textuales si firmaste un acuerdo de confidencialidad.

---

[← Qué es un FDE](../rol/README.md) · [Entrevistas por empresa →](por-empresa.md)
