import Link from "next/link";
import { ChevronDown, ExternalLink, Instagram, Mail, MessageCircle } from "lucide-react";
import { BrandLogo } from "@/components/brand-logo";
import { contactInfo } from "@/lib/data";

const contactLinks = [
  { label: "Email", href: contactInfo.emailUrl, icon: Mail, external: false },
  { label: "WhatsApp", href: contactInfo.whatsappUrl, icon: MessageCircle, external: true },
  { label: "Instagram", href: contactInfo.instagramUrl, icon: Instagram, external: true },
];

const externalLinks = [
  { label: "Whop", href: contactInfo.whopUrl },
];

export function Footer() {
  return (
    <footer className="border-t border-white/[.07] bg-[#030303]">
      <div className="mx-auto grid max-w-7xl gap-8 px-5 py-9 text-sm text-slate-500 md:grid-cols-[1fr_auto] md:items-start md:py-10 lg:px-8">
        <div>
          <div className="mb-3"><BrandLogo className="text-2xl" /></div>
          <p className="max-w-md leading-6">AI automation systems, dashboards, websites, and practical digital products for clearer business workflows.</p>
        </div>
        <div className="hidden gap-10 md:flex">
          <div>
            <p className="mb-3 text-[10px] font-bold tracking-[.18em] text-cyan">SITE</p>
            <div className="grid gap-2">
              <Link href="/products" className="hover:text-white">Products</Link>
              <Link href="/contact" className="hover:text-white">Contact</Link>
            </div>
          </div>
          <div>
            <p className="mb-3 text-[10px] font-bold tracking-[.18em] text-cyan">CONTACT</p>
            <div className="flex items-center gap-2">
              {contactLinks.map(({ label, href, icon: Icon, external }) => <Link key={label} href={href} target={external ? "_blank" : undefined} rel={external ? "noreferrer" : undefined} aria-label={`${label} VvAI`} className="rounded-full border border-white/10 bg-white/[.035] p-2 text-slate-400 transition hover:border-cyan/40 hover:text-cyan"><Icon size={16} /></Link>)}
              <Link href={contactInfo.whopUrl} target="_blank" rel="noreferrer" aria-label="Visit VvAI on Whop" className="rounded-full border border-white/10 bg-white/[.035] p-2 text-slate-400 transition hover:border-cyan/40 hover:text-cyan"><ExternalLink size={16} /></Link>
            </div>
          </div>
        </div>
        <div className="space-y-3 md:hidden">
          <details className="group rounded-2xl border border-white/[.08] bg-white/[.025]">
            <summary className="flex cursor-pointer list-none items-center justify-between px-4 py-3 text-xs font-bold tracking-[.16em] text-cyan">CONTACT <ChevronDown size={16} className="transition group-open:rotate-180" /></summary>
            <div className="grid gap-1 px-4 pb-4">
              {contactLinks.map(({ label, href, icon: Icon, external }) => <Link key={label} href={href} target={external ? "_blank" : undefined} rel={external ? "noreferrer" : undefined} className="flex items-center gap-3 rounded-xl px-2 py-2 text-sm text-slate-400 hover:bg-white/[.04] hover:text-white"><Icon size={16} />{label}</Link>)}
            </div>
          </details>
          <details className="group rounded-2xl border border-white/[.08] bg-white/[.025]">
            <summary className="flex cursor-pointer list-none items-center justify-between px-4 py-3 text-xs font-bold tracking-[.16em] text-cyan">EXTERNAL <ChevronDown size={16} className="transition group-open:rotate-180" /></summary>
            <div className="grid gap-1 px-4 pb-4">
              {externalLinks.map(({ label, href }) => <Link key={label} href={href} target="_blank" rel="noreferrer" className="flex items-center gap-3 rounded-xl px-2 py-2 text-sm text-slate-400 hover:bg-white/[.04] hover:text-white"><ExternalLink size={16} />{label}</Link>)}
            </div>
          </details>
        </div>
      </div>
    </footer>
  );
}
