import { useState, useRef, useEffect } from 'react';
import { aiApi } from '../../services/api';
import type { ChatMessage } from '../../types';
import styles from './ChatBot.module.css';

interface Props {
  propertyId?: string;
}

export default function ChatBot({ propertyId }: Props) {
  const [open, setOpen] = useState(false);
  const [messages, setMessages] = useState<ChatMessage[]>([
    { role: 'assistant', content: 'Hi! I\'m your property assistant. Ask me about pricing, tours, staging, or bookings!' },
  ]);
  const [input, setInput] = useState('');
  const [loading, setLoading] = useState(false);
  const bottomRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    bottomRef.current?.scrollIntoView({ behavior: 'smooth' });
  }, [messages]);

  const send = async () => {
    if (!input.trim() || loading) return;
    const userMsg: ChatMessage = { role: 'user', content: input.trim() };
    const newMessages = [...messages, userMsg];
    setMessages(newMessages);
    setInput('');
    setLoading(true);

    try {
      const { data } = await aiApi.chat(newMessages, propertyId);
      setMessages([...newMessages, { role: 'assistant', content: data.message }]);
    } catch {
      setMessages([...newMessages, { role: 'assistant', content: 'Sorry, I encountered an error. Please try again.' }]);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className={styles.chat}>
      {open && (
        <div className={styles.panel}>
          <div className={styles.header}>
            <span>🤖 AI Property Assistant</span>
            <button className={styles.close} onClick={() => setOpen(false)}>×</button>
          </div>
          <div className={styles.messages}>
            {messages.map((m, i) => (
              <div key={i} className={`${styles.msg} ${styles[m.role]}`}>{m.content}</div>
            ))}
            {loading && <div className={`${styles.msg} ${styles.assistant}`}>Thinking...</div>}
            <div ref={bottomRef} />
          </div>
          <div className={styles.inputRow}>
            <input
              className="input"
              value={input}
              onChange={(e) => setInput(e.target.value)}
              onKeyDown={(e) => e.key === 'Enter' && send()}
              placeholder="Ask about this property..."
            />
            <button className="btn btn-primary btn-sm" onClick={send} disabled={loading}>Send</button>
          </div>
        </div>
      )}
      <button className={styles.toggle} onClick={() => setOpen(!open)} aria-label="Open chat">
        {open ? '×' : '💬'}
      </button>
    </div>
  );
}
