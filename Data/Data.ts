import {  
  CheckCircle, 
  Code, 
  Palette, 
  ShoppingCart, 
  Users, 
  Award, 
  Zap, 
  LucideIcon, 
  Rocket, 
  Code2, 
  Search, 
  MessageSquare, 
  Users2, 
  Lightbulb, 
  Shield, 
  Heart, 
  FileText, 
  Globe, 
  TrendingUp, 
  Wrench, 
  Layout, 
  CodeXml, 
  Megaphone, 
  Brush,
  Mail,
  Phone,
  MapPin,
} from "lucide-react";
import { StaticImageData } from "next/image";

import { oma, howell, } from '../assets/team';
import { project1, project2, project3, project4, project5, project6, project7, project8,project9} from '../assets/portfolio';
import { IconBrandWhatsapp, IconBrandGithub, IconBrandLinkedinFilled, IconBrandInstagram, IconBrandFacebook } from "@tabler/icons-react";

// ============================================
// TYPES
// ============================================

export interface Service {
  icon: LucideIcon;
  title: string;
  description: string;
  features: string[];
}

export interface WhyChooseUsItem {
  icon: LucideIcon;
  title: string;
  description: string;
  color: string;
}

export interface Project {
  id: number;
  title: string;
  category: string;
  tags: string[];
  image: string | StaticImageData;
  href: string;
  /** 'client' only for live sites on the client's own domain, shown with permission */
  kind: 'client' | 'concept';
}

export interface HappyClient {
  name: string;
  logo: string | StaticImageData;
  logoBackground?: 'dark' | 'light';
}

export interface Testimonial {
  name: string;
  content: string;
  rating: number;
  role?: string;
  company?: string;
  avatar?: string;
  /** As shown on the review, e.g. "2 weeks ago" or "Oct 2026" */
  date?: string;
  source?: 'google';
}

export interface TeamMember {
  name: string;
  role: string;
  bio: string;
  image: StaticImageData | string;
  socials?: {
    linkedin?: string;
    github?: string;
    instagram?: string;
    x?: string;
    website?: string;
  };
}

export interface Value {
  icon: LucideIcon;
  title: string;
  description: string;
}

export interface ProcessStep {
  number: number;
  icon: LucideIcon;
  title: string;
  description: string;
}

export interface NavLink {
  name: string;
  href: string;
}

export interface ProjectType {
  id: string;
  icon: LucideIcon;
  title: string;
  description: string;
}

export interface BudgetRange {
  id: string;
  label: string;
  value: string;
}

export interface Timeline {
  id: string;
  label: string;
  value: string;
}

export interface PricingPlan {
  name: string;
  price: string;
  period: string;
  description: string;
  features: string[];
  popular?: boolean;
}

export interface FAQ {
  question: string;
  answer: string;
}

export interface ContactInfo {
  icon: LucideIcon;
  title: string;
  value: string;
  link: string;
}

// ── Add to Data.ts, below STORES_URL / STORES_DEMO_URL ──────────

export interface DemoStore {
  name: string;
  niche: string;
  href: string;
}



// ============================================
// NAVIGATION
// ============================================

export const navLinks: NavLink[] = [
  { name: "Home", href: "/" },
  { name: "Services", href: "/services" },
  { name: "Portfolio", href: "/projects" },
  { name: "About", href: "/about" },
  { name: "Contact", href: "/contact" },
];

// ============================================
// SERVICES
// ============================================

export const services: Service[] = [
  {
    icon: Code,
    title: "Website Development",
    description: "Custom-built websites tailored to your business needs with modern technologies.",
    features: ["Responsive Design", "Fast Performance", "SEO Optimized"],
  },
  {
    icon: Palette,
    title: "UI/UX Design",
    description: "Beautiful, intuitive designs that provide exceptional user experiences.",
    features: ["User Research", "Wireframing", "Prototyping"],
  },
  {
    icon: ShoppingCart,
    title: "eCommerce Solutions",
    description: "Powerful online stores that drive sales and grow your business.",
    features: ["Payment Integration", "Inventory Management", "Analytics"],
  },
];

