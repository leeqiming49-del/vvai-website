"use client";

import { useState } from "react";
import Link from "next/link";
import { ArrowRight, BarChart3, Eye, EyeOff, LockKeyhole, RefreshCw, Workflow } from "lucide-react";
import { motion } from "framer-motion";
import { BrandLogo } from "@/components/brand-logo";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { Input } from "@/components/ui/input";

function GoogleMark() {
  return (
    <svg aria-hidden="true" className="h-5 w-5" viewBox="0 0 48 48">
      <path fill="#FFC107" d="M43.61 20.08H42V20H24v8h11.3c-1.65 4.66-6.08 8-11.3 8-6.63 0-12-5.37-12-12s5.37-12 12-12c3.06 0 5.84 1.15 7.96 3.04l5.66-5.66C34.05 6.05 29.27 4 24 4 12.95 4 4 12.95 4 24s8.95 20 20 20 20-8.95 20-20c0-1.34-.14-2.63-.39-3.92Z" />
      <path fill="#FF3D00" d="m6.31 14.69 6.57 4.82C14.65 15.11 18.96 12 24 12c3.06 0 5.84 1.15 7.96 3.04l5.66-5.66C34.05 6.05 29.27 4 24 4 16.32 4 9.66 8.34 6.31 14.69Z" />
      <path fill="#4CAF50" d="M24 44c5.17 0 9.86-1.98 13.41-5.19l-6.19-5.24C29.21 35.09 26.71 36 24 36c-5.2 0-9.62-3.32-11.28-7.95l-6.52 5.03C9.5 39.56 16.23 44 24 44Z" />
      <path fill="#1976D2" d="M43.61 20.08H42V20H24v8h11.3a12.02 12.02 0 0 1-4.08 5.57l6.19 5.24C36.97 39.21 44 34 44 24c0-1.34-.14-2.63-.39-3.92Z" />
    </svg>
  );
}

const portalHighlights = [
  ["P&L Automation", "Clearer revenue, cost, and profit visibility.", BarChart3],
  ["Sales Dashboards", "Track business signals without messy spreadsheets.", RefreshCw],
  ["Workflow Systems", "Reduce repeated manual tasks with structured automation.", Workflow],
];

