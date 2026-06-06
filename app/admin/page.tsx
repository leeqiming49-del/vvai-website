import Link from "next/link";
import { ArrowLeft, LockKeyhole } from "lucide-react";
import { BrandLogo } from "@/components/brand-logo";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";

export default function AdminPage() {
  return <main className="relative isolate grid min-h-screen place-items-center overflow-hidden bg-[#030303] px-5 py-12">
    <div className="pointer-events-none absolute inset-0 -z-10 bg-[radial-gradient(circle_at_25%_20%,rgba(77,244,255,.12),transparent_30%),radial-gradient(circle_at_80%_80%,rgba(156,124,255,.1),transparent_28%)]" />
    <Card className="w-full max-w-xl border-cyan/15 bg-white/[.035] p-8 text-center md:p-10">
      <Link href="/" className="mx-auto flex w-fit"><BrandLogo className="text-3xl" /></Link>
      <div className="mx-auto mt-8 flex h-12 w-12 items-center justify-center rounded-2xl border border-cyan/20 bg-cyan/10 text-cyan">
        <LockKeyhole />
      </div>
      <p className="mt-6 text-xs font-bold tracking-[.18em] text-cyan">PRIVATE AREA</p>
      <h1 className="mt-4 text-3xl font-semibold tracking-tight text-white md:text-4xl">Private VvAI prototype area. Public access is not available yet.</h1>
      <p className="mx-auto mt-4 max-w-md text-sm leading-6 text-slate-400">This dashboard is reserved for internal testing and future client portal development.</p>
      <Button className="mt-8" asChild><Link href="/"><ArrowLeft size={15} /> Back to Home</Link></Button>
    </Card>
  </main>;
}
