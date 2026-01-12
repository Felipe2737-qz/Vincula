
import React from 'react';
import { useNavigate } from 'react-router-dom';
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuLabel,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { Button } from "@/components/ui/button";
import { User, Settings, LogOut, CreditCard } from "lucide-react";
import { useAuth } from '@/contexts/AuthContext';
import { useLanguage } from '@/contexts/LanguageContext';

const UserProfile = () => {
  const { user, logout } = useAuth();
  const { t } = useLanguage();
  const navigate = useNavigate();

  if (!user) return null;

  const initials = user.name
    ? user.name.split(' ').map(n => n[0]).join('').substring(0, 2).toUpperCase()
    : 'U';

  return (
    <DropdownMenu>
      <DropdownMenuTrigger asChild>
        <Button variant="ghost" className="relative h-10 w-10 rounded-full ring-2 ring-slate-800 hover:ring-violet-500 transition-all p-0">
          <Avatar className="h-10 w-10">
            <AvatarImage src={user.avatar} alt={user.name} />
            <AvatarFallback className="bg-violet-900 text-violet-200 font-bold">
                {initials}
            </AvatarFallback>
          </Avatar>
        </Button>
      </DropdownMenuTrigger>
      <DropdownMenuContent className="w-56 bg-slate-950 border-slate-800 text-slate-200" align="end" forceMount>
        <DropdownMenuLabel className="font-normal">
          <div className="flex flex-col space-y-1">
            <p className="text-sm font-medium leading-none text-white">{user.name}</p>
            <p className="text-xs leading-none text-slate-400">
              {user.email}
            </p>
          </div>
        </DropdownMenuLabel>
        <DropdownMenuSeparator className="bg-slate-800" />
        
        <DropdownMenuItem onClick={() => navigate('/account-settings')} className="cursor-pointer focus:bg-slate-800 focus:text-white">
          <User className="mr-2 h-4 w-4" />
          <span>{t.nav.profile}</span>
        </DropdownMenuItem>
        
        <DropdownMenuItem onClick={() => navigate('/payment')} className="cursor-pointer focus:bg-slate-800 focus:text-white">
          <CreditCard className="mr-2 h-4 w-4" />
          <span>{t.nav.plans}</span>
        </DropdownMenuItem>
        
        <DropdownMenuItem onClick={() => navigate('/account-settings')} className="cursor-pointer focus:bg-slate-800 focus:text-white">
          <Settings className="mr-2 h-4 w-4" />
          <span>{t.nav.settings}</span>
        </DropdownMenuItem>
        
        <DropdownMenuSeparator className="bg-slate-800" />
        
        <DropdownMenuItem onClick={() => { logout(); navigate('/'); }} className="text-red-400 focus:bg-red-950/20 focus:text-red-400 cursor-pointer">
          <LogOut className="mr-2 h-4 w-4" />
          <span>{t.nav.logout}</span>
        </DropdownMenuItem>
      </DropdownMenuContent>
    </DropdownMenu>
  );
};

export default UserProfile;
