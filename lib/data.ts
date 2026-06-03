import { Calculator, ChartNoAxesCombined, MessageSquareText, PanelsTopLeft, Sparkles, UtensilsCrossed, Workflow } from "lucide-react";

export const products = [
  {
    slug: "neural-command",
    name: "P&L Automation System",
    eyebrow: "FINANCE AUTOMATION",
    description: "Automatically structure revenue, cost, expenses, and profit data so owners can understand performance without messy manual spreadsheets.",
    longDescription: "The P&L Automation System turns scattered numbers into a clearer financial view. It is designed for owners who want a practical way to understand revenue, costs, expenses, and profit without repeating manual spreadsheet work.",
    status: "Custom Project",
    availability: "Available by request",
    icon: Calculator,
    gradient: "from-cyan-400/25 via-blue-500/10 to-transparent",
    features: ["Revenue and cost structure", "Expense tracking view", "Profit summary dashboard", "Manual workflow improvement plan"],
  },
  {
    slug: "vision-layer",
    name: "Sales Tracking Dashboard",
    eyebrow: "SALES INTELLIGENCE",
    description: "Track sales activity, revenue movement, customer patterns, and business signals in one clean dashboard.",
    longDescription: "The Sales Tracking Dashboard organizes sales activity and revenue movement into one owner-friendly view. It helps teams see patterns, compare results, and respond to useful business signals.",
    status: "Custom Project",
    availability: "Available by request",
    icon: ChartNoAxesCombined,
    gradient: "from-violet-400/25 via-fuchsia-500/10 to-transparent",
    features: ["Sales activity overview", "Revenue movement view", "Customer pattern tracking", "Decision-ready dashboard"],
  },
  {
    slug: "signal-os",
    name: "F&B Operations Dashboard",
    eyebrow: "RESTAURANT OPERATIONS",
    description: "A focused dashboard for restaurants and food businesses to understand sales, orders, performance, and operational signals.",
    longDescription: "The F&B Operations Dashboard brings daily sales, order, and performance signals into one clear view. It is designed for food businesses that need faster visibility without digging through scattered spreadsheets.",
    status: "Prototype",
    availability: "Available by request",
    icon: UtensilsCrossed,
    gradient: "from-cyan-400/20 via-violet-500/10 to-transparent",
    features: ["Sales and order overview", "Performance snapshot", "Owner-friendly dashboard", "Workflow improvement plan"],
  },
  {
    slug: "workflow-automation",
    name: "AI Workflow Automation",
    eyebrow: "BUSINESS AUTOMATION",
    description: "Turn repeated manual tasks into simple automated workflows using AI tools, forms, and dashboards.",
    longDescription: "AI Workflow Automation starts with the manual tasks that waste the most time. The MVP maps the process and turns the right steps into a simple, understandable workflow.",
    status: "Custom Project",
    availability: "Available by request",
    icon: Workflow,
    gradient: "from-violet-400/25 via-cyan-500/10 to-transparent",
    features: ["Workflow mapping", "Form and dashboard concepts", "AI-assisted task flow", "Implementation roadmap"],
  },
  {
    slug: "customer-feedback",
    name: "Customer Feedback System",
    eyebrow: "CUSTOMER INSIGHTS",
    description: "Collect feedback, identify repeated issues, and turn customer opinions into clear improvement actions.",
    longDescription: "The Customer Feedback System turns simple responses into a useful owner view. It helps businesses spot recurring issues and organize practical improvement actions.",
    status: "Prototype",
    availability: "Available by request",
    icon: MessageSquareText,
    gradient: "from-violet-400/25 via-fuchsia-500/10 to-transparent",
    features: ["Simple response collection", "Common issue summaries", "Customer insight dashboard", "Improvement action list"],
  },
  {
    slug: "business-website-mvp",
    name: "Business Website MVP",
    eyebrow: "DIGITAL PRESENCE",
    description: "A clean website MVP that helps customers understand the business, contact the owner, and take action.",
    longDescription: "The Business Website MVP creates a clear, credible digital presence without unnecessary complexity. It focuses on the information and actions customers need most.",
    status: "Custom Project",
    availability: "Available by request",
    icon: PanelsTopLeft,
    gradient: "from-cyan-400/20 via-violet-500/10 to-transparent",
    features: ["Responsive website MVP", "Clear service positioning", "Contact and action flows", "Practical launch roadmap"],
  },
];

export const projects = [
  { title: "VvAI P&L System", tag: "Finance Automation", stat: "Revenue, costs, and profit view", label: "A dashboard concept for helping owners understand business performance without repeating messy spreadsheet calculations.", icon: Calculator },
  { title: "Creator Product System", tag: "Creator Workflow", stat: "Digital product planning", label: "A system idea for helping creators organize offers, content, products, and customer feedback.", icon: Sparkles },
  { title: "Business Feedback Hub", tag: "Customer System", stat: "Feedback collection and review", label: "A simple feedback system that helps owners collect user opinions and turn them into improvement actions.", icon: MessageSquareText },
];

export type WhopProduct = {
  name: string;
  category: string;
  description: string;
  fullDescription: string;
  targetUsers: string;
  priceOrStatus: string;
  status: string;
  externalUrl: string;
};

export const whopProducts: WhopProduct[] = [
  {
    name: "VvAI Starter",
    category: "AI AUTOMATION / F&B OPERATIONS",
    description: "A free starter community for F&B owners who want to explore AI automation, reduce manual work, and improve business operations.",
    fullDescription: "VvAI Starter is an F&B automation community for restaurant, cafe, and bar owners who want to understand how AI can improve operations. Members can connect with other operators, learn automation tool insights, and explore ways to cut costs, improve efficiency, and prepare for future dashboard-based systems.",
    targetUsers: "Restaurant, cafe, and bar owners looking to optimize operations and reduce costs with AI tools.",
    priceOrStatus: "CURRENTLY FREE",
    status: "Available on Whop",
    externalUrl: "https://whop.com/vvai/",
  },
];

export const contactInfo = {
  email: "officialvvai@gmail.com",
  emailUrl: "mailto:officialvvai@gmail.com",
  instagramUrl: "https://www.instagram.com/vvai_official/",
  whopUrl: "https://whop.com/vvai/",
  location: "Malaysia",
  whatsapp: "+6012-634 0073",
  whatsappUrl: "https://wa.me/60126340073",
};

export const dashboardStats = [
  ["Active clients", "12", "+18%"],
  ["Project pipeline", "RM 84k", "+12%"],
  ["Appointments", "28", "+24%"],
  ["Feedback score", "4.9", "+0.3"],
];

export const adminProjects = [
  ["VvAI F&B Dashboard", "Operations Dashboard", "In progress", "72%"],
  ["Business Feedback Hub", "Customer Insights", "Review", "91%"],
  ["Creator Product System", "Workflow MVP", "Discovery", "34%"],
  ["Small Business Website", "Digital Presence", "In progress", "58%"],
];
