import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "VvAI | AI Tools, Automation & Digital Product Portfolio",
  description: "VvAI is an AI futuristic portfolio showcasing automation systems, digital products, dashboards, and MVP projects for creators, F&B owners, students, small businesses, clients, and recruiters.",
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return <html lang="en"><body>{children}</body></html>;
}
