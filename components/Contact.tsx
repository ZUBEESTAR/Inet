
import React, { useState } from 'react';
import { Mail, Phone, MapPin, Send, CheckCircle, AlertCircle, Loader2 } from 'lucide-react';

const Contact: React.FC = () => {
  const [formData, setFormData] = useState({
    firstName: '',
    lastName: '',
    email: '',
    service: 'Software Development',
    message: ''
  });
  
  const [errors, setErrors] = useState<Record<string, string>>({});
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [isSuccess, setIsSuccess] = useState(false);

  const validate = () => {
    const newErrors: Record<string, string> = {};
    if (!formData.firstName.trim()) newErrors.firstName = 'First name is required';
    if (!formData.lastName.trim()) newErrors.lastName = 'Last name is required';
    if (!formData.email.trim()) {
      newErrors.email = 'Email address is required';
    } else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(formData.email)) {
      newErrors.email = 'Please enter a valid email address';
    }
    if (!formData.message.trim()) newErrors.message = 'Message is required';
    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsSuccess(false);
    if (!validate()) return;
    setIsSubmitting(true);
    await new Promise(resolve => setTimeout(resolve, 2000));
    setIsSubmitting(false);
    setIsSuccess(true);
    setFormData({
      firstName: '',
      lastName: '',
      email: '',
      service: 'Software Development',
      message: ''
    });
    setErrors({});
    setTimeout(() => setIsSuccess(false), 5000);
  };

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement | HTMLTextAreaElement>) => {
    const { name, value } = e.target;
    setFormData(prev => ({ ...prev, [name]: value }));
    if (errors[name]) {
      setErrors(prev => {
        const newErrors = { ...prev };
        delete newErrors[name];
        return newErrors;
      });
    }
  };

  return (
    <section id="contact" className="py-24 bg-gray-50 dark:bg-slate-950 transition-colors">
      <div className="container mx-auto px-6">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-24 items-start">
          
          {/* Contact Info */}
          <div>
            <h2 className="text-brand-600 dark:text-brand-400 font-bold tracking-wide uppercase text-sm mb-3">Get in Touch</h2>
            <h3 className="text-4xl md:text-5xl font-bold text-gray-900 dark:text-white mb-6">Let's Build Something<br />Extraordinary.</h3>
            <p className="text-lg text-gray-600 dark:text-slate-300 mb-10 leading-relaxed">
              Have a project in mind? We'd love to hear about it. Send us a message and our team will get back to you within 24 hours.
            </p>

            <div className="space-y-8">
              <ContactInfoItem 
                icon={Mail} 
                label="Email Us" 
                value="support@inetsolutionsindore.in" 
                href="mailto:support@inetsolutionsindore.in" 
              />
              <ContactInfoItem 
                icon={Phone} 
                label="Call Us" 
                value="+91 8839524799" 
                href="tel:+918839524799" 
                subValue="+91 9826435007"
              />
              <ContactInfoItem 
                icon={MapPin} 
                label="Visit Us" 
                value="Indore, Madhya Pradesh, India" 
                href="#" 
              />
            </div>
          </div>

          {/* Contact Form */}
          <div className="bg-white dark:bg-slate-900 rounded-3xl shadow-xl dark:shadow-2xl dark:shadow-black/50 border border-gray-100 dark:border-slate-800 p-8 md:p-10 relative overflow-hidden">
             {/* Decorative */}
             <div className="absolute top-0 right-0 w-32 h-32 bg-brand-500/10 rounded-bl-full pointer-events-none"></div>

            <h3 className="text-2xl font-bold text-gray-900 dark:text-white mb-8">Send a Message</h3>
            
            {isSuccess && (
              <div role="alert" className="mb-6 bg-green-50 dark:bg-green-900/30 border border-green-200 dark:border-green-800 rounded-xl p-4 flex items-start gap-3 animate-fade-in-up">
                <CheckCircle className="text-green-500 dark:text-green-400 flex-shrink-0 mt-0.5" size={20} />
                <div>
                  <h4 className="font-semibold text-green-800 dark:text-green-200 text-sm">Message Sent!</h4>
                  <p className="text-green-700 dark:text-green-300 text-sm mt-1">We'll be in touch shortly.</p>
                </div>
              </div>
            )}

            <form onSubmit={handleSubmit} className="space-y-5" noValidate>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
                <InputField 
                  label="First Name" 
                  name="firstName" 
                  id="firstName"
                  value={formData.firstName} 
                  onChange={handleChange} 
                  error={errors.firstName} 
                  placeholder="Jane"
                  required
                />
                <InputField 
                  label="Last Name" 
                  name="lastName" 
                  id="lastName"
                  value={formData.lastName} 
                  onChange={handleChange} 
                  error={errors.lastName} 
                  placeholder="Doe"
                  required
                />
              </div>
              
              <InputField 
                label="Email Address" 
                name="email" 
                id="email"
                type="email"
                value={formData.email} 
                onChange={handleChange} 
                error={errors.email} 
                placeholder="jane@company.com"
                required
              />

              <div>
                <label htmlFor="service" className="block text-sm font-semibold text-gray-700 dark:text-gray-300 mb-2">Service Interest</label>
                <div className="relative">
                   <select 
                    name="service"
                    id="service"
                    value={formData.service}
                    onChange={handleChange}
                    className="w-full px-4 py-3.5 rounded-xl bg-gray-50 dark:bg-slate-800 border border-gray-200 dark:border-slate-700 focus:border-brand-500 focus:ring-2 focus:ring-brand-200 dark:focus:ring-brand-900 outline-none transition-all appearance-none text-gray-900 dark:text-white"
                    aria-label="Select the service you are interested in"
                  >
                    <option>Software Development</option>
                    <option>AI & Machine Learning</option>
                    <option>Cloud Services</option>
                    <option>Data Analytics</option>
                    <option>Mobile App Development</option>
                    <option>Other</option>
                  </select>
                  <div className="absolute right-4 top-1/2 -translate-y-1/2 pointer-events-none text-gray-500">
                     <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="m6 9 6 6 6-6"/></svg>
                  </div>
                </div>
              </div>

              <div>
                <label htmlFor="message" className="block text-sm font-semibold text-gray-700 dark:text-gray-300 mb-2">Message</label>
                <textarea 
                  name="message"
                  id="message"
                  value={formData.message}
                  onChange={handleChange}
                  rows={4} 
                  className={`w-full px-4 py-3.5 rounded-xl bg-gray-50 dark:bg-slate-800 border ${errors.message ? 'border-red-300 focus:border-red-500 focus:ring-red-200' : 'border-gray-200 dark:border-slate-700 focus:border-brand-500 focus:ring-brand-200 dark:focus:ring-brand-900'} focus:ring-2 outline-none transition-all text-gray-900 dark:text-white resize-none`}
                  placeholder="Tell us about your project..."
                  aria-invalid={!!errors.message}
                  aria-describedby={errors.message ? "message-error" : undefined}
                ></textarea>
                 {errors.message && <p id="message-error" className="mt-1 text-xs text-red-500 flex items-center gap-1"><AlertCircle size={12} /> {errors.message}</p>}
              </div>

              <button 
                type="submit" 
                disabled={isSubmitting}
                className="w-full bg-brand-600 hover:bg-brand-500 disabled:bg-brand-400 disabled:cursor-not-allowed text-white font-bold py-4 rounded-xl shadow-lg hover:shadow-brand-500/30 transition-all flex items-center justify-center gap-2 mt-4 focus:outline-none focus:ring-4 focus:ring-brand-500/50"
                aria-label={isSubmitting ? "Sending message" : "Send message"}
              >
                {isSubmitting ? (
                  <>Sending... <Loader2 className="animate-spin" size={20} /></>
                ) : (
                  <>Send Message <Send size={20} /></>
                )}
              </button>
            </form>
          </div>
        </div>
      </div>
    </section>
  );
};

