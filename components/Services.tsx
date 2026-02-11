
import React, { useState, useEffect } from 'react';
import * as LucideIcons from 'lucide-react';
import { SERVICES } from '../constants';
import { ServiceItem } from '../types';
import { configService } from '../services/configService';

const Services: React.FC = () => {
  const [activeServices, setActiveServices] = useState<ServiceItem[]>([]);

  useEffect(() => {
    const updateServices = () => {
      const config = configService.getConfig();
      const filtered = SERVICES.filter(service => config.activeServices[service.id]);
      setActiveServices(filtered);
    };

    updateServices();
    window.addEventListener('configChange', updateServices);
    return () => window.removeEventListener('configChange', updateServices);
  }, []);

  return (
    <section id="services" className="py-24 bg-gray-50 dark:bg-slate-900 transition-colors">
      <div className="container mx-auto px-6">
        <div className="flex flex-col md:flex-row justify-between items-end mb-16 gap-6">
          <div className="max-w-2xl">
            <h2 className="text-brand-600 dark:text-brand-400 font-bold tracking-wide uppercase text-sm mb-3">Our Expertise</h2>
            <h3 className="text-4xl md:text-5xl font-bold text-gray-900 dark:text-white mb-6">
              Solutions Designed for <span className="text-transparent bg-clip-text bg-gradient-to-r from-brand-600 to-accent-500">Impact</span>
            </h3>
            <p className="text-lg text-gray-600 dark:text-slate-300">
              We leverage cutting-edge technologies to build systems that are robust, scalable, and ready for tomorrow.
            </p>
          </div>
          <a 
            href="#contact" 
            className="hidden md:flex items-center gap-2 text-brand-600 dark:text-brand-400 font-semibold hover:gap-3 transition-all focus:outline-none focus:ring-2 focus:ring-brand-500 rounded-lg px-2 py-1"
            aria-label="View all services and contact us"
          >
            View All Services <LucideIcons.ArrowRight size={20} />
          </a>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 lg:gap-8">
          {activeServices.length > 0 ? (
            activeServices.map((service, index) => (
              <ServiceCard key={service.id} service={service} index={index} />
            ))
          ) : (
            <div className="col-span-full text-center py-12 text-gray-500">
              No services currently available.
            </div>
          )}
        </div>
        
        <div className="mt-12 text-center md:hidden">
           <a 
            href="#contact" 
            className="inline-flex items-center gap-2 text-brand-600 dark:text-brand-400 font-semibold focus:outline-none focus:ring-2 focus:ring-brand-500 rounded-lg px-4 py-2"
          >
            View All Services <LucideIcons.ArrowRight size={20} />
          </a>
        </div>
      </div>
    </section>
  );
};

const ServiceCard: React.FC<{ service: ServiceItem, index: number }> = ({ service, index }) => {
  // Safe icon lookup with multiple fallbacks
  // If imported as * as LucideIcons, it might be an object containing exports
  const IconComponent = 
    (LucideIcons as any)[service.iconName] || 
    (LucideIcons as any)['CircleHelp'] || 
    (LucideIcons as any)['HelpCircle'] ||
    // Fallback if named export lookup fails completely (should not happen with valid lib)
    null;

  if (!IconComponent) {
      return null;
  }

  return (
    <div 
      className="group relative bg-white dark:bg-slate-800 rounded-2xl p-8 shadow-sm hover:shadow-xl transition-all duration-300 border border-gray-100 dark:border-slate-700 overflow-hidden"
      tabIndex={0}
      role="article"
      aria-label={service.title}
    >
      <div className="absolute top-0 right-0 p-8 opacity-5 group-hover:opacity-10 transition-opacity transform group-hover:scale-110 duration-500 pointer-events-none">
         <IconComponent size={120} className="text-brand-600 dark:text-white" />
      </div>
      
      <div className="relative z-10">
        <div className="w-12 h-12 bg-brand-50 dark:bg-brand-900/30 rounded-xl flex items-center justify-center mb-6 group-hover:bg-brand-600 group-hover:scale-110 transition-all duration-300">
          <IconComponent className="text-brand-600 dark:text-brand-400 group-hover:text-white transition-colors duration-300" size={24} />
        </div>
        
        <h4 className="text-xl font-bold text-gray-900 dark:text-white mb-3 group-hover:text-brand-600 dark:group-hover:text-brand-400 transition-colors">
          {service.title}
        </h4>
        
        <p className="text-gray-600 dark:text-slate-400 leading-relaxed mb-6">
          {service.description}
        </p>
        
        <div className="flex items-center text-sm font-semibold text-gray-900 dark:text-white opacity-0 transform translate-y-2 group-hover:opacity-100 group-hover:translate-y-0 transition-all duration-300">
          Learn more <LucideIcons.ChevronRight size={16} className="ml-1 text-brand-500" />
        </div>
      </div>
      
      <div className="absolute bottom-0 left-0 w-full h-1 bg-gradient-to-r from-brand-500 to-accent-500 transform scale-x-0 group-hover:scale-x-100 transition-transform duration-300 origin-left"></div>
    </div>
  );
};

export default Services;
