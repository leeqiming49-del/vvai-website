import Link from "next/link";
import { Instagram, Mail, MessageCircle } from "lucide-react";
import { BrandLogo } from "@/components/brand-logo";
import { contactInfo } from "@/lib/data";

export function Footer() {
  return (
    <footer className="border-t border-white/[.07] bg-[#030303]">
      <div className="mx-auto grid max-w-7xl gap-8 px-5 py-10 text-sm text-slate-500 md:grid-cols-2 lg:px-8">
        <div>
          <div className="mb-3"><BrandLogo className="text-2xl" /></div>
          Private AI products, automation systems, and digital tools for practical business workflows.
        </div>
        <div className="flex flex-wrap items-center gap-3 md:justify-end">
          <Link href="/products" className="hover:text-white">Products</Link>
          <Link href="/contact" className="hover:text-white">Contact</Link>
          <Link href={contactInfo.emailUrl} aria-label="Email VvAI" className="rounded-full border border-white/10 bg-white/[.035] p-2 text-slate-400 transition hover:border-cyan/40 hover:text-cyan"><Mail size={16} /></Link>
          <Link href={contactInfo.instagramUrl} target="_blank" rel="noreferrer" aria-label="Visit VvAI Instagram" className="rounded-full border border-white/10 bg-white/[.035] p-2 text-slate-400 transition hover:border-cyan/40 hover:text-cyan"><Instagram size={16} /></Link>
          <Link href={contactInfo.whatsappUrl} target="_blank" rel="noreferrer" aria-label="Message VvAI on WhatsApp" className="rounded-full border border-white/10 bg-white/[.035] p-2 text-slate-400 transition hover:border-cyan/40 hover:text-cyan"><MessageCircle size={16} /></Link>
        </div>
      </div>
    </footer>
  );
}
