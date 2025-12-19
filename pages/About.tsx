import React from 'react';
import { Target, Eye, ChevronRight } from 'lucide-react';
import { Link } from 'react-router-dom';
import { RABBIT_LOGO } from '../constants';

const About: React.FC = () => {
  return (
    <div className="pt-20">
       {/* Hero */}
       <div className="bg-slate-900 text-white py-24 relative overflow-hidden">
          <div className="absolute top-0 right-0 w-1/2 h-full bg-brand-900/20 blur-3xl"></div>
         <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10 text-center animate-fade-up">
            <div className="flex justify-center mb-8">
               <div className="w-24 h-24 bg-white/5 rounded-2xl p-4 border border-white/10 backdrop-blur-sm shadow-2xl">
                 <img src={RABBIT_LOGO} alt="R A B II T Logo" className="w-full h-full object-contain" />
               </div>
            </div>
            <h1 className="font-display text-5xl md:text-6xl font-bold mb-8">We Are R A B II T</h1>
            <p className="text-xl text-slate-300 max-w-2xl mx-auto leading-relaxed">
              A team of problem solvers dedicated to removing the technical barriers between your business and its potential.
            </p>
         </div>
       </div>

       {/* Mission & Vision */}
       <section className="py-24 bg-white">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
             <div className="grid grid-cols-1 md:grid-cols-2 gap-12">
                <div className="bg-slate-50 p-10 rounded-3xl border border-slate-100 hover:border-brand-200 transition-colors animate-fade-up" style={{ animationDelay: '0.2s' }}>
                   <div className="bg-brand-100 w-14 h-14 rounded-2xl flex items-center justify-center text-brand-600 mb-8">
                      <Target size={28} />
                   </div>
                   <h2 className="font-display text-3xl font-bold text-slate-900 mb-6">Our Mission</h2>
                   <p className="text-slate-600 leading-relaxed text-lg">
                     To empower startups and established enterprises with high-quality, scalable software solutions. We believe that technology should solve problems, not create new ones. Our goal is to deliver code that converts and systems that scale.
                   </p>
                </div>
                <div className="bg-slate-50 p-10 rounded-3xl border border-slate-100 hover:border-accent-200 transition-colors animate-fade-up" style={{ animationDelay: '0.4s' }}>
                   <div className="bg-accent-100 w-14 h-14 rounded-2xl flex items-center justify-center text-accent-600 mb-8">
                      <Eye size={28} />
                   </div>
                   <h2 className="font-display text-3xl font-bold text-slate-900 mb-6">Our Vision</h2>
                   <p className="text-slate-600 leading-relaxed text-lg">
                     To become the go-to technical partner for businesses looking to innovate. We envision a digital landscape where complex payment integration and custom software development are accessible, secure, and seamless for everyone.
                   </p>
                </div>
             </div>
          </div>
       </section>

       {/* The Team / Approach */}
       <section className="py-24 bg-white border-t border-slate-100">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
             <div className="text-center mb-20">
               <h2 className="font-display text-4xl font-bold text-slate-900 mb-6">How We Work</h2>
               <p className="text-lg text-slate-600">Our process is transparent, agile, and focused on results.</p>
             </div>

             <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
                {[
                  { title: "Discovery", desc: "We listen to understand your core problems and business goals." },
                  { title: "Strategy", desc: "We architect a technical roadmap tailored to your needs." },
                  { title: "Development", desc: "We build using modern, clean, and documented code." },
                  { title: "Deployment", desc: "We launch, monitor, and optimize for peak performance." }
                ].map((step, idx) => (
                  <div key={idx} className="relative p-6 rounded-2xl hover:bg-slate-50 transition-colors group">
                    <div className="text-6xl font-black text-slate-100 absolute -top-4 right-4 z-0 group-hover:text-brand-50 transition-colors">{idx + 1}</div>
                    <div className="relative z-10">
                        <h3 className="text-xl font-bold text-slate-900 mb-3 font-display">{step.title}</h3>
                        <p className="text-slate-600 leading-relaxed">{step.desc}</p>
                    </div>
                  </div>
                ))}
             </div>
          </div>
       </section>
       
       {/* CTA */}
       <section className="bg-slate-900 py-24 text-center text-white">
          <div className="max-w-3xl mx-auto px-4">
            <h2 className="font-display text-4xl font-bold mb-8">Want to join our journey?</h2>
            <p className="text-slate-400 mb-10 text-lg">We are always looking for interesting projects and partners who want to push boundaries.</p>
            <Link to="/contact" className="inline-flex items-center px-8 py-4 bg-brand-500 text-white font-bold rounded-full hover:bg-brand-400 transition-all hover:scale-105 shadow-lg shadow-brand-500/25">
                Get in Touch <ChevronRight size={20} className="ml-2" />
            </Link>
          </div>
       </section>
    </div>
  );
};

export default About;