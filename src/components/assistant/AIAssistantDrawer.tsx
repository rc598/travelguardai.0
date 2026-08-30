'use client';

import React, { useState, useRef, useEffect } from 'react';
import { Trip, DisruptionInput, ImpactAnalysisResult, RecoveryPlan, ChatMessage } from '@/types';
import {
  MessageSquareQuote,
  Send,
  Sparkles,
  Bot,
  User,
  X,
  Zap,
  ShieldCheck,
  RotateCcw,
} from 'lucide-react';

interface AIAssistantDrawerProps {
  isOpen: boolean;
  onClose: () => void;
  trip: Trip;
  activeDisruption?: DisruptionInput | null;
  impactResult?: ImpactAnalysisResult | null;
  recoveryPlans?: RecoveryPlan[] | null;
}

export const AIAssistantDrawer: React.FC<AIAssistantDrawerProps> = ({
  isOpen,
  onClose,
  trip,
  activeDisruption,
  impactResult,
  recoveryPlans,
}) => {
  const [messages, setMessages] = useState<ChatMessage[]>([
    {
      id: 'welcome-msg',
      sender: 'assistant',
      content: `### 👋 TravelGuard AI Assistant Active
I am actively monitoring **${trip.title}** (${trip.destination}).

Ask me anything about your schedule, cascading ripple impacts, refund calculations, or recovery strategies.`,
      timestamp: new Date().toISOString(),
    },
  ]);
  const [input, setInput] = useState('');
  const [isLoading, setIsLoading] = useState(false);
  const chatEndRef = useRef<HTMLDivElement>(null);

  const suggestedQuestions = [
    'What happens if my flight is delayed 2 hours?',
    'Which bookings can I get refunded?',
    'What is the cheapest recovery option?',
    'Why is Plan B recommended?',
    'Can I still make my museum booking?',
    'How does my Trip Resilience Score work?',
  ];

  useEffect(() => {
    chatEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  }, [messages]);

  const handleSend = async (textToSend?: string) => {
    const query = textToSend || input;
    if (!query.trim() || isLoading) return;

    const userMessage: ChatMessage = {
      id: `user-${Date.now()}`,
      sender: 'user',
      content: query,
      timestamp: new Date().toISOString(),
    };

    setMessages(prev => [...prev, userMessage]);
    if (!textToSend) setInput('');
    setIsLoading(true);

    try {
      const res = await fetch('/api/assistant/chat', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          message: query,
          tripId: trip.id,
          activeDisruption,
          impactResult,
          recoveryPlans,
        }),
      });

      const data = await res.json();
      if (data.success && data.reply) {
        setMessages(prev => [
          ...prev,
          {
            id: `asst-${Date.now()}`,
            sender: 'assistant',
            content: data.reply,
            timestamp: data.timestamp || new Date().toISOString(),
          },
        ]);
      } else {
        throw new Error('Failed to get answer');
      }
    } catch (err) {
      setMessages(prev => [
        ...prev,
        {
          id: `asst-err-${Date.now()}`,
          sender: 'assistant',
          content:
            '⚠️ Could not connect to assistant engine. Please try asking again or selecting a recommended prompt pill.',
          timestamp: new Date().toISOString(),
        },
      ]);
    } finally {
      setIsLoading(false);
    }
  };

  if (!isOpen) return null;

  return (
    <div className="fixed inset-y-0 right-0 z-50 w-full max-w-lg glass-panel-elevated border-l border-card-border shadow-2xl flex flex-col animate-slideLeft">
      {/* Drawer Header */}
      <div className="p-5 border-b border-card-border/60 flex items-center justify-between bg-card/80">
        <div className="flex items-center gap-3">
          <div className="w-10 h-10 rounded-2xl bg-brand-red flex items-center justify-center shadow-glow">
            <Bot size={20} className="text-white" />
          </div>
          <div>
            <div className="flex items-center gap-2">
              <h3 className="text-base font-bold text-white tracking-tight">AI Travel Assistant</h3>
              <span className="text-[10px] font-mono px-2 py-0.5 rounded-full bg-status-success/15 border border-status-success/40 text-status-success font-semibold">
                Online
              </span>
            </div>
            <p className="text-xs text-text-secondary">Context-aware itinerary reasoning</p>
          </div>
        </div>

        <button
          onClick={onClose}
          className="p-2 rounded-xl text-text-secondary hover:text-white hover:bg-card-elevated transition-colors"
        >
          <X size={18} />
        </button>
      </div>

      {/* Messages Container */}
      <div className="flex-1 overflow-y-auto p-5 space-y-4">
        {messages.map(msg => (
          <div
            key={msg.id}
            className={`flex items-start gap-3 ${
              msg.sender === 'user' ? 'flex-row-reverse' : ''
            }`}
          >
            <div
              className={`w-7 h-7 rounded-xl flex items-center justify-center shrink-0 ${
                msg.sender === 'user'
                  ? 'bg-brand-red text-white'
                  : 'bg-card-elevated border border-card-border text-brand-accent'
              }`}
            >
              {msg.sender === 'user' ? <User size={14} /> : <Bot size={14} />}
            </div>

            <div
              className={`max-w-[85%] rounded-2xl p-4 text-xs leading-relaxed ${
                msg.sender === 'user'
                  ? 'bg-brand-red text-white font-medium shadow-glow'
                  : 'bg-card-elevated/80 border border-card-border text-text-primary whitespace-pre-wrap'
              }`}
            >
              {msg.content}
            </div>
          </div>
        ))}

        {isLoading && (
          <div className="flex items-center gap-3">
            <div className="w-7 h-7 rounded-xl bg-card-elevated border border-card-border text-brand-accent flex items-center justify-center shrink-0">
              <Bot size={14} />
            </div>
            <div className="p-3 rounded-2xl bg-card-elevated border border-card-border text-xs text-text-secondary flex items-center gap-2">
              <Sparkles size={13} className="text-brand-accent animate-spin" />
              <span>Analyzing itinerary graph & policies...</span>
            </div>
          </div>
        )}

        <div ref={chatEndRef} />
      </div>

      {/* Suggested Questions Pills */}
      <div className="p-4 border-t border-card-border/40 bg-card/40">
        <div className="text-[11px] font-semibold text-text-secondary mb-2 flex items-center gap-1.5">
          <Sparkles size={12} className="text-brand-accent" />
          <span>Recommended Questions:</span>
        </div>
        <div className="flex flex-wrap gap-1.5 max-h-24 overflow-y-auto">
          {suggestedQuestions.map((q, idx) => (
            <button
              key={idx}
              type="button"
              onClick={() => handleSend(q)}
              className="text-[11px] px-2.5 py-1 rounded-lg bg-card-elevated/70 hover:bg-card-elevated border border-card-border hover:border-brand-accent/60 text-text-secondary hover:text-white transition-all text-left truncate max-w-full"
            >
              {q}
            </button>
          ))}
        </div>
      </div>

      {/* Input Form */}
      <form
        onSubmit={e => {
          e.preventDefault();
          handleSend();
        }}
        className="p-4 border-t border-card-border/60 bg-card/90 flex items-center gap-2"
      >
        <input
          type="text"
          value={input}
          onChange={e => setInput(e.target.value)}
          placeholder="Ask AI about flight delay, refunds, or recovery..."
          className="flex-1 px-4 py-2.5 rounded-xl bg-card-elevated border border-card-border text-white text-xs placeholder:text-text-muted focus:border-brand-accent outline-none"
        />
        <button
          type="submit"
          disabled={!input.trim() || isLoading}
          className="p-2.5 rounded-xl bg-gradient-to-r from-brand-red to-brand-accent text-white hover:opacity-95 disabled:opacity-50 transition-all shadow-glow"
        >
          <Send size={15} />
        </button>
      </form>
    </div>
  );
};
