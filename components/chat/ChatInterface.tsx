
import React, { useState, useRef, useEffect } from 'react';
import { getSqlAndData } from '../../services/geminiService';
import { ChatMessage } from '../../types';
import Icon from '../ui/Icon';
import { Card, CardContent } from '../ui/Card';

const ChatBubble: React.FC<{ message: ChatMessage }> = ({ message }) => {
  const isUser = message.sender === 'user';
  
  if (message.isLoading) {
    return (
       <div className="flex items-start space-x-4">
        <div className="flex-shrink-0 w-8 h-8 rounded-full bg-primary/20 flex items-center justify-center">
            <Icon name="logo" className="w-5 h-5 text-primary" />
        </div>
        <div className="flex items-center space-x-2 pt-2">
            <div className="w-2 h-2 bg-muted-foreground rounded-full animate-pulse"></div>
            <div className="w-2 h-2 bg-muted-foreground rounded-full animate-pulse" style={{ animationDelay: '0.2s' }}></div>
            <div className="w-2 h-2 bg-muted-foreground rounded-full animate-pulse" style={{ animationDelay: '0.4s' }}></div>
        </div>
      </div>
    );
  }

  return (
    <div className={`flex items-start space-x-4 ${isUser ? 'justify-end' : ''}`}>
      {!isUser && (
         <div className="flex-shrink-0 w-8 h-8 rounded-full bg-primary/20 flex items-center justify-center">
            <Icon name="logo" className="w-5 h-5 text-primary" />
        </div>
      )}
      <div className={`max-w-xl ${isUser ? 'order-1' : ''}`}>
        <div className={`rounded-lg p-4 ${isUser ? 'bg-primary text-primary-foreground' : 'bg-card border'}`}>
          {message.text && <p className="text-sm">{message.text}</p>}
          {message.sql && (
            <div className="mt-2">
              <h4 className="font-semibold text-xs uppercase tracking-wider mb-2">Generated SQL</h4>
              <pre className="bg-background/50 p-3 rounded-md text-xs overflow-x-auto">
                <code className="font-mono">{message.sql}</code>
              </pre>
            </div>
          )}
        </div>
        {message.data && <DataTable data={message.data} />}
      </div>
    </div>
  );
};

const DataTable: React.FC<{ data: Record<string, any>[] }> = ({ data }) => {
  if (!data || data.length === 0) return null;
  const headers = Object.keys(data[0]);
  return (
    <Card className="mt-4">
      <CardContent className="p-0">
        <div className="overflow-x-auto">
        <table className="w-full text-sm">
          <thead className="bg-muted/50">
            <tr>
              {headers.map(header => <th key={header} className="p-3 text-left font-medium text-muted-foreground">{header.replace(/_/g, ' ')}</th>)}
            </tr>
          </thead>
          <tbody>
            {data.map((row, i) => (
              <tr key={i} className="border-b border-border last:border-b-0">
                {headers.map(header => (
                  <td key={header} className="p-3">
                    {typeof row[header] === 'number' ? row[header].toLocaleString() : String(row[header])}
                  </td>
                ))}
              </tr>
            ))}
          </tbody>
        </table>
        </div>
      </CardContent>
    </Card>
  );
};


const ChatInterface: React.FC = () => {
  const [messages, setMessages] = useState<ChatMessage[]>([]);
  const [input, setInput] = useState('');
  const messagesEndRef = useRef<HTMLDivElement>(null);

  const scrollToBottom = () => {
    messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  };

  useEffect(scrollToBottom, [messages]);
  
  const handleSend = async () => {
    if (input.trim() === '') return;
    
    const userMessage: ChatMessage = { id: Date.now().toString(), sender: 'user', text: input };
    const loadingMessage: ChatMessage = { id: (Date.now() + 1).toString(), sender: 'ai', isLoading: true };

    setMessages(prev => [...prev, userMessage, loadingMessage]);
    setInput('');

    try {
        const aiResponseData = await getSqlAndData(input);
        const aiMessage: ChatMessage = {
            id: (Date.now() + 1).toString(),
            sender: 'ai',
            ...aiResponseData,
        };
        setMessages(prev => [...prev.slice(0, -1), aiMessage]);
    } catch (error) {
        console.error("Failed to get response:", error);
        const errorMessage: ChatMessage = {
             id: (Date.now() + 1).toString(),
             sender: 'ai',
             text: 'Sorry, I encountered an error. Please try again.'
        };
        setMessages(prev => [...prev.slice(0, -1), errorMessage]);
    }
  };

  return (
    <div className="flex flex-col h-full bg-background">
      <div className="flex-1 overflow-y-auto p-6 space-y-6">
        {messages.map(msg => <ChatBubble key={msg.id} message={msg} />)}
        <div ref={messagesEndRef} />
      </div>
      <div className="p-4 border-t border-border bg-card">
        <div className="relative">
          <input
            type="text"
            value={input}
            onChange={(e) => setInput(e.target.value)}
            onKeyDown={(e) => e.key === 'Enter' && handleSend()}
            placeholder="Ask a question about your data..."
            className="w-full bg-muted border border-border rounded-full py-3 pl-4 pr-12 focus:outline-none focus:ring-2 focus:ring-primary/50"
          />
          <button
            onClick={handleSend}
            className="absolute right-2 top-1/2 -translate-y-1/2 bg-primary text-primary-foreground rounded-full w-9 h-9 flex items-center justify-center hover:bg-primary/90 disabled:opacity-50"
            disabled={!input.trim()}
          >
            <Icon name="send" className="w-5 h-5" />
          </button>
        </div>
      </div>
    </div>
  );
};

export default ChatInterface;
