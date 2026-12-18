// Content file. Edit the text here; components read it and never hard-code copy.
import type { Project } from "../types";

export const ragApi: Project = {
  "slug": "rag-api",
  "repo": "rag_api",
  "name": "Local RAG API",
  "tagline": "A local retrieval-augmented generation API that keeps documents on the machine.",
  "stack": [
    "FastAPI",
    "ChromaDB",
    "Ollama",
    "Pydantic"
  ],
  "links": [
    {
      "label": "GitHub",
      "href": "https://github.com/prnvjn/rag_api"
    }
  ],
  "summary": "A localized RAG system that stores personal profiles or documents and answers questions about them with a local LLM.",
  "problem": "Question answering over private documents shouldn't require sending them to an external service.",
  "approach": [
    "POST /documents chunks text and stores it in a local ChromaDB vector store with metadata; GET /ask retrieves relevant chunks and answers with a local model, optionally filtered by user.",
    "Embeddings use nomic-embed-text and answers use a local chat model through Ollama."
  ],
  "evals": []
};
