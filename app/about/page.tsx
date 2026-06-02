import { ArrowRight, BrainCircuit, Fingerprint, Layers3, Sparkles } from "lucide-react";
import Link from "next/link";
import { PageShell } from "@/components/page-shell";
import { SectionHeading } from "@/components/section-heading";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";

const principles = [
  ["Private by design", "AI products should create leverage without turning your operations into a black box.", Fingerprint],
  ["Useful over loud", "Every interface earns its place through clarity, speed, and a sharper decision.", Layers3],
  ["Future-facing", "We combine emerging capabilities with practical product judgment and careful delivery.", BrainCircuit],
];

export default function AboutPage() {
  return <PageShell>
    <section className="mx-auto max-w-7xl px-5 py-24 lg:px-8">
      <Badge><Sparkles size={12} className="mr-2" /> ABOUT THE STUDIO</Badge>
      <h1 className="mt-7 max-w-5xl text-5xl font-semibold leading-[1.03] tracking-[-.06em] text-white md:text-7xl">Small studio.<br /><span className="text-cyan">Serious intelligence.</span></h1>
      <div className="mt-10 grid gap-8 border-t border-white/10 pt-10 md:grid-cols-2">
        <p className="text-xl leading-8 text-slate-200">VvAI is a private AI product studio for founders and teams who want sharper systems, not generic software.</p>
        <p className="leading-7 text-slate-400">We shape strategy, prototype the right interface, and build the first meaningful version. The work stays focused: fewer layers, direct communication, and products designed around your highest-value decisions.</p>
      </div>
    </section>
    <section className="border-y border-white/[.07] bg-white/[.018]">
      <div className="mx-auto max-w-7xl px-5 py-24 lg:px-8">
        <SectionHeading eyebrow="OPERATING PRINCIPLES" title="Built with intent." />
        <div className="mt-10 grid gap-4 md:grid-cols-3">{principles.map(([title, text, icon]) => { const Icon = icon as typeof Fingerprint; return <Card key={title as string} className="p-6"><Icon className="text-cyan" /><h3 className="mt-12 text-xl font-semibold text-white">{title as string}</h3><p className="mt-3 text-sm leading-6 text-slate-400">{text as string}</p></Card>; })}</div>
      </div>
    </section>
    <section className="mx-auto max-w-7xl px-5 py-24 lg:px-8">
      <div className="grid gap-10 rounded-3xl border border-cyan/20 bg-cyan/[.045] p-8 md:grid-cols-[1fr_auto] md:items-center md:p-12">
        <div><p className="text-xs font-bold tracking-[.18em] text-cyan">YOUR NEXT MOVE</p><h2 className="mt-3 text-3xl font-semibold text-white">Start with the right question.</h2><p className="mt-3 max-w-2xl text-slate-400">Tell us what you&apos;re trying to unlock. We&apos;ll turn it into a clear product direction.</p></div>
        <Button asChild><Link href="/contact">Book a session <ArrowRight size={16} /></Link></Button>
      </div>
    </section>
  </PageShell>;
}
