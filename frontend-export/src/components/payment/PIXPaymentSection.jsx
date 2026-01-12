
import React, { useState } from 'react';
import { QRCodeSVG } from 'qrcode.react';
import { Copy, CheckCircle2, AlertCircle, Loader2 } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { toast } from '@/components/ui/use-toast';
import { confirmPayment } from '@/services/paymentConfirmationService';

const PIXPaymentSection = ({ plan, onPaymentComplete }) => {
  const [copied, setCopied] = useState(false);
  const [isLoading, setIsLoading] = useState(false);
  const pixKey = "85982309370"; 

  const handleCopy = () => {
    navigator.clipboard.writeText(pixKey);
    setCopied(true);
    toast({
      title: "Chave PIX copiada!",
      description: "Cole no aplicativo do seu banco para pagar.",
      className: "bg-green-600 text-white"
    });
    setTimeout(() => setCopied(false), 2000);
  };

  const handlePaid = async () => {
    setIsLoading(true);
    
    try {
      // Call the payment confirmation service
      await confirmPayment(plan?.id, 'pix', { pixKey, transactionId: `pix_${Date.now()}` });
      
      toast({
        title: "Pagamento confirmado",
        description: "Seus créditos foram adicionados com sucesso!",
        className: "bg-green-600 text-white"
      });
      
      // Redirect handled by parent via callback
      if (onPaymentComplete) {
        setTimeout(() => {
          onPaymentComplete();
        }, 2000);
      }
    } catch (error) {
      toast({
        title: "Erro na confirmação",
        description: error.message || "Não foi possível confirmar o pagamento. Tente novamente.",
        variant: "destructive"
      });
      setIsLoading(false); // Only re-enable on error
    }
  };

  return (
    <div className="flex flex-col md:flex-row gap-8 items-center justify-center p-6 bg-slate-900/50 rounded-xl border border-slate-800">
      <div className="bg-white p-4 rounded-xl shadow-lg">
        <QRCodeSVG value={pixKey} size={200} level="H" />
      </div>

      <div className="flex-1 space-y-6 max-w-md w-full">
        <div className="space-y-2">
            <h3 className="text-lg font-semibold text-white flex items-center gap-2">
                <div className="w-2 h-2 rounded-full bg-green-500 animate-pulse" />
                Pagamento via PIX
            </h3>
            <p className="text-slate-400 text-sm">
                Abra o app do seu banco e escaneie o QR Code ou use a chave abaixo.
                O pagamento é aprovado na hora.
            </p>
        </div>

        <div className="bg-slate-950 p-4 rounded-lg border border-slate-800 flex items-center justify-between gap-4 group cursor-pointer hover:border-slate-700 transition-colors" onClick={handleCopy}>
            <code className="text-xs text-slate-400 font-mono break-all line-clamp-2">
                {pixKey}
            </code>
            <Button size="icon" variant="ghost" className="shrink-0 text-slate-400 hover:text-white hover:bg-slate-800">
                {copied ? <CheckCircle2 className="w-4 h-4 text-green-500" /> : <Copy className="w-4 h-4" />}
            </Button>
        </div>

        <div className="flex flex-col gap-3">
            <Button 
                className="w-full bg-green-600 hover:bg-green-700 text-white font-semibold h-12 shadow-lg shadow-green-900/20"
                onClick={handlePaid}
                disabled={isLoading}
            >
                {isLoading ? (
                  <>
                    <Loader2 className="mr-2 h-4 w-4 animate-spin" />
                    Processando...
                  </>
                ) : (
                  "Já fiz o pagamento"
                )}
            </Button>
            <div className="flex items-center justify-center gap-2 text-xs text-slate-500">
                <AlertCircle className="w-3 h-3" />
                <span>Ambiente seguro e criptografado</span>
            </div>
        </div>
      </div>
    </div>
  );
};

export default PIXPaymentSection;
