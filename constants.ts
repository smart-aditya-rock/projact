import { Code2, ShoppingCart, Cpu, CreditCard, Smartphone, ShieldCheck, Database, Globe, Bot, GraduationCap, Zap, Users, Briefcase, CheckCircle } from 'lucide-react';
import { NavItem, ServiceItem, Testimonial, TechStackItem } from './types';

// Updated Running R A B II T Logo (Leaping silhouette)
export const RABBIT_LOGO = "data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 512 280'%3E%3Cdefs%3E%3ClinearGradient id='grad1' x1='0%25' y1='0%25' x2='100%25' y2='0%25'%3E%3Cstop offset='0%25' style='stop-color:%237c3aed;stop-opacity:1' /%3E%3Cstop offset='100%25' style='stop-color:%23d946ef;stop-opacity:1' /%3E%3C/linearGradient%3E%3C/defs%3E%3Cpath fill='url(%23grad1)' d='M490.5,170.8c-6.8-13.6-21.2-22.9-37.6-22.9c-2.4,0-4.8,0.2-7.1,0.6c-4.4-6.4-10.4-11.9-17.5-16.1 c-10.3-6.1-22.3-9.3-34.6-9.3c-9.1,0-18,1.8-26.3,5.1c-12.7-18.7-33.8-30.8-57.8-30.8c-3.5,0-7,0.3-10.4,0.8 C310,81,321.3,62.8,329.9,43.2c1.3-3,0-6.6-3-7.9c-3-1.3-6.6,0-7.9,3c-9.5,21.6-22.4,41.4-37.6,58.7c-4.3-3.6-9.1-6.8-14.3-9.4 c-17.5-8.8-37.6-11.2-56.3-6.7c-2.7,0.6-5.3,1.3-7.9,2.1c-8.9-12.3-23.3-20.3-39.6-20.3c-2.4,0-4.8,0.2-7.1,0.5 c-3.9-9.5-11.3-17.2-20.9-21.7c-2.6-1.2-5.3-2.2-8.1-3C137.6,16.4,155.9-1.2,179.1-11.3c3.2-1.4,4.6-5.2,3.2-8.4 c-1.4-3.2-5.2-4.6-8.4-3.2C147.1-11.2,126.3,9.4,114.7,35C111.2,34.5,107.6,34.3,104,34.3c-25.1,0-47.8,11.8-62.1,30.3 c-2.1,2.7-1.6,6.6,1.1,8.7c2.7,2.1,6.6,1.6,8.7-1.1c12.1-15.6,31-25.5,52.3-25.5c3.5,0,6.9,0.3,10.3,0.8C65.3,95.5,43.4,115.8,31,141.7 c-1.5,3.1-0.2,6.9,2.9,8.4c3.1,1.5,6.9,0.2,8.4-2.9c10.8-22.6,30.6-39.9,54.8-47.1c6.5,5.6,11.5,12.7,14.3,20.7 c1.1,3.2,4.6,4.9,7.8,3.7c3.2-1.1,4.9-4.6,3.7-7.8c-2.4-6.8-6.3-12.9-11.3-17.9c4.2-1.2,8.6-1.8,13.2-1.8c13.7,0,26.2,5.7,35,14.9 c-7.8,8.8-12.5,20.4-12.5,33.1c0,3.4,0.3,6.7,1,9.9c0.8,3.4,4.2,5.5,7.6,4.7c3.4-0.8,5.5-4.2,4.7-7.6c-0.5-2.3-0.7-4.6-0.7-7 c0-9.6,3.8-18.4,10-24.8c4.2,4.2,7.3,9.4,8.8,15.2c0.9,3.3,4.4,5.3,7.7,4.4c3.3-0.9,5.3-4.4,4.4-7.7c-1.9-7.3-6-13.7-11.4-18.8 c10.3-8.8,23.7-14.1,38.3-14.1c2.4,0,4.7,0.1,7,0.4c-0.5,2.3-0.7,4.6-0.7,7c0,19,15.4,34.4,34.4,34.4c13.6,0,25.4-7.9,30.9-19.4 c10.3,2,19.9,7,27.7,14.2c-7.9,4.2-14.6,10.6-19.1,18.3c-1.7,2.9-0.7,6.7,2.2,8.4c2.9,1.7,6.7,0.7,8.4-2.2c3.4-5.8,8.2-10.7,14.1-14 c6.3-3.6,13.5-5.5,20.9-5.5c4.4,0,8.8,0.7,12.9,2c3.5,1.1,7.2-0.9,8.3-4.3C498.8,209.6,497.3,186.9,490.5,170.8z'/%3E%3C/svg%3E";

