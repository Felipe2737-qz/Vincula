
import React, { useState, useEffect } from 'react';
import { Helmet } from 'react-helmet';
import { useLocation, useNavigate } from 'react-router-dom';
import { motion } from 'framer-motion';
import { ArrowLeft, ShieldCheck, Lock, QrCode, CreditCard, Wallet, Globe } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { useLanguage } from '@/contexts/LanguageContext';
import { useAuth } from '@/contexts/AuthContext';
import PaymentMethodSelector from '@/components/payment/PaymentMethodSelector';
import PIXPaymentSection from '@/components/payment/PIXPaymentSection';
import PayPalPaymentSection from '@/components/payment/PayPalPaymentSection';
import StripePaymentSection from '@/components/payment/StripePaymentSection';
import WisePaymentSection from '@/components/payment/WisePaymentSection';

const PaymentPage = () => {
  const { state } = useLocation();
  const navigate = useNavigate();
  const { t, currency } = useLanguage();
  const { updateTokens } = useAuth();
  
  const [selectedMethod, setSelectedMethod] = useState('pix');
  
  // Redirect if no plan selected
  useEffect(() => {
    if (!state?.plan) {
        navigate('/chat');
    }
  }, [state, navigate]);

  if (!state?.plan) return null;
  const { plan } = state;

  const handlePaymentSuccess = () => {
    // Add tokens locally for immediate feedback
    updateTokens(plan.bonds);
    
    // Redirect to chat/dashboard
    // Note: The specific delay logic is now inside the components as requested,
    // which call this function after the delay + success toast.
    navigate('/chat');
  };

  const methods = [
    {
      id: 'pix',
      name: 'PIX',
      description: 'Instant approval. Available in Brazil.',
      icon: <QrCode className="w-6 h-6" />,
      gradient: 'from-green-900/20 to-emerald-900/20',
      activeBorderColor: 'rgba(34, 197, 94, 0.5)',
      component: <PIXPaymentSection plan={plan} onPaymentComplete={handlePaymentSuccess} />,
      recommended: currency === 'BRL'
    },
    {
      id: 'stripe',
      name: 'Credit Card',
      description: 'Secure payment via Stripe.',
      icon: <CreditCard className="w-6 h-6" />,
      gradient: 'from-violet-900/20 to-purple-900/20',
      activeBorderColor: 'rgba(139, 92, 246, 0.5)',
      component: <StripePaymentSection plan={plan} onPaymentComplete={handlePaymentSuccess} />,
      recommended: currency === 'USD' || currency === 'EUR'
    },
    {
      id: 'paypal',
      name: 'PayPal',
      description: 'Pay safely with your PayPal account.',
      icon: <Wallet className="w-6 h-6" />,
      gradient: 'from-blue-900/20 to-cyan-900/20',
      activeBorderColor: 'rgba(59, 130, 246, 0.5)',
      component: <PayPalPaymentSection plan={plan} onPaymentComplete={handlePaymentSuccess} />
    },
    {
      id: 'wise',
      name: 'Wise',
      description: 'Low-cost international transfers.',
      icon: <Globe className="w-6 h-6" />,
      gradient: 'from-lime-900/20 to-green-900/20',
      activeBorderColor: 'rgba(132, 204, 22, 0.5)',
      component: <WisePaymentSection plan={plan} onPaymentComplete={handlePaymentSuccess} />
    }
  ];

  // Reorder methods based on currency recommendation
  const sortedMethods = [...methods].sort((a, b) => {
      if (a.recommended && !b.recommended) return -1;
      if (!a.recommended && b.recommended) return 1;
      return 0;
  });

  return (
    <>
      <Helmet>
        <title>Checkout - Víncula</title>
      </Helmet>
      
      <div className="min-h-screen bg-slate-950 text-white py-12 px-4 sm:px-6 lg:px-8">
        <div className="max-w-4xl mx-auto">
           
           {/* Header / Back */}
           <div className="flex items-center gap-4 mb-8">
               <Button variant="ghost" size="icon" onClick={() => navigate(-1)} className="hover:bg-slate-900">
                   <ArrowLeft className="w-6 h-6" />
               </Button>
               <div>
                   <h1 className="text-2xl font-bold">{t.payment.title}</h1>
                   <p className="text-slate-400 text-sm">{t.payment.secureEncrypted}</p>
               </div>
           </div>

           <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
               
               {/* Left Column: Summary */}
               <div className="lg:col-span-1">
                   <div className="bg-slate-900 rounded-2xl p-6 border border-slate-800 sticky top-24">
                       <h2 className="text-lg font-semibold mb-6 flex items-center gap-2">
                           <ShieldCheck className="w-5 h-5 text-violet-500" />
                           {t.payment.summary}
                       </h2>
                       
                       <div className="space-y-4 mb-6">
                           <div className="flex justify-between items-start pb-4 border-b border-slate-800">
                               <div>
                                   <div className="font-medium text-white">{plan.name}</div>
                                   <div className="text-sm text-slate-400">{plan.bonds} Vínculos</div>
                               </div>
                               <div className="font-bold text-violet-400">{plan.price}</div>
                           </div>
                           
                           <div className="flex justify-between items-center text-lg font-bold">
                               <span>{t.payment.total}</span>
                               <span>{plan.price}</span>
                           </div>
                       </div>

                       <div className="flex items-center justify-center gap-2 text-xs text-slate-500 bg-slate-950 p-3 rounded-lg border border-slate-800/50">
                           <Lock className="w-3 h-3" />
                           All transactions are secure
                       </div>
                   </div>
               </div>

               {/* Right Column: Payment Methods */}
               <div className="lg:col-span-2">
                   <PaymentMethodSelector 
                        methods={sortedMethods}
                        selectedId={selectedMethod}
                        onSelect={setSelectedMethod}
                   />
               </div>
           </div>
        </div>
      </div>
    </>
  );
};

export default PaymentPage;
