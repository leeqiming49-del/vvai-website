"use client";

import { useState } from "react";
import { Building2, CheckCircle2, QrCode } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { cn } from "@/lib/utils";

const methods = [
  ["TNG eWallet", "Scan a mock QR code after confirmation.", QrCode],
  ["Bank Transfer", "Receive placeholder transfer instructions.", Building2],
];

export function PaymentPanel() {
  const [selected, setSelected] = useState("TNG eWallet");
  const [confirmed, setConfirmed] = useState(false);
  return <Card className="bg-white/[.025] p-6">
    <p className="text-xs font-bold tracking-[.18em] text-cyan">PAYMENT PREFERENCE</p>
    <h3 className="mt-3 text-xl font-semibold text-white">Share your preferred method</h3>
    <p className="mt-2 text-sm leading-6 text-slate-400">Select a preferred method. This MVP does not process payments.</p>
    <div className="mt-5 space-y-3">{methods.map(([name, text, icon]) => { const Icon = icon as typeof QrCode; return <button key={name as string} onClick={() => { setSelected(name as string); setConfirmed(false); }} className={cn("flex w-full gap-3 rounded-xl border p-4 text-left transition", selected === name ? "border-cyan/60 bg-cyan/10" : "border-white/10 bg-white/[.025] hover:border-white/20")}>
      <Icon className="mt-0.5 text-cyan" size={18} /><span><strong className="block text-sm text-white">{name as string}</strong><span className="mt-1 block text-xs leading-5 text-slate-500">{text as string}</span></span>
    </button>; })}</div>
    {confirmed ? <div className="mt-5 flex items-center gap-2 rounded-xl border border-cyan/20 bg-cyan/10 p-4 text-sm text-cyan"><CheckCircle2 size={17} /> Mock preference saved: {selected}</div> : <Button className="mt-5 w-full" onClick={() => setConfirmed(true)}>Confirm Mock Preference</Button>}
  </Card>;
}
