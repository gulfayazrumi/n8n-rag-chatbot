import {
  workflow,
  node,
  trigger,
  languageModel,
  memory,
  tool,
  embeddings,
  vectorStore,
  expr
} from '@n8n/workflow-sdk';

// 1. Webhook Trigger
const webhookTrigger = trigger({
  type: 'n8n-nodes-base.webhook',
  version: 2.1,
  config: {
    name: 'Webhook Chat',
    parameters: {
      httpMethod: 'POST',
      path: 'chat',
      responseMode: 'responseNode'
    }
  }
});

// 2. Ollama Chat Model
const ollamaModel = languageModel({
  type: '@n8n/n8n-nodes-langchain.lmChatOllama',
  version: 1,
  config: {
    name: 'Ollama Chat Model',
    parameters: {
      model: 'llama3.2',
      options: {
        temperature: 0.7
      }
    }
  }
});

// 3. Chat Memory
const chatMemory = memory({
  type: '@n8n/n8n-nodes-langchain.memoryBufferWindow',
  version: 1.4,
  config: {
    name: 'Chat Memory',
    parameters: {
      sessionIdType: 'customKey',
      sessionKey: expr('{{ $json.body.sessionId }}'),
      contextWindowLength: 20
    }
  }
});

// 4. Ollama Embeddings & In-Memory Vector Store
const ollamaEmbeddings = embeddings({
  type: '@n8n/n8n-nodes-langchain.embeddingsOllama',
  version: 1,
  config: {
    name: 'Ollama Embeddings',
    parameters: {
      model: 'llama3.2'
    }
  }
});

const inMemoryVectorStore = vectorStore({
  type: '@n8n/n8n-nodes-langchain.vectorStoreInMemory',
  version: 1,
  config: {
    name: 'Vector Store',
    parameters: {
      mode: 'retrieve'
    },
    subnodes: {
      embedding: ollamaEmbeddings
    }
  }
});

const vectorStoreTool = tool({
  type: '@n8n/n8n-nodes-langchain.toolVectorStore',
  version: 1.1,
  config: {
    name: 'Knowledge Base Retriever',
    parameters: {
      description: 'Useful for when you need to answer questions about the documents and knowledge base.',
      topK: 4
    },
    subnodes: {
      vectorStore: inMemoryVectorStore,
      model: ollamaModel
    }
  }
});

// 5. AI Agent node
const aiAgent = node({
  type: '@n8n/n8n-nodes-langchain.agent',
  version: 3.1,
  config: {
    name: 'RAG AI Agent',
    parameters: {
      promptType: 'define',
      text: '={{ $json.body.chatInput }}',
      options: {
        systemMessage: 'You are a helpful local AI assistant. Use the Knowledge Base Retriever tool whenever you need information from the uploaded documents. Always respond clearly in Markdown format.'
      }
    },
    subnodes: {
      model: ollamaModel,
      memory: chatMemory,
      tools: [vectorStoreTool]
    }
  }
});

// 6. Respond to Webhook node
const respondNode = node({
  type: 'n8n-nodes-base.respondToWebhook',
  version: 1.5,
  config: {
    name: 'Respond to Webhook',
    parameters: {
      respondWith: 'json',
      responseBody: '={ "output": {{ $json.output }} }'
    }
  }
});

// Compose workflow
export default workflow('local-rag-chatbot', 'Local RAG Chatbot with Ollama')
  .add(webhookTrigger)
  .to(aiAgent)
  .to(respondNode);
