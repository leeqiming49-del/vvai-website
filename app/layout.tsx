import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "VvAI | AI Tools, Automation & Digital Product Portfolio",
  description: "VvAI builds practical AI automation systems for business owners who need clearer numbers, cleaner workflows, and better decisions.",
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return <html lang="en"><body>{children}</body></html>;
}
