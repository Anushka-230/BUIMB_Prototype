import socialImg from "../assets/social-networking-app.png";
import entertainmentImg from "../assets/entertainment-app.png";
import productivityImg from "../assets/productivity-app.png";
import healthImg from "../assets/health-fitness-app.png";
import utilityImg from "../assets/utility-app.png";
import bankingImg from "../assets/banking-finance-app.png";
import gamingImg from "../assets/gaming-app.png";

import svcMobileImg from "../assets/svc-mobile-app.png";
import svcWebImg from "../assets/svc-web-app.png";
import svcEnterpriseImg from "../assets/svc-enterprise.png";
import svcEcommerceImg from "../assets/svc-ecommerce.png";
import svcSaasImg from "../assets/svc-saas.png";
import svcCustomImg from "../assets/svc-custom.png";

export const appTypes = [
  { title: "Social Networking Apps", description: "Connect people with engaging social platforms featuring real-time messaging, feeds, and community features.", image: socialImg },
  { title: "Entertainment Apps", description: "Streaming, media, and content apps that captivate audiences with immersive experiences.", image: entertainmentImg },
  { title: "Productivity Apps", description: "Task management, collaboration, and workflow tools that boost team efficiency.", image: productivityImg },
  { title: "Health & Fitness Apps", description: "Wellness tracking, workout planning, and telehealth solutions for healthier lives.", image: healthImg },
  { title: "Utility Apps", description: "Essential tools like calculators, scanners, and file managers for everyday tasks.", image: utilityImg },
  { title: "Banking & Finance Apps", description: "Secure fintech solutions with payments, budgeting, and investment management.", image: bankingImg },
  { title: "Gaming Apps", description: "Immersive mobile games with stunning graphics, multiplayer, and in-app purchases.", image: gamingImg },
];

export const techCapabilities = [
  { icon: "mobile", title: "Mobile Development", description: "Swift, Kotlin, React Native, Flutter for native and cross-platform mobile applications with optimal performance." },
  { icon: "frontend", title: "Frontend Technologies", description: "React, Vue.js, Angular, Next.js for building modern, responsive, and interactive user interfaces." },
  { icon: "backend", title: "Backend & Databases", description: "Node.js, Python, PHP, MongoDB, PostgreSQL, MySQL for robust server-side applications and data management." },
  { icon: "cloud", title: "Cloud Platforms", description: "AWS, Google Cloud, Azure, Digital Ocean for scalable, reliable cloud infrastructure and deployment." },
  { icon: "ai", title: "AI & Machine Learning", description: "TensorFlow, PyTorch, OpenAI integration for intelligent features and predictive analytics." },
  { icon: "security", title: "Security & DevOps", description: "SSL/TLS encryption, OAuth, CI/CD pipelines, Docker, Kubernetes for secure and automated deployments." },
];

export const appDevStats = [
  { value: "500+", label: "Apps Developed", sublabel: "Successfully delivered across platforms", icon: "code" },
  { value: "10M+", label: "Active Users", sublabel: "Using our client applications", icon: "users" },
  { value: "98%", label: "Client Satisfaction", sublabel: "Based on project reviews", icon: "star" },
  { value: "24/7", label: "Support Available", sublabel: "Dedicated technical assistance", icon: "support" },
];

export const appDevFaqs = [
  { question: "How long does it take to develop a mobile application?", answer: "The timeline varies depending on complexity. A simple app takes 2-3 months, while complex enterprise solutions may take 6-12 months. We provide detailed timelines during the planning phase based on your specific requirements." },
  { question: "What is the cost of developing a custom application?", answer: "Costs depend on features, complexity, and platforms. A basic app starts around $15,000-$30,000, while feature-rich enterprise apps range from $50,000-$200,000+. We provide detailed estimates after understanding your requirements." },
  { question: "Do you provide ongoing maintenance and support?", answer: "Yes! We offer comprehensive maintenance packages including bug fixes, security updates, performance optimization, feature enhancements, and 24/7 technical support to keep your app running smoothly." },
  { question: "Can you help with app store submission and approval?", answer: "Absolutely. We handle the entire submission process for both Apple App Store and Google Play Store, including compliance checks, metadata optimization, and addressing any review feedback." },
  { question: "What technologies do you use for app development?", answer: "We use React Native and Flutter for cross-platform apps, Swift for iOS, Kotlin for Android, and Node.js/Python for backend services. We choose the best tech stack based on your project requirements." },
  { question: "Will I own the source code and intellectual property?", answer: "Yes, 100%. Upon project completion and final payment, you receive full ownership of all source code, designs, documentation, and intellectual property. We provide complete handover including repository access." },
];

export const appDevServices = [
  { icon: "mobile", title: "Mobile Applications", description: "Native iOS and Android apps with seamless performance and intuitive user experiences.", image: svcMobileImg },
  { icon: "web", title: "Web Applications", description: "Responsive, scalable web apps built with modern frameworks like React, Vue, and Angular.", image: svcWebImg },
  { icon: "enterprise", title: "Enterprise Solutions", description: "Custom enterprise software that streamlines operations and drives business efficiency.", image: svcEnterpriseImg },
  { icon: "ecommerce", title: "E-commerce Platforms", description: "Feature-rich online stores with secure payments, inventory management, and analytics.", image: svcEcommerceImg },
  { icon: "saas", title: "SaaS Applications", description: "Multi-tenant cloud applications with subscription management and API integrations.", image: svcSaasImg },
  { icon: "custom", title: "Custom Software", description: "Tailored solutions designed specifically for your unique business requirements.", image: svcCustomImg },
];
