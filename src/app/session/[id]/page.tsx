'use client';

import { useState, useEffect, useRef } from 'react';
import { useRouter, useParams } from 'next/navigation';
import MessageList from '@/components/MessageList';

interface Message {
  id?: string;
  role: 'user' | 'assistant';
  content: string;
}

export default function SessionDetail() {
  const router = useRouter();
  const params = useParams();
  const sessionId = params.id as string;

  const abortControllerRef = useRef<AbortController | null>(null);

  const [messages, setMessages] = useState<Message[]>([]);
  const [input, setInput] = useState('');
  const [loading, setLoading] = useState(false);

  useEffect(() => {
    const loadSession = async () => {
      const res = await fetch(`/api/session/${sessionId}`);
      const data = await res.json();
      setMessages(data.messages || []);
    };

    loadSession();
  }, [sessionId]);

  const saveMessageToSession = async (role: string, content: string) => {
    await fetch(`/api/session/${sessionId}/message`, {
      method: 'POST',
      body: JSON.stringify({ role, content }),
    });
  };

  const sendMessage = async () => {
    if (!input.trim() || loading) return;

    const userMessage = input.trim();

    setLoading(true);
    setInput('');

    setMessages((prev) => [...prev, { role: 'user', content: userMessage }]);
    await saveMessageToSession('user', userMessage);

    const controller = new AbortController();
    abortControllerRef.current = controller;

    try {
      const res = await fetch('/api/chat', {
        method: 'POST',
        body: JSON.stringify({ message: userMessage }),
        signal: controller.signal,
      });

      if (!res.ok || !res.body) {
        throw new Error('AI request failed');
      }

      const reader = res.body.getReader();
      const decoder = new TextDecoder();
      let aiMessage = '';

      setMessages((prev) => [...prev, { role: 'assistant', content: '' }]);

      while (true) {
        const { done, value } = await reader.read();
        if (done) break;

        aiMessage += decoder.decode(value, { stream: true });

        setMessages((prev) => {
          const copy = [...prev];
          copy[copy.length - 1] = {
            role: 'assistant',
            content: aiMessage,
          };
          return copy;
        });
      }

      await saveMessageToSession('assistant', aiMessage);
    } catch (err) {
      const errorMsg = '⚠️ AI Error occurred.';
      setMessages((prev) => [...prev, { role: 'assistant', content: errorMsg }]);
      await saveMessageToSession('assistant', errorMsg);
    } finally {
      setLoading(false);
      abortControllerRef.current = null;
    }
  };

  const stopGeneration = () => {
    abortControllerRef.current?.abort();
    setLoading(false);
  };

  return (
    <div className="p-6 min-h-screen dark:bg-black dark:text-white">
      <button onClick={() => router.push('/')} className="mb-4 text-sm text-blue-500 underline">
        ← Back to Sessions
      </button>

      <div className="mb-6">
        <MessageList messages={messages} loading={loading} />
      </div>

      <div className="flex gap-2">
        <input
          value={input}
          onChange={(e) => setInput(e.target.value)}
          onKeyDown={(e) => {
            if (e.key === 'Enter') {
              e.preventDefault(); 
              if (!loading && input.trim() !== '') {
                sendMessage();
              }
            }
          }}
          disabled={loading}
          className="flex-1 p-2 border rounded 
             dark:bg-gray-800 
             dark:border-gray-600 
             disabled:opacity-50"
          placeholder="Type your message..."
        />

        {!loading ? (
          <button
            onClick={sendMessage}
            className="px-4 py-2 bg-green-600 text-white rounded hover:bg-green-700"
          >
            Send
          </button>
        ) : (
          <button
            onClick={stopGeneration}
            className="px-4 py-2 bg-red-600 text-white rounded hover:bg-red-700"
          >
            Stop
          </button>
        )}
      </div>
    </div>
  );
}
