
import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Cookie, X } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { useLanguage } from '@/contexts/LanguageContext';

const CookieConsent = () => {
  const [isVisible, setIsVisible] = useState(false);
  const { t } = useLanguage();

  useEffect(() => {
    const consent = localStorage.getItem('cookieConsent');
    if (!consent) {
      const timer = setTimeout(() => setIsVisible(true), 1500);
      return () => clearTimeout(timer);
    }
  }, []);

  const handleAction = (choice) => {
    localStorage.setItem('cookieConsent', choice);
    setIsVisible(false);
  };

  return (
    <AnimatePresence>
      {isVisible && (
        <motion.div
          initial={{ y: 100, opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          exit={{ y: 100, opacity: 0 }}
          transition={{ duration: 0.5, type: "spring", stiffness: 100 }}
          className="fixed bottom-4 left-4 right-4 z-[100]"
        >
          <div className="max-w-4xl mx-auto bg-slate-900/90 backdrop-blur-xl border border-slate-700/50 p-6 rounded-2xl shadow-2xl flex flex-col md:flex-row items-center gap-6">
            <div className="flex items-start gap-4 flex-1">
              <div className="p-3 bg-violet-600/20 rounded-xl shrink-0">
                <Cookie className="h-6 w-6 text-violet-400" />
              </div>
              <div className="space-y-1">
                <h4 className="font-semibold text-white">Cookie Settings</h4>
                <p className="text-sm text-slate-300 leading-relaxed">
                  {t.cookie.text}
                </p>
              </div>
            </div>
            
            <div className="flex flex-col sm:flex-row gap-3 w-full md:w-auto">
              <Button 
                variant="outline" 
                onClick={() => handleAction('rejected')}
                className="border-slate-700 text-slate-300 hover:text-white hover:bg-slate-800"
              >
                {t.cookie.reject}
              </Button>
              <Button 
                onClick={() => handleAction('accepted')}
                className="bg-violet-600 hover:bg-violet-700 text-white shadow-lg shadow-violet-600/20"
              >
                {t.cookie.acceptAll}
              </Button>
            </div>
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  );
};

export default CookieConsent;
