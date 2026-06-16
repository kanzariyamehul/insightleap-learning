export type Course = {
  slug: string;
  title: string;
  category: string;
  duration: string;
  students: number;
  rating: number;
  price: number;
  level: "Beginner" | "Intermediate" | "Advanced";
  instructor: string;
  description: string;
  curriculum: { title: string; lessons: string[] }[];
  gradient: string;
  emoji: string;
};

export const categories = [
  { name: "Programming", emoji: "💻", count: 64 },
  { name: "Data Science", emoji: "📊", count: 42 },
  { name: "Graphic Design", emoji: "🎨", count: 38 },
  { name: "AI & ML", emoji: "🤖", count: 51 },
  { name: "Business", emoji: "💼", count: 47 },
  { name: "Marketing", emoji: "📣", count: 33 },
];

const baseCurriculum = [
  { title: "Foundations", lessons: ["Welcome & setup", "Core concepts", "First project"] },
  { title: "Deep Dive", lessons: ["Advanced patterns", "Real-world examples", "Performance"] },
  { title: "Build & Ship", lessons: ["Capstone project", "Deployment", "Portfolio review"] },
  { title: "Career", lessons: ["Interview prep", "Resume building", "Placement support"] },
];

export const courses: Course[] = [
  { slug: "full-stack-web-development", title: "Full Stack Web Development", category: "Programming", duration: "6 Months", students: 1200, rating: 4.8, price: 4999, level: "Intermediate", instructor: "Aarav Mehta", description: "Master modern web development with React, Node.js, databases and deployment.", curriculum: baseCurriculum, gradient: "from-indigo-500 to-cyan-400", emoji: "🚀" },
  { slug: "data-science-bootcamp", title: "Data Science Bootcamp", category: "Data Science", duration: "5 Months", students: 980, rating: 4.9, price: 5999, level: "Intermediate", instructor: "Priya Sharma", description: "Python, statistics, machine learning and end-to-end data pipelines.", curriculum: baseCurriculum, gradient: "from-fuchsia-500 to-indigo-500", emoji: "📊" },
  { slug: "ui-ux-design-mastery", title: "UI / UX Design Mastery", category: "Graphic Design", duration: "4 Months", students: 760, rating: 4.7, price: 3999, level: "Beginner", instructor: "Riya Kapoor", description: "Design systems, prototyping in Figma, and shipping production-grade UI.", curriculum: baseCurriculum, gradient: "from-amber-400 to-pink-500", emoji: "🎨" },
  { slug: "ai-and-machine-learning", title: "AI & Machine Learning", category: "AI & ML", duration: "6 Months", students: 1450, rating: 4.9, price: 6999, level: "Advanced", instructor: "Dr. Karan Verma", description: "Build neural networks, transformers and deploy intelligent applications.", curriculum: baseCurriculum, gradient: "from-emerald-400 to-cyan-500", emoji: "🤖" },
  { slug: "digital-marketing-pro", title: "Digital Marketing Pro", category: "Marketing", duration: "3 Months", students: 620, rating: 4.6, price: 2999, level: "Beginner", instructor: "Neha Iyer", description: "SEO, performance ads, content strategy and analytics for growth.", curriculum: baseCurriculum, gradient: "from-orange-400 to-rose-500", emoji: "📣" },
  { slug: "product-management-essentials", title: "Product Management Essentials", category: "Business", duration: "3 Months", students: 540, rating: 4.7, price: 3499, level: "Intermediate", instructor: "Vikram Shah", description: "Discovery, roadmapping, metrics and shipping products users love.", curriculum: baseCurriculum, gradient: "from-sky-500 to-indigo-600", emoji: "💼" },
  { slug: "python-for-everyone", title: "Python for Everyone", category: "Programming", duration: "2 Months", students: 2100, rating: 4.8, price: 1999, level: "Beginner", instructor: "Aarav Mehta", description: "From zero to confident Python developer with hands-on projects.", curriculum: baseCurriculum, gradient: "from-yellow-400 to-emerald-500", emoji: "🐍" },
  { slug: "deep-learning-specialization", title: "Deep Learning Specialization", category: "AI & ML", duration: "5 Months", students: 880, rating: 4.9, price: 7499, level: "Advanced", instructor: "Dr. Karan Verma", description: "CNNs, RNNs, transformers and modern generative architectures.", curriculum: baseCurriculum, gradient: "from-violet-500 to-fuchsia-500", emoji: "🧠" },
  { slug: "brand-identity-design", title: "Brand Identity Design", category: "Graphic Design", duration: "2 Months", students: 410, rating: 4.7, price: 2499, level: "Intermediate", instructor: "Riya Kapoor", description: "Logo, typography, color systems and brand guidelines that scale.", curriculum: baseCurriculum, gradient: "from-pink-400 to-amber-400", emoji: "✨" },
  { slug: "react-advanced-patterns", title: "React Advanced Patterns", category: "Programming", duration: "2 Months", students: 690, rating: 4.8, price: 3299, level: "Advanced", instructor: "Aarav Mehta", description: "Hooks, performance, architecture and production-ready patterns.", curriculum: baseCurriculum, gradient: "from-cyan-400 to-blue-600", emoji: "⚛️" },
  { slug: "sql-and-databases", title: "SQL & Databases", category: "Data Science", duration: "2 Months", students: 520, rating: 4.6, price: 1999, level: "Beginner", instructor: "Priya Sharma", description: "Query, model and optimize relational databases like a pro.", curriculum: baseCurriculum, gradient: "from-teal-400 to-indigo-500", emoji: "🗄️" },
  { slug: "startup-founders-playbook", title: "Startup Founders Playbook", category: "Business", duration: "4 Months", students: 320, rating: 4.8, price: 4499, level: "Intermediate", instructor: "Vikram Shah", description: "From idea to MVP to first paying customers and beyond.", curriculum: baseCurriculum, gradient: "from-rose-500 to-indigo-500", emoji: "🚀" },
];

