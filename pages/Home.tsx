import React from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight, CheckCircle2, Code2, Rocket, Bot, GraduationCap } from 'lucide-react';
import { SERVICES, TESTIMONIALS, RABBIT_LOGO } from '../constants';

const Home: React.FC = () => {
  return (
    <div className="flex flex-col w-full overflow-x-hidden">
      {/* Hero Section */}
      <section className="relative bg-slate-900 text-white min-h-screen flex items-center pt-20 overflow-hidden">
        {/* Animated Background Blobs */}
        <div className="absolute top-0 right-0 -mr-40 -mt-40 w-[800px] h-[800px] rounded-full bg-brand-600/30 opacity-40 blur-3xl animate-pulse-slow"></div>
        <div className="absolute bottom-0 left-0 -ml-40 -mb-40 w-[600px] h-[600px] rounded-full bg-accent-600/30 opacity-40 blur-3xl animate-pulse-slow" style={{ animationDelay: '2s' }}></div>
        
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10 w-full">
          <div className="flex flex-col lg:flex-row items-center gap-16">
            <div className="lg:w-1/2 text-center lg:text-left">
              <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-white/10 backdrop-blur-sm border border-white/10 text-brand-300 text-sm font-medium mb-8 animate-fade-up">
                <span className="w-2 h-2 rounded-full bg-brand-400 animate-pulse"></span>
                Innovation for Business & Education
              </div>
              
              <h1 className="font-display text-5xl md:text-6xl lg:text-7xl font-bold tracking-tight leading-[1.1] mb-6 animate-fade-up" style={{ animationDelay: '0.1s' }}>
                Future Ready. <br />
                <span className="text-transparent bg-clip-text bg-gradient-to-r from-brand-300 via-brand-500 to-accent-500">
                  R A B II T Agency.
                </span>
              </h1>
              
              <p className="text-lg md:text-xl text-slate-300 mb-10 max-w-2xl mx-auto lg:mx-0 leading-relaxed animate-fade-up" style={{ animationDelay: '0.2s' }}>
                We deliver premium App & Web development, AI Agents for automation, and free technical education for students. Transforming ideas into digital reality.
              </p>
              
              <div className="flex flex-col sm:flex-row gap-4 justify-center lg:justify-start animate-fade-up" style={{ animationDelay: '0.3s' }}>
                <Link to="/contact" className="inline-flex justify-center items-center px-8 py-4 border border-transparent text-base font-semibold rounded-full text-white bg-brand-600 hover:bg-brand-500 transition-all shadow-[0_0_20px_rgba(124,58,237,0.4)] hover:shadow-[0_0_30px_rgba(124,58,237,0.6)] transform hover:-translate-y-1">
                  Start a Project
                </Link>
                <Link to="/learning" className="inline-flex justify-center items-center px-8 py-4 border border-white/20 text-base font-semibold rounded-full text-white hover:bg-white/10 backdrop-blur-sm transition-all hover:border-white/40">
                  <GraduationCap className="mr-2" size={20}/>
                  Start Learning
                </Link>
              </div>
            </div>

            <div className="lg:w-1/2 relative animate-fade-up" style={{ animationDelay: '0.4s' }}>
              <div className="relative z-10 flex justify-center">
                 {/* Main Graphic - Abstract or Rabbit Concept */}
                 <div className="w-[400px] h-[400px] bg-gradient-to-tr from-brand-900/50 to-accent-900/50 backdrop-blur-3xl rounded-full flex items-center justify-center border border-white/10 relative">
                    <img src={RABBIT_LOGO} alt="R A B II T Logo" className="w-3/4 h-3/4 object-contain animate-float drop-shadow-[0_0_30px_rgba(217,70,239,0.5)]" />
                 </div>
              </div>
              
              {/* Floating cards */}
              <div className="absolute -bottom-5 -left-5 bg-white text-slate-900 p-4 rounded-xl shadow-xl flex items-center gap-3 animate-float z-20">
                <div className="bg-purple-100 p-2 rounded-lg text-purple-600"><Bot size={24} /></div>
                <div>
                  <div className="text-xs text-slate-500 font-bold uppercase">AI Agents</div>
                  <div className="font-bold">Active</div>
                </div>
              </div>

               <div className="absolute top-10 -right-5 bg-white text-slate-900 p-4 rounded-xl shadow-xl flex items-center gap-3 animate-float z-20" style={{ animationDelay: '1.5s' }}>
                <div className="bg-pink-100 p-2 rounded-lg text-pink-600"><Code2 size={24} /></div>
                <div>
                  <div className="text-xs text-slate-500 font-bold uppercase">Development</div>
                  <div className="font-bold">Full Stack</div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Services Overview */}
      <section className="py-24 bg-slate-50/50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16 animate-fade-up">
            <h2 className="font-display text-4xl font-bold text-slate-900 mb-4">Core Services</h2>
            <p className="text-lg text-slate-600 max-w-2xl mx-auto">From ₹25,000 websites to Enterprise AI. We price transparently.</p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
            {SERVICES.map((service, idx) => (
              <div 
                key={service.id} 
                className="group bg-white rounded-3xl p-6 shadow-sm hover:shadow-2xl border border-slate-100 hover:border-brand-100/50 transition-all duration-500 ease-out hover:-translate-y-2"
                style={{ transitionDelay: `${idx * 50}ms` }}
              >
                <div className="w-14 h-14 bg-brand-50 rounded-2xl flex items-center justify-center text-brand-600 mb-6 group-hover:bg-brand-600 group-hover:text-white transition-all duration-300">
                  <service.icon size={28} />
                </div>
                <h3 className="font-display text-xl font-bold text-slate-900 mb-2">{service.title}</h3>
                <p className="text-brand-600 font-bold text-lg mb-3">{service.price}</p>
                <p className="text-slate-600 text-sm mb-6 leading-relaxed">
                  {service.shortDescription}
                </p>
                <Link to="/services" className="inline-flex items-center text-sm font-semibold text-slate-900 hover:text-brand-600 group/link">
                  View Details <ArrowRight size={16} className="ml-2 transition-transform group-hover/link:translate-x-1" />
                </Link>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* AI & Education Feature Block */}
      <section className="py-24 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-12 items-center">
             
             {/* AI Section */}
             <div className="bg-slate-900 rounded-3xl p-8 md:p-12 relative overflow-hidden group">
                <div className="absolute inset-0 bg-gradient-to-br from-brand-900/50 to-slate-900 z-0"></div>
                <div className="relative z-10">
                   <div className="bg-brand-500/20 w-fit p-3 rounded-xl mb-6 text-brand-300"><Bot size={32}/></div>
                   <h3 className="text-3xl font-display font-bold text-white mb-4">AI Agents for Business</h3>
                   <p className="text-slate-300 mb-8">Boost productivity with custom AI. From Restaurant QR automation to Social Media bots that manage your content.</p>
                   <Link to="/services" className="px-6 py-3 bg-brand-600 hover:bg-brand-500 text-white rounded-xl font-semibold transition-colors">
                      See Agents
                   </Link>
                </div>
             </div>

             {/* Education Section */}
             <div className="bg-gradient-to-br from-brand-50 to-white rounded-3xl p-8 md:p-12 border border-brand-100 relative overflow-hidden">
                <div className="relative z-10">
                   <div className="bg-accent-100 w-fit p-3 rounded-xl mb-6 text-accent-600"><GraduationCap size={32}/></div>
                   <h3 className="text-3xl font-display font-bold text-slate-900 mb-4">Free Student Training</h3>
                   <p className="text-slate-600 mb-8">We give back. Access premium courses in Web Dev, App Dev, and Cybersecurity for free.</p>
                   <Link to="/learning" className="px-6 py-3 bg-white border border-brand-200 text-brand-700 hover:bg-brand-50 rounded-xl font-semibold transition-colors shadow-sm">
                      Start Learning
                   </Link>
                </div>
             </div>
          </div>
        </div>
      </section>

      {/* Testimonials */}
      <section className="py-24 bg-slate-50 overflow-hidden">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <h2 className="font-display text-4xl font-bold text-center text-slate-900 mb-16">Client Success Stories</h2>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {TESTIMONIALS.map((t, i) => (
              <div key={t.id} className="bg-white p-8 rounded-3xl shadow-sm border border-slate-100 hover:shadow-xl transition-all duration-500 hover:-translate-y-2">
                <div className="flex items-center mb-6">
                  <div className="relative">
                    <img src={t.image} alt={t.name} className="w-14 h-14 rounded-full mr-4 object-cover border-2 border-white shadow-md" />
                    <div className="absolute -bottom-1 -right-0 bg-brand-500 text-white p-1 rounded-full border-2 border-white">
                       <CheckCircle2 size={10} />
                    </div>
                  </div>
                  <div>
                    <h4 className="font-bold text-slate-900 font-display">{t.name}</h4>
                    <p className="text-xs text-slate-500 uppercase tracking-wide font-semibold">{t.role}, {t.company}</p>
                  </div>
                </div>
                <p className="text-slate-600 italic leading-relaxed">"{t.content}"</p>
                <div className="mt-6 flex text-yellow-400 gap-1">
                  {[1,2,3,4,5].map(star => <span key={star}>★</span>)}
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="py-24 relative overflow-hidden">
        <div className="absolute inset-0 bg-slate-900"></div>
        <div className="absolute inset-0 bg-gradient-to-r from-brand-900 to-slate-900 opacity-90"></div>
        <div className="max-w-4xl mx-auto px-4 relative z-10 text-center">
          <h2 className="font-display text-4xl md:text-5xl font-bold text-white mb-8">Ready to Innovate?</h2>
          <p className="text-brand-100 text-xl mb-10 max-w-2xl mx-auto">Join the R A B II T ecosystem. Whether you need a business solution or want to learn a new skill.</p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
             <Link to="/contact" className="inline-block bg-white text-slate-900 font-bold py-4 px-12 rounded-full shadow-2xl hover:shadow-white/20 hover:scale-105 transition-all duration-300">
                Hire Agency
             </Link>
             <Link to="/learning" className="inline-block bg-brand-600 text-white font-bold py-4 px-12 rounded-full shadow-2xl hover:bg-brand-500 hover:scale-105 transition-all duration-300">
                Student Access
             </Link>
          </div>
        </div>
      </section>
    </div>
  );
};

export default Home;