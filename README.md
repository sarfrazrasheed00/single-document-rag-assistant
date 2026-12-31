# Single Document RAG Assistant

A single-document question-answering application built to learn **Retrieval-Augmented Generation (RAG)** step by step. The React frontend is implemented; the FastAPI/RAG backend is **planned and not yet implemented**.

## Project Status

**Phase 1 — Frontend: Complete (static/demo functionality)**  
**Phase 2 — Backend & RAG: Not started**  
**Phase 3 — Frontend–Backend Integration: Not started**

The current chat responses, retrieved chunks, and relevance scores are **sample data**. Documents are selected in the browser only; they are not yet uploaded to a server, extracted, embedded, or indexed.

## Tech Stack

| Layer | Technology | Status |
| --- | --- | --- |
| Frontend | React, TypeScript, Vite, CSS | Implemented |
| Markdown | `react-markdown`, `remark-gfm` | Implemented |
| API | Python, FastAPI, Pydantic | Planned |
| RAG orchestration | LangChain | Planned |
| LLM | Groq API (`openai/gpt-oss-20b`) | Planned |
| Embeddings | Hugging Face Sentence Transformers | Planned |
| Vector database | ChromaDB (local persistent storage) | Planned |

## Implemented Frontend Features

- Responsive application header and single-document interface.
- Single-file selection using file picker or drag-and-drop.
- Client-side extension checks for PDF, DOCX, PPTX, TXT, and Markdown (`.md`).
- Empty-file rejection and multiple-file drop rejection.
- Remove or replace the selected file.
- Active-document card showing filename, format, size, last-modified date, and unprocessed status.
- Chat composer with empty-question validation and sample assistant replies.
- Chat history that resets when the selected document changes or is removed.
- Markdown-rendered assistant messages, including headings, lists, tables, and code blocks.
- Expandable sample retrieved-chunk cards with source labels, locations, and scores.
- Responsive testing at mobile, tablet, and desktop widths; frontend production build verified.

> **Note:** Client-side validation is a usability check, not a security boundary. The backend will independently validate uploads. Current source references and retrieval scores are mock examples, not facts extracted from the selected file.


## Run the Frontend

Requirements: Node.js and npm compatible with the installed Vite version.

```bash
cd frontend
npm install
npm run dev
```

Open the local URL printed by Vite (typically `http://localhost:5173`).

## Repository

[GitHub — single-document-rag-assistant](https://github.com/sarfrazrasheed00/single-document-rag-assistant)
