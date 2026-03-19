import { Service, Project, Testimonial, TeamMember, CaseStudy, FAQ, BlogPost } from './types';

export const SERVICES: Service[] = [
  {
    id: '1',
    title: 'Custom Web Design',
    description: 'Tailor-made websites designed to reflect your brand identity and convert local visitors into customers.',
    icon: 'PenTool',
    features: ['Responsive Design', 'Brand Strategy', 'UI/UX Design', 'Conversion Optimization'],
  },
  {
    id: '2',
    title: 'Local SEO',
    description: 'Optimize your online presence to rank higher in local search results and Google Maps.',
    icon: 'Search',
    features: ['GMB Optimization', 'Local Citations', 'Keyword Research', 'On-Page SEO'],
  },
  {
    id: '3',
    title: 'E-commerce Solutions',
    description: 'Robust online stores for local retailers looking to expand their reach and sell 24/7.',
    icon: 'Zap',
    features: ['Payment Integration', 'Inventory Management', 'Order Tracking', 'Product Photography'],
  },
  {
    id: '4',
    title: 'Social Media Management',
    description: 'Build a loyal community and engage with your local audience effectively.',
    icon: 'Share2',
    features: ['Content Creation', 'Community Management', 'Ad Campaigns', 'Analytics Reporting'],
  },
  {
    id: '5',
    title: 'Email Marketing',
    description: 'Stay top-of-mind with your customers through targeted email campaigns.',
    icon: 'Mail',
    features: ['Newsletter Design', 'Automated Workflows', 'List Segmentation', 'A/B Testing'],
  },
  {
    id: '6',
    title: 'Mobile App Development',
    description: 'Custom mobile apps to enhance customer loyalty and streamline operations.',
    icon: 'Smartphone',
    features: ['iOS & Android', 'Push Notifications', 'User Authentication', 'App Store Optimization'],
  },
];

export const TEAM_MEMBERS: TeamMember[] = [
  {
    id: '1',
    name: 'Alex Rivera',
    role: 'Founder & Lead Designer',
    bio: 'Passionate about helping local businesses thrive in the digital age.',
    image: 'https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?auto=format&fit=crop&q=80&w=400',
  },
  {
    id: '2',
    name: 'Elena Chen',
    role: 'Head of SEO',
    bio: 'Expert in local search strategies that put businesses on the map.',
    image: 'https://images.unsplash.com/photo-1438761681033-6461ffad8d80?auto=format&fit=crop&q=80&w=400',
  },
  {
    id: '3',
    name: 'Marcus Thorne',
    role: 'Lead Developer',
    bio: 'Building robust, scalable solutions for our local partners.',
    image: 'https://images.unsplash.com/photo-1500648767791-00dcc994a43e?auto=format&fit=crop&q=80&w=400',
  },
  {
    id: '4',
    name: 'Sophia Miller',
    role: 'Creative Director',
    bio: 'Bringing visual stories to life through innovative design.',
    image: 'https://images.unsplash.com/photo-1494790108377-be9c29b29330?auto=format&fit=crop&q=80&w=400',
  },
];

export const PROJECTS: Project[] = [
  {
    id: '1',
    title: 'The Artisan Bakery',
    category: 'Web Design',
    image: 'https://images.unsplash.com/photo-1509440159596-0249088772ff?auto=format&fit=crop&q=80&w=800',
    description: 'A warm, inviting digital storefront for a local sourdough specialist.',
    stats: '+40% Revenue',
  },
  {
    id: '2',
    title: 'Green Leaf Landscaping',
    category: 'SEO',
    image: 'https://images.unsplash.com/photo-1558904541-efa8c1965f1e?auto=format&fit=crop&q=80&w=800',
    description: 'A professional portfolio showcasing outdoor transformations.',
    stats: '#1 Local Rank',
  },
  {
    id: '3',
    title: 'Elite Fitness Hub',
    category: 'Social Media',
    image: 'https://images.unsplash.com/photo-1534438327276-14e5300c3a48?auto=format&fit=crop&q=80&w=800',
    description: 'Membership-focused site with class scheduling and trainer profiles.',
    stats: '1.2k Leads',
  },
  {
    id: '4',
    title: 'Vintage Auto Restorations',
    category: 'Branding',
    image: 'https://images.unsplash.com/photo-1503376780353-7e6692767b70?auto=format&fit=crop&q=80&w=800',
    description: 'A high-end gallery for classic car enthusiasts.',
    stats: '5.4x ROI',
  },
];

