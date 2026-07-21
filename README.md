
# INVOCORDER Integrations

## Put a readable evidence boundary around the tools you already use

Install:

```bash
npm install --save-dev @invocorder/integrations
```

Record a local command:

```bash
npx invocorder-local-command npm test
```

The command runs normally and INVOCORDER produces:

* a machine-action evidence session
* a hash-chained replay bundle
* an integrity result
* a readable local HTML report

## Adapters

| Surface              | Command                                             |
| -------------------- | --------------------------------------------------- |
| Local command        | `npx invocorder-local-command npm test`             |
| CI command           | `npx invocorder-ci npm test`                        |
| IDE-launched command | `npx invocorder-ide npm test`                       |
| MCP stdio JSONL      | `npx invocorder-mcp-stdio session.jsonl`            |
| Browser events JSONL | `npx invocorder-browser-events browser.jsonl`       |
| HTTP events JSONL    | `npx invocorder-http-events http.jsonl`             |
| Evidence ingestion   | `npx invocorder-verifrax-ingest replay-bundle.json` |

## Machine-readable product map

```text
PRODUCT_ADAPTER_MAP.json
```

## Boundary

These adapters record machine-action boundary facts.

They do not decide truth, safety, authorization, admissibility, or external reality.
