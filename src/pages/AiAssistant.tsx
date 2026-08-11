import { useEffect, useRef, useState, useCallback } from 'react';
import { Bot, Send, User, Sparkles, AlertCircle, RotateCcw, MapPin } from 'lucide-react';
import PageHeader from '@/components/PageHeader';
import { generateResponse, quickSuggestions, type AssistantContext, type ChatMessage } from '@/lib/aiAssistant';
import { useLocation } from '@/context/LocationContext';
import { fetchWeather, analyzeFloodRisk, type WeatherResponse, type FloodRisk } from '@/lib/weather';
import { generateAlerts } from '@/lib/alerts';
import { fetchNearbyShelters, type ShelterWithDistance } from '@/lib/shelters';
import { emergencyContacts } from '@/data/emergencyContacts';

interface Message {
  id: number;
  role: 'user' | 'assistant';
  text: string;
}

export default function AiAssistant() {
  const { location } = useLocation();
  const locationName = location.village ?? location.name;
  const locationKey = `${location.latitude.toFixed(4)},${location.longitude.toFixed(4)}`;

  const [messages, setMessages] = useState<Message[]>([]);
  const [input, setInput] = useState('');
  const [typing, setTyping] = useState(false);
  const scrollRef = useRef<HTMLDivElement>(null);
  const idRef = useRef(1);
  const historyRef = useRef<ChatMessage[]>([]);

  const [ctx, setCtx] = useState<AssistantContext | null>(null);

  // Build assistant context from live data
  useEffect(() => {
    let cancelled = false;
    const buildContext = async () => {
      try {
        const weather = await fetchWeather(location.latitude, location.longitude);
        if (cancelled) return;
        const risk = analyzeFloodRisk(weather.current, weather.forecast);
        const alerts = generateAlerts(weather.current, weather.forecast, risk);
        let shelters: ShelterWithDistance[] = [];
        try {
          shelters = await fetchNearbyShelters(location.latitude, location.longitude, locationName);
        } catch {
          // ignore
        }
        if (cancelled) return;
        setCtx({
          locationName,
          weather: weather.current,
          forecast: weather.forecast,
          risk,
          shelters,
          contacts: emergencyContacts,
          alerts,
        });
      } catch {
        if (cancelled) return;
        setCtx({
          locationName,
          weather: null,
          forecast: null,
          risk: null,
          shelters: [],
          contacts: emergencyContacts,
          alerts: [],
        });
      }
    };
    buildContext();
    return () => {
      cancelled = true;
    };
  }, [location.latitude, location.longitude, locationName, locationKey]);

  // Reset conversation when location changes
  useEffect(() => {
    setMessages([
      {
        id: 0,
        role: 'assistant',
        text: `Hello! I'm the FloodSafe AI Assistant for ${locationName}. I'm here to help you with flood preparedness, safety during floods, emergency contacts, and recovery guidance.\n\nAsk me a question or tap one of the suggestions below to get started.`,
      },
    ]);
    historyRef.current = [];
  }, [locationName]);

  useEffect(() => {
    if (scrollRef.current) {
      scrollRef.current.scrollTop = scrollRef.current.scrollHeight;
    }
  }, [messages, typing]);

  const send = useCallback(
    (text: string) => {
      const question = text.trim();
      if (!question || typing || !ctx) return;

      const userMsg: Message = { id: idRef.current++, role: 'user', text: question };
      setMessages((prev) => [...prev, userMsg]);
      setInput('');
      setTyping(true);

      // Maintain conversation history
      historyRef.current.push({ role: 'user', text: question });

      setTimeout(() => {
        const response = generateResponse(question, ctx);
        historyRef.current.push({ role: 'assistant', text: response });
        setMessages((prev) => [...prev, { id: idRef.current++, role: 'assistant', text: response }]);
        setTyping(false);
      }, 600 + Math.random() * 400);
    },
    [typing, ctx]
  );

  const reset = () => {
    setMessages([
      {
        id: idRef.current++,
        role: 'assistant',
        text: `Conversation reset. How can I help you with flood safety in ${locationName} today?`,
      },
    ]);
    historyRef.current = [];
  };

  return (
    <div>
      <PageHeader
        title="FloodSafe AI Assistant"
        subtitle="Ask questions and receive instant guidance related to flood preparedness, safety, and emergency response."
        icon={Bot}
        accent="from-violet-600 to-violet-800"
      />

      <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <div
          className="bg-white rounded-2xl border border-slate-200/80 shadow-sm overflow-hidden flex flex-col"
          style={{ height: 'calc(100vh - 280px)', minHeight: '500px' }}
        >
          {/* Header bar */}
          <div className="px-4 sm:px-6 py-3 border-b border-slate-100 bg-slate-50/50 flex items-center justify-between">
            <div className="flex items-center gap-2.5">
              <div className="w-8 h-8 rounded-lg bg-gradient-to-br from-violet-500 to-violet-700 flex items-center justify-center">
                <Bot className="w-4.5 h-4.5 text-white" />
              </div>
              <div>
                <p className="text-sm font-semibold text-slate-800">FloodSafe Assistant</p>
                <p className="text-[10px] text-slate-500 flex items-center gap-1">
                  <MapPin className="w-2.5 h-2.5" /> {locationName}
                  <span className="text-emerald-600 flex items-center gap-0.5 ml-1">
                    <span className="w-1.5 h-1.5 rounded-full bg-emerald-500 pulse-dot" /> Online
                  </span>
                </p>
              </div>
            </div>
            <button
              onClick={reset}
              className="p-2 rounded-lg text-slate-400 hover:text-slate-600 hover:bg-slate-100 transition-colors"
              aria-label="Reset conversation"
            >
              <RotateCcw className="w-4 h-4" />
            </button>
          </div>

          {/* Messages */}
          <div ref={scrollRef} className="flex-1 overflow-y-auto p-4 sm:p-6 space-y-4 bg-slate-50/30">
            {messages.map((msg) => (
              <div
                key={msg.id}
                className={`flex gap-3 animate-slide-in ${msg.role === 'user' ? 'flex-row-reverse' : ''}`}
              >
                <div
                  className={`w-9 h-9 rounded-xl flex items-center justify-center flex-shrink-0 ${
                    msg.role === 'assistant'
                      ? 'bg-gradient-to-br from-violet-500 to-violet-700'
                      : 'bg-slate-200'
                  }`}
                >
                  {msg.role === 'assistant' ? (
                    <Bot className="w-5 h-5 text-white" />
                  ) : (
                    <User className="w-5 h-5 text-slate-600" />
                  )}
                </div>
                <div
                  className={`max-w-[80%] rounded-2xl px-4 py-3 ${
                    msg.role === 'assistant'
                      ? 'bg-white border border-slate-200 text-slate-700'
                      : 'bg-violet-600 text-white'
                  }`}
                >
                  <p className="text-sm leading-relaxed whitespace-pre-line">{msg.text}</p>
                </div>
              </div>
            ))}

            {typing && (
              <div className="flex gap-3 animate-fade-in">
                <div className="w-9 h-9 rounded-xl bg-gradient-to-br from-violet-500 to-violet-700 flex items-center justify-center flex-shrink-0">
                  <Bot className="w-5 h-5 text-white" />
                </div>
                <div className="bg-white border border-slate-200 rounded-2xl px-4 py-3 flex items-center gap-1.5">
                  <span className="w-2 h-2 rounded-full bg-violet-400 animate-bounce" style={{ animationDelay: '0ms' }} />
                  <span className="w-2 h-2 rounded-full bg-violet-400 animate-bounce" style={{ animationDelay: '150ms' }} />
                  <span className="w-2 h-2 rounded-full bg-violet-400 animate-bounce" style={{ animationDelay: '300ms' }} />
                </div>
              </div>
            )}
          </div>

          {/* Suggestions */}
          {messages.length <= 2 && (
            <div className="px-4 sm:px-6 py-3 border-t border-slate-100 bg-white">
              <p className="text-xs font-medium text-slate-400 mb-2 flex items-center gap-1.5">
                <Sparkles className="w-3.5 h-3.5" /> Suggested questions
              </p>
              <div className="flex flex-wrap gap-2">
                {quickSuggestions.map((s) => (
                  <button
                    key={s}
                    onClick={() => send(s)}
                    className="text-xs px-3 py-1.5 rounded-lg bg-violet-50 text-violet-700 border border-violet-200 hover:bg-violet-100 transition-colors text-left"
                  >
                    {s}
                  </button>
                ))}
              </div>
            </div>
          )}

          {/* Input */}
          <div className="p-4 border-t border-slate-100 bg-white">
            <form
              onSubmit={(e) => {
                e.preventDefault();
                send(input);
              }}
              className="flex gap-2"
            >
              <input
                type="text"
                value={input}
                onChange={(e) => setInput(e.target.value)}
                placeholder={`Ask about flood safety in ${locationName}...`}
                className="flex-1 px-4 py-3 rounded-xl border border-slate-200 text-sm text-slate-700 placeholder-slate-400 focus:outline-none focus:ring-2 focus:ring-violet-200 focus:border-violet-400"
              />
              <button
                type="submit"
                disabled={!input.trim() || typing}
                className="px-4 py-3 rounded-xl bg-violet-600 text-white font-medium hover:bg-violet-700 disabled:opacity-40 disabled:cursor-not-allowed transition-colors flex items-center gap-2"
              >
                <Send className="w-4.5 h-4.5" />
                <span className="hidden sm:inline">Send</span>
              </button>
            </form>
          </div>
        </div>

        <div className="mt-4 flex items-start gap-2 text-xs text-slate-400 bg-slate-50 rounded-xl p-3">
          <AlertCircle className="w-4 h-4 flex-shrink-0 mt-0.5" />
          <p>
            The FloodSafe AI Assistant provides general flood safety guidance and is designed to connect
            to the Gemini API for enhanced responses. Always follow instructions from official emergency
            authorities during an actual emergency.
          </p>
        </div>
      </div>
    </div>
  );
}
