import React, { useState } from 'react';
import { X, Bot, Send, Lightbulb, TrendingUp, AlertCircle, Zap } from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';
import { useSendChatMessage } from '../../hooks/useApi';

interface AIAssistantProps {
  isOpen: boolean;
  onClose: () => void;
  webhookUrl?: string;
}

const suggestions = [
  {
    icon: TrendingUp,
    title: "Spending Analysis",
    description: "What are my top spending categories this month?",
    gradient: "from-blue-500 to-indigo-600"
  },
  {
    icon: AlertCircle,
    title: "Overdue Bills",
    description: "Show me bills that are past due",
    gradient: "from-red-500 to-pink-600"
  },
  {
    icon: Zap,
    title: "Quick Pay",
    description: "Pay all approved bills under $1000",
    gradient: "from-emerald-500 to-teal-600"
  },
  {
    icon: Lightbulb,
    title: "Cash Flow",
    description: "Forecast next month's cash flow",
    gradient: "from-amber-500 to-orange-600"
  }
];

const mockConversation = [
  {
    type: 'bot',
    message: "Hi! I'm your AI assistant. I can help you with bill payments, spending analysis, cash flow forecasting, and vendor management. What would you like to know?",
    timestamp: new Date(Date.now() - 60000)
  }
];

export function AIAssistant({ isOpen, onClose, webhookUrl = 'https://api.bundlpay.com/webhook/ai-chat' }: AIAssistantProps) {
  const [messages, setMessages] = useState(mockConversation);
  const [inputMessage, setInputMessage] = useState('');
  const [isTyping, setIsTyping] = useState(false);
  const { mutate: sendChatMessage, loading } = useSendChatMessage();

  const handleSendMessage = async () => {
    if (!inputMessage.trim() || isTyping) return;

    const userMessage = {
      type: 'user' as const,
      message: inputMessage,
      timestamp: new Date()
    };

    setMessages(prev => [...prev, userMessage]);
    setInputMessage('');
    setIsTyping(true);

    try {
      // Use our API service to send the message
      const response = await sendChatMessage({ 
        message: inputMessage, 
        webhookUrl 
      });
      
      // Add a small delay to make the interaction feel more natural
      await new Promise(resolve => setTimeout(resolve, 1000));
      
      const aiResponse = {
        type: 'bot' as const,
        message: response?.data?.response || "I understand your question. Let me analyze your data and provide insights based on your financial information.",
        timestamp: new Date()
      };

      setMessages(prev => [...prev, aiResponse]);
    } catch (error) {
      console.error('AI Assistant error:', error);
      
      // Fallback response
      const aiResponse = {
        type: 'bot' as const,
        message: "I'm having trouble connecting to my AI services right now. Please try again in a moment, or contact support if the issue persists.",
        timestamp: new Date()
      };

      setMessages(prev => [...prev, aiResponse]);
    }
    
    setIsTyping(false);
  };

  const handleSuggestionClick = (suggestion: typeof suggestions[0]) => {
    setInputMessage(suggestion.description);
  };

  if (!isOpen) return null;

  return (
    <AnimatePresence>
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        exit={{ opacity: 0 }}
        className="fixed inset-0 bg-black/50 backdrop-blur-sm z-50 flex items-end lg:items-center lg:justify-end lg:pr-8"
      >
        <motion.div
          initial={{ y: '100%', opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          exit={{ y: '100%', opacity: 0 }}
          transition={{ type: "spring", damping: 25, stiffness: 200 }}
          className="w-full lg:w-96 h-full lg:h-[600px] bg-white lg:rounded-2xl shadow-2xl flex flex-col"
        >
          {/* Header */}
          <div className="flex items-center justify-between p-4 border-b border-slate-200 bg-gradient-to-r from-indigo-500 to-purple-600 text-white lg:rounded-t-2xl">
            <div className="flex items-center space-x-3">
              <div className="w-10 h-10 bg-white/20 rounded-full flex items-center justify-center">
                <Bot className="w-6 h-6" />
              </div>
              <div>
                <h3 className="font-semibold">AI Assistant</h3>
                <p className="text-sm opacity-90">Always ready to help</p>
              </div>
            </div>
            <button
              onClick={onClose}
              className="p-2 hover:bg-white/20 rounded-lg transition-colors duration-200"
            >
              <X className="w-5 h-5" />
            </button>
          </div>

          {/* Messages */}
          <div className="flex-1 overflow-y-auto p-4 space-y-4">
            {messages.map((message, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: index * 0.1 }}
                className={`flex ${message.type === 'user' ? 'justify-end' : 'justify-start'}`}
              >
                <div className={`max-w-[80%] p-3 rounded-2xl ${
                  message.type === 'user'
                    ? 'bg-gradient-to-r from-indigo-500 to-purple-600 text-white'
                    : 'bg-slate-100 text-slate-900'
                }`}>
                  <p className="text-sm">{message.message}</p>
                  <p className={`text-xs mt-1 ${
                    message.type === 'user' ? 'text-white/70' : 'text-slate-500'
                  }`}>
                    {message.timestamp.toLocaleTimeString('en-US', { 
                      hour: 'numeric',
                      minute: '2-digit'
                    })}
                  </p>
                </div>
              </motion.div>
            ))}

            {isTyping && (
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                className="flex justify-start"
              >
                <div className="bg-slate-100 p-3 rounded-2xl">
                  <div className="flex space-x-1">
                    <div className="w-2 h-2 bg-slate-400 rounded-full animate-bounce"></div>
                    <div className="w-2 h-2 bg-slate-400 rounded-full animate-bounce" style={{ animationDelay: '0.1s' }}></div>
                    <div className="w-2 h-2 bg-slate-400 rounded-full animate-bounce" style={{ animationDelay: '0.2s' }}></div>
                  </div>
                </div>
              </motion.div>
            )}

            {/* Suggestions */}
            {messages.length === 1 && (
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.5 }}
                className="space-y-3"
              >
                <p className="text-sm text-slate-600 font-medium">Quick suggestions:</p>
                <div className="grid grid-cols-1 gap-2">
                  {suggestions.map((suggestion, index) => (
                    <motion.button
                      key={index}
                      initial={{ opacity: 0, x: -20 }}
                      animate={{ opacity: 1, x: 0 }}
                      transition={{ delay: 0.6 + index * 0.1 }}
                      onClick={() => handleSuggestionClick(suggestion)}
                      className={`p-3 rounded-xl bg-gradient-to-r ${suggestion.gradient} text-white text-left hover:scale-105 transition-transform duration-200 shadow-md hover:shadow-lg`}
                    >
                      <div className="flex items-center space-x-2">
                        <suggestion.icon className="w-5 h-5" />
                        <div>
                          <p className="font-medium text-sm">{suggestion.title}</p>
                          <p className="text-xs opacity-90">{suggestion.description}</p>
                        </div>
                      </div>
                    </motion.button>
                  ))}
                </div>
              </motion.div>
            )}
          </div>

          {/* Input */}
          <div className="p-4 border-t border-slate-200">
            <div className="flex space-x-2">
              <input
                type="text"
                value={inputMessage}
                onChange={(e) => setInputMessage(e.target.value)}
                onKeyPress={(e) => e.key === 'Enter' && handleSendMessage()}
                placeholder="Ask me anything..."
                className="flex-1 p-3 border border-slate-200 rounded-xl focus:ring-2 focus:ring-indigo-500 focus:border-transparent transition-all duration-200"
              />
              <button
                onClick={handleSendMessage}
                disabled={!inputMessage.trim() || isTyping}
                className="p-3 bg-gradient-to-r from-indigo-500 to-purple-600 text-white rounded-xl hover:from-indigo-600 hover:to-purple-700 disabled:opacity-50 disabled:cursor-not-allowed transition-all duration-200 transform hover:scale-105"
              >
                <Send className="w-5 h-5" />
              </button>
            </div>
          </div>
        </motion.div>
      </motion.div>
    </AnimatePresence>
  );
}