const ContactInfoItem: React.FC<{ icon: any, label: string, value: string, href: string, subValue?: string }> = ({ icon: Icon, label, value, href, subValue }) => (
   <div className="flex items-start gap-5">
      <div className="bg-white dark:bg-slate-800 p-4 rounded-2xl text-brand-600 dark:text-brand-400 shadow-sm border border-gray-100 dark:border-slate-700 flex-shrink-0">
         <Icon size={24} aria-hidden="true" />
      </div>
      <div>
         <h4 className="font-bold text-gray-900 dark:text-white text-lg">{label}</h4>
         <a 
           href={href} 
           className="text-gray-600 dark:text-slate-400 hover:text-brand-600 dark:hover:text-brand-400 transition-colors block mt-1 focus:outline-none focus:underline"
           aria-label={`${label}: ${value}`}
         >
            {value}
         </a>
         {subValue && (
             <a 
               href={href} 
               className="text-gray-600 dark:text-slate-400 hover:text-brand-600 dark:hover:text-brand-400 transition-colors block focus:outline-none focus:underline"
               aria-label={`${label}: ${subValue}`}
             >
               {subValue}
            </a>
         )}
      </div>
   </div>
);

const InputField: React.FC<any> = ({ label, error, id, ...props }) => (
   <div>
      <label htmlFor={id} className="block text-sm font-semibold text-gray-700 dark:text-gray-300 mb-2">{label}</label>
      <input 
         id={id}
         {...props}
         className={`w-full px-4 py-3.5 rounded-xl bg-gray-50 dark:bg-slate-800 border ${error ? 'border-red-300 focus:border-red-500 focus:ring-red-200' : 'border-gray-200 dark:border-slate-700 focus:border-brand-500 focus:ring-brand-200 dark:focus:ring-brand-900'} focus:ring-2 outline-none transition-all text-gray-900 dark:text-white`}
         aria-invalid={!!error}
         aria-describedby={error ? `${id}-error` : undefined}
      />
      {error && <p id={`${id}-error`} className="mt-1 text-xs text-red-500 flex items-center gap-1"><AlertCircle size={12} /> {error}</p>}
   </div>
);

export default Contact;
