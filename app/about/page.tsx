import { ArrowRight, BrainCircuit, Calculator, ChartNoAxesCombined, Fingerprint, Gauge, Layers3, MessageSquareText, PanelsTopLeft, Sparkles, Store, Workflow } from "lucide-react";
import Link from "next/link";
import { PageShell } from "@/components/page-shell";
import { SectionHeading } from "@/components/section-heading";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";

const principles = [
  ["Start with the workflow", "The right system begins with the daily task, bottleneck, or decision that needs to become clearer.", Workflow],
  ["Keep it useful", "Every interface earns its place by helping an owner save time, see the signal, or take action.", Layers3],
  ["Build for progress", "VvAI creates practical MVPs that can be tested, improved, and expanded with real feedback.", BrainCircuit],
];

export default function AboutPage() {
  return <PageShell>
    <section className="mx-auto max-w-7xl px-5 py-24 lg:px-8">
      <Badge><Sparkles size={12} className="mr-2" /> ABOUT VVAI</Badge>
      <h1 className="mt-7 max-w-5xl text-5xl font-semibold leading-[1.03] tracking-[-.06em] text-white md:text-7xl">Practical automation.<br /><span className="bg-gradient-to-r from-cyan to-violet bg-clip-text text-transparent">Built around real work.</span></h1>
      <div className="mt-10 grid gap-8 border-t border-white/10 pt-10 md:grid-cols-2">
        <p className="text-xl leading-8 text-slate-200">VvAI builds useful AI automation systems, dashboards, websites, and digital workflows for owners who want less manual work and clearer decisions.</p>
        <p className="leading-7 text-slate-400">The process starts with the real business problem: scattered sales data, repeated tasks, customer feedback, or a missing digital presence. From there, VvAI designs a focused MVP that is simple to understand and ready to improve.</p>
      </div>
    </section>
    <section className="mx-auto grid max-w-7xl gap-4 px-5 pb-24 md:grid-cols-3 lg:px-8">
      {[["CURRENT FOCUS", "P&L automation, sales dashboards, feedback systems, websites, and AI workflows.", Gauge], ["WHO IT HELPS", "Business owners, F&B operators, sales teams, creators, service providers, and builders.", Store], ["HOW IT THINKS", "Solve the useful problem first. Keep the interface clear. Improve from real use.", Fingerprint]].map(([title, text, icon]) => { const Icon = icon as typeof Gauge; return <Card key={title as string} className="bg-white/[.025] p-6 transition hover:border-cyan/30 hover:bg-white/[.04]"><Icon className="text-cyan" /><p className="mt-10 text-xs font-bold tracking-[.18em] text-cyan">{title as string}</p><p className="mt-3 text-sm leading-6 text-slate-400">{text as string}</p></Card>; })}
    </section>
    <section className="border-y border-white/[.07] bg-white/[.012]">
      <div className="mx-auto max-w-7xl px-5 py-24 lg:px-8">
        <SectionHeading eyebrow="BUSINESS PROBLEMS" title="Turn scattered work into a clearer system." text="VvAI focuses on the recurring problems that make it harder for owners to understand performance and move quickly." />
        <div className="mt-10 grid gap-3 sm:grid-cols-2 lg:grid-cols-3">{[
          ["Manual P&L calculation", "Structure revenue, costs, expenses, and profit with less spreadsheet repetition.", Calculator],
          ["Scattered sales data", "Bring revenue movement and sales activity into a clearer dashboard.", ChartNoAxesCombined],
          ["Customer feedback", "Collect recurring issues and turn responses into improvement actions.", MessageSquareText],
          ["Repeated admin work", "Map routine tasks into simpler forms, workflows, and owner views.", Workflow],
          ["Missing digital presence", "Create a focused website MVP that helps customers understand and act.", PanelsTopLeft],
          ["Unclear performance", "Give owners a cleaner view of the signals that matter most.", Gauge],
        ].map(([title, text, icon]) => { const Icon = icon as typeof Gauge; return <Card key={title as string} className="bg-white/[.025] p-5 transition hover:border-cyan/30 hover:bg-white/[.04]"><Icon className="text-cyan" size={20} /><h3 className="mt-6 font-semibold text-white">{title as string}</h3><p className="mt-2 text-sm leading-6 text-slate-500">{text as string}</p></Card>; })}</div>
      </div>
    </section>
    <section>
      <div className="mx-auto max-w-7xl px-5 py-24 lg:px-8">
        <SectionHeading eyebrow="HOW VVAI WORKS" title="Clear systems, built with intent." />
        <div className="mt-10 grid gap-4 md:grid-cols-3">{principles.map(([title, text, icon]) => { const Icon = icon as typeof Fingerprint; return <Card key={title as string} className="bg-white/[.025] p-6 transition hover:border-cyan/30 hover:bg-white/[.04]"><Icon className="text-cyan" /><h3 className="mt-12 text-xl font-semibold text-white">{title as string}</h3><p className="mt-3 text-sm leading-6 text-slate-400">{text as string}</p></Card>; })}</div>
      </div>
    </section>
    <section className="mx-auto max-w-7xl px-5 py-24 lg:px-8">
      <div className="grid gap-10 rounded-3xl border border-cyan/20 bg-cyan/[.045] p-8 md:grid-cols-[1fr_auto] md:items-center md:p-12">
        <div><p className="text-xs font-bold tracking-[.18em] text-cyan">START WITH THE PROCESS</p><h2 className="mt-3 text-3xl font-semibold text-white">Turn one messy workflow into a working system.</h2><p className="mt-3 max-w-2xl text-slate-400">Share the business problem. VvAI will help map the clearest MVP path.</p></div>
        <Button asChild><Link href="/contact">Start a Project <ArrowRight size={16} /></Link></Button>
      </div>
    </section>
  </PageShell>;
}
