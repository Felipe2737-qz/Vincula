
import React, { useState } from 'react';
import { useLanguage } from '@/contexts/LanguageContext';
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogDescription } from "@/components/ui/dialog";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { CreditCard, QrCode, Wallet, Lock, CheckCircle2, Loader2 } from 'lucide-react';
import { toast } from '@/components/ui/use-toast';

const PaymentModal = ({ plan, isOpen, onClose, onSuccess }) => {
  const { t, getPrice } = useLanguage();
  const [method, setMethod] = useState('card');
  const [loading, setLoading] = useState(false);
  const [pixCodeGenerated, setPixCodeGenerated] = useState(false);

  const [cardNumber, setCardNumber] = useState('');
  const [expiry, setExpiry] = useState('');
  const [cvc, setCvc] = useState('');
  const [name, setName] = useState('');

  if (!plan) return null;

  const handlePayment = async () => {
    setLoading(true);
    
    try {
        console.log(`Processing ${method} payment for plan ${plan.name} (${plan.price})`);
        
        await new Promise(resolve => setTimeout(resolve, 2000));

        toast({
            title: t.payment.success,
            description: t.payment.successDesc,
            className: "bg-green-600 text-white"
        });
        
        onSuccess();
        onClose();
        
    } catch (error) {
        console.error("Payment failed", error);
        toast({
            title: t.auth.error,
            description: "Payment transaction failed.",
            variant: "destructive"
        });
    } finally {
        setLoading(false);
    }
  };

  const handlePixGeneration = () => {
    setLoading(true);
    setTimeout(() => {
        setPixCodeGenerated(true);
        setLoading(false);
    }, 1500);
  };

  return (
    <Dialog open={isOpen} onOpenChange={onClose}>
      <DialogContent className="sm:max-w-[700px] bg-slate-950 border-slate-800 text-white p-0 overflow-hidden flex flex-col md:flex-row gap-0">
        
        <div className="w-full md:w-1/2 p-6 border-b md:border-b-0 md:border-r border-slate-800 bg-slate-900/50">
            <DialogHeader className="mb-6 text-left">
                <DialogTitle>{t.payment.title}</DialogTitle>
                <DialogDescription>{t.payment.selectMethod}</DialogDescription>
            </DialogHeader>

            <div className="space-y-3">
                <button
                    onClick={() => { setMethod('card'); setPixCodeGenerated(false); }}
                    className={`w-full flex items-center gap-3 p-4 rounded-xl border transition-all ${
                        method === 'card' 
                        ? 'bg-violet-600/10 border-violet-500 text-violet-200' 
                        : 'bg-slate-900 border-slate-800 hover:border-slate-700 text-slate-400'
                    }`}
                >
                    <CreditCard className="w-5 h-5" />
                    <span className="font-medium">{t.payment.methods.creditCard}</span>
                </button>

                <button
                    onClick={() => { setMethod('pix'); setPixCodeGenerated(false); }}
                    className={`w-full flex items-center gap-3 p-4 rounded-xl border transition-all ${
                        method === 'pix' 
                        ? 'bg-green-600/10 border-green-500 text-green-200' 
                        : 'bg-slate-900 border-slate-800 hover:border-slate-700 text-slate-400'
                    }`}
                >
                    <QrCode className="w-5 h-5" />
                    <span className="font-medium">{t.payment.methods.pix}</span>
                </button>

                <button
                    onClick={() => { setMethod('paypal'); setPixCodeGenerated(false); }}
                    className={`w-full flex items-center gap-3 p-4 rounded-xl border transition-all ${
                        method === 'paypal' 
                        ? 'bg-blue-600/10 border-blue-500 text-blue-200' 
                        : 'bg-slate-900 border-slate-800 hover:border-slate-700 text-slate-400'
                    }`}
                >
                    <Wallet className="w-5 h-5" />
                    <span className="font-medium">{t.payment.methods.paypal}</span>
                </button>
            </div>

            <div className="mt-8 pt-6 border-t border-slate-800">
                <div className="flex justify-between items-center text-sm mb-2">
                    <span className="text-slate-400">{t.payment.plan}</span>
                    <span className="font-bold text-white">{plan.name}</span>
                </div>
                <div className="flex justify-between items-center text-xl mt-4">
                    <span className="font-bold text-white">{t.payment.total}</span>
                    <span className="font-bold text-violet-400">{plan.price}</span>
                </div>
            </div>
        </div>

        <div className="w-full md:w-1/2 p-6 flex flex-col">
            
            {method === 'card' && (
                <div className="space-y-4 flex-1">
                    <div className="space-y-2">
                        <Label>{t.payment.card.name}</Label>
                        <Input 
                            placeholder={t.payment.card.placeholderName} 
                            className="bg-slate-900 border-slate-800"
                            value={name}
                            onChange={e => setName(e.target.value)}
                        />
                    </div>
                    <div className="space-y-2">
                        <Label>{t.payment.card.number}</Label>
                        <Input 
                            placeholder="0000 0000 0000 0000" 
                            className="bg-slate-900 border-slate-800" 
                            value={cardNumber}
                            onChange={e => setCardNumber(e.target.value)}
                        />
                    </div>
                    <div className="grid grid-cols-2 gap-4">
                        <div className="space-y-2">
                            <Label>{t.payment.card.expiry}</Label>
                            <Input 
                                placeholder="MM/YY" 
                                className="bg-slate-900 border-slate-800"
                                value={expiry}
                                onChange={e => setExpiry(e.target.value)} 
                            />
                        </div>
                        <div className="space-y-2">
                            <Label>{t.payment.card.cvc}</Label>
                            <Input 
                                placeholder="123" 
                                className="bg-slate-900 border-slate-800"
                                value={cvc}
                                onChange={e => setCvc(e.target.value)} 
                            />
                        </div>
                    </div>

                    <div className="flex-1"></div>

                    <Button 
                        onClick={handlePayment} 
                        disabled={loading || !cardNumber}
                        className="w-full bg-violet-600 hover:bg-violet-700 h-12 mt-4"
                    >
                        {loading ? (
                            <>
                                <Loader2 className="w-4 h-4 mr-2 animate-spin" /> 
                                {t.payment.processing}
                            </>
                        ) : (
                            t.payment.payNow
                        )}
                    </Button>
                </div>
            )}

            {method === 'pix' && (
                <div className="flex flex-col items-center justify-center flex-1 text-center space-y-4">
                    {!pixCodeGenerated ? (
                         <>
                            <QrCode className="w-16 h-16 text-slate-600 mb-2" />
                            <p className="text-slate-400 text-sm">
                                {t.payment.pix.instruction}
                            </p>
                            <Button 
                                onClick={handlePixGeneration} 
                                className="w-full bg-green-600 hover:bg-green-700 h-12 mt-4"
                                disabled={loading}
                            >
                                {loading ? <Loader2 className="w-4 h-4 animate-spin" /> : 'Gerar QR Code PIX'}
                            </Button>
                         </>
                    ) : (
                        <div className="animate-in fade-in zoom-in duration-300 w-full flex flex-col items-center">
                            <div className="w-48 h-48 bg-white p-2 rounded-lg mb-4">
                                <img src={`https://api.qrserver.com/v1/create-qr-code/?size=200x200&data=example-pix-payment-${plan.id}`} alt="PIX QR" className="w-full h-full" />
                            </div>
                            <div className="w-full bg-slate-900 p-3 rounded-lg border border-slate-800 mb-4 flex items-center justify-between">
                                <span className="text-xs text-slate-400 font-mono truncate px-2">00020126580014br.gov.bcb.pix0136123e4567-e89b-12d3-a456-426614174000...</span>
                                <Button size="sm" variant="ghost" className="h-8 w-8 p-0 text-violet-400">
                                    <CheckCircle2 className="w-4 h-4" />
                                </Button>
                            </div>
                            <p className="text-xs text-slate-500 animate-pulse mb-4">{t.payment.pix.waiting}</p>
                            
                            <Button 
                                onClick={handlePayment}
                                variant="outline"
                                className="w-full border-green-900 text-green-400 hover:bg-green-900/20"
                            >
                                {t.payment.successDesc ? 'Simulate Approval' : 'I have paid'}
                            </Button>
                        </div>
                    )}
                </div>
            )}

            {method === 'paypal' && (
                <div className="flex flex-col items-center justify-center flex-1 text-center space-y-6">
                    <div className="w-20 h-20 bg-blue-900/20 rounded-full flex items-center justify-center">
                        <Wallet className="w-10 h-10 text-blue-500" />
                    </div>
                    <p className="text-slate-400 text-sm">
                        You will be redirected to PayPal to complete your purchase securely.
                    </p>
                    <Button 
                        onClick={handlePayment}
                        className="w-full bg-[#0070BA] hover:bg-[#003087] text-white h-12 font-bold"
                    >
                        {loading ? <Loader2 className="w-4 h-4 animate-spin" /> : 'Pay with PayPal'}
                    </Button>
                </div>
            )}

            <div className="mt-auto pt-4 flex items-center justify-center gap-2 text-xs text-slate-500">
                <Lock className="w-3 h-3" />
                {t.payment.secureEncrypted}
            </div>
        </div>
      </DialogContent>
    </Dialog>
  );
};

export default PaymentModal;
