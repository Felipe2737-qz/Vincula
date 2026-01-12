
import React, { useState } from 'react';
import { Link, useLocation, useNavigate } from 'react-router-dom';
import { Menu, X, Globe, DollarSign } from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';
import { Button } from '@/components/ui/button';
import { useLanguage } from '@/contexts/LanguageContext';
import { useAuth } from '@/contexts/AuthContext';
import Logo from '@/components/Logo';
import UserProfile from '@/components/UserProfile';
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";

const Navigation = () => {
  const [isOpen, setIsOpen] = useState(false);
  const location = useLocation();
  const navigate = useNavigate();
  const { language, switchLanguage, currency, switchCurrency, t } = useLanguage();
  const { user } = useAuth();

  const navItems = [
    { path: '/', label: t.nav.home },
    { path: '/chat', label: t.nav.aiAssistant },
    { path: '/payment', label: t.nav.plans, action: true },
    { path: '/how-it-works', label: t.nav.howItWorks },
  ];

  const languages = [
    { code: 'en', name: 'English', flag: '🇬🇧' },
    { code: 'pt', name: 'Português', flag: '🇧🇷' },
    { code: 'es', name: 'Español', flag: '🇪🇸' },
    { code: 'fr', name: 'Français', flag: '🇫🇷' },
    { code: 'de', name: 'Deutsch', flag: '🇩🇪' },
  ];

  const currencies = [
    { code: 'BRL', name: 'Real', symbol: 'R$' },
    { code: 'USD', name: 'Dollar', symbol: '$' },
    { code: 'EUR', name: 'Euro', symbol: '€' },
    { code: 'GBP', name: 'Pound', symbol: '£' },
  ];

  const handleNavClick = (item) => {
    setIsOpen(false);
    if (item.action) {
        navigate('/chat', { state: { openPlans: true } });
    } else {
        navigate(item.path);
    }
  };

  const isActive = (path) => location.pathname === path;

  return (
    <>
      <nav className="bg-slate-950/80 backdrop-blur-md border-b border-white/5 sticky top-0 z-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between items-center h-16">
            <Link to="/" className="flex items-center space-x-2 group">
              <div className="transition-transform group-hover:scale-105">
                <Logo className="h-10 w-10" />
              </div>
              <span className="text-xl font-bold text-white tracking-tight">
                Víncula
              </span>
            </Link>

            <div className="hidden md:flex items-center space-x-6">
              <div className="flex items-center space-x-2">
                {navItems.map((item) => (
                    <button
                        key={item.label}
                        onClick={() => handleNavClick(item)}
                        className={`px-4 py-2 rounded-full text-sm font-medium transition-all duration-300 ${
                        isActive(item.path)
                            ? 'bg-violet-600/10 text-violet-400 border border-violet-500/20'
                            : 'text-slate-300 hover:text-white hover:bg-slate-800'
                        }`}
                    >
                        {item.label}
                    </button>
                ))}
              </div>
              
              <div className="h-4 w-px bg-slate-800" />

              <DropdownMenu>
                <DropdownMenuTrigger asChild>
                  <Button variant="ghost" size="sm" className="text-slate-400 hover:text-white hover:bg-transparent uppercase">
                    <Globe className="h-4 w-4 mr-2" />
                    {language}
                  </Button>
                </DropdownMenuTrigger>
                <DropdownMenuContent align="end" className="bg-slate-900 border-slate-800 text-slate-200">
                  {languages.map((lang) => (
                    <DropdownMenuItem 
                      key={lang.code}
                      className={`cursor-pointer focus:bg-slate-800 ${language === lang.code ? 'bg-slate-800 text-violet-400' : ''}`}
                      onClick={() => switchLanguage(lang.code)}
                    >
                      <span className="mr-2">{lang.flag}</span>
                      {lang.name}
                    </DropdownMenuItem>
                  ))}
                </DropdownMenuContent>
              </DropdownMenu>

              <DropdownMenu>
                <DropdownMenuTrigger asChild>
                  <Button variant="ghost" size="sm" className="text-slate-400 hover:text-white hover:bg-transparent">
                    <DollarSign className="h-4 w-4 mr-2" />
                    {currency}
                  </Button>
                </DropdownMenuTrigger>
                <DropdownMenuContent align="end" className="bg-slate-900 border-slate-800 text-slate-200">
                  {currencies.map((curr) => (
                    <DropdownMenuItem 
                      key={curr.code}
                      className={`cursor-pointer focus:bg-slate-800 ${currency === curr.code ? 'bg-slate-800 text-violet-400' : ''}`}
                      onClick={() => switchCurrency(curr.code)}
                    >
                      <span className="mr-2">{curr.symbol}</span>
                      {curr.name}
                    </DropdownMenuItem>
                  ))}
                </DropdownMenuContent>
              </DropdownMenu>

              {user ? (
                <UserProfile />
              ) : (
                <div className="flex items-center gap-2">
                    <Link to="/login">
                        <Button variant="ghost" className="text-slate-300 hover:text-white hover:bg-slate-800">
                            {t.nav.login}
                        </Button>
                    </Link>
                    <Link to="/signup">
                        <Button className="bg-white text-slate-950 hover:bg-slate-200 font-semibold">
                            {t.nav.signup}
                        </Button>
                    </Link>
                </div>
              )}
            </div>

            <div className="flex items-center md:hidden gap-2">
               <Button
                variant="ghost"
                size="icon"
                className="text-slate-300 hover:text-white"
                onClick={() => setIsOpen(!isOpen)}
              >
                {isOpen ? <X className="h-6 w-6" /> : <Menu className="h-6 w-6" />}
              </Button>
            </div>
          </div>
        </div>

        <AnimatePresence>
          {isOpen && (
            <motion.div
              initial={{ opacity: 0, height: 0 }}
              animate={{ opacity: 1, height: 'auto' }}
              exit={{ opacity: 0, height: 0 }}
              transition={{ duration: 0.2 }}
              className="md:hidden bg-slate-900 border-b border-slate-800"
            >
              <div className="px-4 py-6 space-y-3">
                {navItems.map((item) => (
                    <button
                        key={item.label}
                        onClick={() => handleNavClick(item)}
                        className={`block w-full text-left px-4 py-3 rounded-lg text-base font-medium ${
                        isActive(item.path)
                            ? 'bg-violet-900/30 text-violet-400'
                            : 'text-slate-300 hover:bg-slate-800 hover:text-white'
                        }`}
                    >
                        {item.label}
                    </button>
                ))}
                
                <div className="border-t border-slate-800 pt-4 mt-4 space-y-3">
                  {!user ? (
                    <>
                        <Link to="/login" onClick={() => setIsOpen(false)}>
                            <Button variant="outline" className="w-full border-slate-700 text-slate-300 mb-3">
                                {t.nav.login}
                            </Button>
                        </Link>
                        <Link to="/signup" onClick={() => setIsOpen(false)}>
                            <Button className="w-full bg-violet-600 text-white">
                                {t.nav.signup}
                            </Button>
                        </Link>
                    </>
                  ) : (
                     <div className="px-4">
                        <div className="flex items-center gap-3 mb-4">
                            <div className="h-10 w-10 rounded-full bg-violet-600 flex items-center justify-center font-bold text-white">
                                {user.name?.[0]}
                            </div>
                            <div>
                                <p className="text-white font-medium">{user.name}</p>
                                <p className="text-xs text-slate-400">{user.email}</p>
                            </div>
                        </div>
                        <Link to="/account-settings" onClick={() => setIsOpen(false)}>
                            <Button variant="ghost" className="w-full justify-start text-slate-300">
                                {t.nav.settings}
                            </Button>
                        </Link>
                     </div>
                  )}
                </div>
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </nav>
    </>
  );
};

export default Navigation;