export const NAV_ITEMS: NavItem[] = [
  { label: 'Home', path: '/' },
  { label: 'Services & Pricing', path: '/services' },
  { label: 'AI Agents', path: '/services' }, 
  { label: 'Learning (Free)', path: '/learning' },
  { label: 'Contact', path: '/contact' },
];

export const SERVICES: ServiceItem[] = [
  {
    id: 'app-development',
    title: 'App Development',
    shortDescription: 'Native iOS & Android apps tailored to your business needs.',
    fullDescription: 'We build high-performance mobile applications using React Native and Flutter. From food delivery to social networking, our apps are designed for speed and user engagement.',
    icon: Smartphone,
    features: ['iOS & Android Compatible', 'User-Friendly UI/UX', 'Push Notifications', 'Real-time Database'],
    price: '₹50,000+',
    image: 'https://images.unsplash.com/photo-1512941937669-90a1b58e7e9c?auto=format&fit=crop&q=80&w=1470'
  },
  {
    id: 'web-development',
    title: 'Website Development',
    shortDescription: 'Modern, responsive, and SEO-optimized websites.',
    fullDescription: 'From corporate landing pages to complex web portals. We use Next.js and React to deliver lightning-fast web experiences that rank high on Google.',
    icon: Globe,
    features: ['Responsive Design', 'SEO Optimization', 'CMS Integration', 'Fast Loading Speed'],
    price: '₹25,000+',
    image: 'https://images.unsplash.com/photo-1547658719-da2b51169166?auto=format&fit=crop&q=80&w=1364'
  },
  {
    id: 'backend',
    title: 'Backend Development',
    shortDescription: 'Robust server-side architecture and API development.',
    fullDescription: 'Secure and scalable backend systems using Node.js, Python, and Go. We handle database management, API creation, and cloud infrastructure.',
    icon: Database,
    features: ['RESTful & GraphQL APIs', 'Database Management', 'Cloud Deployment (AWS)', 'Security & Auth'],
    price: '₹40,000+',
    image: 'https://images.unsplash.com/photo-1558494949-ef526b0042a0?auto=format&fit=crop&q=80&w=1374'
  },
  {
    id: 'custom',
    title: 'Custom Development',
    shortDescription: 'Tailored software solutions for unique business problems.',
    fullDescription: 'Need something specific? We build CRMs, ERPs, and internal tools designed exactly for your operational workflows.',
    icon: Code2,
    features: ['Custom CRM/ERP', 'Workflow Automation', 'Legacy Migration', 'Enterprise Software'],
    price: '₹60,000+',
    image: 'https://images.unsplash.com/photo-1461749280684-dccba630e2f6?auto=format&fit=crop&q=80&w=1469'
  }
];

export const AI_AGENTS = [
  {
    title: "Customer Support Bot",
    desc: "24/7 AI agent that handles queries, bookings, and complaints.",
    price: "₹15,000/mo",
    icon: Bot
  },
  {
    title: "Social Media Manager",
    desc: "Auto-generate content, schedule posts, and reply to comments.",
    price: "₹20,000/mo",
    icon: Smartphone
  },
  {
    title: "Restaurant Automation",
    desc: "QR ordering, kitchen display systems, and inventory AI.",
    price: "₹30,000 Setup",
    icon: Zap
  },
  {
    title: "Custom Industry Agent",
    desc: "Tailored AI for Legal, Medical, or Real Estate data processing.",
    price: "Custom Quote",
    icon: Cpu
  }
];

