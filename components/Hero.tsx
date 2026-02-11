
import React from 'react';
import { ChevronRight, ArrowRight, Code2, Globe, Cpu } from 'lucide-react';

const Hero: React.FC = () => {
  const handleNav = (e: React.MouseEvent<HTMLAnchorElement>, href: string) => {
    e.preventDefault();
    const isHomePage = window.location.hash === '#/' || window.location.hash === '';
    
    if (isHomePage) {
        const element = document.querySelector(href);
        if (element) {
            element.scrollIntoView({ behavior: 'smooth' });
        }
    } else {
        try {
            window.location.hash = '/';
            setTimeout(() => {
                const element = document.querySelector(href);
                if (element) {
                    element.scrollIntoView({ behavior: 'smooth' });
                }
            }, 100);
        } catch (err) {
            console.error(err);
        }
    }
  };

  return (
    <section id="home" className="relative min-h-screen flex items-center bg-slate-900 overflow-hidden pt-32 pb-20">
      {/* Abstract Background Shapes */}
      <div className="absolute top-0 left-0 w-full h-full overflow-hidden z-0 pointer-events-none">
        <div className="absolute top-[-10%] right-[-5%] w-[500px] h-[500px] bg-brand-600/20 rounded-full blur-[120px] animate-pulse"></div>
        <div className="absolute bottom-[-10%] left-[-10%] w-[600px] h-[600px] bg-accent-500/10 rounded-full blur-[100px]"></div>
      </div>

      <div className="container mx-auto px-6 relative z-10 grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
        {/* Text Content */}
        <div className="max-w-3xl">
          <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-white/5 border border-white/10 text-brand-300 text-xs font-bold uppercase tracking-wider mb-8 backdrop-blur-sm shadow-lg">
            <span className="w-2 h-2 rounded-full bg-accent-400 animate-pulse"></span>
            Next-Gen Digital Transformation
          </div>
          
          <h1 className="text-5xl sm:text-6xl lg:text-7xl font-extrabold text-white leading-tight mb-8 tracking-tight">
            Build the <span className="text-transparent bg-clip-text bg-gradient-to-r from-brand-400 to-accent-400">Future</span> of Your Enterprise
          </h1>
          
          <p className="text-lg md:text-xl text-slate-300 mb-10 leading-relaxed max-w-xl">
            We engineer scalable cloud platforms, intelligent AI systems, and seamless digital experiences that drive measurable growth.
          </p>
          
          <div className="flex flex-col sm:flex-row gap-5">
            <a 
              href="#contact" 
              onClick={(e) => handleNav(e, '#contact')}
              className="group bg-brand-600 hover:bg-brand-500 text-white px-8 py-4 rounded-full font-bold text-base transition-all flex items-center justify-center gap-2 shadow-lg shadow-brand-900/20 focus:outline-none focus:ring-4 focus:ring-brand-500/50 hover:-translate-y-1 cursor-pointer"
              aria-label="Start your project"
            >
              Start Your Project
              <ArrowRight size={18} className="group-hover:translate-x-1 transition-transform" />
            </a>
            <a 
              href="#services" 
              onClick={(e) => handleNav(e, '#services')}
              className="group bg-white/5 hover:bg-white/10 border border-white/10 text-white px-8 py-4 rounded-full font-bold text-base transition-all flex items-center justify-center backdrop-blur-sm focus:outline-none focus:ring-4 focus:ring-white/30 hover:-translate-y-1 cursor-pointer"
              aria-label="Explore our services"
            >
              Explore Services
            </a>
          </div>

          <div className="mt-14 pt-8 border-t border-white/10 flex items-center gap-6 text-slate-400 text-sm font-medium">
            <div className="flex -space-x-3">
               {[1,2,3,4].map(i => (
                 <div key={i} className="w-10 h-10 rounded-full border-2 border-slate-900 bg-slate-800 flex items-center justify-center text-xs text-white overflow-hidden ring-2 ring-transparent hover:ring-brand-500 transition-all">
                   <img src={`https://picsum.photos/100/100?random=${i+10}`} alt={`User ${i}`} className="w-full h-full object-cover opacity-80 hover:opacity-100 transition-opacity" />
                 </div>
               ))}
            </div>
            <div className="flex flex-col">
               <span className="text-white font-bold">100+ Innovative Companies</span>
               <span className="text-xs text-slate-500">Trust InetSolutions</span>
            </div>
          </div>
        </div>

        {/* Visual Content */}
        <div className="relative hidden lg:block perspective-1000">
           <div className="relative z-10 bg-slate-800/50 backdrop-blur-xl border border-white/10 rounded-3xl p-8 shadow-2xl transform rotate-[-2deg] hover:rotate-0 transition-transform duration-700 ease-out group">
              <div className="flex items-center gap-2 mb-6 border-b border-white/5 pb-4">
                 <div className="w-3 h-3 rounded-full bg-red-500/80"></div>
                 <div className="w-3 h-3 rounded-full bg-yellow-500/80"></div>
                 <div className="w-3 h-3 rounded-full bg-green-500/80"></div>
                 <div className="ml-auto text-xs text-slate-400 font-mono flex items-center gap-2">
                    <Code2 size={12} /> system_architecture.tsx
                 </div>
              </div>
              <div className="space-y-4 font-mono text-sm leading-relaxed">
                 <div className="flex gap-4">
                    <span className="text-slate-600 select-none">01</span>
                    <span className="text-brand-300">import</span> <span className="text-white">{`{ AI, Cloud }`}</span> <span className="text-brand-300">from</span> <span className="text-accent-300">'@inetsolutions/core'</span>;
                 </div>
                 <div className="flex gap-4">
                    <span className="text-slate-600 select-none">02</span>
                 </div>
                 <div className="flex gap-4">
                    <span className="text-slate-600 select-none">03</span>
                    <span className="text-brand-300">const</span> <span className="text-yellow-300">transformBusiness</span> <span className="text-brand-300">=</span> <span className="text-brand-300">async</span> () <span className="text-brand-300">{`=>`}</span> <span className="text-white">{`{`}</span>
                 </div>
                 <div className="flex gap-4">
                    <span className="text-slate-600 select-none">04</span>
                    <span className="ml-4 text-brand-300">await</span> <span className="text-blue-300">Cloud</span>.<span className="text-yellow-300">deploy</span>(<span className="text-accent-300">'Scalable_Infrastructure'</span>);
                 </div>
                 <div className="flex gap-4">
                    <span className="text-slate-600 select-none">05</span>
                    <span className="ml-4 text-brand-300">const</span> <span className="text-white">insights</span> <span className="text-brand-300">=</span> <span className="text-blue-300">AI</span>.<span className="text-yellow-300">analyze</span>(<span className="text-accent-300">'Big_Data'</span>);
                 </div>
                 <div className="flex gap-4">
                    <span className="text-slate-600 select-none">06</span>
                    <span className="ml-4 text-brand-300">return</span> <span className="text-white">insights</span>.<span className="text-yellow-300">optimizeRevenue</span>();
                 </div>
                 <div className="flex gap-4">
                    <span className="text-slate-600 select-none">07</span>
                    <span className="text-white">{`}`}</span>;
                 </div>
              </div>
              
              {/* Highlight Overlay */}
              <div className="absolute inset-0 bg-gradient-to-tr from-brand-500/10 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-700 pointer-events-none rounded-3xl"></div>
           </div>

           {/* Floating Cards */}
           <div className="absolute -right-8 top-20 bg-slate-800/80 backdrop-blur-md border border-white/10 p-5 rounded-2xl shadow-xl animate-bounce" style={{ animationDuration: '3s' }}>
              <div className="bg-brand-500/20 p-2 rounded-lg inline-block mb-2">
                 <Globe className="text-brand-400" size={24} />
              </div>
              <div className="text-sm text-white font-bold">Global Scale</div>
              <div className="text-[10px] text-slate-300 font-mono">99.99% Uptime</div>
           </div>
           
           <div className="absolute -left-4 bottom-20 bg-slate-800/80 backdrop-blur-md border border-white/10 p-5 rounded-2xl shadow-xl animate-bounce" style={{ animationDuration: '4s', animationDelay: '1s' }}>
              <div className="bg-accent-500/20 p-2 rounded-lg inline-block mb-2">
                 <Cpu className="text-accent-400" size={24} />
              </div>
              <div className="text-sm text-white font-bold">AI Powered</div>
              <div className="text-[10px] text-slate-300 font-mono">Automated Insights</div>
           </div>
        </div>
      </div>
    </section>
  );
};

export default Hero;
