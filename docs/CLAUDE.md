# CLAUDE.md

## Project: Chatbot with n8n and Ollama

### Goal
Build a chatbot using n8n and a local Ollama instance for RAG (Retrieval-Augmented Generation).

### Workflow Guidelines
- Use n8n-mcp to interact with the n8n instance.
- Always check the n8n SDK reference before building workflows.
- Follow n8n-mcp-skills for node configuration and workflow best practices.
- Use `n8n-agents` skill for AI node configuration.
- Use `n8n-binary-and-data` for handling knowledge base files (if applicable).
- Use `n8n-error-handling` for production-ready workflows.
- Use `n8n-workflow-patterns` for RAG-based chatbot patterns.

### Development Guidelines
- All code and workflow definitions must be validated before creation.
- Keep the chatbot interface simple (HTML/JS artifact).
- Maintain documentation of the knowledge base structure.