export const servicesData: Service[] = [
  {
    icon: Code,
    title: 'Website Development',
    description: 'Custom websites built with the latest technologies to ensure optimal performance, security, and scalability.',
    features: [
      'Responsive mobile-first design',
      'Lightning-fast load times',
      'Clean, maintainable code',
      'Cross-browser compatibility',
      'SEO-friendly architecture',
    ],
  },
  {
    icon: Layout,
    title: 'Landing Page Design',
    description: 'High-converting landing pages designed to capture leads and drive your marketing campaigns to success.',
    features: [
      'Conversion-optimized layouts',
      'A/B testing ready',
      'Lead capture forms',
      'Analytics integration',
      'Compelling CTAs',
    ],
  },
  {
    icon: ShoppingCart,
    title: 'eCommerce Websites',
    description: 'Robust online stores that provide seamless shopping experiences and drive sales growth.',
    features: [
      'Payment gateway integration',
      'Inventory management',
      'Order tracking system',
      'Customer accounts',
      'Product filtering & search',
    ],
  },
  {
    icon: Palette,
    title: 'UI/UX Design',
    description: 'Beautiful, intuitive interfaces crafted through user research and best practices in design.',
    features: [
      'User research & personas',
      'Wireframing & prototyping',
      'Visual design',
      'Usability testing',
      'Design systems',
    ],
  },
  {
    icon: Wrench,
    title: 'Web Maintenance',
    description: 'Ongoing support and maintenance to keep your website secure, updated, and running smoothly.',
    features: [
      'Regular updates & patches',
      'Security monitoring',
      'Performance optimization',
      'Content updates',
      'Bug fixes & support',
    ],
  },
  {
    icon: TrendingUp,
    title: 'SEO Optimization',
    description: 'Comprehensive SEO strategies to improve your search rankings and drive organic traffic.',
    features: [
      'Keyword research',
      'On-page optimization',
      'Technical SEO',
      'Content strategy',
      'Performance tracking',
    ],
  },
  {
    icon: CodeXml,
    title: 'App Development',
    description: 'High-performance mobile and web applications tailored to your business needs.',
    features: [
      'Cross-platform development',
      'Custom web applications',
      'API integration & backend',
      'Modern UI/UX design',
      'Testing & maintenance',
    ],
  },
  {
    icon: Megaphone,
    title: 'Digital Marketing',
    description: 'Result-driven digital marketing services to grow your online presence.',
    features: [
      'Social media management',
      'Paid Ads (Google & Meta)',
      'Email marketing campaigns',
      'Content creation',
      'Analytics & tracking',
    ],
  },
  {
    icon: Brush,
    title: 'Branding & Graphics',
    description: 'Creative branding solutions that give your business a strong visual identity.',
    features: [
      'Logo design & brand identity',
      'Business cards & brand kits',
      'Social media graphics',
      'Marketing materials',
      'Brand guidelines',
    ],
  },
];

// ============================================
// PORTFOLIO
// ============================================

export const portfolioProjects: Project[] = [
  {
    id: 1,
    title: "Mek Print Landing Page",
    category: "Landing Page",
    tags: ["Design", "Development", "Landing Page"],
    image: project1,
    href: 'https://mekprint.vercel.app/',
    kind: 'client'
  },
  // {
  //   id: 2,
  //   title: "iPhone eCommerce Store",
  //   category: "eCommerce",
  //   tags: ["eCommerce", "UI/UX"],
  //   image: project2,
  //   href: 'https://applestore-07.vercel.app/',
  // },
  // {
  //   id: 3,
  //   title: "SkyCast Weather Webapp",
  //   category: "WebApps",
  //   tags: ["WebApp", "API Integration", "React", "TailwindCSS"],
  //   image: project3,
  //   href: 'https://weather-app-7e7q.onrender.com',
  // },
  {
    id: 4,
    title: "Sir T",
    category: "Music",
    tags: ["Music", "Website"],
    image: project4,
    href: 'https://sir-t.vercel.app/',
    kind: 'concept'
  },
  {
    id: 5,
    title: "Trinity House",
    category: "Church Website",
    tags: ["Church", "Website", "UI/UX"],
    image: project5,
    href: 'https://trinityhouse.vercel.app/',
    kind: 'concept'
  },
  {
    id: 6,
    title: "Bole-boss",
    category: "Landing Page",
    tags: ["Design", "Development", "Landing Page"],
    image: project6,
    href: 'https://bole-boss-beta.vercel.app/',
    kind: 'client', // live site on client's domain, shown with permission
  },
  {
    id: 7,
    title: "MSDS",
    category: "Dashboard",
    tags: ["Design", "Development", "Dashboard"],
    image: project7,
    href: 'https://ministry-tau.vercel.app/',
    kind: 'concept',
  },
  {
    id: 8,
    title: "Encounter Ground",
    category: "Church Website",
    tags: ["Design", "Development", "Dashboard, LMS ,Website"],
    image: project8,
    href: 'https://www.encounterground.org/',
    kind: 'client', // live site on client's domain, shown with permission
  },{
    id: 9,
    title: "Invoice Generator",
    category: "Invoice Generator",
    tags: ["Design", "Development", "Invoice Generator"],
    image: project9,
    href: 'https://invoice-sepia-seven.vercel.app/',
    kind: 'concept', // concept project, not a live site
  },
];

