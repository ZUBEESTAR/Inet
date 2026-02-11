
import { ServiceItem, IndustryItem, Testimonial } from './types';

export const NAV_LINKS = [
  { name: 'Home', href: '#home' },
  { name: 'Services', href: '#services' },
  { name: 'About', href: '#about' },
  { name: 'Contact', href: '#contact' },
];

export const SERVICES: ServiceItem[] = [
  {
    id: 's1',
    title: 'AI & Machine Learning',
    description: 'Leverage generative AI and predictive analytics to automate processes and gain actionable insights.',
    iconName: 'BrainCircuit',
  },
  {
    id: 's2',
    title: 'Cloud Transformation',
    description: 'Secure, scalable cloud migration and infrastructure management on AWS, Azure, and Google Cloud.',
    iconName: 'CloudCog',
  },
  {
    id: 's3',
    title: 'Enterprise Software',
    description: 'Custom ERP, CRM, and SCM solutions tailored to optimize your specific business workflows.',
    iconName: 'Building2',
  },
  {
    id: 's4',
    title: 'Mobile App Development',
    description: 'Native and cross-platform mobile applications that deliver superior user experiences.',
    iconName: 'Smartphone',
  },
  {
    id: 's5',
    title: 'Data Analytics',
    description: 'Turn raw data into strategic assets with our advanced big data and visualization services.',
    iconName: 'BarChart',
  },
  {
    id: 's6',
    title: 'Cybersecurity',
    description: 'Protect your digital assets with comprehensive security assessments and threat mitigation.',
    iconName: 'ShieldCheck',
  },
  {
    id: 's7',
    title: 'SEO & Domain Authority',
    description: 'Boost your digital presence with technical SEO audits, backlink strategies, and authority building.',
    iconName: 'TrendingUp',
  },
  {
    id: 's8',
    title: 'DevOps & Automation',
    description: 'Streamline development lifecycles with CI/CD pipelines, containerization, and infrastructure as code.',
    iconName: 'GitBranch',
  },
  {
    id: 's9',
    title: 'UI/UX Design',
    description: 'Create intuitive, user-centric digital experiences that drive engagement and brand loyalty.',
    iconName: 'Palette',
  },
  {
    id: 's10',
    title: 'IoT Solutions',
    description: 'Connect devices and systems to gather real-time data for smarter operational decision-making.',
    iconName: 'Wifi',
  },
  {
    id: 's11',
    title: 'Image Tools',
    description: 'Generate stunning visuals and analyze images with advanced AI vision capabilities.',
    iconName: 'Image',
  },
];

export const INDUSTRIES: IndustryItem[] = [
  {
    id: 'i1',
    name: 'Fintech',
    image: 'https://picsum.photos/600/400?random=1',
  },
  {
    id: 'i2',
    name: 'Healthcare',
    image: 'https://picsum.photos/600/400?random=2',
  },
  {
    id: 'i3',
    name: 'Manufacturing',
    image: 'https://picsum.photos/600/400?random=3',
  },
  {
    id: 'i4',
    name: 'Retail & E-commerce',
    image: 'https://picsum.photos/600/400?random=4',
  },
];

export const TESTIMONIALS: Testimonial[] = [
  {
    id: 't1',
    quote: "InetSolutions transformed our legacy systems into a modern cloud infrastructure. Productivity increased by 40%.",
    author: "Sarah Jenkins",
    role: "CTO",
    company: "FinCorp Global"
  },
  {
    id: 't2',
    quote: "Their AI consulting helped us integrate predictive maintenance in our factories, saving millions in downtime.",
    author: "Michael Ross",
    role: "Director of Operations",
    company: "AutoMech Industries"
  }
];
