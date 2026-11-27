# Setup Guide: AI Agent Workflows in n8n via Prompting

This guide establishes the workspace configuration (`CLAUDE.md`) for setting up AI agent workflows in n8n using natural language prompts, the **n8n-agents** skill, and the **n8n-mcp** tools.

## Objective
Enable generating, validating, updating, and deploying fully functioning n8n AI Agent workflows by providing natural language prompts and leveraging the built-in MCP server tools and n8n specialist skills.

---

## 1. Prerequisites & Required Tools
To successfully build AI workflows via prompting, ensure the following are available in your environment:
- **n8n-mcp Server**: Provides programmatic control over n8n workflows, nodes, credentials, and validation (`search_nodes`, `get_node_types`, `validate_workflow`, `create_workflow_from_code`, `update_workflow`, etc.).
- **n8n Skills**:
  - `n8n-agents`: Deep guide for configuring AI Agents, LLM subnodes, memory, tools, and structured outputs.
  - `n8n-mcp-tools-expert`: Node formats, parameters, and invocation guardrails.
  - `n8n-expression-syntax`: Correct handling of `{{ }}`, `$json`, `nodeJson()`, and `$fromAI()`.
  - `n8n-workflow-patterns`: High-level structural architectures.

---

## 2. Core Development Workflow for AI Agents

When asked to create an AI agent workflow, follow this deterministic sequence:

1. **Consult Best Practices & SDK Reference**:
   - Call `mcp__n8n__get_sdk_reference` to review valid SDK imports, workflow builders, and helpers (`workflow`, `node`, `trigger`, `languageModel`, `tool`, `memory`, `outputParser`, `fromAi`, `expr`).
   - Call `mcp__n8n__get_workflow_best_practices` for the relevant technique (e.g., `chatbot`, `triage`, `content_generation`).

2. **Search and Inspect Nodes**:
   - Call `mcp__n8n__search_nodes` to find required nodes (e.g., AI Agent node `@n8n/n8n-nodes-langchain.agent`, chat models like `.lmChatOpenAi`, tools, and triggers).
   - Call `mcp__n8n__get_node_types` with the node IDs to retrieve their exact parameter structures.

3. **Validate Node Configuration**:
   - Before wiring, run `mcp__n8n__validate_node_config` on individual nodes to catch parameter errors early.

4. **Write Workflow Code**:
   - Assemble the script using the `@n8n/workflow-sdk` syntax.
   - **Crucial Rules for AI Agents**:
     - **Model sub-node**: Wire via `subnodes: { model: ... }` using `ai_languageModel`.
     - **Tools**: Every tool needs a clear name and description. Use `fromAi('paramName', 'description')` for dynamic parameters.
     - **Memory**: Always configure a stable session key (e.g., using `nodeJson()` or trigger data, never hardcoded `'default'` or `$fromAI`). Raise `contextWindowLength` above the default 5.
     - **Structured Output**: Use `outputParserStructured` with `schemaType: 'manual'` and `autoFix: true` backed by a coding-capable model.
     - **Loop Caps**: Raise `options.maxIterations` for multi-tool agents.
     - **Credentials**: Always use `newCredential('Credential Name')` instead of mock/hardcoded IDs.

5. **Validate & Create**:
   - Call `mcp__n8n__validate_workflow` to verify the full graph wiring.
   - Call `mcp__n8n__create_workflow_from_code` to deploy the workflow into your n8n instance.

---

## 3. Quick Reference Checklist
- [ ] Correct short/long node types used (`nodes-langchain.agent` vs `@n8n/n8n-nodes-langchain.agent`)
- [ ] Model wired through `ai_languageModel`
- [ ] Verb-first specific tool names and rich descriptions
- [ ] `$fromAi()` parameters properly documented
- [ ] Stable session key for memory subnodes
- [ ] `validate_workflow` returns zero errors before calling `create_workflow_from_code`