export default function LoginPage() {
  const [message, setMessage] = useState("");
  const [showPassword, setShowPassword] = useState(false);

  return <main className="relative isolate min-h-screen overflow-hidden bg-[#030303] px-5 py-8">
    <div className="absolute inset-0 -z-10 bg-[radial-gradient(circle_at_20%_12%,rgba(77,244,255,.13),transparent_30%),radial-gradient(circle_at_90%_78%,rgba(156,124,255,.11),transparent_28%)]" />
    <div className="mx-auto grid min-h-[calc(100vh-4rem)] max-w-7xl items-center gap-8 lg:grid-cols-[.9fr_1.1fr]">
      <motion.section initial={{ opacity: 0, y: 18 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.55, ease: "easeOut" }} className="mx-auto w-full max-w-md">
        <Link href="/" className="mb-8 flex w-fit"><BrandLogo className="text-3xl" /></Link>
        <Card className="border-cyan/15 bg-white/[.035] p-7 shadow-[0_24px_90px_rgba(0,0,0,.35)] md:p-8">
          <div className="flex items-center gap-2 text-cyan"><LockKeyhole size={18} /><span className="text-xs font-bold tracking-[.18em]">PRIVATE CLIENT PORTAL</span></div>
          <h1 className="mt-5 text-4xl font-semibold tracking-tight text-white">Welcome back to VvAI</h1>
          <p className="mt-3 text-sm leading-6 text-slate-500">Access the private VvAI client portal prototype for dashboards, automation systems, and project updates.</p>
          <p className="mt-4 rounded-xl border border-cyan/15 bg-cyan/[.06] px-4 py-3 text-xs leading-5 text-cyan">Prototype access only. Authentication is not connected yet.</p>
          <form className="mt-7 space-y-4" onSubmit={(event) => { event.preventDefault(); setMessage("Mock login successful. Use the dashboard preview below."); }}>
            <label className="block space-y-2">
              <span className="text-xs font-semibold text-slate-400">Email address</span>
              <Input required type="email" placeholder="officialvvai@gmail.com" />
            </label>
            <label className="block space-y-2">
              <span className="text-xs font-semibold text-slate-400">Password</span>
              <div className="relative">
                <Input required type={showPassword ? "text" : "password"} placeholder="Enter your password" className="pr-12" />
                <button type="button" onClick={() => setShowPassword((value) => !value)} className="absolute inset-y-0 right-3 flex items-center text-slate-500 transition hover:text-cyan" aria-label={showPassword ? "Hide password" : "Show password"}>
                  {showPassword ? <EyeOff size={18} /> : <Eye size={18} />}
                </button>
              </div>
            </label>
            <div className="flex items-center justify-between gap-4 text-xs">
              <label className="flex items-center gap-2 text-slate-400"><input type="checkbox" className="h-4 w-4 rounded border-white/10 bg-black accent-cyan" /> Keep me signed in</label>
              <button type="button" onClick={() => setMessage("Reset password is UI-only in this prototype.")} className="font-semibold text-cyan transition hover:text-white">Reset password</button>
            </div>
            <Button className="w-full">Sign In <ArrowRight size={15} /></Button>
          </form>
          <div className="my-5 flex items-center gap-3 text-[10px] font-bold tracking-[.18em] text-slate-600"><span className="h-px flex-1 bg-white/10" />OR<span className="h-px flex-1 bg-white/10" /></div>
          <Button variant="outline" className="w-full" onClick={() => setMessage("Google login is UI-only in this MVP.")}><GoogleMark /> Continue with Google</Button>
          <p className="mt-5 text-center text-xs text-slate-600">Need access? <Link href="/contact" className="font-semibold text-cyan hover:text-white">Request access</Link></p>
          {message && <div className="mt-5 rounded-xl border border-cyan/20 bg-cyan/10 p-3 text-xs leading-5 text-cyan">{message} <Link href="/admin" className="font-bold underline">Open admin preview</Link></div>}
        </Card>
      </motion.section>
      <motion.aside initial={{ opacity: 0, x: 22 }} animate={{ opacity: 1, x: 0 }} transition={{ duration: 0.65, ease: "easeOut", delay: 0.08 }} className="hidden lg:block">
        <Card className="relative overflow-hidden border-cyan/15 bg-white/[.025] p-10">
          <div className="absolute -right-20 -top-20 h-72 w-72 rounded-full bg-cyan/[.08] blur-2xl" />
          <div className="absolute -bottom-24 left-1/3 h-72 w-72 rounded-full bg-violet/[.08] blur-2xl" />
          <div className="relative">
            <p className="text-xs font-bold tracking-[.18em] text-cyan">VVAI PORTAL PREVIEW</p>
            <h2 className="mt-5 max-w-xl text-5xl font-semibold leading-tight tracking-[-.05em] text-white">Private systems for clearer business decisions.</h2>
            <p className="mt-5 max-w-2xl leading-7 text-slate-400">VvAI helps owners turn P&L, sales data, customer feedback, and repeated manual work into dashboards and automation workflows.</p>
            <div className="mt-12 grid gap-4">
              {portalHighlights.map(([title, text, icon]) => { const Icon = icon as typeof BarChart3; return <Card key={title as string} className="border-white/10 bg-black/20 p-5"><Icon className="text-cyan" size={20} /><h3 className="mt-5 font-semibold text-white">{title as string}</h3><p className="mt-2 text-sm leading-6 text-slate-500">{text as string}</p></Card>; })}
            </div>
          </div>
        </Card>
      </motion.aside>
    </div>
  </main>;
}
