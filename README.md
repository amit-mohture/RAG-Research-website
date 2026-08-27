# Atlas Research

A polished concept UI for a RAG-based autonomous research agent. Atlas turns a research question into a source-grounded synthesis with an agent trace, confidence signal, and attached citations.

## Run it

Open `index.html` directly in a browser. No build step or API key is required.

## Included product surface

- Research question composer with three suggested directions
- Simulated autonomous agent trace: scope, retrieve, cross-check, synthesize
- Source-grounded answer panel with citation chips
- Retrieved context library with semantic-match indicators
- Responsive layout for desktop and mobile
- Clipboard action, toast feedback, keyboard Enter-to-run, and interactive research states

## Production path

The UI is intentionally decoupled from the retrieval layer. Replace `chooseResponse()` in `app.js` with a request to a backend that handles document ingestion, chunking, embeddings, vector search, reranking, and answer generation. Keep source IDs attached to each generated claim so the citation row remains auditable.
