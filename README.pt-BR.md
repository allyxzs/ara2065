# Democracy and AI Notebook · ara2065

[English](README.md) · [Português](README.pt-BR.md) · [Español](README.es.md)

![demo](assets/demo.gif)

![logo](assets/logo.svg)

> Leia os sinais ao redor de uma eleição antes que o ruído leia você.

Caderno sobre IA em eleições, mídia e debate público: pontue resiliência informacional, transparência de campanha e risco de conteúdo sintético num cenário fictício.

## O que faz

A local-first TypeScript agent (standard library only, zero dependencies) with a dark premium dashboard — ballot signal waves, accent `#34d399` — in English, Portuguese and Spanish. It scores six dimensions (0–5, weighted; the risk dimension is inverted) into a 0–100 index with a band, strongest drivers and next actions:

- **Acesso à informação oficial** (4/5 in the demo)
- **Transparência de anúncios políticos** (3/5 in the demo)
- **Pluralidade da mídia** (4/5 in the demo)
- **Confiança na administração eleitoral** (4/5 in the demo)
- **Responsabilização das plataformas** (2/5 in the demo)
- **Pressão de campanhas sintéticas** (4/5 in the demo, risco)

## Demo determinística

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

## Como rodar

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

## Testes

`make check` runs the test suite (including trilingual UI/README checks), verifies `assets/grafico.svg` byte-for-byte against the `grafico` command, and runs the demo and the example assessment.

## Privacidade

Binds only to `127.0.0.1:20650`. No external network, no CDN, no telemetry, no accounts. Your inputs never leave this machine.

## Limites honestos

Caderno apenas educativo. Não julga eleições, candidaturas ou veículos reais; use autoridades eleitorais oficiais para fatos. The index is a transparent weighted average of your own 0–5 judgements — garbage in, garbage out. Demo data is fictional and fixed (2026-12-18).

MIT © 2026 allyxzs — see [LICENSE](LICENSE).
