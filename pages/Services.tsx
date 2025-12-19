import React, { useState } from 'react';
import { SERVICES, TECH_STACK, AI_AGENTS, RIPM_BENEFITS } from '../constants';
import { Check, Bot, Zap, ArrowRight, Star, Code2, ShieldCheck, Users } from 'lucide-react';
import { Link } from 'react-router-dom';
import PaymentModal from '../components/PaymentModal';

const Services: React.FC = () => {
  const [isPaymentOpen, setIsPaymentOpen] = useState(false);
  const [selectedPlan, setSelectedPlan] = useState<{name: string, amount: number} | null>(null);

  const openPayment = (name: string, amount: number) => {
    setSelectedPlan({ name, amount });
    setIsPaymentOpen(true);
  };

  return (
    <div className="pt-20 bg-slate-50 min-h-screen">
      
      {/* Header */}
      <div className="bg-white pt-20 pb-16 border-b border-slate-100">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center animate-fade-up">
          <h1 className="font-display text-5xl font-bold text-slate-900 mb-6">Services & Memberships</h1>
          <p className="text-xl text-slate-600 max-w-3xl mx-auto leading-relaxed">Transparent pricing in INR. Whether you are a business needing solutions or a developer seeking work.</p>
        </div>
      </div>

      {/* Main Services Detail with Pricing */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-20">
        <div className="grid grid-cols-1 gap-12">
            {SERVICES.map((service, index) => (
            <div key={service.id} className="bg-white rounded-3xl overflow-hidden shadow-xl border border-slate-100 flex flex-col lg:flex-row animate-fade-up">
                <div className="lg:w-1/2 relative h-64 lg:h-auto">
                    <img src={service.image} alt={service.title} className="absolute inset-0 w-full h-full object-cover" />
                    <div className="absolute inset-0 bg-gradient-to-r from-slate-900/80 to-transparent flex items-end p-8">
                        <h2 className="text-3xl font-display font-bold text-white">{service.title}</h2>
                    </div>
                </div>
                <div className="lg:w-1/2 p-8 lg:p-12 flex flex-col justify-center">
                    <div className="flex items-center gap-3 mb-4">
                        <div className="p-2 bg-brand-100 text-brand-600 rounded-lg">
                            <service.icon size={24} />
                        </div>
                        <span className="text-2xl font-bold text-brand-600 bg-brand-50 px-4 py-1 rounded-full">{service.price}</span>
                    </div>
                    <p className="text-slate-600 mb-8 text-lg leading-relaxed">
                        {service.fullDescription}
                    </p>
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 mb-8">
                        {service.features.map((feature, i) => (
                        <div key={i} className="flex items-start">
                            <Check className="text-green-500 mt-1 mr-2 flex-shrink-0" size={18} />
                            <span className="text-slate-700 font-medium">{feature}</span>
                        </div>
                        ))}
                    </div>
                    <Link to="/contact" className="w-fit px-8 py-3 bg-slate-900 text-white font-semibold rounded-xl hover:bg-brand-600 transition-colors">
                        Request Quote
                    </Link>
                </div>
            </div>
            ))}
        </div>
      </div>

      {/* AI Agents Section */}
      <section className="bg-slate-900 text-white py-24 relative overflow-hidden">
        <div className="absolute top-0 left-0 w-full h-full bg-[radial-gradient(ellipse_at_top,_var(--tw-gradient-stops))] from-brand-900 to-slate-900"></div>
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
          <div className="text-center mb-16">
            <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-white/10 backdrop-blur-md mb-6 border border-white/10">
                <Bot size={16} className="text-brand-300" />
                <span className="text-sm font-semibold text-brand-100">R A B II T Intelligence</span>
            </div>
            <h2 className="font-display text-4xl font-bold mb-4">AI Agents & Automation</h2>
            <p className="text-slate-400 max-w-2xl mx-auto text-lg">Work smarter, not harder. Our AI agents handle the repetitive tasks so you can focus on growth.</p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            {AI_AGENTS.map((agent, idx) => (
                <div key={idx} className="bg-white/5 backdrop-blur-sm border border-white/10 p-6 rounded-2xl hover:bg-white/10 transition-colors">
                    <div className="w-12 h-12 bg-gradient-to-br from-brand-500 to-accent-500 rounded-xl flex items-center justify-center mb-4 text-white shadow-lg">
                        <agent.icon size={24} />
                    </div>
                    <h3 className="text-xl font-bold mb-2">{agent.title}</h3>
                    <p className="text-slate-400 text-sm mb-4 h-10">{agent.desc}</p>
                    <div className="text-brand-300 font-mono font-bold border-t border-white/10 pt-4">
                        {agent.price}
                    </div>
                </div>
            ))}
          </div>
        </div>
      </section>

      {/* Memberships Section */}
      <section className="py-24 bg-white" id="memberships">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
           <div className="text-center mb-16">
             <h2 className="font-display text-4xl font-bold text-slate-900 mb-6">Choose Your Membership</h2>
             <p className="text-lg text-slate-600">Tailored plans for business owners needing support and developers seeking opportunities.</p>
           </div>

           <div className="grid grid-cols-1 md:grid-cols-2 gap-8 lg:gap-12">
               
               {/* Business Membership */}
               <div className="bg-slate-50 border border-slate-200 rounded-3xl p-8 md:p-12 text-center shadow-lg hover:shadow-xl transition-all">
                   <div className="w-16 h-16 bg-yellow-100 text-yellow-600 rounded-full flex items-center justify-center mx-auto mb-6">
                      <Star size={32} fill="currentColor" />
                   </div>
                   <h2 className="font-display text-2xl font-bold text-slate-900 mb-2">Business Innovation Plan</h2>
                   <p className="text-slate-500 mb-6 text-sm uppercase tracking-wider font-semibold">For Companies</p>
                   <p className="text-slate-600 mb-8">Keep your business updated with the latest tech. Includes monthly maintenance, minor feature updates, and priority AI support.</p>
                   <div className="text-4xl font-bold text-slate-900 mb-8">
                       ₹10,000 <span className="text-lg text-slate-500 font-normal">/ month</span>
                   </div>
                   <button 
                      onClick={() => openPayment('Business Innovation Plan', 10000)}
                      className="inline-flex items-center px-8 py-4 bg-slate-900 text-white font-bold rounded-xl hover:bg-slate-800 transition-colors shadow-lg"
                   >
                       Subscribe Now <ArrowRight size={20} className="ml-2" />
                   </button>
               </div>

               {/* Developer Membership (RIPM) */}
               <div className="bg-gradient-to-br from-brand-600 to-accent-600 rounded-3xl p-8 md:p-12 text-center shadow-2xl text-white relative overflow-hidden">
                   <div className="absolute top-0 right-0 w-64 h-64 bg-white/10 rounded-full blur-3xl -mr-16 -mt-16"></div>
                   <div className="relative z-10">
                       <div className="w-16 h-16 bg-white/20 text-white rounded-full flex items-center justify-center mx-auto mb-6 backdrop-blur-sm border border-white/20">
                          <Code2 size={32} />
                       </div>
                       <h2 className="font-display text-2xl font-bold mb-2">R A B II T Innovation Partner (RIPM)</h2>
                       <p className="text-brand-100 mb-6 text-sm uppercase tracking-wider font-semibold">For Developers & Students</p>
                       <p className="text-brand-50 mb-8">Access real verified clients, live projects, and earn more. Join our network of skilled professionals today.</p>
                       
                       <div className="grid grid-cols-2 gap-4 text-left mb-8">
                          {RIPM_BENEFITS.slice(0, 4).map((benefit, i) => (
                            <div key={i} className="flex items-center gap-2 text-sm text-brand-50">
                               <Check size={14} className="text-brand-200" /> {benefit.text}
                            </div>
                          ))}
                       </div>

                       <div className="text-4xl font-bold mb-8">
                           ₹999 <span className="text-lg text-brand-200 font-normal">/ one-time</span>
                       </div>
                       <button 
                          onClick={() => openPayment('R A B II T Innovation Partner', 999)}
                          className="inline-flex items-center px-8 py-4 bg-white text-brand-700 font-bold rounded-xl hover:bg-brand-50 transition-colors shadow-lg"
                       >
                           Join as Partner <Users size={20} className="ml-2" />
                       </button>
                   </div>
               </div>
           </div>
        </div>
      </section>

      {/* Payment Modal */}
      <PaymentModal 
        isOpen={isPaymentOpen} 
        onClose={() => setIsPaymentOpen(false)} 
        planName={selectedPlan?.name || ''}
        amount={selectedPlan?.amount || 0}
      />

    </div>
  );
};

export default Services;