
import React, { useState } from 'react';
import { Helmet } from 'react-helmet';
import { useNavigate } from 'react-router-dom';
import { motion } from 'framer-motion';
import { User, Lock, Globe, Trash2, LogOut, Save, Loader2 } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { useAuth } from '@/contexts/AuthContext';
import { useLanguage } from '@/contexts/LanguageContext';
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from "@/components/ui/dialog";

const AccountSettingsPage = () => {
  const { user, updateProfile, logout, authService } = useAuth();
  const { t, switchLanguage, switchCurrency, language, currency } = useLanguage();
  const navigate = useNavigate();
  
  const [activeTab, setActiveTab] = useState('profile');
  const [isLoading, setIsLoading] = useState(false);
  
  // Forms
  const [profileForm, setProfileForm] = useState({ name: user?.name || '', email: user?.email || '' });
  const [passwordForm, setPasswordForm] = useState({ current: '', new: '', confirm: '' });

  const handleUpdateProfile = async (e) => {
    e.preventDefault();
    setIsLoading(true);
    try {
      await updateProfile(profileForm);
    } catch (error) {
      console.error(error);
    } finally {
      setIsLoading(false);
    }
  };

  const handleChangePassword = async (e) => {
    e.preventDefault();
    if (passwordForm.new !== passwordForm.confirm) return;
    
    setIsLoading(true);
    try {
      await authService.changePassword(user.id, passwordForm.current, passwordForm.new);
      setPasswordForm({ current: '', new: '', confirm: '' });
      // Success toast shown by service/context if implemented, or add here
    } catch (error) {
      console.error(error);
    } finally {
      setIsLoading(false);
    }
  };

  const handleDeleteAccount = async () => {
    // In real app: API call
    logout();
    navigate('/');
  };

  return (
    <>
      <Helmet>
        <title>{t.settings.title} - Víncula</title>
      </Helmet>
      
      <div className="min-h-screen bg-slate-950 py-12 px-4 sm:px-6">
        <div className="max-w-4xl mx-auto">
          <h1 className="text-3xl font-bold text-white mb-8">{t.settings.title}</h1>
          
          <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
            {/* Sidebar Nav */}
            <nav className="space-y-2">
              {[
                { id: 'profile', label: t.settings.profile, icon: User },
                { id: 'security', label: t.settings.security, icon: Lock },
                { id: 'preferences', label: t.settings.preferences, icon: Globe },
              ].map((item) => (
                <button
                  key={item.id}
                  onClick={() => setActiveTab(item.id)}
                  className={`w-full flex items-center space-x-3 px-4 py-3 rounded-xl transition-all ${
                    activeTab === item.id 
                      ? 'bg-violet-600/20 text-violet-400 border border-violet-500/20' 
                      : 'text-slate-400 hover:bg-slate-900 hover:text-slate-200'
                  }`}
                >
                  <item.icon className="w-5 h-5" />
                  <span className="font-medium">{item.label}</span>
                </button>
              ))}
              
              <button
                onClick={() => { logout(); navigate('/'); }}
                className="w-full flex items-center space-x-3 px-4 py-3 rounded-xl text-red-400 hover:bg-red-950/20 transition-all mt-8"
              >
                <LogOut className="w-5 h-5" />
                <span className="font-medium">{t.nav.logout}</span>
              </button>
            </nav>

            {/* Content Area */}
            <div className="md:col-span-3">
              <motion.div
                key={activeTab}
                initial={{ opacity: 0, x: 20 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ duration: 0.3 }}
                className="bg-slate-900/50 border border-slate-800 rounded-2xl p-6 sm:p-8"
              >
                {activeTab === 'profile' && (
                  <form onSubmit={handleUpdateProfile} className="space-y-6">
                    <div className="flex items-center gap-6 mb-8">
                       <div className="h-24 w-24 rounded-full bg-violet-900/50 flex items-center justify-center text-3xl font-bold text-violet-300 border-2 border-slate-800">
                          {user?.name?.[0] || 'U'}
                       </div>
                       <div>
                          <h3 className="text-lg font-medium text-white">{user?.name}</h3>
                          <p className="text-slate-400">{user?.email}</p>
                       </div>
                    </div>

                    <div className="grid gap-6 max-w-xl">
                      <div className="space-y-2">
                        <Label htmlFor="fullName" className="text-slate-300">{t.auth.name}</Label>
                        <Input 
                          id="fullName"
                          value={profileForm.name}
                          onChange={(e) => setProfileForm({...profileForm, name: e.target.value})}
                          className="bg-slate-950 border-slate-800 text-white" 
                        />
                      </div>
                      <div className="space-y-2">
                         <Label htmlFor="email" className="text-slate-300">{t.auth.email}</Label>
                         <Input 
                            id="email"
                            value={profileForm.email}
                            disabled
                            className="bg-slate-950 border-slate-800 text-slate-500 cursor-not-allowed" 
                         />
                      </div>
                    </div>

                    <Button type="submit" disabled={isLoading} className="bg-violet-600 hover:bg-violet-700">
                       {isLoading ? <Loader2 className="w-4 h-4 animate-spin" /> : <Save className="w-4 h-4 mr-2" />}
                       {t.settings.save}
                    </Button>
                  </form>
                )}

                {activeTab === 'security' && (
                  <div className="space-y-8 max-w-xl">
                    <form onSubmit={handleChangePassword} className="space-y-6">
                        <h3 className="text-lg font-medium text-white mb-4">{t.settings.changePassword}</h3>
                        
                        <div className="space-y-2">
                            <Label className="text-slate-300">{t.settings.currentPassword}</Label>
                            <Input 
                                type="password"
                                value={passwordForm.current}
                                onChange={(e) => setPasswordForm({...passwordForm, current: e.target.value})}
                                className="bg-slate-950 border-slate-800 text-white" 
                            />
                        </div>
                        <div className="space-y-2">
                            <Label className="text-slate-300">{t.settings.newPassword}</Label>
                            <Input 
                                type="password"
                                value={passwordForm.new}
                                onChange={(e) => setPasswordForm({...passwordForm, new: e.target.value})}
                                className="bg-slate-950 border-slate-800 text-white" 
                            />
                        </div>
                        <div className="space-y-2">
                            <Label className="text-slate-300">{t.auth.confirmPassword}</Label>
                            <Input 
                                type="password"
                                value={passwordForm.confirm}
                                onChange={(e) => setPasswordForm({...passwordForm, confirm: e.target.value})}
                                className="bg-slate-950 border-slate-800 text-white" 
                            />
                        </div>

                        <Button type="submit" disabled={isLoading} variant="secondary" className="bg-slate-800 text-white hover:bg-slate-700">
                           {t.settings.save}
                        </Button>
                    </form>

                    <div className="pt-8 border-t border-slate-800">
                        <h3 className="text-lg font-medium text-red-400 mb-2">{t.settings.dangerZone}</h3>
                        <p className="text-sm text-slate-400 mb-4">{t.settings.deleteConfirm}</p>
                        
                        <Dialog>
                            <DialogTrigger asChild>
                                <Button variant="destructive" className="bg-red-900/50 text-red-400 hover:bg-red-900/80 border border-red-900">
                                    <Trash2 className="w-4 h-4 mr-2" />
                                    {t.settings.deleteAccount}
                                </Button>
                            </DialogTrigger>
                            <DialogContent className="bg-slate-900 border-slate-800 text-white">
                                <DialogHeader>
                                    <DialogTitle>{t.settings.deleteAccount}</DialogTitle>
                                    <DialogDescription className="text-slate-400">
                                        {t.settings.deleteConfirm}
                                    </DialogDescription>
                                </DialogHeader>
                                <DialogFooter>
                                    <Button variant="outline" className="border-slate-700 text-white hover:bg-slate-800">{t.settings.cancel}</Button>
                                    <Button variant="destructive" onClick={handleDeleteAccount}>{t.settings.deleteAccount}</Button>
                                </DialogFooter>
                            </DialogContent>
                        </Dialog>
                    </div>
                  </div>
                )}

                {activeTab === 'preferences' && (
                  <div className="space-y-8 max-w-xl">
                    <div className="space-y-4">
                        <h3 className="text-lg font-medium text-white">{t.settings.preferences}</h3>
                        
                        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                            <div className="space-y-2">
                                <Label className="text-slate-300">{t.nav.language}</Label>
                                <div className="grid grid-cols-2 gap-2">
                                    {['en', 'pt', 'es', 'fr'].map((lang) => (
                                        <button
                                            key={lang}
                                            onClick={() => switchLanguage(lang)}
                                            className={`px-3 py-2 rounded-lg border text-sm font-medium transition-all ${
                                                language === lang 
                                                    ? 'bg-violet-600 border-violet-600 text-white' 
                                                    : 'bg-slate-950 border-slate-800 text-slate-400 hover:border-slate-600'
                                            }`}
                                        >
                                            {lang.toUpperCase()}
                                        </button>
                                    ))}
                                </div>
                            </div>

                            <div className="space-y-2">
                                <Label className="text-slate-300">{t.nav.currency}</Label>
                                <div className="grid grid-cols-2 gap-2">
                                    {['USD', 'BRL', 'EUR', 'GBP'].map((curr) => (
                                        <button
                                            key={curr}
                                            onClick={() => switchCurrency(curr)}
                                            className={`px-3 py-2 rounded-lg border text-sm font-medium transition-all ${
                                                currency === curr 
                                                    ? 'bg-violet-600 border-violet-600 text-white' 
                                                    : 'bg-slate-950 border-slate-800 text-slate-400 hover:border-slate-600'
                                            }`}
                                        >
                                            {curr}
                                        </button>
                                    ))}
                                </div>
                            </div>
                        </div>
                    </div>
                  </div>
                )}
              </motion.div>
            </div>
          </div>
        </div>
      </div>
    </>
  );
};

export default AccountSettingsPage;