export const CASE_STUDIES: CaseStudy[] = [
  {
    id: '1',
    projectId: '1',
    title: 'The Artisan Bakery: Digital Transformation',
    description: 'How we helped a local bakery increase their revenue by 40% through a custom e-commerce platform.',
    category: 'E-commerce',
    image: 'https://images.unsplash.com/photo-1509440159596-0249088772ff?auto=format&fit=crop&q=80&w=800',
    results: [
      { value: '40%', label: 'Revenue Growth' },
      { value: '25%', label: 'Waste Reduction' },
    ],
    details: {
      problem: 'The bakery had no online presence, relying solely on foot traffic. They wanted to allow customers to pre-order specialty breads and pastries.',
      solution: 'We built a custom e-commerce platform with a focus on visual storytelling, featuring high-quality photography and a seamless pre-order system.',
      results: [
        '40% increase in monthly revenue',
        '25% reduction in end-of-day waste',
        'Over 500 pre-orders in the first month',
      ],
    },
  },
  {
    id: '2',
    projectId: '3',
    title: 'Elite Fitness Hub: Scaling Local Presence',
    description: 'A mobile-first redesign that led to a 60% increase in class sign-ups and 30% growth in membership leads.',
    category: 'Web Design',
    image: 'https://images.unsplash.com/photo-1534438327276-14e5300c3a48?auto=format&fit=crop&q=80&w=800',
    results: [
      { value: '60%', label: 'Sign-up Increase' },
      { value: '70%', label: 'Load Time Reduction' },
    ],
    details: {
      problem: 'Their existing website was slow, not mobile-friendly, and made it difficult for members to view class schedules or sign up.',
      solution: 'A mobile-first redesign with an integrated scheduling system and member portal, optimized for speed and conversion.',
      results: [
        '60% increase in mobile class sign-ups',
        'Page load time reduced by 70%',
        '30% growth in new membership leads',
      ],
    },
  },
];

export const CLIENT_LOGOS = [
  { name: 'Artisan Bakery', icon: 'Utensils' },
  { name: 'Green Landscaping', icon: 'Leaf' },
  { name: 'Fitness Hub', icon: 'Dumbbell' },
  { name: 'Auto Restorations', icon: 'Car' },
  { name: 'Local Cafe', icon: 'Coffee' },
  { name: 'Pet Grooming', icon: 'Dog' },
  { name: 'Yoga Studio', icon: 'Flower2' },
  { name: 'Barber Shop', icon: 'Scissors' },
];

export const TESTIMONIALS: Testimonial[] = [
  {
    id: '1',
    name: 'Sarah Jenkins',
    role: 'Owner',
    company: 'The Artisan Bakery',
    content: 'The team transformed our business. Our online orders increased by 40% in the first month!',
    image: 'https://i.pravatar.cc/150?u=sarah',
  },
  {
    id: '2',
    name: 'Mark Thompson',
    role: 'Founder',
    company: 'Green Leaf Landscaping',
    content: 'Professional, responsive, and they truly understand the local market. They are the best.',
    image: 'https://i.pravatar.cc/150?u=mark',
  },
  {
    id: '3',
    name: 'Lisa Wong',
    role: 'Manager',
    company: 'Elite Fitness Hub',
    content: 'The new scheduling system is a game-changer. Our members love it, and it has saved us hours of admin work.',
    image: 'https://i.pravatar.cc/150?u=lisa',
  },
  {
    id: '4',
    name: 'James Miller',
    role: 'Owner',
    company: 'Vintage Auto Restorations',
    content: 'The gallery they built for us is stunning. It perfectly captures the craftsmanship of our work.',
    image: 'https://i.pravatar.cc/150?u=james',
  },
];

export const FAQS: FAQ[] = [
  {
    id: '1',
    question: 'How long does it take to build a website?',
    answer: 'Typically, a custom local business website takes between 4 to 6 weeks from kickoff to launch, depending on the complexity and your feedback speed.',
  },
  {
    id: '2',
    question: 'Do you provide ongoing maintenance?',
    answer: 'Yes! We offer maintenance plans that include hosting, security updates, and monthly content tweaks so you can focus on running your business.',
  },
  {
    id: '3',
    question: 'Will my website be mobile-friendly?',
    answer: 'Absolutely. Every site we build is mobile-first, ensuring a seamless experience for customers browsing on their phones.',
  },
  {
    id: '4',
    question: 'Can you help with my Google Maps ranking?',
    answer: 'Yes, our Local SEO service specifically targets Google Maps and local search results to ensure your business is the first one neighbors see.',
  },
];

export const BLOG_POSTS: BlogPost[] = [
  {
    id: '1',
    title: '5 SEO Tips for Local Businesses in 2026',
    excerpt: 'Discover how to dominate local search results and attract more customers from your neighborhood.',
    date: 'March 15, 2026',
    author: 'Elena Chen',
    category: 'Local SEO',
    image: 'https://images.unsplash.com/photo-1432888498266-38ffec3eaf0a?auto=format&fit=crop&q=80&w=800',
    readTime: '5 min read',
  },
  {
    id: '2',
    title: 'Why Mobile-First Design is No Longer Optional',
    excerpt: 'Learn why your business needs a mobile-responsive website to stay competitive in today\'s market.',
    date: 'March 10, 2026',
    author: 'Alex Rivera',
    category: 'Web Design',
    image: 'https://images.unsplash.com/photo-1526047932273-341f2a7631f9?auto=format&fit=crop&q=80&w=800',
    readTime: '7 min read',
  },
  {
    id: '3',
    title: 'The Future of E-commerce for Local Retailers',
    excerpt: 'How local shops are using digital tools to compete with global giants and win.',
    date: 'March 5, 2026',
    author: 'Marcus Thorne',
    category: 'E-commerce',
    image: 'https://images.unsplash.com/photo-1441986300917-64674bd600d8?auto=format&fit=crop&q=80&w=800',
    readTime: '6 min read',
  },
];