export const instructors = [
  { name: "Aarav Mehta", subject: "Full Stack Engineering", experience: "12+ years", initials: "AM", color: "from-indigo-500 to-cyan-400", bio: "Ex-Google engineer building scalable web platforms." },
  { name: "Priya Sharma", subject: "Data Science", experience: "10+ years", initials: "PS", color: "from-fuchsia-500 to-pink-500", bio: "Lead data scientist with publications in NeurIPS." },
  { name: "Dr. Karan Verma", subject: "AI & Machine Learning", experience: "15+ years", initials: "KV", color: "from-emerald-400 to-cyan-500", bio: "PhD in Deep Learning, author of two ML textbooks." },
  { name: "Riya Kapoor", subject: "UI / UX Design", experience: "9+ years", initials: "RK", color: "from-amber-400 to-rose-500", bio: "Design lead shipping consumer products to millions." },
  { name: "Neha Iyer", subject: "Digital Marketing", experience: "8+ years", initials: "NI", color: "from-orange-400 to-pink-500", bio: "Growth marketer scaling D2C brands from 0 to ₹100Cr." },
  { name: "Vikram Shah", subject: "Product Management", experience: "11+ years", initials: "VS", color: "from-sky-500 to-indigo-600", bio: "Built products at Atlassian and Razorpay." },
  { name: "Ananya Joshi", subject: "Cloud & DevOps", experience: "10+ years", initials: "AJ", color: "from-cyan-400 to-blue-600", bio: "AWS certified architect, infra at scale." },
  { name: "Rohan Desai", subject: "Mobile Development", experience: "9+ years", initials: "RD", color: "from-violet-500 to-fuchsia-500", bio: "Shipped 30+ apps on iOS and Android." },
];

export const testimonials = [
  { name: "Ishaan Patel", role: "Frontend Engineer @ Razorpay", quote: "EduVerse rebuilt my career. The Full Stack track is the most practical curriculum I've taken — by month four I had real production code in my portfolio.", rating: 5, initials: "IP", color: "from-indigo-500 to-cyan-400" },
  { name: "Sara Khan", role: "Data Analyst @ Swiggy", quote: "Live projects + mentor reviews made the difference. I landed a data role within six weeks of finishing the bootcamp.", rating: 5, initials: "SK", color: "from-fuchsia-500 to-pink-500" },
  { name: "Aditya Rao", role: "ML Engineer @ Flipkart", quote: "Dr. Verma's deep learning class is world-class. The depth of explanation rivals anything I've seen on Coursera.", rating: 5, initials: "AR", color: "from-emerald-400 to-cyan-500" },
  { name: "Meera Nair", role: "Product Designer @ Zomato", quote: "Riya's design crit sessions changed how I think about UI. I now lead design for two product squads.", rating: 5, initials: "MN", color: "from-amber-400 to-rose-500" },
  { name: "Arjun Singh", role: "Founder, BrewLab", quote: "The founders playbook gave me a runway plan, a pitch deck, and the confidence to raise our pre-seed round.", rating: 5, initials: "AS", color: "from-sky-500 to-indigo-600" },
];
