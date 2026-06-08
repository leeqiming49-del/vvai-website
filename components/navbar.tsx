"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { motion } from "framer-motion";
import { Home, Info, Menu, PackageSearch, Send, X } from "lucide-react";
import { useState } from "react";
import { BrandLogo } from "@/components/brand-logo";
import { Button } from "@/components/ui/button";
import { cn } from "@/lib/utils";

const links = [
  { label: "Home", href: "/", icon: Home },
  { label: "About", href: "/about", icon: Info },
  { label: "Products", href: "/products", icon: PackageSearch },
  { label: "Contact", href: "/contact", icon: Send },
];

export function Navbar() {
  const [open, setOpen] = useState(false);
  const pathname = usePathname();
  return (
    <header className="sticky top-0 z-50 border-b border-white/[.07] bg-[#030303]/80 shadow-[0_8px_32px_rgba(0,0,0,.2)] backdrop-blur-xl">
      <nav className="mx-auto flex max-w-7xl items-center justify-between px-5 py-4 lg:px-8">
        <Link href="/" className="flex items-center gap-2 font-bold tracking-[.18em] text-white">
          <BrandLogo className="text-2xl" />
        </Link>
        <div className="hidden items-center gap-1 rounded-full border border-white/[.09] bg-white/[.035] p-1 shadow-[inset_0_1px_0_rgba(255,255,255,.06),0_14px_42px_rgba(0,0,0,.22)] md:flex">
          {links.map(({ label, href, icon: Icon }) => {
            const active = href === "/" ? pathname === "/" : pathname.startsWith(href);
            return <Link key={href} href={href} className={cn("relative rounded-full px-4 py-2 text-xs font-semibold tracking-wide text-slate-400 transition hover:text-white", active && "text-white")}>
              <span className="relative z-10 inline-flex items-center gap-2"><Icon size={14} />{label}</span>
              {active && <motion.span layoutId="vvai-nav-lamp" className="absolute inset-0 rounded-full border border-cyan/25 bg-cyan/[.08] shadow-[0_0_24px_rgba(77,244,255,.14)]" transition={{ type: "spring", stiffness: 340, damping: 32 }}>
                <span className="absolute -top-1 left-1/2 h-1 w-8 -translate-x-1/2 rounded-t-full bg-cyan shadow-[0_0_18px_rgba(77,244,255,.65)]" />
              </motion.span>}
            </Link>;
          })}
        </div>
        <div className="hidden items-center gap-2 md:flex">
          <Button size="sm" asChild><Link href="/contact">Start a Project</Link></Button>
        </div>
        <button className="text-white md:hidden" onClick={() => setOpen(!open)} aria-label="Toggle menu">{open ? <X /> : <Menu />}</button>
      </nav>
      {open && <div className="space-y-2 border-t border-white/10 bg-[#030303]/95 px-5 py-5 backdrop-blur-xl md:hidden">
        {links.map(({ label, href, icon: Icon }) => {
          const active = href === "/" ? pathname === "/" : pathname.startsWith(href);
          return <Link onClick={() => setOpen(false)} key={href} href={href} className={cn("flex items-center gap-3 rounded-xl px-3 py-2.5 text-sm text-slate-300 hover:bg-white/5", active && "border border-cyan/20 bg-cyan/[.07] text-cyan")}><Icon size={16} />{label}</Link>;
        })}
        <Button className="mt-2 w-full" asChild><Link href="/contact">Start a Project</Link></Button>
      </div>}
    </header>
  );
}