// Data.ts, below portfolioProjects
export const clientProjectCount = portfolioProjects.filter(p => p.kind === 'client').length;

export const projects: Project[] = portfolioProjects;

// Derived from the projects so every filter has results and no category is missing
export const portfolioFilters = ['All', ...Array.from(new Set(portfolioProjects.map((p) => p.category)))];

// Add client logo assets here; local images can be imported from assets.
export const happyClients: HappyClient[] = [
  {
    name: 'Encounter Ground',
    logo: '/client-logos/lockup-light.png',
    logoBackground: 'dark',
  },
  {
    name: 'Beth-El Institute of the Supernatural',
    logo: '/client-logos/beth-el-wordmark.png',
    logoBackground: 'light',
  },
];

// ============================================
// WHY CHOOSE US
// ============================================

export const whyChooseUs: WhyChooseUsItem[] = [
  {
    icon: Zap,
    title: "Fast Delivery",
    description: "Get your website launched quickly without compromising on quality.",
    color: "text-primary"
  },
  {
    icon: Users,
    title: "Expert Team",
    description: "Work with experienced developers and designers who care about your success.",
    color: "text-primary"
  },
  {
    icon: Award,
    title: "Quality Assured",
    description: "Rigorous testing ensures your website works flawlessly across all devices.",
    color: "text-primary"
  },
  {
    icon: CheckCircle,
    title: "Ongoing Support",
    description: "Continuous maintenance and support to keep your website running smoothly.",
    color: "text-primary"
  },
];

// ============================================
// TESTIMONIALS
// ============================================
// Real client reviews only, copied word for word from Google
// (name, star rating, text and date as they appear there).
// The homepage section stays hidden while this list is empty.

export const testimonials: Testimonial[] = [
  {
    name: 'Deborah wilfred',
    rating: 5,
    content:
      'Excellent service from Bitvoratech! The team was reliable, easy to work with, and delivered a beautiful website that matched my expectations. They paid attention to every detail and ensured I was satisfied with the final result. I highly recommend their services.',
    source: 'google',
  },
  {
    name: 'Valada',
    rating: 5,
    content:
      'I had an excellent experience with Bitvoratech. From the beginning to the end, the process was smooth and professional. They paid attention to every detail, delivered a beautiful website, and made sure I was completely satisfied. I highly recommend Bitvoratech to anyone looking for reliable web design and digital solutions.',
    source: 'google',
  },
  {
    name: 'DORIS NWANKWO',
    rating: 5,
    content: 'Tested and trusted\nThey are very good at what they are doing and I love my website',
    source: 'google',
  },
];

// Link to the Google Maps listing's reviews; the "See all reviews" button shows when set.
export const GOOGLE_REVIEWS_URL = '';

// ============================================
// TEAM
// ============================================

export const team: TeamMember[] = [
  {
    name: 'Howell Iheme',
    role: 'Founder & CEO',
    bio: 'Founder and lead developer at Bitvoratech. Builds fast, modern websites and web apps with Next.js and TypeScript, from design through deployment, for businesses across Nigeria.',
    image: howell,
   
    socials: {
      linkedin: 'https://linkedin.com/in/howelldevs',
      github: 'https://github.com/ihemehowell',
      instagram: 'https://instagram.com/howelldevs',
      x: 'https://x.com/Howell_Devs',
      website: 'https://howelldevs.com.ng',
    },
  },
  {
    name: 'Agba Loveth',
    role: 'Co-Founder',
    bio: 'Co-founder of Bitvoratech, working with clients to turn their goals into a clear plan and a site that delivers.',
    image: oma,
    socials: {
      linkedin: 'https://linkedin.com/in/agbaloveth',
      github: 'https://github.com/agbaloveth',
      instagram: 'https://instagram.com/agbaloveth',
      x: 'https://x.com/agbaloveth',
      website: 'https://agbaloveth.com.ng',
    },
  },
];

// ============================================
// VALUES
// ============================================

export const values: Value[] = [
  {
    icon: Heart,
    title: 'Client-Focused',
    description: 'Your success is our success. We prioritize understanding your needs.',
  },
  {
    icon: Shield,
    title: 'Quality First',
    description: 'We never compromise on quality. Every project receives full attention.',
  },
  {
    icon: Lightbulb,
    title: 'Innovation',
    description: 'We stay ahead of trends and use cutting-edge technologies.',
  },
  {
    icon: Users2,
    title: 'Collaboration',
    description: 'We believe in transparent communication and working together.',
  },
];

