
import React, { useState } from 'react';
import { CreditCard, Settings, Lock, Loader2 } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { confirmPayment } from '@/services/paymentConfirmationService';
import { toast } from '@/components/ui/use-toast';

const StripePaymentSection = ({ plan, onPaymentComplete }) => {
  const [isLoading, setIsLoading] = useState(false);

  const handlePayment = async () => {
    setIsLoading(true);
    try {
      await confirmPayment(plan?.id, 'stripe', { transactionId: `str_${Date.now()}` });
      
      toast({
        title: "Payment Successful",
        description: "Your credit card payment was processed securely.",
        className: "bg-[#635BFF] text-white"
      });

      if (onPaymentComplete) {
        setTimeout(() => {
          onPaymentComplete();
        }, 2000);
      }
    } catch (error) {
      toast({
        title: "Payment Failed",
        description: error.message,
        variant: "destructive"
      });
      setIsLoading(false);
    }
  };

  return (
    <div className="flex flex-col items-center justify-center p-8 bg-slate-900/50 rounded-xl border border-slate-800 text-center space-y-6">
      <div className="w-16 h-16 bg-[#635BFF]/20 rounded-full flex items-center justify-center mb-2">
        <CreditCard className="w-8 h-8 text-[#635BFF]" />
      </div>

      <div className="space-y-2 max-w-sm">
        <h3 className="text-xl font-bold text-white">Stripe Checkout</h3>
        <p className="text-slate-400 text-sm">
          Secure credit card processing via Stripe. All major credit cards accepted.
        </p>
      </div>

      <div className="w-full max-w-xs space-y-3">
        <Button 
            className="w-full bg-slate-800 hover:bg-slate-700 text-white border border-slate-700"
            variant="outline"
        >
            <Settings className="w-4 h-4 mr-2" />
            Manage Cards
        </Button>
        
        <Button 
            className="w-full bg-[#635BFF] hover:bg-[#5349E0] text-white font-bold"
            onClick={handlePayment}
            disabled={isLoading}
        >
            {isLoading ? (
              <>
                <Loader2 className="mr-2 h-4 w-4 animate-spin" />
                Processing...
              </>
            ) : (
              <>
                <Lock className="w-4 h-4 mr-2" />
                Proceed to Stripe
              </>
            )}
        </Button>
      </div>
      
      <div className="flex gap-2 justify-center mt-4">
        <div className="h-2 w-8 bg-slate-800 rounded-full" />
        <div className="h-2 w-8 bg-slate-800 rounded-full" />
        <div className="h-2 w-8 bg-slate-800 rounded-full" />
      </div>
    </div>
  );
};

export default StripePaymentSection;
