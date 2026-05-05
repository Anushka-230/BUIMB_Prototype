// Professional Unsplash images — unique per card
const IMG = {
  corporate:  "https://images.unsplash.com/photo-1460925895917-afdab827c52f?w=800&q=80&auto=format",
  ecommerce:  "https://images.unsplash.com/photo-1556742049-0cfed4f6a45d?w=800&q=80&auto=format",
  webapp:     "https://images.unsplash.com/photo-1551288049-bebda4e38f71?w=800&q=80&auto=format",
  landing:    "https://images.unsplash.com/photo-1432888498266-38ffec3eaf0a?w=800&q=80&auto=format",
  custom:     "https://images.unsplash.com/photo-1555066931-4365d14bab8c?w=800&q=80&auto=format",
  pwa:        "https://images.unsplash.com/photo-1512941937669-90a1b58e7e9c?w=800&q=80&auto=format",
  wordpress:  "https://images.unsplash.com/photo-1507238691740-187a5b1d37b8?w=800&q=80&auto=format",
  headless:   "https://images.unsplash.com/photo-1558494949-ef010cbdcc31?w=800&q=80&auto=format",
  customCms:  "https://images.unsplash.com/photo-1504868584819-f8e8b4b6d7e3?w=800&q=80&auto=format",
  staticGen:  "https://images.unsplash.com/photo-1498050108023-c5249f4df085?w=800&q=80&auto=format",
  heroBg:     "https://images.unsplash.com/photo-1519389950473-47ba0277781c?w=1600&q=80&auto=format",
};

export const webDevHeroBg = IMG.heroBg;

export const webDevServices = [
  { icon: "globe", title: "Corporate Websites", description: "Professional, responsive websites that establish credibility and showcase your brand with impact.", image: IMG.corporate },
  { icon: "cart", title: "E-commerce Development", description: "Feature-rich online stores with secure payments, inventory management, and seamless checkout.", image: IMG.ecommerce },
  { icon: "layers", title: "Web Applications", description: "Custom web apps built with modern frameworks for scalability, performance, and user experience.", image: IMG.webapp },
  { icon: "zap", title: "Landing Pages", description: "High-converting landing pages optimized for campaigns, product launches, and lead generation.", image: IMG.landing },
  { icon: "code", title: "Custom Development", description: "Tailored solutions built from scratch to meet your unique business requirements and workflows.", image: IMG.custom },
  { icon: "phone", title: "Progressive Web Apps", description: "App-like experiences on the web with offline capabilities, push notifications, and fast loading.", image: IMG.pwa },
];

export const webDevTech = [
  { icon: "frontend", title: "Frontend Development", description: "React, Vue.js, Next.js, Angular for building modern, responsive, and interactive user interfaces with exceptional performance." },
  { icon: "backend", title: "Backend Development", description: "Node.js, Python, PHP, .NET for robust server-side applications with secure APIs and efficient data processing." },
  { icon: "cloud", title: "Cloud & Hosting", description: "AWS, Google Cloud, Azure, Vercel for scalable infrastructure, CDN delivery, and reliable uptime." },
  { icon: "cms", title: "CMS Solutions", description: "WordPress, Contentful, Sanity, Strapi for easy content management and flexible publishing workflows." },
  { icon: "security", title: "Security & Performance", description: "SSL/TLS encryption, DDoS protection, code optimization, and security audits for safe, fast websites." },
  { icon: "testing", title: "Testing & Quality", description: "Automated testing, cross-browser compatibility, accessibility compliance, and performance monitoring." },
];

export const webDevStats = [
  { value: "2000+", label: "Websites Launched", sublabel: "Successfully delivered worldwide", icon: "globe" },
  { value: "99.9%", label: "Average Uptime", sublabel: "Reliable hosting & infrastructure", icon: "trend" },
  { value: "10M+", label: "Monthly Visitors", sublabel: "Across client websites", icon: "users" },
  { value: "100%", label: "Satisfaction Rate", sublabel: "Based on client reviews", icon: "heart" },
];

export const webDevCms = [
  { icon: "wp", title: "WordPress", description: "Custom WordPress themes and plugins for flexible content management and easy updates.", image: IMG.wordpress },
  { icon: "headless", title: "Headless CMS", description: "Modern headless solutions like Contentful, Sanity, and Strapi for omnichannel content delivery.", image: IMG.headless },
  { icon: "custom", title: "Custom CMS", description: "Tailored content management systems built specifically for your unique workflows and requirements.", image: IMG.customCms },
  { icon: "static", title: "Static Site Generators", description: "Lightning-fast websites built with Next.js, Gatsby, and Hugo for optimal performance.", image: IMG.staticGen },
];

export const webDevFaqs = [
  { question: "How long does it take to build a website?", answer: "Project timelines vary based on complexity and requirements. A simple brochure website typically takes 4-6 weeks, while a complex e-commerce site or web application may take 8-16 weeks. We provide detailed timelines during the planning phase after understanding your specific needs." },
  { question: "What is the cost of web development?", answer: "Costs depend on the type, complexity, and features required. A basic website starts from $3,000-$8,000, while custom web applications range from $15,000-$100,000+. We provide detailed estimates after understanding your requirements during our free consultation." },
  { question: "Will my website be mobile-friendly?", answer: "Absolutely! All our websites are built with a mobile-first approach, ensuring they look and function perfectly on all devices including smartphones, tablets, and desktops. We test across multiple screen sizes and browsers." },
  { question: "Do you provide ongoing maintenance and support?", answer: "Yes! We offer comprehensive maintenance packages including security updates, performance monitoring, content updates, bug fixes, and 24/7 technical support to keep your website running smoothly." },
  { question: "Can you help with SEO and digital marketing?", answer: "Yes, we build all websites with SEO best practices baked in, including proper meta tags, structured data, fast loading speeds, and mobile optimization. We also offer dedicated SEO and digital marketing services." },
  { question: "Will I be able to update the website myself?", answer: "Yes! We integrate user-friendly content management systems (CMS) that allow you to easily update text, images, and other content without any technical knowledge. We also provide training and documentation." },
];