// ============================================
// PROCESS
// ============================================

export const process: ProcessStep[] = [
  {
    number: 1,
    icon: MessageSquare,
    title: 'Discovery & Consultation',
    description: 'We start by understanding your business, goals, and project requirements.',
  },
  {
    number: 2,
    icon: Search,
    title: 'Research & Planning',
    description: 'Our team conducts market research and creates a comprehensive roadmap.',
  },
  {
    number: 3,
    icon: Palette,
    title: 'Design & Prototyping',
    description: 'We create wireframes and high-fidelity designs that align with your vision.',
  },
  {
    number: 4,
    icon: Code2,
    title: 'Development & Testing',
    description: 'Our developers bring designs to life with clean code and rigorous testing.',
  },
  {
    number: 5,
    icon: Rocket,
    title: 'Launch & Support',
    description: 'We handle the launch process and provide ongoing support.',
  },
];

// ============================================
// QUOTE FORM
// ============================================

export const projectTypes: ProjectType[] = [
  {
    id: 'website',
    icon: Globe,
    title: 'Website Development',
    description: 'Custom business website',
  },
  {
    id: 'landing',
    icon: FileText,
    title: 'Landing Page',
    description: 'High-converting landing page',
  },
  {
    id: 'ecommerce',
    icon: ShoppingCart,
    title: 'eCommerce Store',
    description: 'Online store solution',
  },
];

export const budgetRanges: BudgetRange[] = [
  { id: 'small', label: '₦120,000 - ₦350,000', value: 'small' },
  { id: 'medium', label: '₦350,001 - ₦600,000', value: 'medium' },
  { id: 'large', label: '₦600,001 - ₦1,500,000', value: 'large' },
  { id: 'enterprise', label: '₦1,500,001+', value: 'enterprise' },
];

export const timelines: Timeline[] = [
  { id: 'urgent', label: '2-4 weeks', value: 'urgent' },
  { id: 'standard', label: '4-8 weeks', value: 'standard' },
  { id: 'flexible', label: '8-12 weeks', value: 'flexible' },
  { id: 'no-rush', label: 'No Rush', value: 'no-rush' },
];

// ============================================
// PRICING
// ============================================

export const pricingPlans: PricingPlan[] = [
  {
    name: 'Starter',
    price: 'From ₦350,000',
    period: 'one-time',
    description: 'Perfect for small businesses and startups',
    features: [
      'Up to 5 pages',
      'Responsive design',
      'Basic SEO setup',
      'Contact form',
      '30 days support',
      'Stock images included',
    ],
  },
  {
    name: 'Professional',
    price: 'From ₦750,000',
    period: 'one-time',
    description: 'Ideal for growing businesses',
    features: [
      'Up to 15 pages',
      'Custom design',
      'Advanced SEO',
      'CMS integration',
      '90 days support',
      'Custom photography',
      'Analytics setup',
      'Social media integration',
    ],
    popular: true,
  },
  {
    name: 'Enterprise',
    price: 'Custom Quote',
    period: 'contact us',
    description: 'For large-scale projects',
    features: [
      'Unlimited pages',
      'Custom features',
      'Full SEO package',
      'Multi-language support',
      '1 year support',
      'Dedicated manager',
      'Priority updates',
      'Advanced analytics',
    ],
  },
];

// ============================================
// FAQ
// ============================================

export const faqs: FAQ[] = [
  {
    question: "How long does it take to build a website?",
    answer: "The timeline varies based on project complexity. A simple landing page takes 1-2 weeks, while a full eCommerce site may take 4-8 weeks. We provide a detailed timeline during the quote phase.",
  },
  {
    question: "Do you provide ongoing maintenance?",
    answer: "Yes! We offer various maintenance packages to keep your website secure, updated, and performing optimally.",
  },
  {
    question: "Can you help with domain and hosting?",
    answer: "Absolutely. We can assist with domain registration, hosting setup, and configuration to ensure your site is ready for launch.",
  },
  {
    question: "Do you offer SEO services?",
    answer: "Yes, we provide comprehensive SEO services including keyword research, on-page optimization, and technical SEO to improve your search rankings.",
  },
  {
    question: "What payment methods do you accept?",
    answer: "We accept bank transfers and mobile payment platforms. We typically require a 50% deposit to begin work.",
  },
];

// ============================================
// BITVORA STORES (our product)
// ============================================

