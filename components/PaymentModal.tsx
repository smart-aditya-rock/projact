import React, { useState } from 'react';
import { X, Lock, Smartphone, CreditCard, Wallet, Loader2, CheckCircle2 } from 'lucide-react';

interface PaymentModalProps {
  isOpen: boolean;
  onClose: () => void;
  planName: string;
  amount: number;
}

const PaymentModal: React.FC<PaymentModalProps> = ({ isOpen, onClose, planName, amount }) => {
  const [processing, setProcessing] = useState(false);
  const [success, setSuccess] = useState(false);
  const [selectedMethod, setSelectedMethod] = useState<'upi' | 'card' | 'netbanking'>('upi');

  if (!isOpen) return null;

  const handlePayment = () => {
    setProcessing(true);
    
    // NOTE: This is where you would integrate the real PhonePe API
    // Example:
    // const response = await fetch('/api/phonepe/initiate', {
    //   method: 'POST',
    //   body: JSON.stringify({ amount, planName })
    // });
    // const data = await response.json();
    // window.location.href = data.paymentUrl;

    // Simulating API delay
    setTimeout(() => {
      setProcessing(false);
      setSuccess(true);
    }, 2000);
  };

  if (success) {
    return (
      <div className="fixed inset-0 z-[60] flex items-center justify-center p-4 bg-slate-900/80 backdrop-blur-sm animate-fade-in">
        <div className="bg-white rounded-3xl p-8 max-w-md w-full text-center relative overflow-hidden">
          <div className="w-20 h-20 bg-green-100 text-green-600 rounded-full flex items-center justify-center mx-auto mb-6 animate-fade-up">
            <CheckCircle2 size={40} strokeWidth={3} />
          </div>
          <h2 className="text-2xl font-bold text-slate-900 mb-2">Payment Successful!</h2>
          <p className="text-slate-600 mb-8">Welcome to {planName}. A confirmation email has been sent to you.</p>
          <button 
            onClick={onClose}
            className="w-full py-3.5 bg-brand-600 text-white font-bold rounded-xl hover:bg-brand-500 transition-colors"
          >
            Go to Dashboard
          </button>
        </div>
      </div>
    );
  }

  return (
    <div className="fixed inset-0 z-[60] flex items-center justify-center p-4 bg-slate-900/80 backdrop-blur-sm animate-fade-in">
      <div className="bg-white rounded-3xl max-w-md w-full overflow-hidden shadow-2xl animate-slide-up">
        
        {/* Header */}
        <div className="bg-brand-600 p-6 text-white relative">
          <button onClick={onClose} className="absolute top-4 right-4 text-white/70 hover:text-white transition-colors">
            <X size={24} />
          </button>
          <h2 className="text-xl font-bold mb-1">Secure Payment</h2>
          <p className="text-brand-100 text-sm flex items-center gap-1">
            <Lock size={12} /> Encrypted by PhonePe
          </p>
          <div className="mt-6 flex justify-between items-end">
            <div>
              <p className="text-brand-100 text-xs uppercase tracking-wider font-semibold">Total Amount</p>
              <p className="text-3xl font-bold">₹{amount}</p>
            </div>
            <div className="bg-white/20 backdrop-blur-sm px-3 py-1 rounded-lg text-xs font-medium">
              INR
            </div>
          </div>
        </div>

        {/* Body */}
        <div className="p-6">
          <p className="text-slate-500 text-sm mb-4 font-medium">Select Payment Method</p>
          
          <div className="space-y-3 mb-8">
            <button 
              onClick={() => setSelectedMethod('upi')}
              className={`w-full flex items-center gap-4 p-4 rounded-xl border transition-all ${selectedMethod === 'upi' ? 'border-brand-500 bg-brand-50 text-brand-700' : 'border-slate-200 hover:border-brand-200'}`}
            >
              <div className={`p-2 rounded-full ${selectedMethod === 'upi' ? 'bg-brand-200 text-brand-700' : 'bg-slate-100 text-slate-500'}`}>
                <Smartphone size={20} />
              </div>
              <div className="text-left flex-1">
                <p className="font-bold text-sm">PhonePe / UPI</p>
                <p className="text-xs opacity-70">Pay via App</p>
              </div>
              <div className={`w-4 h-4 rounded-full border-2 flex items-center justify-center ${selectedMethod === 'upi' ? 'border-brand-500' : 'border-slate-300'}`}>
                {selectedMethod === 'upi' && <div className="w-2 h-2 rounded-full bg-brand-500" />}
              </div>
            </button>

            <button 
              onClick={() => setSelectedMethod('card')}
              className={`w-full flex items-center gap-4 p-4 rounded-xl border transition-all ${selectedMethod === 'card' ? 'border-brand-500 bg-brand-50 text-brand-700' : 'border-slate-200 hover:border-brand-200'}`}
            >
              <div className={`p-2 rounded-full ${selectedMethod === 'card' ? 'bg-brand-200 text-brand-700' : 'bg-slate-100 text-slate-500'}`}>
                <CreditCard size={20} />
              </div>
              <div className="text-left flex-1">
                <p className="font-bold text-sm">Credit / Debit Card</p>
                <p className="text-xs opacity-70">Visa, Mastercard, Rupay</p>
              </div>
               <div className={`w-4 h-4 rounded-full border-2 flex items-center justify-center ${selectedMethod === 'card' ? 'border-brand-500' : 'border-slate-300'}`}>
                {selectedMethod === 'card' && <div className="w-2 h-2 rounded-full bg-brand-500" />}
              </div>
            </button>
            
             <button 
              onClick={() => setSelectedMethod('netbanking')}
              className={`w-full flex items-center gap-4 p-4 rounded-xl border transition-all ${selectedMethod === 'netbanking' ? 'border-brand-500 bg-brand-50 text-brand-700' : 'border-slate-200 hover:border-brand-200'}`}
            >
              <div className={`p-2 rounded-full ${selectedMethod === 'netbanking' ? 'bg-brand-200 text-brand-700' : 'bg-slate-100 text-slate-500'}`}>
                <Wallet size={20} />
              </div>
              <div className="text-left flex-1">
                <p className="font-bold text-sm">Net Banking</p>
                <p className="text-xs opacity-70">All Indian Banks</p>
              </div>
               <div className={`w-4 h-4 rounded-full border-2 flex items-center justify-center ${selectedMethod === 'netbanking' ? 'border-brand-500' : 'border-slate-300'}`}>
                {selectedMethod === 'netbanking' && <div className="w-2 h-2 rounded-full bg-brand-500" />}
              </div>
            </button>
          </div>

          <button 
            onClick={handlePayment}
            disabled={processing}
            className="w-full py-4 bg-brand-600 text-white font-bold rounded-xl hover:bg-brand-500 transition-colors shadow-lg shadow-brand-500/20 disabled:opacity-70 flex items-center justify-center gap-2"
          >
            {processing ? (
              <>Processing <Loader2 className="animate-spin" size={20} /></>
            ) : (
              `Pay ₹${amount}`
            )}
          </button>
          
          <p className="text-center text-xs text-slate-400 mt-4">
             Secured by PhonePe. By paying, you agree to our Terms.
          </p>
        </div>
      </div>
    </div>
  );
};

export default PaymentModal;