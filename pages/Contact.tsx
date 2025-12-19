import React, { useState } from 'react';
import { Mail, Phone, MapPin, Send, Check } from 'lucide-react';

const Contact: React.FC = () => {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    service: 'software',
    message: ''
  });
  const [submitted, setSubmitted] = useState(false);
  const [loading, setLoading] = useState(false);

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value
    });
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    // Simulate API call
    setTimeout(() => {
      setSubmitted(true);
      setLoading(false);
      setFormData({ name: '', email: '', service: 'software', message: '' });
    }, 1500);
  };

  return (
    <div className="pt-20 bg-slate-50 min-h-screen">
      
      <div className="bg-slate-900 py-24 text-white text-center relative overflow-hidden">
        <div className="absolute inset-0 bg-brand-900/10"></div>
        <h1 className="font-display text-4xl md:text-5xl font-bold mb-6 relative z-10 animate-fade-up">Contact Us</h1>
        <p className="text-xl text-slate-300 max-w-2xl mx-auto relative z-10 animate-fade-up" style={{ animationDelay: '0.1s' }}>Have a project in mind? Let's discuss how we can help you solve your technical challenges.</p>
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16 -mt-20 relative z-20">
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          
          {/* Contact Info Card */}
          <div className="bg-slate-900 text-white p-10 rounded-3xl shadow-xl lg:col-span-1 h-fit animate-fade-up" style={{ animationDelay: '0.2s' }}>
            <h2 className="text-2xl font-bold font-display mb-8">Get in Touch</h2>
            <div className="space-y-8">
              <div className="flex items-start">
                <div className="bg-white/10 p-3 rounded-xl text-brand-300 mr-4 backdrop-blur-sm">
                  <MapPin size={24} />
                </div>
                <div>
                  <h3 className="font-bold text-white mb-1">Visit Us</h3>
                  <p className="text-slate-400 text-sm leading-relaxed">123 Innovation Dr, Suite 500<br />Bangalore, India</p>
                </div>
              </div>

              <div className="flex items-start">
                 <div className="bg-white/10 p-3 rounded-xl text-brand-300 mr-4 backdrop-blur-sm">
                  <Mail size={24} />
                </div>
                <div>
                  <h3 className="font-bold text-white mb-1">Email Us</h3>
                  <p className="text-slate-400 text-sm">hello@rabiit.agency</p>
                  <p className="text-slate-400 text-sm">support@rabiit.agency</p>
                </div>
              </div>

              <div className="flex items-start">
                 <div className="bg-white/10 p-3 rounded-xl text-brand-300 mr-4 backdrop-blur-sm">
                  <Phone size={24} />
                </div>
                <div>
                  <h3 className="font-bold text-white mb-1">Call Us</h3>
                  <p className="text-slate-400 text-sm">+91 98765 43210</p>
                  <p className="text-xs text-slate-500 mt-1">Mon-Fri from 9am to 6pm IST</p>
                </div>
              </div>
            </div>
            
            <div className="mt-12 pt-8 border-t border-white/10">
               <p className="text-slate-400 text-sm">"Technology is best when it brings people together."</p>
            </div>
          </div>

          {/* Form */}
          <div className="bg-white p-10 rounded-3xl shadow-xl border border-slate-100 lg:col-span-2 animate-fade-up" style={{ animationDelay: '0.3s' }}>
             {submitted ? (
               <div className="h-full flex flex-col items-center justify-center text-center py-10 animate-fade-in">
                 <div className="w-24 h-24 bg-green-50 rounded-full flex items-center justify-center text-green-500 mb-8">
                   <Check size={48} strokeWidth={3} />
                 </div>
                 <h2 className="text-3xl font-bold text-slate-900 mb-4 font-display">Message Sent!</h2>
                 <p className="text-slate-600 max-w-md mb-8">Thank you for reaching out. One of our technical consultants will review your request and get back to you within 24 hours.</p>
                 <button onClick={() => setSubmitted(false)} className="text-brand-600 font-bold hover:text-brand-700 transition-colors">Send another message</button>
               </div>
             ) : (
               <form onSubmit={handleSubmit} className="space-y-8">
                 <h2 className="text-2xl font-bold text-slate-900 font-display">Send a Message</h2>
                 
                 <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                   <div className="group">
                     <label htmlFor="name" className="block text-sm font-bold text-slate-700 mb-2">Full Name</label>
                     <input
                       type="text"
                       name="name"
                       id="name"
                       required
                       value={formData.name}
                       onChange={handleChange}
                       className="w-full px-5 py-3.5 rounded-xl bg-slate-50 border border-slate-200 focus:bg-white focus:ring-2 focus:ring-brand-500/20 focus:border-brand-500 outline-none transition-all duration-300"
                       placeholder="John Doe"
                     />
                   </div>
                   <div>
                     <label htmlFor="email" className="block text-sm font-bold text-slate-700 mb-2">Email Address</label>
                     <input
                       type="email"
                       name="email"
                       id="email"
                       required
                       value={formData.email}
                       onChange={handleChange}
                       className="w-full px-5 py-3.5 rounded-xl bg-slate-50 border border-slate-200 focus:bg-white focus:ring-2 focus:ring-brand-500/20 focus:border-brand-500 outline-none transition-all duration-300"
                       placeholder="john@company.com"
                     />
                   </div>
                 </div>

                 <div>
                   <label htmlFor="service" className="block text-sm font-bold text-slate-700 mb-2">Service Interested In</label>
                   <div className="relative">
                    <select
                        name="service"
                        id="service"
                        value={formData.service}
                        onChange={handleChange}
                        className="w-full px-5 py-3.5 rounded-xl bg-slate-50 border border-slate-200 focus:bg-white focus:ring-2 focus:ring-brand-500/20 focus:border-brand-500 outline-none transition-all duration-300 appearance-none"
                    >
                        <option value="ecommerce">E-commerce Development</option>
                        <option value="software">Custom Software / Web Apps</option>
                        <option value="ai">AI Agents & Automation</option>
                        <option value="consulting">Technical Consulting</option>
                        <option value="other">Other</option>
                    </select>
                    <div className="absolute right-5 top-1/2 transform -translate-y-1/2 pointer-events-none text-slate-500">
                        <svg width="12" height="12" viewBox="0 0 12 12" fill="none" xmlns="http://www.w3.org/2000/svg"><path d="M2.5 4.5L6 8L9.5 4.5" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/></svg>
                    </div>
                   </div>
                 </div>

                 <div>
                   <label htmlFor="message" className="block text-sm font-bold text-slate-700 mb-2">Project Details</label>
                   <textarea
                     name="message"
                     id="message"
                     rows={5}
                     required
                     value={formData.message}
                     onChange={handleChange}
                     className="w-full px-5 py-3.5 rounded-xl bg-slate-50 border border-slate-200 focus:bg-white focus:ring-2 focus:ring-brand-500/20 focus:border-brand-500 outline-none transition-all duration-300 resize-none"
                     placeholder="Tell us about your problem, timeline, and requirements..."
                   ></textarea>
                 </div>

                 <button
                   type="submit"
                   disabled={loading}
                   className="w-full bg-brand-600 text-white font-bold py-4 px-8 rounded-xl hover:bg-brand-500 hover:-translate-y-1 transition-all shadow-lg shadow-brand-500/30 disabled:opacity-70 disabled:cursor-not-allowed flex items-center justify-center gap-2"
                 >
                   {loading ? (
                     <>Sending...</>
                   ) : (
                     <>Send Message <Send size={18} /></>
                   )}
                 </button>
               </form>
             )}
          </div>

        </div>
      </div>
    </div>
  );
};

export default Contact;