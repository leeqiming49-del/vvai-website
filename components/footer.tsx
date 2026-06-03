import Link from "next/link";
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
        <div className="flex flex-wrap gap-5 md:justify-end">
          <Link href="/products" className="hover:text-white">Products</Link>
          <Link href="/contact" className="hover:text-white">Contact</Link>
          <Link href={contactInfo.emailUrl} className="hover:text-white">Email</Link>
          <Link href={contactInfo.instagramUrl} target="_blank" rel="noreferrer" className="hover:text-white">Instagram</Link>
          <Link href={contactInfo.whopUrl} target="_blank" rel="noreferrer" className="hover:text-white">Whop</Link>
          <Link href={contactInfo.whatsappUrl} target="_blank" rel="noreferrer" className="hover:text-white">WhatsApp</Link>
        </div>
      </div>
    </footer>
  );
}
