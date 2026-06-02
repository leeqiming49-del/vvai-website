"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { Menu, X } from "lucide-react";
import { useState } from "react";
import { BrandLogo } from "@/components/brand-logo";
import { Button } from "@/components/ui/button";
import { cn } from "@/lib/utils";

const links = [["Home", "/"], ["About", "/about"], ["Products", "/products"], ["Contact", "/contact"], ["Feedback", "/feedback"]];

export function Navbar() {
  const [open, setOpen] = useState(false);
  const pathname = usePathname();
  return (
    <header className="sticky top-0 z-50 border-b border-white/[.07] bg-[#030303]/80 shadow-[0_8px_32px_rgba(0,0,0,.2)] backdrop-blur-xl">
      <nav className="mx-auto flex max-w-7xl items-center justify-between px-5 py-4 lg:px-8">
        <Link href="/" className="flex items-center gap-2 font-bold tracking-[.18em] text-white">
          <BrandLogo className="text-2xl" />
        </Link>
        <div className="hidden items-center gap-1 md:flex">
          {links.map(([label, href]) => <Link key={href} href={href} className={cn("rounded-full px-4 py-2 text-xs font-semibold tracking-wide text-slate-400 transition hover:text-white", pathname === href && "bg-white/[.06] text-white")}>{label}</Link>)}
        </div>
        <div className="hidden items-center gap-2 md:flex">
          <Button variant="ghost" size="sm" asChild><Link href="/login">Client Login</Link></Button>
          <Button size="sm" asChild><Link href="/contact">Start a Project</Link></Button>
        </div>
        <button className="text-white md:hidden" onClick={() => setOpen(!open)} aria-label="Toggle menu">{open ? <X /> : <Menu />}</button>
      </nav>
      {open && <div className="space-y-2 border-t border-white/10 bg-[#030303]/95 px-5 py-5 backdrop-blur-xl md:hidden">
        {links.map(([label, href]) => <Link onClick={() => setOpen(false)} key={href} href={href} className="block rounded-xl px-3 py-2 text-sm text-slate-300 hover:bg-white/5">{label}</Link>)}
        <Button className="mt-2 w-full" asChild><Link href="/contact">Start a Project</Link></Button>
        <Button variant="outline" className="w-full" asChild><Link href="/login">Client Login</Link></Button>
      </div>}
    </header>
  );
}