export const RIPM_BENEFITS = [
  { icon: Briefcase, text: "Access to Verified Clients" },
  { icon: CheckCircle, text: "Work on Live Projects" },
  { icon: Users, text: "Community Support" },
  { icon: Bot, text: "AI & Automation Projects" },
  { icon: ShieldCheck, text: "Secure Payments & Contracts" },
  { icon: Code2, text: "Portfolio Building Opportunities" }
];

export const COURSES = [
  {
    id: 'web',
    title: 'Full Stack Web Dev',
    desc: 'HTML, CSS, React, Node.js',
    duration: '3 Months',
    image: 'https://images.unsplash.com/photo-1498050108023-c5249f4df085?auto=format&fit=crop&q=80&w=1472'
  },
  {
    id: 'app',
    title: 'App Development',
    desc: 'React Native & Flutter Basics',
    duration: '3 Months',
    image: 'https://images.unsplash.com/photo-1551650975-87deedd944c3?auto=format&fit=crop&q=80&w=1374'
  },
  {
    id: 'cyber',
    title: 'Cybersecurity 101',
    desc: 'Network security & Ethical Hacking',
    duration: '2 Months',
    image: 'https://images.unsplash.com/photo-1563206767-5b1d972d9fb7?auto=format&fit=crop&q=80&w=1374'
  },
  {
    id: 'social',
    title: 'Social Media Mastery',
    desc: 'Content Strategy & Analytics',
    duration: '1 Month',
    image: 'https://images.unsplash.com/photo-1611162617474-5b21e879e113?auto=format&fit=crop&q=80&w=1374'
  }
];

export const TECH_STACK: TechStackItem[] = [
  { category: 'Frontend', technologies: ['React', 'Next.js', 'TypeScript', 'Tailwind CSS'] },
  { category: 'Backend', technologies: ['Node.js', 'Laravel', 'Python', 'Go'] },
  { category: 'Database', technologies: ['PostgreSQL', 'MongoDB', 'Redis'] },
  { category: 'AI/ML', technologies: ['TensorFlow', 'OpenAI API', 'PyTorch', 'Gemini'] },
];

export const TESTIMONIALS: Testimonial[] = [
  {
    id: 1,
    name: 'Sarah Jenkins',
    role: 'CEO',
    company: 'Vitality Health',
    content: 'R A B II T completely revamped our payment infrastructure. We saw a 30% decrease in cart abandonment within the first month.',
    image: 'https://picsum.photos/100/100?random=1',
  },
  {
    id: 2,
    name: 'David Chen',
    role: 'CTO',
    company: 'LogiTech',
    content: 'Their AI agents handled 80% of our support tickets. The custom software is robust, secure, and incredibly fast.',
    image: 'https://picsum.photos/100/100?random=2',
  },
  {
    id: 3,
    name: 'Elena Rodriguez',
    role: 'Founder',
    company: 'Artisan Market',
    content: 'I was overwhelmed by the technical side. R A B II T handled everything from server setup to Stripe integration.',
    image: 'https://picsum.photos/100/100?random=3',
  },
];

export const FAQ_PAYMENTS = [
  {
    question: "What payment gateways do you support?",
    answer: "We specialize in integrations with Razorpay, Paytm, Stripe, and PayPal for seamless INR transactions."
  },
  {
    question: "Do you offer membership plans?",
    answer: "Yes, our 'Innovation Membership' starts at ₹10,000/month for ongoing maintenance and minor updates."
  },
  {
    question: "Is the student training really free?",
    answer: "Yes! We believe in empowering the next generation. All courses listed on our Learning page are 100% free for verified students."
  }
];