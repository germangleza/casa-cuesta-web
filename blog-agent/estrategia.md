# Estrategia del blog — TODO: nombre del cliente

> **Plantilla.** Se llena al hacer la estrategia SEO/GEO del sitio (ver `blog-agent/ACTIVAR.md`). Mientras
> `config.json` tenga `"enabled": false`, el agente no publica. El flujo general está en `blog-agent/MANUAL.md`
> (no se edita por cliente). Negocio, audiencia, tono y guardrails: `client-brief.md`.

## Objetivo

TODO: qué búsquedas y preguntas a IA queremos ganar, en qué ciudad o país, y a qué páginas debe llegar el tráfico.
Cadencia: TODO (igual que `config.cadencia`).

## Clústeres y keywords

| Clúster | Página destino | Keyword principal | Variantes / preguntas | Intención | Prioridad | Post dueño |
|---|---|---|---|---|---|---|
| TODO | `/servicio` | TODO | TODO | I / C / T | P1 | — |

Intención: I = informativa, C = comercial, T = transaccional. "Post dueño" = el post que ya posiciona esa keyword
(evita canibalización). Volúmenes: TODO (Keyword Planner, Ahrefs o Search Console, si hay acceso).

## Cómo elegir el tema

1. Toma el primer tema pendiente (`- [ ]`) de `blog-agent/backlog.md`, respetando las prioridades de arriba.
2. Balance: TODO (por ejemplo, alternar clústeres; no más de 2 posts seguidos del mismo).
3. Sin gemelos: un tema que aplica igual a varias ciudades o segmentos se escribe una sola vez.

## Frontmatter exacto

```yaml
---
title: "…"            # 30–70 caracteres, keyword al inicio cuando suene natural
description: "…"      # 120–160 caracteres
pubDate: AAAA-MM-DD   # hoy
author: "TODO: autor por defecto o persona real del equipo"
keyword: "keyword principal"     # única en el blog
tldr: "…"             # 40–60 palabras: respuesta completa (arriba del post y en llms.txt)
tags: ["variante 1", "variante 2"]
sources:
  - title: "Institución — recurso"
    url: "https://…"
draft: false
---
```

## Estructura, enlaces y CTA

- Extensión: 900–1,600 palabras (TODO si el cliente necesita otra).
- Enlaces internos obligatorios: TODO (página destino del clúster en el primer tercio y en el cierre, home o
  página de contacto, 2+ posts relacionados). Solo rutas que existan en `src/pages/` y `src/content/blog/`.
- `## Preguntas frecuentes` con 3–5 `###` (el layout genera el `FAQPage` JSON-LD).
- CTA de cierre: TODO (WhatsApp con `?text=` prellenado, formulario o agenda).
- Firma final: TODO (o "sin firma", si el layout ya muestra autor).

## Datos reales que puedes usar (no inventes otros)

TODO: copiar de `client-brief.md` y del sitio los datos verificados (años, ubicación, horarios, teléfonos,
diferenciadores, reseñas). Todo lo que no esté aquí o en el brief no se escribe.

## Imagen de portada

TODO: si `config.reglas.imagen.requerida` es `true`, de dónde salen las fotos (banco de fotos reales del cliente)
y cómo se generan (1600×900, <300 KB, en `public/blog/<slug>.jpg`). Nada de stock ni imágenes generadas con personas.

## Registro y backlog (Paso 7 del manual)

- Agrega una línea a `blog-agent/registro.md`: `| N | AAAA-MM-DD | clúster | /blog/<slug> | keyword | variantes |`
- Marca el tema como hecho en `blog-agent/backlog.md` (`- [x]`).
