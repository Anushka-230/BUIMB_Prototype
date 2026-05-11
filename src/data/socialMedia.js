/* ── Social Media Marketing Data ── */

const platformImages = {
  facebook: "https://images.unsplash.com/photo-1611162617474-5b21e879e113?w=800&q=80&auto=format&fit=crop", // 3D Facebook Logo
  instagram: "https://images.unsplash.com/photo-1611162616305-c69b3fa7fbe0?w=800&q=80&auto=format&fit=crop", // 3D Instagram Logo
  linkedin: "https://images.unsplash.com/photo-1616469829581-73993eb86b02?w=800&q=80&auto=format&fit=crop", // 3D LinkedIn Logo
  twitter: "https://images.unsplash.com/photo-1611605698335-8b1569810432?w=800&q=80&auto=format&fit=crop", // 3D Twitter Logo
  youtube: "https://images.unsplash.com/photo-1611162616475-46b635cb6868?w=800&q=80&auto=format&fit=crop", // 3D YouTube Logo
  tiktok: "https://images.unsplash.com/photo-1611605698323-b1e99cfd37ea?w=800&q=80&auto=format&fit=crop", // 3D TikTok Logo
  snapchat: "https://images.unsplash.com/photo-1614680376408-81e91bbe261f?w=800&q=80&auto=format&fit=crop", // 3D Snapchat Logo
  quora: "https://images.unsplash.com/photo-1454165804606-c3d57bc86b40?w=800&q=80&auto=format&fit=crop", // Premium Q&A / Knowledge
  reddit: "https://images.unsplash.com/photo-1616509091215-57bbece93654?w=800&q=80&auto=format&fit=crop", // 3D Reddit Logo
  pinterest: "https://images.unsplash.com/photo-1600096194534-95cf5ece04cf?w=800&q=80&auto=format&fit=crop", // 3D Pinterest Logo
};

export const smmPlatforms = [
  {
    icon: "facebook",
    title: "Facebook Marketing",
    description: "Build community and drive conversions with targeted Facebook campaigns, engaging content, and data-driven ad strategies.",
    color: "from-blue-600 to-indigo-900",
    image: platformImages.facebook,
  },
  {
    icon: "instagram",
    title: "Instagram Marketing",
    description: "Grow your visual brand with stunning content, Stories, Reels, and influencer collaborations that captivate your audience.",
    color: "from-purple-600 via-pink-600 to-orange-500",
    image: platformImages.instagram,
  },
  {
    icon: "linkedin",
    title: "LinkedIn Marketing",
    description: "Establish thought leadership and generate B2B leads through professional content, networking, and targeted advertising.",
    color: "from-blue-700 to-blue-900",
    image: platformImages.linkedin,
  },
  {
    icon: "twitter",
    title: "Twitter (X) Marketing",
    description: "Amplify your brand voice, engage in real-time conversations, and build a loyal following through strategic tweeting.",
    color: "from-gray-800 to-gray-950",
    image: platformImages.twitter,
  },
  {
    icon: "youtube",
    title: "YouTube Marketing",
    description: "Create compelling video content that educates, entertains, and converts viewers into customers.",
    color: "from-red-700 to-red-950",
    image: platformImages.youtube,
  },
  {
    icon: "tiktok",
    title: "TikTok Marketing",
    description: "Tap into viral trends and reach younger audiences with creative short-form video content that drives brand awareness.",
    color: "from-purple-800 via-pink-700 to-teal-600",
    image: platformImages.tiktok,
  },
  {
    icon: "snapchat",
    title: "Snapchat Ads Service",
    description: "Connect with Gen Z and millennials through engaging AR lenses, snap ads, and stories that create memorable brand experiences.",
    color: "from-yellow-500 to-amber-700",
    image: platformImages.snapchat,
  },
  {
    icon: "quora",
    title: "Quora Ads Service",
    description: "Position your brand as an industry expert by answering questions and running targeted ads on the world's largest Q&A platform.",
    color: "from-red-700 to-orange-800",
    image: platformImages.quora,
  },
  {
    icon: "reddit",
    title: "Reddit Paid Marketing Service",
    description: "Engage authentic communities with strategic Reddit ads and organic participation that builds trust and drives conversions.",
    color: "from-orange-600 to-red-800",
    image: platformImages.reddit,
  },
  {
    icon: "pinterest",
    title: "Pinterest Marketing",
    description: "Drive discovery and sales with visually inspiring pins, boards, and promoted content that converts browsers into buyers.",
    color: "from-red-600 to-rose-900",
    image: platformImages.pinterest,
  },
];

