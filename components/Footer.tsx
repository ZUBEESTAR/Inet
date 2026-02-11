
import React from 'react';
import { Linkedin, Twitter, Facebook, Instagram } from 'lucide-react';

const Footer: React.FC = () => {
  return (
    <footer className="bg-brand-950 text-white py-16 border-t border-brand-900/50">
      <div className="container mx-auto px-6">
        <div className="flex flex-col lg:flex-row justify-between items-start lg:items-center mb-12 gap-8">
          <div className="flex items-center gap-4">
             <div className="w-12 h-12 relative flex-shrink-0">
                <svg viewBox="0 0 100 100" className="w-full h-full" fill="none" xmlns="http://www.w3.org/2000/svg">
                    <defs>
                        <linearGradient id="logoGradientFooter" x1="0%" y1="0%" x2="100%" y2="100%">
                            <stop offset="0%" stopColor="#818cf8" />
                            <stop offset="100%" stopColor="#6366f1" />
                        </linearGradient>
                    </defs>
                    <path d="M20 65 Q 50 100 90 55" stroke="#ffffff" strokeWidth="5" strokeLinecap="round" fill="none" />
                    <path d="M15 55 Q 50 15 90 45" stroke="#6366f1" strokeWidth="5" strokeLinecap="round" fill="none" opacity="0.9" />
                    <circle cx="50" cy="25" r="10" fill="url(#logoGradientFooter)" />
                    <path d="M42 45 H58 V80 C58 85 55 88 50 88 C45 88 42 85 42 80 V45 Z" fill="url(#logoGradientFooter)" />
                </svg>
             </div>
             <div>
                 <span className="text-2xl font-bold tracking-tight leading-none text-white block">
                  Inet<span className="text-brand-500">Solutions</span>
                </span>
                <span className="text-xs font-medium text-brand-300 tracking-wider uppercase mt-1 block">
                    Web Development Experts
                </span>
             </div>
          </div>
          
          <div className="flex gap-4">
            <SocialButton icon={Linkedin} href="#" />
            <SocialButton icon={Twitter} href="#" />
            <SocialButton icon={Facebook} href="#" />
            <SocialButton icon={Instagram} href="#" />
          </div>
        </div>
        
        <div className="border-t border-brand-900 pt-8 flex flex-col md:flex-row justify-between items-center text-sm text-brand-300/60">
          <p>&copy; {new Date().getFullYear()} InetSolutions. All rights reserved.</p>
          <div className="flex gap-8 mt-4 md:mt-0 font-medium">
            <a href="#" className="hover:text-white transition-colors">Privacy Policy</a>
            <a href="#" className="hover:text-white transition-colors">Terms of Service</a>
            <a href="#" className="hover:text-white transition-colors">Cookies</a>
          </div>
        </div>
      </div>
    </footer>
  );
};

const SocialButton: React.FC<{ icon: any, href: string }> = ({ icon: Icon, href }) => (
  <a 
    href={href} 
    className="w-10 h-10 rounded-full bg-brand-900 flex items-center justify-center text-brand-200 hover:bg-brand-500 hover:text-white transition-all duration-300 transform hover:scale-110"
    aria-label="Social Link"
  >
    <Icon size={18} />
  </a>
);

export default Footer;
