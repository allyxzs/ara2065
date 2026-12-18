# Democracy and AI Notebook · ara2065

[English](README.md) · [Português](README.pt-BR.md) · [Español](README.es.md)

![demo](assets/demo.gif)

![logo](assets/logo.svg)

> Lee las señales alrededor de una elección antes de que el ruido te lea a ti.

Cuaderno sobre IA en elecciones, medios y debate público: puntúa resiliencia informativa, transparencia de campaña y riesgo de contenido sintético en un escenario ficticio.

## Qué hace

A local-first TypeScript agent (standard library only, zero dependencies) with a dark premium dashboard — ballot signal waves, accent `#34d399` — in English, Portuguese and Spanish. It scores six dimensions (0–5, weighted; the risk dimension is inverted) into a 0–100 index with a band, strongest drivers and next actions:

- **Acceso a información oficial** (4/5 in the demo)
- **Transparencia de anuncios políticos** (3/5 in the demo)
- **Pluralidad de medios** (4/5 in the demo)
- **Confianza en la administración electoral** (4/5 in the demo)
- **Responsabilidad de las plataformas** (2/5 in the demo)
- **Presión de campañas sintéticas** (4/5 in the demo, riesgo)

## Demo determinista

```text
ara2065 Democracy and AI Notebook — demo (fictional, 2026-12-18)
- Official information access: 4/5
- Political ad transparency: 3/5
- Media plurality: 4/5
- Election administration trust: 4/5
- Platform accountability: 2/5
- Synthetic campaign pressure: 4/5 (risk)
Index: 60.0/100 — Contested but resilient
Next actions:
- Reduce synthetic campaign pressure with explicit safeguards and review.
- Strengthen platform accountability before relying on this scenario.
- Strengthen political ad transparency before relying on this scenario.
Note: Educational notebook only. It does not judge real elections, candidates or outlets; use official electoral authorities for facts.
```

![print](assets/print.png)

## Gráfico

![grafico](assets/grafico.svg)

## Cómo ejecutarlo

```sh
./bin/ara2065 demo
./bin/ara2065 assess exemplo/cenario.json
./bin/ara2065 grafico assets/grafico.svg   # TypeScript agents print the SVG to stdout
./bin/ara2065 serve   # http://127.0.0.1:20650
./bin/ara2065 --version
make check
```

## API

- `GET /api/health` → `{"ok":true,"agente":"ara2065","porta":20650}`
- `GET /api/demo` → deterministic demo result as JSON
- `POST /api/assess` with `{"values":{...0-5 per dimension...}}` → score, band, drivers, recommendation codes

## Pruebas

`make check` runs the test suite (including trilingual UI/README checks), verifies `assets/grafico.svg` byte-for-byte against the `grafico` command, and runs the demo and the example assessment.

## Privacidad

Binds only to `127.0.0.1:20650`. No external network, no CDN, no telemetry, no accounts. Your inputs never leave this machine.

## Límites honestos

Cuaderno solo educativo. No juzga elecciones, candidaturas ni medios reales; usa autoridades electorales oficiales para los hechos. The index is a transparent weighted average of your own 0–5 judgements — garbage in, garbage out. Demo data is fictional and fixed (2026-12-18).

MIT © 2026 allyxzs — see [LICENSE](LICENSE).