export const STORES_URL = 'https://stores.bitvoratech.com';
export const STORES_DEMO_URL = 'https://shop.bitvoratech.com/demo-store';
export const STORES_APP_URL = 'https://app.bitvoratech.com';

export const featuredProduct = {
  label: 'Our product',
  name: 'Bitvora Stores',
  // Edit this copy to match exactly what the product does today.
  description:
    'Our own storefront builder for Nigerian merchants. Try the demo stores to see how a storefront looks and feels, or log in to set up yours.',
  url: STORES_URL,
  // These are demo stores, not real merchants, and the page labels them "Demo stores".
  // If one becomes a real merchant, move it to a separate "Live merchants" list.
  demoStores: [
    { name: 'BlackBurns', niche: 'Fashion', href: 'https://shop.bitvoratech.com/demo-store' },
    { name: 'Veloura & Co', niche: 'Skincare', href: 'https://shop.bitvoratech.com/veloura' },
    { name: 'Aura Gadgets', niche: 'Electronics', href: 'https://shop.bitvoratech.com/auragadgets' },
  ] satisfies DemoStore[],
};

// ============================================
// CONTACT
// ============================================

export const WHATSAPP_NUMBER = '2349112449545';

export const whatsappLink = (message?: string) =>
  `https://wa.me/${WHATSAPP_NUMBER}${message ? `?text=${encodeURIComponent(message)}` : ''}`;

export const contactInfo: ContactInfo[] = [
  {
    icon: Mail,
    title: 'Email',
    value: 'info@bitvoratech.com',
    link: 'mailto:info@bitvoratech.com',
  },
  {
    icon: Phone,
    title: 'Phone',
    value: '+234 9112449545',
    link: 'tel:+2349112449545',
  },
  {
    icon: IconBrandWhatsapp,
    title: 'WhatsApp',
    value: '+234 9112449545',
    link: whatsappLink(),
  },
  {
    icon: MapPin,
    title: 'Office',
    value: '2, Dacosta Street, Yaba Lagos',
    link: 'https://www.google.com/maps/search/?api=1&query=2+Dacosta+Street+Yaba+Lagos',
  },
];

export const businessHours = [
  { day: 'Monday - Friday', hours: '9:00 AM - 6:00 PM' },
  { day: 'Saturday', hours: '10:00 AM - 4:00 PM' },
  { day: 'Sunday', hours: 'Closed' },
];

// ============================================
// SOCIAL LINKS
// ============================================

export const socialLinks = [
  { name: 'Facebook', href: 'https://web.facebook.com/bitvoratech', icon: IconBrandFacebook,  },
  { name: 'Github', href: 'https://github.com/BitvoraTech-Solutions', icon: IconBrandGithub },
  { name: 'Instagram', href: 'https://www.instagram.com/bitvoratechh/', icon: IconBrandInstagram },
  { name: 'LinkedIn', href: 'https://www.linkedin.com/company/bitvoratech-solutions/', icon: IconBrandLinkedinFilled },
];

// ============================================
// FOOTER LINKS
// ============================================

export const footerLinks = {
  quickLinks: [
    { name: 'Home', href: '/' },
    { name: 'Services', href: '/services' },
    { name: 'About', href: '/about' },
    { name: 'Portfolio', href: '/projects' },
    { name: 'Contact', href: '/contact' },
  ],
  services: [
    'Website Development',
    'Landing Page Design',
    'eCommerce Websites',
    'UI/UX Design',
    'Web Maintenance',
    'SEO Optimization',
  ],
  products: [
    { name: 'Bitvora Stores', href: 'https://stores.bitvoratech.com' },
    { name: 'See a demo store', href: 'https://shop.bitvoratech.com/demo-store' },
    { name: 'Merchant log in', href: 'https://app.bitvoratech.com' },
  ],
  legal: [
    { name: 'Privacy Policy', href: '/privacy-policy' },
    { name: 'Terms of Service', href: '/terms-of-service' },
    { name: 'Cookie Policy', href: '/cookie-policy' },
  ],
};

const NODE_ENV = (globalThis as typeof globalThis & {
  process?: { env?: { NODE_ENV?: string } };
}).process?.env?.NODE_ENV;

if (NODE_ENV && NODE_ENV !== 'production') {
  const PLATFORM_HOST = /\.(vercel\.app|onrender\.com|netlify\.app|pages\.dev)$/i;
  portfolioProjects
    .filter((p) => p.kind === 'client')
    .forEach((p) => {
      if (PLATFORM_HOST.test(new URL(p.href).hostname)) {
        console.warn(`[portfolio] "${p.title}" is tagged client but links to ${p.href}`);
      }
    });
}