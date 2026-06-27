import React, { useState, useRef, useEffect } from 'react';
import { DiagnosticReport, ChatMessage } from '../types';
import { Send, User, Bot, Sparkles, AlertCircle, Wrench, ShieldAlert } from 'lucide-react';

interface ConsultChatProps {
  report: DiagnosticReport;
}

export const ConsultChat: React.FC<ConsultChatProps> = ({ report }) => {
  const [messages, setMessages] = useState<ChatMessage[]>([
    {
      id: 'init-1',
      sender: 'agent',
      text: `Hello Technician. I am MechSense Agent. I have diagnosed this equipment as experiencing: "${report.final_diagnosis.fault}" with ${Math.round(report.final_diagnosis.confidence * 100)}% engineering confidence. How can I assist your on-site repair today? You can ask about local spare parts sourcing in Nairobi/East Africa, temporary field stabilization, or bearing extraction tools.`,
      timestamp: new Date().toISOString()
    }
  ]);
  const [question, setQuestion] = useState('');
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState('');

  const messagesEndRef = useRef<HTMLDivElement>(null);

  const scrollToBottom = () => {
    messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  };

  useEffect(() => {
    scrollToBottom();
  }, [messages, isLoading]);

  const QUICK_QUESTIONS = [
    'Where can I source genuine SKF/NTN bearings in Nairobi (Kirinyaga Road / Industrial Area)?',
    'What temporary stabilization can I apply to run the mill for 4 hours until shift ends?',
    'What specific puller or bearing heater spec do I need for this shaft extraction?',
    'How do I verify positive grounding after grain dust LOTO cleanup?'
  ];

  const handleSend = async (textToSend?: string) => {
    const q = textToSend || question;
    if (!q.trim() || isLoading) return;

    const userMsg: ChatMessage = {
      id: `msg-${Date.now()}`,
      sender: 'user',
      text: q.trim(),
      timestamp: new Date().toISOString()
    };

    setMessages((prev) => [...prev, userMsg]);
    if (!textToSend) setQuestion('');
    setIsLoading(true);
    setError('');

    try {
      const res = await fetch('/api/consult', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          report,
          messages,
          userQuestion: q.trim()
        })
      });

      const data = await res.json();
      if (!res.ok || !data.success) {
        throw new Error(data.error || 'Failed to retrieve engineering advice.');
      }

      const agentMsg: ChatMessage = {
        id: `msg-${Date.now() + 1}`,
        sender: 'agent',
        text: data.answer,
        timestamp: new Date().toISOString()
      };

      setMessages((prev) => [...prev, agentMsg]);
    } catch (err: any) {
      setError(err.message || 'Consultation network failure.');
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <div className="max-w-5xl mx-auto px-4 py-8">
      <div className="bg-slate-900 border border-slate-800 rounded-2xl shadow-2xl overflow-hidden flex flex-col h-[750px]">
        {/* Chat Title Header */}
        <div className="bg-slate-950 px-6 py-4 border-b border-slate-800 flex items-center justify-between">
          <div className="flex items-center gap-3">
            <div className="bg-amber-500 text-slate-950 p-2 rounded-xl">
              <Bot className="w-6 h-6" />
            </div>
            <div>
              <h2 className="text-base font-bold text-white font-sans">
                MechSense Field Engineer Consultation Chat
              </h2>
              <p className="text-xs font-mono text-slate-400">
                Active Diagnosis: <span className="text-amber-400">{report.final_diagnosis.fault}</span>
              </p>
            </div>
          </div>
          <div className="hidden sm:flex items-center gap-2 bg-rose-500/10 border border-rose-500/30 text-rose-300 px-3 py-1 rounded-lg text-xs font-mono">
            <ShieldAlert className="w-4 h-4 text-rose-400" />
            <span>LOTO ENFORCED</span>
          </div>
        </div>

        {/* Message Feed */}
        <div className="flex-1 p-6 overflow-y-auto space-y-6 bg-slate-950/40">
          {messages.map((m) => {
            const isUser = m.sender === 'user';

            return (
              <div
                key={m.id}
                className={`flex items-start gap-4 max-w-3xl ${isUser ? 'ml-auto flex-row-reverse' : ''}`}
              >
                <div
                  className={`p-2.5 rounded-xl shrink-0 shadow-md ${
                    isUser
                      ? 'bg-gradient-to-br from-blue-600 to-indigo-700 text-white'
                      : 'bg-gradient-to-br from-amber-500 to-orange-600 text-slate-950'
                  }`}
                >
                  {isUser ? <User className="w-5 h-5" /> : <Wrench className="w-5 h-5" />}
                </div>

                <div
                  className={`p-5 rounded-2xl border space-y-2 ${
                    isUser
                      ? 'bg-blue-600/10 border-blue-500/30 text-slate-100 rounded-tr-none'
                      : 'bg-slate-900 border-slate-800 text-slate-200 rounded-tl-none shadow-xl'
                  }`}
                >
                  <div className="flex items-center justify-between gap-4 text-[10px] font-mono text-slate-400 border-b border-slate-800/80 pb-1.5">
                    <span className="font-bold text-amber-400">{isUser ? 'FIELD TECHNICIAN' : 'MECHSENSE AGENT (SENIOR MECH ENG)'}</span>
                    <span>{new Date(m.timestamp).toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })}</span>
                  </div>
                  <div className="text-sm font-sans leading-relaxed whitespace-pre-wrap pt-1">
                    {m.text}
                  </div>
                </div>
              </div>
            );
          })}

          {isLoading && (
            <div className="flex items-start gap-4 max-w-2xl animate-pulse">
              <div className="p-2.5 rounded-xl bg-amber-500 text-slate-950 shrink-0">
                <Bot className="w-5 h-5 animate-spin" />
              </div>
              <div className="p-4 rounded-2xl bg-slate-900 border border-slate-800 text-slate-400 font-mono text-xs flex items-center gap-2">
                <Sparkles className="w-4 h-4 text-amber-400 animate-bounce" />
                <span>MechSense Senior Engineer consulting engineering manuals & Kenyan parts registry...</span>
              </div>
            </div>
          )}

          {error && (
            <div className="bg-rose-500/10 border border-rose-500/40 text-rose-300 p-4 rounded-xl text-xs font-mono flex items-center gap-2">
              <AlertCircle className="w-4 h-4 text-rose-400" />
              <span>{error}</span>
            </div>
          )}

          <div ref={messagesEndRef} />
        </div>

        {/* Quick Suggestion Chips */}
        <div className="px-6 py-3 bg-slate-900/90 border-t border-slate-800 flex items-center gap-2 overflow-x-auto">
          <span className="text-[11px] font-mono font-bold text-slate-500 uppercase shrink-0">Quick Consults:</span>
          {QUICK_QUESTIONS.map((qq, idx) => (
            <button
              key={idx}
              onClick={() => handleSend(qq)}
              disabled={isLoading}
              className="bg-slate-950 hover:bg-slate-800 text-slate-300 hover:text-amber-300 border border-slate-800 px-3 py-1.5 rounded-lg text-xs font-mono shrink-0 transition-colors truncate max-w-xs text-left"
            >
              💡 {qq}
            </button>
          ))}
        </div>

        {/* Input Bar */}
        <form
          onSubmit={(e) => {
            e.preventDefault();
            handleSend();
          }}
          className="p-4 bg-slate-950 border-t border-slate-800 flex items-center gap-3"
        >
          <input
            type="text"
            value={question}
            onChange={(e) => setQuestion(e.target.value)}
            disabled={isLoading}
            placeholder="Ask engineering question: e.g., 'What bearing clearance (C3 vs C4) should I ask Kirinyaga Road supplier for posho mill?'"
            className="flex-1 bg-slate-900 border border-slate-700 rounded-xl px-4 py-3 text-sm text-white placeholder:text-slate-500 focus:outline-none focus:border-amber-500 font-sans shadow-inner"
          />
          <button
            type="submit"
            disabled={!question.trim() || isLoading}
            className={`px-6 py-3 rounded-xl font-mono font-bold text-xs uppercase transition-all shadow-lg flex items-center gap-2 ${
              !question.trim() || isLoading
                ? 'bg-slate-800 text-slate-500 cursor-not-allowed'
                : 'bg-amber-500 hover:bg-amber-400 text-slate-950 shadow-amber-500/20 transform hover:scale-105'
            }`}
          >
            <Send className="w-4 h-4" />
            <span className="hidden sm:inline">Send</span>
          </button>
        </form>
      </div>
    </div>
  );
};
