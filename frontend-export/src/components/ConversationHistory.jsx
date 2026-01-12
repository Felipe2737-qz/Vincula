
import React from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { MessageSquare, Trash2, X, ChevronLeft, Calendar } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { cn } from '@/lib/utils';

const ConversationHistory = ({ 
  isOpen, 
  setIsOpen, 
  conversations = [], 
  currentId, 
  onSelect, 
  onDelete 
}) => {
  return (
    <>
      {/* Mobile Overlay */}
      <AnimatePresence>
        {isOpen && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setIsOpen(false)}
            className="fixed inset-0 bg-black/60 z-30 md:hidden"
          />
        )}
      </AnimatePresence>

      {/* Sidebar */}
      <motion.div
        className={cn(
          "fixed md:relative top-0 left-0 h-full bg-slate-900 border-r border-slate-800 z-40 flex flex-col transition-all duration-300",
          isOpen ? "w-[280px] translate-x-0" : "w-0 -translate-x-full md:w-0 md:translate-x-0 overflow-hidden"
        )}
        initial={false}
      >
        <div className="p-4 border-b border-slate-800 flex justify-between items-center min-w-[280px]">
          <h2 className="font-semibold text-slate-200">History</h2>
          <Button 
            variant="ghost" 
            size="icon" 
            onClick={() => setIsOpen(false)}
            className="md:hidden"
          >
            <X className="w-5 h-5" />
          </Button>
        </div>

        <div className="flex-1 overflow-y-auto p-2 space-y-2 min-w-[280px]">
          {conversations.length === 0 ? (
            <div className="text-center py-10 px-4 text-slate-500">
              <MessageSquare className="w-8 h-8 mx-auto mb-2 opacity-50" />
              <p className="text-sm">No conversations yet.</p>
              <p className="text-xs mt-1">Start a chat to see it here.</p>
            </div>
          ) : (
            conversations.map((conv) => (
              <div 
                key={conv.id}
                onClick={() => onSelect(conv.id)}
                className={cn(
                  "group flex items-start gap-3 p-3 rounded-lg cursor-pointer transition-colors relative",
                  currentId === conv.id 
                    ? "bg-violet-900/20 hover:bg-violet-900/30 border border-violet-500/20" 
                    : "hover:bg-slate-800 border border-transparent"
                )}
              >
                <MessageSquare className={cn(
                  "w-4 h-4 mt-1 shrink-0",
                  currentId === conv.id ? "text-violet-400" : "text-slate-500"
                )} />
                
                <div className="flex-1 min-w-0 pr-6">
                  <p className={cn(
                    "text-sm font-medium truncate",
                    currentId === conv.id ? "text-violet-100" : "text-slate-300"
                  )}>
                    {conv.preview || "New Conversation"}
                  </p>
                  <div className="flex items-center gap-1 mt-1 text-xs text-slate-500">
                    <Calendar className="w-3 h-3" />
                    <span>{new Date(conv.timestamp).toLocaleDateString()}</span>
                  </div>
                </div>

                <button
                  onClick={(e) => {
                    e.stopPropagation();
                    onDelete(conv.id);
                  }}
                  className="absolute right-2 top-3 p-1 rounded hover:bg-red-900/30 text-slate-600 hover:text-red-400 opacity-0 group-hover:opacity-100 transition-all"
                >
                  <Trash2 className="w-4 h-4" />
                </button>
              </div>
            ))
          )}
        </div>
      </motion.div>

      {/* Toggle Button (Mobile/Desktop when closed) */}
      {!isOpen && (
        <Button
          variant="ghost"
          size="icon"
          onClick={() => setIsOpen(true)}
          className="fixed md:absolute left-4 top-[80px] md:top-4 z-20 bg-slate-900 border border-slate-800 shadow-lg text-slate-400 hover:text-white"
        >
          <ChevronLeft className="w-5 h-5 rotate-180" />
        </Button>
      )}
    </>
  );
};

export default ConversationHistory;
