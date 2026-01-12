
import React, { useState } from 'react';
import { useAuth } from '@/contexts/AuthContext';
import { useLanguage } from '@/contexts/LanguageContext';
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogDescription } from "@/components/ui/dialog";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Button } from "@/components/ui/button";
import { toast } from '@/components/ui/use-toast';
import { Lock, Mail, User } from 'lucide-react';

const AuthModal = ({ isOpen, onClose }) => {
  const { login, signup } = useAuth();
  const { t } = useLanguage();
  const [activeTab, setActiveTab] = useState('login');
  
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [loading, setLoading] = useState(false);

  const handleLogin = (e) => {
    e.preventDefault();
    setLoading(true);
    
    setTimeout(() => {
      const success = login(email, password);
      if (success) {
        toast({
            title: t.auth.success,
            className: "bg-green-600 text-white"
        });
        onClose();
      } else {
        toast({
            title: t.auth.error,
            variant: "destructive"
        });
      }
      setLoading(false);
    }, 800);
  };

  const handleSignup = (e) => {
    e.preventDefault();
    setLoading(true);

    setTimeout(() => {
      const success = signup(name, email, password);
      if (success) {
        toast({
            title: t.auth.success,
            className: "bg-green-600 text-white"
        });
        onClose();
      } else {
        toast({
            title: t.auth.error,
            variant: "destructive"
        });
      }
      setLoading(false);
    }, 800);
  };

  return (
    <Dialog open={isOpen} onOpenChange={onClose}>
      <DialogContent className="sm:max-w-[400px] bg-slate-950 border-slate-800 text-white p-0 overflow-hidden gap-0">
        <div className="p-6 pb-0">
             <DialogHeader className="mb-4">
            <DialogTitle className="text-2xl text-center font-bold">
                {activeTab === 'login' ? t.auth.login : t.auth.signup}
            </DialogTitle>
            <DialogDescription className="text-center text-slate-400">
                {activeTab === 'login' ? t.auth.loginSubtitle : t.auth.signupSubtitle}
            </DialogDescription>
            </DialogHeader>

            <Tabs defaultValue="login" value={activeTab} onValueChange={setActiveTab} className="w-full">
            <TabsList className="grid w-full grid-cols-2 bg-slate-900 mb-6">
                <TabsTrigger value="login" className="data-[state=active]:bg-violet-600 data-[state=active]:text-white">
                {t.auth.login}
                </TabsTrigger>
                <TabsTrigger value="signup" className="data-[state=active]:bg-violet-600 data-[state=active]:text-white">
                {t.auth.signup}
                </TabsTrigger>
            </TabsList>

            <TabsContent value="login">
                <form onSubmit={handleLogin} className="space-y-4">
                <div className="space-y-2">
                    <Label htmlFor="email">{t.auth.email}</Label>
                    <div className="relative">
                    <Mail className="absolute left-3 top-2.5 h-4 w-4 text-slate-500" />
                    <Input 
                        id="email" 
                        type="email" 
                        placeholder="hello@example.com" 
                        className="pl-9 bg-slate-900 border-slate-800 text-white focus:border-violet-500"
                        value={email}
                        onChange={(e) => setEmail(e.target.value)}
                        required
                    />
                    </div>
                </div>
                <div className="space-y-2">
                    <Label htmlFor="password">{t.auth.password}</Label>
                    <div className="relative">
                    <Lock className="absolute left-3 top-2.5 h-4 w-4 text-slate-500" />
                    <Input 
                        id="password" 
                        type="password" 
                        className="pl-9 bg-slate-900 border-slate-800 text-white focus:border-violet-500"
                        value={password}
                        onChange={(e) => setPassword(e.target.value)}
                        required
                    />
                    </div>
                </div>
                <Button type="submit" className="w-full bg-violet-600 hover:bg-violet-700 h-11" disabled={loading}>
                    {loading ? '...' : t.auth.login}
                </Button>
                </form>
            </TabsContent>

            <TabsContent value="signup">
                <form onSubmit={handleSignup} className="space-y-4">
                <div className="space-y-2">
                    <Label htmlFor="name">{t.auth.name}</Label>
                    <div className="relative">
                    <User className="absolute left-3 top-2.5 h-4 w-4 text-slate-500" />
                    <Input 
                        id="name" 
                        placeholder="Jane Doe" 
                        className="pl-9 bg-slate-900 border-slate-800 text-white focus:border-violet-500"
                        value={name}
                        onChange={(e) => setName(e.target.value)}
                        required
                    />
                    </div>
                </div>
                <div className="space-y-2">
                    <Label htmlFor="signup-email">{t.auth.email}</Label>
                    <div className="relative">
                    <Mail className="absolute left-3 top-2.5 h-4 w-4 text-slate-500" />
                    <Input 
                        id="signup-email" 
                        type="email" 
                        className="pl-9 bg-slate-900 border-slate-800 text-white focus:border-violet-500"
                        value={email}
                        onChange={(e) => setEmail(e.target.value)}
                        required
                    />
                    </div>
                </div>
                <div className="space-y-2">
                    <Label htmlFor="signup-password">{t.auth.password}</Label>
                    <div className="relative">
                    <Lock className="absolute left-3 top-2.5 h-4 w-4 text-slate-500" />
                    <Input 
                        id="signup-password" 
                        type="password" 
                        className="pl-9 bg-slate-900 border-slate-800 text-white focus:border-violet-500"
                        value={password}
                        onChange={(e) => setPassword(e.target.value)}
                        required
                    />
                    </div>
                </div>
                <Button type="submit" className="w-full bg-violet-600 hover:bg-violet-700 h-11" disabled={loading}>
                    {loading ? '...' : t.auth.signup}
                </Button>
                </form>
            </TabsContent>
            </Tabs>
        </div>
        <div className="bg-slate-900 p-4 mt-6 text-center text-sm text-slate-500">
             {activeTab === 'login' ? (
                 <p>{t.auth.noAccount} <span onClick={() => setActiveTab('signup')} className="text-violet-400 cursor-pointer hover:underline">{t.auth.signup}</span></p>
             ) : (
                 <p>{t.auth.hasAccount} <span onClick={() => setActiveTab('login')} className="text-violet-400 cursor-pointer hover:underline">{t.auth.login}</span></p>
             )}
        </div>
      </DialogContent>
    </Dialog>
  );
};

export default AuthModal;
