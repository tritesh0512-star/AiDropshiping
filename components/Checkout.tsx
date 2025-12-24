
import React, { useState, useEffect } from 'react';
import { 
  ShieldCheck, 
  ArrowLeft, 
  CreditCard, 
  Lock, 
  CheckCircle2, 
  ChevronRight, 
  Truck, 
  Cpu, 
  Zap, 
  Fingerprint,
  Wallet,
  Bitcoin,
  Smartphone,
  QrCode,
  SmartphoneNfc,
  ExternalLink,
  RefreshCcw,
  AlertCircle
} from 'lucide-react';
import { CartItem, Order } from '../types';

interface CheckoutProps {
  cart: CartItem[];
  onComplete: (order: Order) => void;
  onBack: () => void;
}

const Checkout: React.FC<CheckoutProps> = ({ cart, onComplete, onBack }) => {
  const [step, setStep] = useState(1);
  const [loading, setLoading] = useState(false);
  const [processState, setProcessState] = useState('');
  const [paymentMethod, setPaymentMethod] = useState<'card' | 'upi' | 'digital' | 'crypto'>('upi');
  const [selectedUPI, setSelectedUPI] = useState<'phonepe' | 'bhim' | 'gpay' | 'vpa'>('phonepe');
  const [showQR, setShowQR] = useState(false);
  const [qrDetected, setQrDetected] = useState(false);
  
  const total = cart.reduce((acc, item) => acc + (item.price * item.quantity), 0);

  const states = [
    'ENCRYPTING TRANSACTION PAYLOAD...',
    'INITIATING MULTI-NODE HANDSHAKE...',
    'PINGING PAYMENT GATEWAY (NPCI/ISO-8583)...',
    'AWAITING SECURE INTENT AUTHORIZATION...',
    'VERIFYING TRANSACTION INTEGRITY...',
    'FINALIZING VAULT ENTRY...'
  ];

  const upiIntent = `upi://pay?pa=elitesport@bank&pn=EliteSport&am=${total.toFixed(2)}&cu=USD&tn=Order%20Payment`;
  const qrUrl = `https://api.qrserver.com/v1/create-qr-code/?size=200x200&data=${encodeURIComponent(upiIntent)}&bgcolor=ffffff&color=000000&margin=10`;

  const handlePay = async () => {
    setLoading(true);
    for (const s of states) {
      setProcessState(s);
      // Extra delay for the "Awaiting" phase to feel more real
      const delay = s.includes('AWAITING') ? 2500 : 800;
      await new Promise(resolve => setTimeout(resolve, delay));
    }

    onComplete({
      id: `ORD-${Math.floor(Math.random() * 90000) + 10000}`,
      date: new Date().toLocaleDateString(),
      items: cart,
      total,
      status: 'processing',
      customer: {
        name: 'Elite Athlete',
        email: 'performance@elitesport.com',
        address: '77 Carbon Ridge, Velocity Heights'
      }
    });
    setLoading(false);
  };

  // Simulate QR detection
  useEffect(() => {
    if (showQR && !qrDetected) {
      const timer = setTimeout(() => {
        setQrDetected(true);
      }, 5000);
      return () => clearTimeout(timer);
    }
  }, [showQR, qrDetected]);

  return (
    <div className="max-w-[1200px] mx-auto px-6 py-20 animate-in fade-in duration-700 bg-black">
      <div className="flex justify-between items-center mb-16">
        <button onClick={onBack} className="flex items-center gap-2 text-zinc-500 hover:text-white font-black text-[10px] uppercase tracking-[0.2em] transition-colors">
          <ArrowLeft size={16} /> Return to Locker
        </button>
        <div className="flex items-center gap-4 bg-zinc-900/50 px-6 py-2 rounded-full border border-zinc-800">
           <div className="w-2 h-2 rounded-full bg-[#ff4d00] animate-pulse"></div>
           <span className="text-[9px] font-black text-white uppercase tracking-widest">Gateway: Sovereign-01 Secure Hub</span>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-16">
        <div className="lg:col-span-7 space-y-10">
          <header className="space-y-2">
            <h2 className="text-4xl font-black text-white tracking-tighter font-sport italic uppercase">Checkout Terminal</h2>
            <p className="text-zinc-500 text-sm font-medium">Securing your performance upgrade via Global & Local Rails.</p>
          </header>

          <div className="flex gap-4">
             {[1, 2, 3].map((s) => (
               <div key={s} className="flex-1 h-1.5 rounded-full overflow-hidden bg-zinc-900">
                 <div className={`h-full transition-all duration-1000 ${step >= s ? 'w-full bg-[#ff4d00]' : 'w-0'}`}></div>
               </div>
             ))}
          </div>

          <div className="bg-zinc-950 p-12 rounded-[48px] border border-zinc-900 shadow-lava relative overflow-hidden">
            {step === 1 && (
              <div className="space-y-8 animate-in slide-in-from-right-4 duration-300">
                <div className="flex items-center gap-4 mb-4">
                  <Fingerprint className="text-[#ff4d00]" />
                  <h3 className="text-xl font-black text-white uppercase font-sport">Identity Verification</h3>
                </div>
                <div className="space-y-6">
                  <div className="space-y-2">
                    <label className="text-[9px] font-black text-zinc-600 uppercase tracking-widest ml-2">Email Address</label>
                    <input type="email" defaultValue="athlete@performance.com" className="w-full bg-black border border-zinc-800 rounded-2xl px-8 py-5 text-white focus:outline-none focus:border-[#ff4d00] transition-all font-bold" />
                  </div>
                  <button onClick={() => setStep(2)} className="w-full bg-white text-black py-6 rounded-[24px] font-black text-[11px] uppercase tracking-[0.2em] flex items-center justify-center gap-3 hover:bg-[#ff4d00] transition-all active:scale-95 shadow-deep">
                    Proceed to Logistics <ChevronRight size={18} />
                  </button>
                </div>
              </div>
            )}

            {step === 2 && (
              <div className="space-y-8 animate-in slide-in-from-right-4 duration-300">
                <div className="flex items-center gap-4 mb-4">
                  <Truck className="text-[#ff4d00]" />
                  <h3 className="text-xl font-black text-white uppercase font-sport">Logistics Node</h3>
                </div>
                <div className="space-y-6">
                  <div className="grid grid-cols-2 gap-6">
                    <div className="space-y-2">
                      <label className="text-[9px] font-black text-zinc-600 uppercase tracking-widest ml-2">First Name</label>
                      <input type="text" placeholder="Elite" className="w-full bg-black border border-zinc-800 rounded-2xl px-8 py-5 text-white focus:outline-none focus:border-[#ff4d00] transition-all font-bold" />
                    </div>
                    <div className="space-y-2">
                      <label className="text-[9px] font-black text-zinc-600 uppercase tracking-widest ml-2">Last Name</label>
                      <input type="text" placeholder="Athlete" className="w-full bg-black border border-zinc-800 rounded-2xl px-8 py-5 text-white focus:outline-none focus:border-[#ff4d00] transition-all font-bold" />
                    </div>
                  </div>
                  <div className="space-y-2">
                    <label className="text-[9px] font-black text-zinc-600 uppercase tracking-widest ml-2">Delivery Coordinates</label>
                    <input type="text" placeholder="77 Velocity Ridge, Elite District" className="w-full bg-black border border-zinc-800 rounded-2xl px-8 py-5 text-white focus:outline-none focus:border-[#ff4d00] transition-all font-bold" />
                  </div>
                  <button onClick={() => setStep(3)} className="w-full bg-white text-black py-6 rounded-[24px] font-black text-[11px] uppercase tracking-[0.2em] flex items-center justify-center gap-3 hover:bg-[#ff4d00] transition-all shadow-deep">
                    Confirm Node <ChevronRight size={18} />
                  </button>
                </div>
              </div>
            )}

            {step === 3 && (
              <div className="space-y-8 animate-in slide-in-from-right-4 duration-300">
                <div className="flex justify-between items-center mb-6">
                  <div className="flex items-center gap-4">
                    <ShieldCheck className="text-[#ff4d00]" />
                    <h3 className="text-xl font-black text-white uppercase font-sport">Vault Payment</h3>
                  </div>
                  <Lock size={18} className="text-zinc-700" />
                </div>

                <div className="grid grid-cols-4 gap-3 mb-8">
                   <button onClick={() => setPaymentMethod('upi')} className={`py-4 rounded-2xl border flex flex-col items-center gap-2 transition-all ${paymentMethod === 'upi' ? 'border-[#ff4d00] bg-[#ff4d00]/5 text-white' : 'border-zinc-800 text-zinc-600 hover:border-zinc-700'}`}>
                      <Smartphone size={20} />
                      <span className="text-[8px] font-black uppercase tracking-widest">UPI / BHIM</span>
                   </button>
                   <button onClick={() => setPaymentMethod('card')} className={`py-4 rounded-2xl border flex flex-col items-center gap-2 transition-all ${paymentMethod === 'card' ? 'border-[#ff4d00] bg-[#ff4d00]/5 text-white' : 'border-zinc-800 text-zinc-600 hover:border-zinc-700'}`}>
                      <CreditCard size={20} />
                      <span className="text-[8px] font-black uppercase tracking-widest">Debit Card</span>
                   </button>
                   <button onClick={() => setPaymentMethod('digital')} className={`py-4 rounded-2xl border flex flex-col items-center gap-2 transition-all ${paymentMethod === 'digital' ? 'border-[#ff4d00] bg-[#ff4d00]/5 text-white' : 'border-zinc-800 text-zinc-600 hover:border-zinc-700'}`}>
                      <Wallet size={20} />
                      <span className="text-[8px] font-black uppercase tracking-widest">Wallets</span>
                   </button>
                   <button onClick={() => setPaymentMethod('crypto')} className={`py-4 rounded-2xl border flex flex-col items-center gap-2 transition-all ${paymentMethod === 'crypto' ? 'border-[#ff4d00] bg-[#ff4d00]/5 text-white' : 'border-zinc-800 text-zinc-600 hover:border-zinc-700'}`}>
                      <Bitcoin size={20} />
                      <span className="text-[8px] font-black uppercase tracking-widest">Crypto</span>
                   </button>
                </div>

                <div className="space-y-6">
                  {paymentMethod === 'upi' && (
                    <div className="space-y-6 animate-in fade-in duration-500">
                      <div className="grid grid-cols-3 gap-3">
                         <button onClick={() => { setSelectedUPI('phonepe'); setShowQR(false); }} className={`p-4 rounded-xl border flex flex-col items-center gap-2 transition-all ${selectedUPI === 'phonepe' ? 'border-[#ff4d00] bg-[#ff4d00]/10' : 'border-zinc-900 bg-black'}`}>
                            <div className="w-8 h-8 rounded-full bg-purple-600 flex items-center justify-center text-white font-black text-[8px]">PP</div>
                            <span className="text-[7px] font-black text-zinc-400 uppercase">PhonePe</span>
                         </button>
                         <button onClick={() => { setSelectedUPI('bhim'); setShowQR(false); }} className={`p-4 rounded-xl border flex flex-col items-center gap-2 transition-all ${selectedUPI === 'bhim' ? 'border-[#ff4d00] bg-[#ff4d00]/10' : 'border-zinc-900 bg-black'}`}>
                            <div className="w-8 h-8 rounded-full bg-orange-500 flex items-center justify-center text-white font-black text-[8px]">B</div>
                            <span className="text-[7px] font-black text-zinc-400 uppercase">BHIM</span>
                         </button>
                         <button onClick={() => { setSelectedUPI('gpay'); setShowQR(false); }} className={`p-4 rounded-xl border flex flex-col items-center gap-2 transition-all ${selectedUPI === 'gpay' ? 'border-[#ff4d00] bg-[#ff4d00]/10' : 'border-zinc-900 bg-black'}`}>
                            <div className="w-8 h-8 rounded-full bg-blue-500 flex items-center justify-center text-white font-black text-[8px]">G</div>
                            <span className="text-[7px] font-black text-zinc-400 uppercase">G-Pay</span>
                         </button>
                      </div>
                      
                      <div className="p-8 bg-black border border-zinc-900 rounded-[32px] flex flex-col items-center gap-6">
                         {showQR ? (
                            <div className="space-y-6 flex flex-col items-center animate-in zoom-in-95">
                               <div className="relative p-2 bg-white rounded-2xl overflow-hidden shadow-lava">
                                  <img 
                                    src={qrUrl} 
                                    className={`w-48 h-48 transition-all duration-500 ${qrDetected ? 'opacity-20 blur-sm scale-90' : 'opacity-100'}`} 
                                    alt="UPI QR Code" 
                                  />
                                  {qrDetected && (
                                    <div className="absolute inset-0 flex items-center justify-center text-emerald-500 animate-in zoom-in">
                                       <CheckCircle2 size={64} strokeWidth={3} className="drop-shadow-[0_0_15px_rgba(16,185,129,0.5)]" />
                                    </div>
                                  )}
                                </div>
                                <div className="text-center">
                                   <p className={`text-[10px] font-black uppercase tracking-widest ${qrDetected ? 'text-emerald-500' : 'text-[#ff4d00] animate-pulse'}`}>
                                      {qrDetected ? 'AUTHORIZATION RECEIVED' : 'Waiting for scan...'}
                                   </p>
                                   <p className="text-[8px] text-zinc-600 font-bold mt-2 uppercase">Scan with {selectedUPI.toUpperCase()} or any UPI App</p>
                                </div>
                                {qrDetected && (
                                  <button onClick={handlePay} className="w-full bg-[#ff4d00] text-black py-4 rounded-2xl font-black text-[10px] uppercase tracking-widest shadow-lava animate-bounce">
                                     COMPLETE ORDER
                                  </button>
                                )}
                            </div>
                         ) : (
                            <div className="w-full space-y-4">
                               <div className="space-y-2">
                                  <label className="text-[9px] font-black text-zinc-600 uppercase tracking-widest ml-2">UPI ID / VPA</label>
                                  <div className="relative">
                                     <input type="text" placeholder="athlete@upi" className="w-full bg-zinc-900 border border-zinc-800 rounded-2xl px-14 py-5 text-white focus:outline-none focus:border-[#ff4d00] transition-all font-bold" />
                                     <SmartphoneNfc size={18} className="absolute left-6 top-1/2 -translate-y-1/2 text-zinc-600" />
                                  </div>
                               </div>
                               <button onClick={() => setShowQR(true)} className="w-full flex items-center justify-center gap-3 py-6 bg-white/5 border border-white/10 rounded-2xl text-[10px] font-black text-white hover:bg-white/10 transition-colors uppercase tracking-widest group">
                                  <QrCode size={18} className="group-hover:rotate-12 transition-transform" /> Generate Dynamic QR
                               </button>
                            </div>
                         )}
                      </div>
                    </div>
                  )}

                  {paymentMethod === 'card' && (
                    <div className="space-y-6 animate-in fade-in duration-500">
                      <div className="space-y-2">
                        <label className="text-[9px] font-black text-zinc-600 uppercase tracking-widest ml-2">Card Number</label>
                        <div className="relative">
                          <input type="text" placeholder="4532 1000 2932 9901" className="w-full bg-black border border-zinc-800 rounded-2xl px-14 py-5 text-white focus:outline-none focus:border-[#ff4d00] transition-all font-bold font-mono tracking-widest" />
                          <CreditCard size={18} className="absolute left-6 top-1/2 -translate-y-1/2 text-[#ff4d00]" />
                        </div>
                      </div>
                      <div className="grid grid-cols-2 gap-6">
                        <div className="space-y-2">
                           <label className="text-[9px] font-black text-zinc-600 uppercase tracking-widest ml-2">Expiry Date</label>
                           <input type="text" placeholder="MM / YY" className="w-full bg-black border border-zinc-800 rounded-2xl px-8 py-5 text-white focus:outline-none focus:border-[#ff4d00] font-bold font-mono" />
                        </div>
                        <div className="space-y-2">
                           <label className="text-[9px] font-black text-zinc-600 uppercase tracking-widest ml-2">Secure CVC</label>
                           <input type="password" placeholder="***" className="w-full bg-black border border-zinc-800 rounded-2xl px-8 py-5 text-white focus:outline-none focus:border-[#ff4d00] font-bold font-mono text-center" />
                        </div>
                      </div>
                      <button 
                        onClick={handlePay} 
                        disabled={loading}
                        className="w-full bg-white text-black py-7 rounded-[28px] font-black text-[12px] uppercase tracking-[0.3em] flex items-center justify-center gap-4 hover:bg-[#ff4d00] transition-all active:scale-95 shadow-deep"
                      >
                         <Lock size={18} /> AUTHORIZE TRANSACTION
                      </button>
                    </div>
                  )}

                  {paymentMethod === 'digital' && (
                    <div className="space-y-4 animate-in fade-in duration-500">
                       <button className="w-full bg-zinc-900 border border-zinc-800 p-6 rounded-2xl flex items-center justify-between group hover:border-[#ff4d00]/50 transition-all">
                          <div className="flex items-center gap-4">
                             <div className="w-10 h-10 bg-[#ff4d00]/10 rounded-xl flex items-center justify-center text-[#ff4d00] font-black">P</div>
                             <span className="text-sm font-black text-white uppercase font-sport">PayTM Wallet</span>
                          </div>
                          <ExternalLink size={16} className="text-zinc-700 group-hover:text-white" />
                       </button>
                       <button className="w-full bg-zinc-900 border border-zinc-800 p-6 rounded-2xl flex items-center justify-between group hover:border-[#ff4d00]/50 transition-all">
                          <div className="flex items-center gap-4">
                             <div className="w-10 h-10 bg-[#ff4d00]/10 rounded-xl flex items-center justify-center text-[#ff4d00] font-black">A</div>
                             <span className="text-sm font-black text-white uppercase font-sport">Amazon Pay</span>
                          </div>
                          <ExternalLink size={16} className="text-zinc-700 group-hover:text-white" />
                       </button>
                    </div>
                  )}

                  {paymentMethod === 'crypto' && (
                    <div className="p-8 bg-zinc-900/50 rounded-3xl border border-zinc-800 text-center animate-in fade-in duration-500">
                       <Bitcoin className="mx-auto mb-4 text-[#ff4d00]" size={40} />
                       <p className="text-xs font-bold text-zinc-400 mb-6 uppercase tracking-widest">Connect L2 wallet for gas-free settlement</p>
                       <button className="px-12 py-4 bg-white text-black rounded-full text-[10px] font-black uppercase tracking-widest hover:bg-[#ff4d00] transition-colors shadow-lava">Connect Node</button>
                    </div>
                  )}
                  
                  {loading && (
                    <div className="fixed inset-0 z-[200] bg-black/90 backdrop-blur-xl flex flex-col items-center justify-center p-12 text-center animate-in fade-in duration-500">
                        <div className="relative mb-12">
                           <div className="absolute -inset-10 bg-[#ff4d00] blur-3xl opacity-20 animate-pulse"></div>
                           <RefreshCcw size={80} className="text-[#ff4d00] animate-spin relative z-10" />
                        </div>
                        <h3 className="text-4xl font-black text-white tracking-tighter uppercase font-sport italic mb-4">DEPLOYING FUNDS</h3>
                        <p className="text-[#ff4d00] font-mono text-[10px] tracking-[0.3em] mb-12 h-4">{processState}</p>
                        <div className="w-full max-w-sm h-1 bg-zinc-900 rounded-full overflow-hidden">
                           <div className="h-full bg-[#ff4d00] animate-[shimmer_2s_infinite]"></div>
                        </div>
                    </div>
                  )}
                </div>
              </div>
            )}
          </div>
          
          <div className="flex items-center justify-center gap-12 pt-4">
             <div className="flex items-center gap-3 grayscale opacity-30">
               <ShieldCheck size={18} />
               <span className="text-[10px] font-black uppercase tracking-widest">ISO 27001 Verified</span>
             </div>
             <div className="flex items-center gap-3 grayscale opacity-30">
               <Lock size={18} />
               <span className="text-[10px] font-black uppercase tracking-widest">SSL Secure Link</span>
             </div>
          </div>
        </div>

        <div className="lg:col-span-5">
           <div className="bg-zinc-950 p-12 rounded-[56px] border border-zinc-900 sticky top-32 shadow-deep">
             <div className="flex items-center gap-3 mb-10">
                <div className="w-8 h-8 rounded-full bg-zinc-900 flex items-center justify-center border border-zinc-800">
                   <CheckCircle2 size={16} className="text-[#ff4d00]" />
                </div>
                <h3 className="text-xl font-black text-white uppercase font-sport italic">Order Summary</h3>
             </div>
             
             <div className="space-y-8 mb-10 max-h-80 overflow-y-auto pr-4 no-scrollbar">
               {cart.map(item => (
                 <div key={item.id} className="flex justify-between items-center gap-6 group">
                   <div className="flex items-center gap-4">
                     <div className="w-20 h-20 rounded-2xl bg-zinc-900 overflow-hidden border border-zinc-800 p-1">
                       <img src={item.imageUrl} className="w-full h-full object-cover rounded-xl grayscale group-hover:grayscale-0 transition-all duration-700" alt="" />
                     </div>
                     <div>
                       <span className="text-sm font-black text-white block truncate w-32 uppercase font-sport tracking-tight">{item.title}</span>
                       <span className="text-[9px] font-black text-zinc-600 bg-zinc-900 border border-zinc-800 px-2 py-0.5 rounded mt-1 inline-block uppercase tracking-widest">Qty: {item.quantity}</span>
                     </div>
                   </div>
                   <div className="text-right">
                      <span className="text-lg font-black text-white tracking-tighter italic font-sport">${(item.price * item.quantity).toFixed(2)}</span>
                      <p className="text-[8px] text-zinc-600 font-black uppercase tracking-widest">Net Price</p>
                   </div>
                 </div>
               ))}
             </div>
             
             <div className="space-y-4 pt-10 border-t border-zinc-900">
               <div className="flex justify-between text-[11px] font-black text-zinc-500 uppercase tracking-widest">
                 <span>Subtotal</span>
                 <span className="text-white font-sport text-lg italic">${total.toFixed(2)}</span>
               </div>
               <div className="flex justify-between text-[11px] font-black text-zinc-500 uppercase tracking-widest">
                 <span>Logistics Fee</span>
                 <span className="text-[#ff4d00] font-black uppercase tracking-[0.2em] text-[10px]">Included</span>
               </div>
               <div className="flex justify-between pt-6 border-t border-zinc-900 text-3xl font-black text-white font-sport italic tracking-tight">
                 <span className="uppercase">Total Due</span>
                 <span className="text-gradient-lava">${total.toFixed(2)}</span>
               </div>
             </div>
             
             <div className="mt-10 p-6 bg-[#ff4d00]/5 rounded-[32px] border border-[#ff4d00]/20 flex items-center gap-4 text-[#ff4d00]">
               <ShieldCheck size={24} />
               <p className="text-[9px] font-black uppercase tracking-[0.2em] leading-relaxed">
                 Sovereign Escrow Protection Active. Funds held until delivery confirmation.
               </p>
             </div>
           </div>
        </div>
      </div>
      
      <style>{`
        @keyframes shimmer {
          0% { transform: translateX(-100%); }
          100% { transform: translateX(100%); }
        }
      `}</style>
    </div>
  );
};

export default Checkout;
