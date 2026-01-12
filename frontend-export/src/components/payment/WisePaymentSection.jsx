
import React, { useState } from 'react';
import { Globe, Settings, ArrowRight, Loader2 } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { confirmPayment } from '@/services/paymentConfirmationService';
import { toast } from '@/components/ui/use-toast';

const WisePaymentSection = ({ plan, onPaymentComplete }) => {
  const [isLoading, setIsLoading] = useState(false);

  const handlePayment = async () => {
    setIsLoading(true);
    try {
      await confirmPayment(plan?.id, 'wise', { transactionId: `wise_${Date.now()}` });
      
      toast({
        title: "Transfer Initiated",
        description: "Your Wise transfer has been initiated successfully.",
        className: "bg-[#9FE870] text-[#163300]"
      });

      if (onPaymentComplete) {
        setTimeout(() => {
          onPaymentComplete();
        }, 2000);
      }
    } catch (error) {
      toast({
        title: "Transfer Failed",
        description: error.message,
        variant: "destructive"
      });
      setIsLoading(false);
    }
  };

  return (
    <div className="flex flex-col items-center justify-center p-8 bg-slate-900/50 rounded-xl border border-slate-800 text-center space-y-6">
      <div className="w-16 h-16 bg-[#9FE870]/20 rounded-full flex items-center justify-center mb-2">
        <Globe className="w-8 h-8 text-[#9FE870]" />
      </div>

      <div className="space-y-2 max-w-sm">
        <h3 className="text-xl font-bold text-white">Wise Transfer</h3>
        <p className="text-slate-400 text-sm">
          International bank transfers with low fees. Pay in your local currency.
        </p>
      </div>

      <div className="w-full max-w-xs space-y-3">
        <Button 
            className="w-full bg-slate-800 hover:bg-slate-700 text-white border border-slate-700"
            variant="outline"
        >
            <Settings className="w-4 h-4 mr-2" />
            Connect Wise
        </Button>
        
        <Button 
            className="w-full bg-[#9FE870] hover:bg-[#8CD660] text-[#163300] font-bold"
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
                Proceed to Wise <ArrowRight className="w-4 h-4 ml-2" />
              </>
            )}
        </Button>
      </div>

      <p className="text-xs text-slate-500 mt-4">
        Supports USD, EUR, GBP, and 40+ other currencies.
      </p>
    </div>
  );
};

export default WisePaymentSection;
