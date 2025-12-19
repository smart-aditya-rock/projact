import React, { useState } from 'react';
import { COURSES } from '../constants';
import { GraduationCap, BookOpen, Clock, CheckCircle2 } from 'lucide-react';

const Learning: React.FC = () => {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    phone: '',
    interest: 'web'
  });
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setTimeout(() => setSubmitted(true), 1500);
  };

  return (
    <div className="pt-20 bg-slate-50 min-h-screen">
       <div className="bg-brand-900 text-white py-20 relative overflow-hidden">
          <div className="absolute top-0 right-0 w-1/2 h-full bg-accent-900/20 blur-3xl"></div>
         <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10 text-center animate-fade-up">
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-white/10 backdrop-blur-sm border border-white/10 text-brand-200 text-sm font-medium mb-6">
                <GraduationCap size={16} />
                <span>R A B II T Academy</span>
            </div>
            <h1 className="font-display text-5xl font-bold mb-6">Learn for Free. Build the Future.</h1>
            <p className="text-xl text-brand-100 max-w-2xl mx-auto leading-relaxed">
              We provide free, high-quality training in Web Development, App Development, Cybersecurity, and Social Media Marketing for students.
            </p>
         </div>
       </div>

       <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-20">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-16">
             
             {/* Courses List */}
             <div>
                <h2 className="text-3xl font-display font-bold text-slate-900 mb-8">Available Courses</h2>
                <div className="space-y-6">
                   {COURSES.map((course) => (
                      <div key={course.id} className="bg-white p-4 rounded-2xl border border-slate-100 shadow-sm hover:shadow-md transition-all flex gap-4">
                         <img src={course.image} alt={course.title} className="w-24 h-24 rounded-xl object-cover" />
                         <div className="flex-1 flex flex-col justify-center">
                            <h3 className="text-xl font-bold text-slate-900">{course.title}</h3>
                            <p className="text-slate-500 text-sm mb-2">{course.desc}</p>
                            <div className="flex items-center gap-4 text-xs font-semibold text-brand-600">
                               <div className="flex items-center gap-1"><Clock size={14}/> {course.duration}</div>
                               <div className="bg-green-100 text-green-700 px-2 py-0.5 rounded-full">Free</div>
                            </div>
                         </div>
                      </div>
                   ))}
                </div>
                
                <div className="mt-12 bg-brand-50 p-6 rounded-2xl border border-brand-100">
                   <h3 className="font-bold text-brand-900 mb-4 flex items-center gap-2"><BookOpen size={20}/> Why is it free?</h3>
                   <p className="text-brand-800/80 text-sm leading-relaxed">
                      At R A B II T, we believe in democratizing technology education. By training the next generation of developers and creators, we build a stronger innovation ecosystem. Verified students get 100% scholarship.
                   </p>
                </div>
             </div>

             {/* Registration Form */}
             <div>
                <div className="bg-white p-8 rounded-3xl shadow-xl border border-slate-100 sticky top-24">
                   {submitted ? (
                      <div className="text-center py-12">
                         <div className="w-20 h-20 bg-green-100 text-green-600 rounded-full flex items-center justify-center mx-auto mb-6">
                            <CheckCircle2 size={40} />
                         </div>
                         <h3 className="text-2xl font-bold text-slate-900 mb-2">Registration Successful!</h3>
                         <p className="text-slate-600 mb-6">Welcome to R A B II T Academy.Check your email for the course syllabus and access details.</p>
                         <button onClick={() => setSubmitted(false)} className="text-brand-600 font-bold hover:underline">Register another student</button>
                      </div>
                   ) : (
                      <form onSubmit={handleSubmit} className="space-y-6">
                         <h3 className="text-2xl font-bold text-slate-900 mb-2">Student Registration</h3>
                         <p className="text-slate-500 text-sm mb-6">Fill in your details to get instant access to our learning portal.</p>
                         
                         <div>
                            <label className="block text-sm font-bold text-slate-700 mb-2">Full Name</label>
                            <input 
                               required
                               type="text" 
                               className="w-full px-4 py-3 rounded-xl bg-slate-50 border border-slate-200 focus:bg-white focus:ring-2 focus:ring-brand-500/20 focus:border-brand-500 outline-none transition-all"
                               placeholder="Enter your name"
                               value={formData.name}
                               onChange={e => setFormData({...formData, name: e.target.value})}
                            />
                         </div>

                         <div>
                            <label className="block text-sm font-bold text-slate-700 mb-2">Email Address</label>
                            <input 
                               required
                               type="email" 
                               className="w-full px-4 py-3 rounded-xl bg-slate-50 border border-slate-200 focus:bg-white focus:ring-2 focus:ring-brand-500/20 focus:border-brand-500 outline-none transition-all"
                               placeholder="student@college.edu"
                               value={formData.email}
                               onChange={e => setFormData({...formData, email: e.target.value})}
                            />
                         </div>

                         <div>
                            <label className="block text-sm font-bold text-slate-700 mb-2">Phone Number</label>
                            <input 
                               required
                               type="tel" 
                               className="w-full px-4 py-3 rounded-xl bg-slate-50 border border-slate-200 focus:bg-white focus:ring-2 focus:ring-brand-500/20 focus:border-brand-500 outline-none transition-all"
                               placeholder="+91 98765 43210"
                               value={formData.phone}
                               onChange={e => setFormData({...formData, phone: e.target.value})}
                            />
                         </div>

                         <div>
                            <label className="block text-sm font-bold text-slate-700 mb-2">Interested Course</label>
                            <select 
                               className="w-full px-4 py-3 rounded-xl bg-slate-50 border border-slate-200 focus:bg-white focus:ring-2 focus:ring-brand-500/20 focus:border-brand-500 outline-none transition-all"
                               value={formData.interest}
                               onChange={e => setFormData({...formData, interest: e.target.value})}
                            >
                               {COURSES.map(c => <option key={c.id} value={c.id}>{c.title}</option>)}
                            </select>
                         </div>

                         <button type="submit" className="w-full py-4 bg-brand-600 hover:bg-brand-500 text-white font-bold rounded-xl transition-colors shadow-lg shadow-brand-500/30">
                            Enroll for Free
                         </button>
                         <p className="text-xs text-center text-slate-400 mt-4">By enrolling, you agree to our Student Code of Conduct.</p>
                      </form>
                   )}
                </div>
             </div>
          </div>
       </div>
    </div>
  );
};

export default Learning;