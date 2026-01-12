
import React from 'react';
import { Helmet } from 'react-helmet';
import { BrowserRouter as Router, Routes, Route, Navigate } from 'react-router-dom';
import Navigation from '@/components/Navigation';
import HomePage from '@/pages/HomePage';
import HowItWorksPage from '@/pages/HowItWorksPage';
import AIAssistantPage from '@/pages/AIAssistantPage';
import PaymentPage from '@/pages/PaymentPage';
import LoginPage from '@/pages/LoginPage';
import SignupPage from '@/pages/SignupPage';
import PasswordRecoveryPage from '@/pages/PasswordRecoveryPage';
import AccountSettingsPage from '@/pages/AccountSettingsPage';
import ProtectedRoute from '@/components/ProtectedRoute';
import { Toaster } from '@/components/ui/toaster';
import { LanguageProvider } from '@/contexts/LanguageContext';
import { AuthProvider } from '@/contexts/AuthContext';
import CookieConsent from '@/components/CookieConsent';

function App() {
  return (
    <LanguageProvider>
      <AuthProvider>
        <Router>
          <div className="min-h-screen bg-slate-950 text-slate-100 font-sans selection:bg-violet-500/30 flex flex-col">
            <Navigation />
            <main className="flex-1">
              <Routes>
                <Route path="/" element={<HomePage />} />
                <Route path="/how-it-works" element={<HowItWorksPage />} />
                
                {/* Auth Routes */}
                <Route path="/login" element={<LoginPage />} />
                <Route path="/signup" element={<SignupPage />} />
                <Route path="/forgot-password" element={<PasswordRecoveryPage />} />
                
                {/* Protected Routes */}
                <Route 
                  path="/chat" 
                  element={
                    <ProtectedRoute>
                      <AIAssistantPage />
                    </ProtectedRoute>
                  } 
                />
                <Route 
                  path="/payment" 
                  element={
                    <ProtectedRoute>
                      <PaymentPage />
                    </ProtectedRoute>
                  } 
                />
                <Route 
                  path="/account-settings" 
                  element={
                    <ProtectedRoute>
                      <AccountSettingsPage />
                    </ProtectedRoute>
                  } 
                />

                <Route path="*" element={<Navigate to="/" replace />} />
              </Routes>
            </main>
            
            <CookieConsent />
            <Toaster />
            
            {/* Simple Footer */}
            <footer className="py-8 text-center text-slate-600 text-sm border-t border-slate-900 mt-auto">
                <div className="flex justify-center gap-6 mb-4">
                    <span className="hover:text-slate-400 cursor-pointer">Privacy</span>
                    <span className="hover:text-slate-400 cursor-pointer">Terms</span>
                    <span className="hover:text-slate-400 cursor-pointer">Contact</span>
                </div>
                <p>&copy; {new Date().getFullYear()} Víncula AI. All rights reserved.</p>
            </footer>
          </div>
        </Router>
      </AuthProvider>
    </LanguageProvider>
  );
}

export default App;
