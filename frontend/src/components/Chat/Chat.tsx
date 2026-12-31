
import { useState } from 'react';
import type { FormEvent } from 'react';

import ReactMarkdown from 'react-markdown';
import remarkGfm from 'remark-gfm';

import './Chat.css';

interface Message {
  id: number;
  role: 'user' | 'assistant';
  content: string;
}

interface ChatProps {
  selectedFile: File | null;
}

function Chat({ selectedFile }: ChatProps) {
  const [question, setQuestion] = useState('');
  const [messages, setMessages] = useState<Message[]>([]);

  const handleSubmit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();

    const trimmedQuestion = question.trim();

    if (!trimmedQuestion || !selectedFile) {
      return;
    }

    const userMessage: Message = {
      id: Date.now(),
      role: 'user',
      content: trimmedQuestion,
    };

    
    const assistantMessage: Message = {
        id: Date.now() + 1,
        role: 'assistant',
        content: `## Machine Learning Overview

Machine Learning has **three main types**:

1. **Supervised Learning** — Uses labeled data.
2. **Unsupervised Learning** — Finds patterns in unlabeled data.
3. **Reinforcement Learning** — Learns through rewards.

### Example Applications

| Learning Type | Application |
|---|---|
| Supervised | Spam Detection |
| Unsupervised | Customer Segmentation |
| Reinforcement | Game AI |

### Python Example

\`\`\`python
model.fit(X_train, y_train)
\`\`\`

**Note:** This is a sample response for testing Markdown rendering.`,
    };


    setMessages((previous) => [
      ...previous,
      userMessage,
      assistantMessage,
    ]);

    setQuestion('');
  };

  return (
    <section className="chat-section">
      <div className="chat-header">
        <div>
          <h2>AI Document Assistant</h2>
          <p>Ask questions about your selected document</p>
        </div>

        <span className="chat-status">
          {selectedFile ? 'Document Selected' : 'No Document'}
        </span>
      </div>

      <div className="chat-messages">
        {messages.length === 0 ? (
          <div className="chat-empty">
            <div className="chat-empty-icon">✦</div>
            <h3>Start a conversation</h3>
            <p>
              Ask a question about your document to get
              context-based answers.
            </p>
          </div>
        ) : (
          messages.map((message) => (
            <div
              key={message.id}
              className={`chat-message ${message.role}`}
            >
              <div className="message-avatar">
                {message.role === 'user' ? 'U' : 'AI'}
              </div>

            <div className="message-content">
                {message.role === 'assistant' ? (
                    <ReactMarkdown remarkPlugins={[remarkGfm]}>
                    {message.content}
                    </ReactMarkdown>
                ) : (
                    message.content
                )}
            </div>
            </div>
          ))
        )}
      </div>

      <form className="chat-form" onSubmit={handleSubmit}>
        <input
          type="text"
          value={question}
          onChange={(event) => setQuestion(event.target.value)}
          placeholder={
            selectedFile
              ? 'Ask a question about your document...'
              : 'Select a document to start chatting...'
          }
          disabled={!selectedFile}
        />

        <button
          type="submit"
          disabled={!selectedFile || !question.trim()}
        >
          Send
        </button>
      </form>
    </section>
  );
}

export default Chat;
