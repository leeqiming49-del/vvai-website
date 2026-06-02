"use client";

import { useState } from "react";
import Link from "next/link";
import { ArrowRight, LockKeyhole } from "lucide-react";
import { BrandLogo } from "@/components/brand-logo";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { Input } from "@/components/ui/input";

export default function LoginPage() {
  const [message, setMessage] = useState("");
  return <main className="relative isolate grid min-h-screen place-items-center overflow-hidden bg-[#030303] px-5 py-12">
    <div className="absolute inset-0 -z-10 bg-[radial-gradient(circle_at_50%_20%,rgba(77,244,255,.13),transparent_32%),radial-gradient(circle_at_80%_75%,rgba(156,124,255,.1),transparent_26%)]" />
    <div className="absolute -left-24 top-16 -z-10 h-40 w-[32rem] rotate-12 rounded-full border border-cyan/15 bg-cyan/[.035] blur-[1px]" />
    <div className="absolute -right-28 bottom-24 -z-10 h-32 w-[28rem] -rotate-12 rounded-full border border-violet/15 bg-violet/[.04] blur-[1px]" />
    <div className="w-full max-w-md">
      <Link href="/" className="mx-auto mb-8 flex w-fit"><BrandLogo className="text-3xl" /></Link>
      <Card className="border-cyan/15 bg-white/[.035] p-7 shadow-[0_24px_90px_rgba(0,0,0,.35)] md:p-8">
        <div className="flex items-center gap-2 text-cyan"><LockKeyhole size={18} /><span className="text-xs font-bold tracking-[.18em]">PRIVATE ACCESS</span></div>
        <h1 className="mt-5 text-3xl font-semibold tracking-tight text-white">Welcome back.</h1>
        <p className="mt-2 text-sm leading-6 text-slate-500">Use any email and password to preview the client entry flow.</p>
        <form className="mt-7 space-y-4" onSubmit={(event) => { event.preventDefault(); setMessage("Mock login successful. Use the dashboard preview below."); }}>
          <Input required type="email" placeholder="Email address" /><Input required type="password" placeholder="Password" />
          <Button className="w-full">Continue with Email <ArrowRight size={15} /></Button>
        </form>
        <div className="my-5 flex items-center gap-3 text-[10px] font-bold tracking-[.18em] text-slate-600"><span className="h-px flex-1 bg-white/10" />OR<span className="h-px flex-1 bg-white/10" /></div>
        <Button variant="outline" className="w-full" onClick={() => setMessage("Google login is UI-only in this MVP.")}><span className="font-bold text-cyan">G</span> Continue with Google</Button>
        {message && <div className="mt-5 rounded-xl border border-cyan/20 bg-cyan/10 p-3 text-xs leading-5 text-cyan">{message} <Link href="/admin" className="font-bold underline">Open admin preview</Link></div>}
      </Card>
      <p className="mt-5 text-center text-xs text-slate-600">Prototype access only. No credentials are stored.</p>
    </div>
  </main>;
}
