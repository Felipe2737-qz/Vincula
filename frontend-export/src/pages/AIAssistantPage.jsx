
import React, { useState, useEffect, useRef } from 'react';
import { Helmet } from 'react-helmet';
import { useLocation, useNavigate } from 'react-router-dom';
import { motion } from 'framer-motion';
import { Send, Bot, User, Lock, Loader2, WifiOff } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { toast } from '@/components/ui/use-toast';
import { useLanguage } from '@/contexts/LanguageContext';
import { useAuth } from '@/contexts/AuthContext';
import ConversationHistory from '@/components/ConversationHistory';
import { cn } from '@/lib/utils';
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog";

const AIAssistantPage = () => {
  const { t, language, planStructures, getPrice } = useLanguage();
  const { user, updateTokens } = useAuth();
  
  // State for Sidebar and History
  const [isHistoryOpen, setIsHistoryOpen] = useState(false);
  const [conversations, setConversations] = useState([]);
  const [currentConversationId, setCurrentConversationId] = useState(null);

  // Chat State
  const [messages, setMessages] = useState([]);
  const [inputValue, setInputValue] = useState('');
  const [isLoading, setIsLoading] = useState(false);
  
  // Modals
  const [isPlansOpen, setIsPlansOpen] = useState(false);
  
  const location = useLocation();
  const navigate = useNavigate();
  const messagesEndRef = useRef(null);
  const MAX_CHARS = 300;

  // Initial Load & History Management
  useEffect(() => {
    const saved = localStorage.getItem('vincula_conversations');
    if (saved) {
      try {
        const parsed = JSON.parse(saved);
        setConversations(parsed);
      } catch (e) {
        console.error("Failed to parse history", e);
      }
    }
    
    // Create a new conversation ID if none exists
    startNewConversation();
  }, []);

  useEffect(() => {
    if (location.state?.openPlans) {
        setIsPlansOpen(true);
    }
  }, [location.state]);

  // Persist history when updated
  useEffect(() => {
    if (conversations.length > 0) {
      localStorage.setItem('vincula_conversations', JSON.stringify(conversations));
    }
  }, [conversations]);

  const scrollToBottom = () => {
    messagesEndRef.current?.scrollIntoView({ behavior: "smooth" });
  };

  useEffect(() => {
    scrollToBottom();
  }, [messages, isLoading]);

  const startNewConversation = () => {
    const newId = Date.now().toString();
    setCurrentConversationId(newId);
    setMessages([]);
    // We don't add to conversations list until first message is sent
  };

  const handleSelectConversation = (id) => {
    const conv = conversations.find(c => c.id === id);
    if (conv) {
      setCurrentConversationId(id);
      setMessages(conv.messages);
      setIsHistoryOpen(false); // Close sidebar on mobile
    }
  };

  const handleDeleteConversation = (id) => {
    const updated = conversations.filter(c => c.id !== id);
    setConversations(updated);
    localStorage.setItem('vincula_conversations', JSON.stringify(updated));
    
    if (currentConversationId === id) {
      startNewConversation();
    }
  };

  const updateCurrentConversationHistory = (newMessages) => {
    if (newMessages.length === 0) return;

    setConversations(prev => {
      const existingIndex = prev.findIndex(c => c.id === currentConversationId);
      const firstUserMessage = newMessages.find(m => m.role === 'user');
      const preview = firstUserMessage ? firstUserMessage.content.substring(0, 30) + '...' : 'New Chat';
      
      const newConv = {
        id: currentConversationId,
        timestamp: Date.now(),
        preview: preview,
        messages: newMessages
      };

      if (existingIndex >= 0) {
        const updated = [...prev];
        updated[existingIndex] = newConv;
        // Move to top
        updated.sort((a, b) => b.timestamp - a.timestamp);
        return updated;
      } else {
        return [newConv, ...prev];
      }
    });
  };

  const packages = [
    { id: 'basic', key: 'basic', color: 'bg-slate-800' },
    { id: 'intermediate', key: 'intermediate', color: 'bg-slate-800', border: 'border-violet-500' },
    { id: 'advanced', key: 'advanced', color: 'bg-slate-800' },
    { id: 'premium', key: 'premium', color: 'bg-gradient-to-br from-violet-900 to-slate-900' },
  ];

  const handleSend = async (text = inputValue) => {
    if (!text.trim()) return;

    // Check character limit
    if (text.length > MAX_CHARS) {
        toast({
            title: "Message too long",
            description: `Please keep messages under ${MAX_CHARS} characters.`,
            variant: "destructive"
        });
        return;
    }

    const newMessage = { role: 'user', content: text };
    const updatedMessages = [...messages, newMessage];
    
    setMessages(updatedMessages);
    updateCurrentConversationHistory(updatedMessages);
    
    setInputValue('');
    setIsLoading(true);

    try {
      // Simulation of delay
      setTimeout(() => {
        setIsLoading(false);
        // Add dummy response for demo purposes since no backend is connected
        const aiResponse = { role: 'assistant', content: "I see what you're saying. This pattern suggests a mix of interest but also hesitation. Can you tell me more about the context?" };
        const finalMessages = [...updatedMessages, aiResponse];
        setMessages(finalMessages);
        updateCurrentConversationHistory(finalMessages);
      }, 1500);

    } catch (error) {
      console.error("Chat Error:", error);
      setIsLoading(false);
    }
  };

  const handlePlanSelection = (pkgKey) => {
    if (!user) {
        toast({
            title: t.auth.login,
            description: t.auth.loginSubtitle,
            variant: "destructive"
        });
        return;
    }
    
    const planDetails = t.aiAssistant.plans[pkgKey];
    const structure = planStructures[pkgKey];
    
    const selectedPlan = {
        id: pkgKey,
        name: planDetails.name,
        price: getPrice(pkgKey),
        bonds: structure.bonds
    };
    
    setIsPlansOpen(false);
    navigate('/payment', { state: { plan: selectedPlan } });
  };

  return (
    <>
      <Helmet>
        <title>{t.aiAssistant.title}</title>
      </Helmet>

      <div className="flex h-[calc(100vh-64px)] bg-slate-950 overflow-hidden relative">
        
        {/* Sidebar */}
        <ConversationHistory 
          isOpen={isHistoryOpen} 
          setIsOpen={setIsHistoryOpen}
          conversations={conversations}
          currentId={currentConversationId}
          onSelect={handleSelectConversation}
          onDelete={handleDeleteConversation}
        />

        {/* Main Chat Area */}
        <div className="flex-1 flex flex-col min-w-0 bg-slate-950 relative">
          
          {/* Header Bar within Chat Area for Backend Status */}
          <div className="h-10 border-b border-slate-800 bg-slate-900/50 flex items-center justify-end px-4 text-xs">
            <div className="flex items-center gap-2 text-amber-500 bg-amber-500/10 px-3 py-1 rounded-full border border-amber-500/20">
               <WifiOff className="w-3 h-3" />
               <span className="font-medium">Awaiting backend integration</span>
            </div>
          </div>

          <div className="flex-1 overflow-y-auto p-4 sm:p-6 space-y-6">
            <div className="max-w-3xl mx-auto space-y-6 pb-4">
              
              {messages.length === 0 && (
                <div className="text-center py-10">
                  <div className="w-16 h-16 bg-violet-600/20 rounded-2xl flex items-center justify-center mx-auto mb-6">
                     <Bot className="w-8 h-8 text-violet-400" />
                  </div>
                  <h2 className="text-2xl font-bold text-white mb-2">{t.aiAssistant.title}</h2>
                  <p className="text-slate-400 mb-8 max-w-md mx-auto">{t.home.heroDescription}</p>
                  
                  <div className="grid gap-3 max-w-lg mx-auto">
                      <p className="text-sm font-medium text-slate-500 uppercase tracking-wider mb-2">{t.aiAssistant.suggestionsTitle}</p>
                      {t.aiAssistant.suggestions.map((suggestion, idx) => (
                          <button
                              key={idx}
                              onClick={() => handleSend(suggestion)}
                              className="text-left p-4 rounded-xl bg-slate-900 border border-slate-800 hover:border-violet-500/50 hover:bg-slate-800 transition-all text-slate-300 text-sm"
                          >
                              "{suggestion}"
                          </button>
                      ))}
                  </div>
                </div>
              )}

              {messages.map((msg, idx) => (
                <motion.div
                  key={idx}
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  className={`flex gap-4 ${msg.role === 'user' ? 'flex-row-reverse' : ''}`}
                >
                  <div className={`w-10 h-10 rounded-full flex items-center justify-center shrink-0 ${
                      msg.role === 'user' ? 'bg-slate-800' : 'bg-violet-600'
                  }`}>
                      {msg.role === 'user' ? <User className="w-5 h-5 text-white" /> : <Bot className="w-5 h-5 text-white" />}
                  </div>
                  
                  <div className={`max-w-[85%] rounded-2xl p-4 ${
                      msg.role === 'user' 
                      ? 'bg-slate-800 text-white rounded-tr-sm' 
                      : 'bg-violet-900/20 border border-violet-500/20 text-slate-200 rounded-tl-sm'
                  }`}>
                      <p className="leading-relaxed whitespace-pre-wrap">{msg.content}</p>
                  </div>
                </motion.div>
              ))}

              {isLoading && (
                 <motion.div
                 initial={{ opacity: 0, y: 10 }}
                 animate={{ opacity: 1, y: 0 }}
                 className="flex gap-4"
               >
                 <div className="w-10 h-10 rounded-full flex items-center justify-center shrink-0 bg-violet-600">
                     <Bot className="w-5 h-5 text-white" />
                 </div>
                 <div className="bg-violet-900/20 border border-violet-500/20 text-slate-200 rounded-tl-sm rounded-2xl p-4 flex items-center gap-2">
                     <Loader2 className="w-4 h-4 animate-spin text-violet-400" />
                     <span className="text-sm text-slate-400">Thinking...</span>
                 </div>
               </motion.div>
              )}

              <div ref={messagesEndRef} />
            </div>
          </div>

          <div className="p-4 bg-slate-900 border-t border-slate-800 z-10">
            <div className="max-w-3xl mx-auto">
               <div className="relative flex flex-col gap-2">
                  <div className="relative">
                    <textarea
                        value={inputValue}
                        onChange={(e) => {
                            if (e.target.value.length <= MAX_CHARS) {
                                setInputValue(e.target.value);
                            }
                        }}
                        onKeyDown={(e) => {
                            if(e.key === 'Enter' && !e.shiftKey) {
                                e.preventDefault();
                                handleSend();
                            }
                        }}
                        disabled={isLoading}
                        maxLength={MAX_CHARS}
                        placeholder={t.aiAssistant.placeholder}
                        className="w-full bg-slate-950 border border-slate-800 rounded-xl pl-4 pr-16 py-3 text-white placeholder-slate-600 focus:outline-none focus:ring-2 focus:ring-violet-600 focus:border-transparent resize-none h-[80px] disabled:opacity-50 disabled:cursor-not-allowed"
                    />
                    
                    {/* Character Counter */}
                    <div className={cn(
                        "absolute bottom-2 right-16 text-xs transition-colors pointer-events-none",
                        inputValue.length >= 250 ? "text-red-500 font-bold" : "text-slate-500"
                    )}>
                        {inputValue.length}/{MAX_CHARS}
                    </div>

                    <Button 
                        onClick={() => handleSend()}
                        disabled={isLoading || !inputValue.trim()}
                        className="absolute right-2 bottom-2 h-[40px] w-[40px] rounded-lg bg-violet-600 hover:bg-violet-700 disabled:opacity-50 disabled:bg-slate-800 p-0 flex items-center justify-center"
                    >
                        {isLoading ? <Loader2 className="w-5 h-5 animate-spin" /> : <Send className="w-5 h-5" />}
                    </Button>
                  </div>
               </div>
               
               <div className="flex justify-between items-center mt-3 px-1">
                   <p className="text-xs text-slate-500">
                      <Lock className="w-3 h-3 inline mr-1" />
                      Private & Secure
                   </p>
                   {!user && (
                      <span className="text-xs text-violet-400 cursor-pointer hover:underline">
                          Log in to save chat
                      </span>
                   )}
               </div>
            </div>
          </div>
        </div>

        <Dialog open={isPlansOpen} onOpenChange={setIsPlansOpen}>
            <DialogContent className="max-w-4xl bg-slate-950 border-slate-800 text-white overflow-hidden">
                <DialogHeader className="text-center pb-6">
                    <DialogTitle className="text-3xl font-bold mb-2">{t.aiAssistant.plans.title}</DialogTitle>
                    <p className="text-slate-400">{t.aiAssistant.plans.subtitle}</p>
                </DialogHeader>
                
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
                    {packages.map((pkg) => {
                        const details = t.aiAssistant.plans[pkg.key];
                        return (
                            <div 
                                key={pkg.id} 
                                className={`rounded-xl p-6 flex flex-col relative overflow-hidden ${pkg.color} ${pkg.border ? `border-2 ${pkg.border}` : 'border border-slate-800'}`}
                            >
                                {pkg.key === 'intermediate' && (
                                    <div className="absolute top-0 left-0 w-full h-1 bg-violet-500" />
                                )}
                                
                                <h3 className="text-lg font-bold mb-2">{details.name}</h3>
                                <div className="text-2xl font-bold mb-4">{getPrice(pkg.key)}</div>
                                
                                <p className="text-sm text-slate-400 mb-6 flex-1">
                                    {details.desc}
                                </p>
                                
                                <Button 
                                    onClick={() => handlePlanSelection(pkg.key)}
                                    className={`w-full ${pkg.key === 'intermediate' ? 'bg-violet-600 hover:bg-violet-700' : 'bg-slate-700 hover:bg-slate-600'}`}
                                >
                                    {t.aiAssistant.plans.buy}
                                </Button>
                            </div>
                        );
                    })}
                </div>
            </DialogContent>
        </Dialog>
      </div>
    </>
  );
};

export default AIAssistantPage;
