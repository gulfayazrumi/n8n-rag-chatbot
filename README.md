# 🤖 Local RAG Chatbot with n8n & Ollama

[![n8n](https://img.shields.io/badge/n8n-Automation-FF6D5B?style=flat&logo=n8n)](https://n8n.io)
[![Ollama](https://img.shields.io/badge/Ollama-LLM-blue?style=flat)](https://ollama.ai)
[![License: MIT](https://img.shields.io/badge/License-MIT-yellow.svg)](https://opensource.org/licenses/MIT)

A production-ready, privacy-focused local Retrieval-Augmented Generation (RAG) chatbot. This project combines the power of **n8n** for workflow orchestration, **Ollama** for local LLM inference, and a custom **HTML/JS interface** for a seamless user experience.

---

## 🌟 Features

- **100% Local & Private**: All data processing and AI inference happen on your hardware using Ollama.
- **RAG Architecture**: Uses an in-memory vector store to provide context-aware answers from your own documents.
- **Modern UI**: Clean, responsive chat interface with Markdown support and dark mode.
- **Conversational Memory**: Maintains context across multiple turns using n8n's Window Buffer Memory.
- **Scalable**: Built using n8n's AI Agent node, making it easy to add more tools or switch models.

---

## 🛠️ Prerequisites

1.  **n8n**: Installed and running (Local, Docker, or Desktop).
2.  **Ollama**: Installed and running on `localhost:11434`.
    *   Pull the required model: `ollama pull llama3.2`
3.  **Knowledge Base**: Your local `.txt` or `.md` files.

---

## 🚀 Quick Start

### 1. Configure n8n
- Import the workflow from `workflows/chatbot_workflow.js` using the n8n SDK or copy-paste the JSON.
- Ensure you have the **Ollama** credentials configured in n8n (usually defaults to `http://localhost:11434`).
- Toggle the workflow to **Active**.

### 2. Prepare the Knowledge Base
- Use the Ingestion patterns provided in the `docs` to load your documents into the vector store.

### 3. Launch the Chat UI
- Open `ui/chat_ui.html` in any modern web browser.
- Open **Webhook Settings** in the UI and ensure the URL matches your n8n webhook (default: `http://localhost:5678/webhook/chat`).
- Start chatting!

---

## 📂 Project Structure

```text
├── docs/               # Documentation and n8n best practices
├── ui/                 # Frontend Chat Interface (HTML/JS)
├── workflows/          # n8n Workflow definitions (SDK/JSON)
├── CLAUDE.md           # Project-specific guidelines
└── README.md           # This file
```

---

## 🛡️ Security & Privacy

- **No Data Leaks**: Since it uses Ollama, your queries never leave your local machine.
- **Credential Safety**: Workflows are exported without sensitive API keys.
- **Session Isolation**: Each user session is isolated using unique `sessionIds`.

---

## 🤝 Contributing

Contributions are welcome! If you have ideas for new tools or better RAG strategies, feel free to open a PR.

---

## 📜 License

This project is licensed under the MIT License - see the [LICENSE](LICENSE) file for details.

---
Co-Authored-By: Claude Code <noreply@anthropic.com>
🤖 Generated with [Claude Code](https://claude.com/claude-code)
