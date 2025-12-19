import React, { useState, useEffect } from 'react';
import { Menu, X, LogIn, Loader2 } from 'lucide-react';
import { Link, useLocation } from 'react-router-dom';
import { NAV_ITEMS, RABBIT_LOGO } from '../constants';

const Navbar: React.FC = () => {
  const [isOpen, setIsOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const [user, setUser] = useState<{name: string, photo: string} | null>(null);
  const [isLoggingIn, setIsLoggingIn] = useState(false);
  const location = useLocation();

  const toggleMenu = () => setIsOpen(!isOpen);
  const isActive = (path: string) => location.pathname === path;

  // Detect scroll for styling changes
  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 20);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const handleLogin = () => {
    setIsLoggingIn(true);
    // Simulate Google Login Delay
    setTimeout(() => {
      setUser({
        name: "Student User",
        photo: "https://lh3.googleusercontent.com/a/default-user" 
      });
      setIsLoggingIn(false);
    }, 1500);
  };

  const handleLogout = () => {
    setUser(null);
  };

  return (
    <nav 
      className={`fixed w-full z-50 transition-all duration-300 ${
        scrolled 
          ? 'bg-white/80 backdrop-blur-md border-b border-brand-100 shadow-sm py-2' 
          : 'bg-transparent py-4'
      }`}
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center h-16">
          {/* Logo */}
          <Link to="/" className="flex-shrink-0 flex items-center gap-3 group">
            <div className="w-12 h-12 rounded-xl bg-white/10 p-1 flex items-center justify-center transition-transform group-hover:scale-110">
               <img src={RABBIT_LOGO} alt="R A B II T Logo" className="w-full h-full object-contain drop-shadow-lg" />
            </div>
            <span className={`font-display font-bold text-lg leading-tight tracking-tight transition-colors ${scrolled || location.pathname !== '/' ? 'text-slate-900' : 'text-slate-900 lg:text-white'}`}>
              R A B II T<br/>
              <span className="text-brand-500 text-sm font-normal">Agency Innovation</span>
            </span>
          </Link>

          {/* Desktop Menu */}
          <div className="hidden md:flex space-x-6 items-center">
            {NAV_ITEMS.map((item) => (
              <Link
                key={item.path}
                to={item.path}
                className={`text-sm font-medium transition-all duration-200 relative group ${
                  isActive(item.path)
                    ? 'text-brand-500'
                    : scrolled || location.pathname !== '/' ? 'text-slate-600 hover:text-brand-500' : 'text-slate-200 hover:text-white'
                }`}
              >
                {item.label}
                <span className={`absolute -bottom-1 left-0 w-0 h-0.5 bg-brand-500 transition-all duration-300 group-hover:w-full ${isActive(item.path) ? 'w-full' : ''}`}></span>
              </Link>
            ))}
            
            {/* Google Auth Button Simulation */}
            {user ? (
               <div className="flex items-center gap-2 pl-4 border-l border-slate-300/30">
                 <div className="w-8 h-8 rounded-full bg-brand-500 text-white flex items-center justify-center font-bold">
                    {user.name.charAt(0)}
                 </div>
                 <button onClick={handleLogout} className="text-xs font-medium text-slate-500 hover:text-red-500">Sign Out</button>
               </div>
            ) : (
              <button
                onClick={handleLogin}
                disabled={isLoggingIn}
                className="bg-white text-slate-900 px-4 py-2 rounded-full text-sm font-semibold hover:bg-slate-100 transition-all shadow-md flex items-center gap-2"
              >
                {isLoggingIn ? <Loader2 size={16} className="animate-spin" /> : <img src="https://www.svgrepo.com/show/475656/google-color.svg" alt="G" className="w-4 h-4" />}
                {isLoggingIn ? 'Verifying...' : 'Sign in'}
              </button>
            )}
          </div>

          {/* Mobile Menu Button */}
          <div className="md:hidden flex items-center">
            <button
              onClick={toggleMenu}
              className={`focus:outline-none p-2 rounded-lg transition-colors ${scrolled || location.pathname !== '/' ? 'text-slate-800 hover:bg-slate-100' : 'text-white hover:bg-white/10'}`}
            >
              {isOpen ? <X size={28} /> : <Menu size={28} />}
            </button>
          </div>
        </div>
      </div>

      {/* Mobile Menu Dropdown */}
      {isOpen && (
        <div className="md:hidden bg-white/95 backdrop-blur-xl border-t border-slate-100 absolute w-full shadow-2xl animate-fade-in">
          <div className="px-4 pt-4 pb-8 space-y-2">
            {NAV_ITEMS.map((item) => (
              <Link
                key={item.path}
                to={item.path}
                onClick={() => setIsOpen(false)}
                className={`block px-4 py-3 rounded-xl text-base font-medium transition-all ${
                  isActive(item.path)
                    ? 'bg-brand-50 text-brand-600'
                    : 'text-slate-600 hover:bg-slate-50 hover:text-brand-600'
                }`}
              >
                {item.label}
              </Link>
            ))}
            <div className="pt-4 px-2">
               <button
                onClick={() => { handleLogin(); setIsOpen(false); }}
                className="w-full flex justify-center items-center gap-2 bg-slate-900 text-white px-4 py-3.5 rounded-xl font-semibold shadow-lg active:scale-95 transition-transform"
              >
                 <img src="https://www.svgrepo.com/show/475656/google-color.svg" alt="G" className="w-4 h-4 bg-white rounded-full p-0.5" />
                 Sign in with Google
              </button>
            </div>
          </div>
        </div>
      )}
    </nav>
  );
};

export default Navbar;