
import React, { useEffect, useState, useRef } from 'react';
import { ArrowRight, Trophy, Users } from 'lucide-react';

interface AnimatedCounterProps {
  end: number;
  duration?: number;
  suffix?: string;
  label: string;
}

const AnimatedCounter: React.FC<AnimatedCounterProps> = ({ end, duration = 2000, suffix = '', label }) => {
  const [count, setCount] = useState(0);
  const [isVisible, setIsVisible] = useState(false);
  const ref = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setIsVisible(true);
          observer.disconnect();
        }
      },
      { threshold: 0.1 }
    );

    if (ref.current) observer.observe(ref.current);
    return () => observer.disconnect();
  }, []);

  useEffect(() => {
    if (!isVisible) return;
    let startTime: number | null = null;
    let animationFrameId: number;

    const animate = (timestamp: number) => {
      if (!startTime) startTime = timestamp;
      const progress = timestamp - startTime;
      const percentage = Math.min(progress / duration, 1);
      const ease = 1 - Math.pow(1 - percentage, 4);
      
      setCount(Math.floor(end * ease));

      if (progress < duration) {
        animationFrameId = requestAnimationFrame(animate);
      } else {
        setCount(end);
      }
    };
    animationFrameId = requestAnimationFrame(animate);
    return () => cancelAnimationFrame(animationFrameId);
  }, [end, duration, isVisible]);

  return (
    <div 
      ref={ref} 
      className="text-center p-6 bg-gray-50 dark:bg-slate-800 rounded-2xl hover:shadow-lg transition-all duration-300 border border-gray-100 dark:border-slate-700"
      role="group"
      aria-label={`${label}: ${end}${suffix}`}
    >
      <div className="text-4xl md:text-5xl font-extrabold text-transparent bg-clip-text bg-gradient-to-r from-brand-600 to-accent-500 mb-2" aria-hidden="true">
        {count}{suffix}
      </div>
      <div className="text-sm font-semibold text-gray-500 dark:text-gray-400 uppercase tracking-wider">{label}</div>
    </div>
  );
};

const About: React.FC = () => {
  return (
    <section id="about" className="py-24 bg-white dark:bg-slate-900 overflow-hidden transition-colors">
      <div className="container mx-auto px-6">
        <div className="flex flex-col lg:flex-row items-center gap-16">
          
          <div className="lg:w-1/2 order-2 lg:order-1">
             <div className="grid grid-cols-2 gap-4">
                <div className="space-y-4 mt-8">
                   <img 
                    src="https://picsum.photos/600/800?random=20" 
                    alt="Our modern office space" 
                    className="rounded-2xl shadow-lg w-full h-64 object-cover" 
                    loading="lazy"
                   />
                   <div className="bg-brand-600 p-6 rounded-2xl text-white shadow-lg">
                      <Trophy size={32} className="mb-4 text-accent-300" aria-hidden="true" />
                      <div className="font-bold text-2xl mb-1">Award Winning</div>
                      <p className="text-brand-100 text-sm">Recognized for excellence in digital innovation.</p>
                   </div>
                </div>
                <div className="space-y-4">
                   <div className="bg-gray-100 dark:bg-slate-800 p-6 rounded-2xl">
                      <Users size={32} className="mb-4 text-brand-600" aria-hidden="true" />
                      <div className="font-bold text-2xl mb-1 text-gray-900 dark:text-white">Expert Team</div>
                      <p className="text-gray-500 dark:text-gray-400 text-sm">50+ Senior Developers & Engineers.</p>
                   </div>
                   <img 
                    src="https://picsum.photos/600/800?random=21" 
                    alt="Team meeting and collaboration" 
                    className="rounded-2xl shadow-lg w-full h-64 object-cover" 
                    loading="lazy"
                   />
                </div>
             </div>
          </div>

          <div className="lg:w-1/2 order-1 lg:order-2">
            <h2 className="text-brand-600 dark:text-brand-400 font-bold tracking-wide uppercase text-sm mb-3">About Us</h2>
            <h3 className="text-3xl md:text-4xl font-bold text-gray-900 dark:text-white mb-6 leading-tight">
              Architecting the Digital Future Since 2010
            </h3>
            <p className="text-lg text-gray-600 dark:text-slate-300 mb-6">
              At InetSolutions, we are more than just developers; we are strategic partners in your digital transformation journey. Our mission is to bridge the gap between complex technology and business value.
            </p>
            <p className="text-gray-600 dark:text-slate-400 mb-8 leading-relaxed">
              Headquartered in Indore, India, we have expanded our footprint globally, serving clients from Silicon Valley startups to Fortune 500 enterprises. We believe in code that performs, design that inspires, and relationships that last.
            </p>

            <div className="grid grid-cols-2 sm:grid-cols-3 gap-4 mb-8">
               <AnimatedCounter end={150} suffix="+" label="Projects" />
               <AnimatedCounter end={14} suffix="+" label="Years" />
               <AnimatedCounter end={100} suffix="+" label="Clients" />
            </div>

            <a 
              href="#contact" 
              className="inline-flex items-center justify-center bg-gray-900 dark:bg-white text-white dark:text-gray-900 hover:bg-gray-800 dark:hover:bg-gray-100 px-8 py-3 rounded-lg font-semibold transition-all hover:shadow-lg focus:outline-none focus:ring-4 focus:ring-brand-500/50"
              aria-label="Partner with us"
            >
              Partner With Us <ArrowRight className="ml-2" size={18} />
            </a>
          </div>
        </div>
      </div>
    </section>
  );
};

export default About;