export const smmStrategy = [
  {
    icon: "planning",
    title: "Strategic Planning",
    description: "Develop comprehensive social media strategies aligned with your business objectives, target audience, and industry best practices.",
  },
  {
    icon: "content",
    title: "Content Creation",
    description: "Produce engaging, high-quality content including graphics, videos, and copy that resonates with your audience and drives engagement.",
  },
  {
    icon: "scheduling",
    title: "Content Scheduling",
    description: "Optimize posting times and maintain consistent presence across platforms with strategic content calendar management.",
  },
  {
    icon: "community",
    title: "Community Management",
    description: "Build and nurture your community through active engagement, prompt responses, and meaningful interactions with followers.",
  },
  {
    icon: "ads",
    title: "Paid Social Advertising",
    description: "Maximize ROI with targeted ad campaigns, A/B testing, audience segmentation, and conversion optimization.",
  },
  {
    icon: "analytics",
    title: "Analytics & Reporting",
    description: "Track performance metrics, measure campaign success, and gain actionable insights to continuously improve results.",
  },
];

export const smmStats = [
  { value: "350%", label: "Avg. Engagement Growth", sublabel: "In the first 6 months", icon: "growth" },
  { value: "50M+", label: "Followers Managed", sublabel: "Across all platforms", icon: "users" },
  { value: "98%", label: "Client Retention", sublabel: "Year-over-year growth", icon: "heart" },
  { value: "24/7", label: "Community Support", sublabel: "Real-time engagement", icon: "support" },
];

export const smmFaqs = [
  {
    question: "Which social media platforms should my business be on?",
    answer: "The right platforms depend on your target audience, industry, and business goals. B2B companies often excel on LinkedIn, while B2C brands see success on Instagram, Facebook, and TikTok. We analyze your audience demographics and competitor presence to recommend the optimal platform mix for your business.",
  },
  {
    question: "How often should I post on social media?",
    answer: "Posting frequency varies by platform. We generally recommend 3-5 posts per week on Instagram, 1-2 on LinkedIn, daily on Twitter/X, and 2-3 on Facebook. However, quality always trumps quantity. We develop a customized content calendar that balances consistency with engagement.",
  },
  {
    question: "What kind of content performs best on social media?",
    answer: "Visual content consistently outperforms text-only posts. Short-form videos, carousels, infographics, and user-generated content typically see the highest engagement. We create a mix of educational, entertaining, and promotional content tailored to each platform's unique audience.",
  },
  {
    question: "How do you measure social media success?",
    answer: "We track key metrics including engagement rate, reach, impressions, follower growth, website traffic, lead generation, and conversions. Monthly reports provide transparent insights into ROI, allowing us to continuously optimize strategies based on data-driven decisions.",
  },
  {
    question: "Do I need to run paid ads on social media?",
    answer: "While organic reach is important, paid social ads significantly amplify your reach and target specific demographics. We recommend a balanced approach combining organic content with strategic paid campaigns to maximize visibility and drive conversions.",
  },
  {
    question: "How long does it take to see results from social media marketing?",
    answer: "Initial engagement improvements typically appear within 1-2 months. Significant follower growth and lead generation usually become evident by months 3-4. Long-term brand building and consistent ROI develop over 6-12 months of strategic, consistent effort.",
  },
];
