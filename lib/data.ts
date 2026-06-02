import { ChartNoAxesCombined, MessageSquareText, PanelsTopLeft, Sparkles, Workflow } from "lucide-react";

export const products = [
  {
    slug: "neural-command",
    name: "F&B Automation Dashboard",
    eyebrow: "RESTAURANT OPERATIONS",
    description: "Track sales, orders, performance, and business signals in one clear dashboard built for F&B owners.",
    longDescription: "The F&B Automation Dashboard brings the daily numbers into one clear view. It is designed for restaurant owners who want to see performance quickly without digging through scattered spreadsheets.",
    price: "RM 4,900",
    cadence: "starting project fee",
    icon: ChartNoAxesCombined,
    gradient: "from-cyan-400/25 via-blue-500/10 to-transparent",
    features: ["Sales and order overview", "Performance snapshot", "Owner-friendly dashboard", "Workflow improvement plan"],
  },
  {
    slug: "vision-layer",
    name: "Customer Feedback System",
    eyebrow: "CUSTOMER INSIGHTS",
    description: "Collect feedback, identify common issues, and understand what customers actually want before problems grow.",
    longDescription: "The Customer Feedback System turns simple responses into a useful owner view. It helps businesses spot recurring issues and organize practical improvement actions.",
    price: "RM 3,800",
    cadence: "prototype package",
    icon: MessageSquareText,
    gradient: "from-violet-400/25 via-fuchsia-500/10 to-transparent",
    features: ["Simple response collection", "Common issue summaries", "Customer insight dashboard", "Improvement action list"],
  },
  {
    slug: "signal-os",
    name: "Small Business Website MVP",
    eyebrow: "DIGITAL PRESENCE",
    description: "Build a clean website that helps customers understand your business, contact you, and take action.",
    longDescription: "The Small Business Website MVP creates a clear, credible digital presence without unnecessary complexity. It focuses on the information and actions customers need most.",
    price: "RM 2,900",
    cadence: "starter engagement",
    icon: PanelsTopLeft,
    gradient: "from-cyan-400/20 via-violet-500/10 to-transparent",
    features: ["Responsive website MVP", "Clear service positioning", "Contact and action flows", "Practical launch roadmap"],
  },
  {
    slug: "workflow-automation",
    name: "AI Workflow Automation",
    eyebrow: "BUSINESS AUTOMATION",
    description: "Turn repeated manual tasks into simple automated workflows using AI tools, forms, and dashboards.",
    longDescription: "AI Workflow Automation starts with the manual tasks that waste the most time. The MVP maps the process and turns the right steps into a simple, understandable workflow.",
    price: "RM 3,500",
    cadence: "starter automation",
    icon: Workflow,
    gradient: "from-violet-400/25 via-cyan-500/10 to-transparent",
    features: ["Workflow mapping", "Form and dashboard concepts", "AI-assisted task flow", "Implementation roadmap"],
  },
];

export const projects = [
  { title: "VvAI F&B Dashboard", tag: "F&B System", stat: "Sales, orders, and performance view", label: "A dashboard concept for helping restaurant owners understand business performance without digging through messy spreadsheets.", icon: ChartNoAxesCombined },
  { title: "Creator Product System", tag: "Creator Workflow", stat: "Digital product planning", label: "A system idea for helping creators organize offers, content, products, and customer feedback.", icon: Sparkles },
  { title: "Business Feedback Hub", tag: "Customer System", stat: "Feedback collection and review", label: "A simple feedback system that helps owners collect user opinions and turn them into improvement actions.", icon: MessageSquareText },
];

export const dashboardStats = [
  ["Active clients", "12", "+18%"],
  ["Project pipeline", "RM 84k", "+12%"],
  ["Appointments", "28", "+24%"],
  ["Feedback score", "4.9", "+0.3"],
];

export const adminProjects = [
  ["Atlas Intelligence", "AI Strategy", "In progress", "72%"],
  ["Private Ledger AI", "Product Design", "Review", "91%"],
  ["Orbit Launch Lab", "Automation", "Discovery", "34%"],
  ["Vanta Ops", "Data Layer", "In progress", "58%"],
];
