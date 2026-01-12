
import React, { useState } from 'react';
import { Wallet, ExternalLink, Settings, Loader2 } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { confirmPayment } from '@/services/paymentConfirmationService';
import { toast } from '@/components/ui/use-toast';

const PayPalPaymentSection = ({ plan, onPaymentComplete }) => {
  const [isLoading, setIsLoading] = useState(false);

  const handlePayment = async () => {
    setIsLoading(true);
    try {
      // Simulate PayPal flow
      await confirmPayment(plan?.id, 'paypal', { transactionId: `pp_${Date.now()}` });
      
      toast({
        title: "Payment Successful",
        description: "Your payment has been processed successfully via PayPal.",
        className: "bg-[#003087] text-white"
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
      <div className="w-16 h-16 bg-[#003087]/20 rounded-full flex items-center justify-center mb-2">
        <Wallet className="w-8 h-8 text-[#003087]" />
      </div>

      <div className="space-y-2 max-w-sm">
        <h3 className="text-xl font-bold text-white">PayPal Integration</h3>
        <p className="text-slate-400 text-sm">
          Pay securely with your PayPal account. You will be redirected to PayPal to complete your purchase.
        </p>
      </div>

      <div className="w-full max-w-xs space-y-3">
        <Button 
            className="w-full bg-slate-800 hover:bg-slate-700 text-white border border-slate-700"
            variant="outline"
        >
            <Settings className="w-4 h-4 mr-2" />
            Manage PayPal
        </Button>
        
        <Button 
            className="w-full bg-[#0070BA] hover:bg-[#003087] text-white font-bold"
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
                Proceed to PayPal <ExternalLink className="w-4 h-4 ml-2" />
              </>
            )}
        </Button>
      </div>

      <p className="text-xs text-slate-500 mt-4">
        Sandbox Mode: Payments are simulated.
      </p>
    </div>
  );
};

export default PayPalPaymentSection;
