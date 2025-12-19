import React from 'react';
import { Mail, Phone, MapPin, Linkedin, Twitter, Github } from 'lucide-react';
import { Link } from 'react-router-dom';
import { RABBIT_LOGO } from '../constants';

const Footer: React.FC = () => {
  return (
    <footer className="bg-slate-900 text-slate-300">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12 lg:py-16">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12">
          
          {/* Brand Column */}
          <div className="space-y-4">
            <Link to="/" className="flex items-center gap-2 text-white group">
              <div className="w-10 h-10 rounded-lg bg-white/5 p-1 flex items-center justify-center transition-transform group-hover:scale-105 border border-white/10">
                 <img src={RABBIT_LOGO} alt="R A B II T Logo" className="w-full h-full object-contain" />
              </div>
              <span className="font-bold text-xl tracking-tight">
                R A B II T<span className="text-brand-400">.</span>
              </span>
            </Link>
            <p className="text-sm leading-relaxed text-slate-400">
              Empowering businesses with enterprise-grade e-commerce systems, custom software solutions, and AI agents. We solve complexity.
            </p>
            <div className="flex space-x-4 pt-2">
              <a href="#" className="hover:text-brand-400 transition-colors"><Linkedin size={20} /></a>
              <a href="#" className="hover:text-brand-400 transition-colors"><Twitter size={20} /></a>
              <a href="#" className="hover:text-brand-400 transition-colors"><Github size={20} /></a>
            </div>
          </div>

          {/* Quick Links */}
          <div>
            <h3 className="text-white font-semibold text-lg mb-4">Services</h3>
            <ul className="space-y-3 text-sm">
              <li><Link to="/services" className="hover:text-brand-400 transition-colors">E-commerce Development</Link></li>
              <li><Link to="/services" className="hover:text-brand-400 transition-colors">SaaS Platforms</Link></li>
              <li><Link to="/services" className="hover:text-brand-400 transition-colors">AI Agents</Link></li>
              <li><Link to="/learning" className="hover:text-brand-400 transition-colors">Student Learning</Link></li>
            </ul>
          </div>

          {/* Company */}
          <div>
            <h3 className="text-white font-semibold text-lg mb-4">Company</h3>
            <ul className="space-y-3 text-sm">
              <li><Link to="/about" className="hover:text-brand-400 transition-colors">About Us</Link></li>
              <li><Link to="/about" className="hover:text-brand-400 transition-colors">Our Process</Link></li>
              <li><Link to="/contact" className="hover:text-brand-400 transition-colors">Careers</Link></li>
              <li><Link to="/contact" className="hover:text-brand-400 transition-colors">Contact</Link></li>
            </ul>
          </div>

          {/* Contact Info */}
          <div>
            <h3 className="text-white font-semibold text-lg mb-4">Contact</h3>
            <ul className="space-y-4 text-sm">
              <li className="flex items-start gap-3">
                <MapPin size={18} className="text-brand-400 mt-0.5 flex-shrink-0" />
                <span>123 Innovation Dr, Suite 500<br />Bangalore, India</span>
              </li>
              <li className="flex items-center gap-3">
                <Phone size={18} className="text-brand-400 flex-shrink-0" />
                <span>+91 98765 43210</span>
              </li>
              <li className="flex items-center gap-3">
                <Mail size={18} className="text-brand-400 flex-shrink-0" />
                <span>hello@rabiit.agency</span>
              </li>
            </ul>
          </div>
        </div>

        <div className="border-t border-slate-800 mt-12 pt-8 flex flex-col md:flex-row justify-between items-center text-sm text-slate-500">
          <p>&copy; {new Date().getFullYear()} R A B II T Agency. All rights reserved.</p>
          <div className="flex space-x-6 mt-4 md:mt-0">
            <a href="#" className="hover:text-white transition-colors">Privacy Policy</a>
            <a href="#" className="hover:text-white transition-colors">Terms of Service</a>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;