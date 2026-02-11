
import React from 'react';
import { INDUSTRIES, TESTIMONIALS } from '../constants';
import { Quote } from 'lucide-react';

const Industries: React.FC = () => {
  return (
    <section id="industries" className="py-24 bg-white dark:bg-slate-950 transition-colors">
      <div className="container mx-auto px-6">
        <div className="text-center max-w-3xl mx-auto mb-16">
          <h2 className="text-brand-600 dark:text-brand-400 font-bold tracking-wide uppercase text-sm mb-3">Industries</h2>
          <h3 className="text-4xl font-bold text-gray-900 dark:text-white mb-6">Deep Domain Expertise</h3>
          <p className="text-lg text-gray-600 dark:text-slate-300">
            We understand the unique challenges of your sector. Our tailored solutions drive efficiency and innovation across industries.
          </p>
        </div>

        {/* Industries Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 mb-20" role="list">
          {INDUSTRIES.map((industry, index) => (
            <div 
              key={industry.id} 
              className={`relative group overflow-hidden rounded-2xl cursor-pointer focus-within:ring-4 focus-within:ring-brand-500 ${index % 2 === 0 ? 'lg:translate-y-8' : ''}`}
              style={{ height: '320px' }}
              role="listitem"
              tabIndex={0}
              aria-label={`Industry expertise: ${industry.name}`}
            >
              <img 
                src={industry.image} 
                alt={`${industry.name} industry`} 
                className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
                loading="lazy"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-slate-900/90 via-slate-900/20 to-transparent flex flex-col justify-end p-6 transition-all duration-300 group-hover:via-slate-900/40">
                <h4 className="text-white text-2xl font-bold transform translate-y-0 group-hover:-translate-y-2 transition-transform duration-300">{industry.name}</h4>
                <div className="h-0.5 w-12 bg-accent-400 opacity-0 group-hover:opacity-100 transition-opacity duration-300"></div>
                <p className="text-slate-300 text-sm mt-2 opacity-0 group-hover:opacity-100 transform translate-y-4 group-hover:translate-y-0 transition-all duration-300">
                  Digital solutions tailored for the {industry.name} sector.
                </p>
              </div>
            </div>
          ))}
        </div>

        {/* Testimonials */}
        <div className="bg-brand-900 dark:bg-slate-900 rounded-3xl p-8 md:p-12 relative overflow-hidden">
           {/* Decorative bg */}
           <div className="absolute top-0 right-0 -mt-10 -mr-10 w-64 h-64 bg-brand-700 rounded-full blur-3xl opacity-50"></div>
           <div className="absolute bottom-0 left-0 -mb-10 -ml-10 w-64 h-64 bg-accent-600 rounded-full blur-3xl opacity-50"></div>
           
           <div className="relative z-10 flex flex-col lg:flex-row gap-12 items-center">
              <div className="lg:w-1/3">
                 <h3 className="text-3xl font-bold text-white mb-4">Client Success Stories</h3>
                 <p className="text-brand-100 mb-6">Don't just take our word for it. See what our partners have to say about our impact.</p>
                 <a 
                   href="#contact" 
                   className="inline-block bg-white text-brand-900 px-6 py-3 rounded-lg font-bold hover:bg-brand-50 transition-colors focus:outline-none focus:ring-4 focus:ring-brand-500/50"
                   aria-label="Start your success story by contacting us"
                 >
                    Start Your Success Story
                 </a>
              </div>
              
              <div className="lg:w-2/3 grid grid-cols-1 md:grid-cols-2 gap-6">
                 {TESTIMONIALS.map((t) => (
                    <div key={t.id} className="bg-white/10 backdrop-blur-md border border-white/10 p-6 rounded-xl">
                       <Quote className="text-accent-400 mb-4" size={32} aria-hidden="true" />
                       <p className="text-white text-lg italic mb-6 leading-relaxed">"{t.quote}"</p>
                       <div className="flex items-center gap-3">
                          <div className="w-10 h-10 bg-brand-200 rounded-full flex items-center justify-center font-bold text-brand-800" aria-hidden="true">
                             {t.author.charAt(0)}
                          </div>
                          <div>
                             <p className="text-white font-bold text-sm">{t.author}</p>
                             <p className="text-brand-300 text-xs">{t.role}, {t.company}</p>
                          </div>
                       </div>
                    </div>
                 ))}
              </div>
           </div>
        </div>
      </div>
    </section>
  );
};

export default Industries;
