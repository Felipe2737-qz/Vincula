
import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { QrCode, CreditCard, Wallet, Globe, ChevronDown, Check } from 'lucide-react';
import { cn } from '@/lib/utils';

const PaymentMethodSelector = ({ methods, selectedId, onSelect }) => {
  return (
    <div className="space-y-4">
      {methods.map((method) => {
        const isSelected = selectedId === method.id;
        
        return (
          <motion.div
            key={method.id}
            layout
            initial={false}
            animate={{
              backgroundColor: isSelected ? 'rgba(30, 41, 59, 0.8)' : 'rgba(15, 23, 42, 0.6)',
              scale: isSelected ? 1.02 : 1,
              borderColor: isSelected ? method.activeBorderColor : 'rgba(51, 65, 85, 0.5)',
            }}
            whileHover={{ scale: isSelected ? 1.02 : 1.01 }}
            className={cn(
              "rounded-xl border overflow-hidden cursor-pointer backdrop-blur-sm transition-colors",
              !isSelected && "hover:bg-slate-900/80 hover:border-slate-700"
            )}
            onClick={() => onSelect(method.id)}
          >
            {/* Header Card */}
            <div className={cn(
              "p-4 flex items-center justify-between",
              isSelected && `bg-gradient-to-r ${method.gradient} bg-opacity-10`
            )}>
              <div className="flex items-center gap-4">
                <div className={cn(
                  "w-12 h-12 rounded-full flex items-center justify-center shadow-inner",
                  isSelected ? "bg-white text-slate-900" : "bg-slate-800 text-slate-400"
                )}>
                  {method.icon}
                </div>
                <div>
                  <h3 className={cn("font-bold text-lg", isSelected ? "text-white" : "text-slate-300")}>
                    {method.name}
                  </h3>
                  {isSelected && (
                    <p className="text-xs text-slate-400 animate-in fade-in slide-in-from-left-2">
                        {method.description}
                    </p>
                  )}
                </div>
              </div>

              <div className="flex items-center gap-3">
                 {method.recommended && !isSelected && (
                     <span className="text-[10px] font-bold uppercase tracking-wider bg-green-500/20 text-green-400 px-2 py-1 rounded-full">
                         Recommended
                     </span>
                 )}
                 <div className={cn(
                    "w-6 h-6 rounded-full border flex items-center justify-center transition-all",
                    isSelected 
                        ? "bg-violet-600 border-violet-600 text-white" 
                        : "border-slate-600 text-transparent"
                 )}>
                    <Check className="w-3 h-3" />
                 </div>
              </div>
            </div>

            {/* Expandable Content Section */}
            <AnimatePresence>
              {isSelected && (
                <motion.div
                  initial={{ height: 0, opacity: 0 }}
                  animate={{ height: 'auto', opacity: 1 }}
                  exit={{ height: 0, opacity: 0 }}
                  transition={{ duration: 0.3, ease: "easeInOut" }}
                >
                   <div className="p-6 border-t border-slate-800/50 bg-slate-950/30">
                      {method.component}
                   </div>
                </motion.div>
              )}
            </AnimatePresence>
          </motion.div>
        );
      })}
    </div>
  );
};

export default PaymentMethodSelector;
