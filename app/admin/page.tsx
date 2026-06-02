import Link from "next/link";
import { Activity, ArrowLeft, Bell, CalendarDays, CircleUserRound, FolderKanban, LayoutDashboard, MessageSquareText, MoreHorizontal, Search, Settings } from "lucide-react";
import { BrandLogo } from "@/components/brand-logo";
import { adminProjects, dashboardStats } from "@/lib/data";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { Input } from "@/components/ui/input";

const nav = [["Overview", LayoutDashboard], ["Projects", FolderKanban], ["Appointments", CalendarDays], ["Feedback", MessageSquareText], ["Settings", Settings]];

export default function AdminPage() {
  return <main className="min-h-screen bg-[#030303] md:grid md:grid-cols-[230px_1fr]">
    <aside className="hidden border-r border-white/[.07] bg-white/[.018] p-5 backdrop-blur-xl md:block">
      <Link href="/"><BrandLogo className="text-2xl" /></Link>
      <div className="mt-12 space-y-1">{nav.map(([label, icon], index) => { const Icon = icon as typeof LayoutDashboard; return <button key={label as string} className={`flex w-full items-center gap-3 rounded-xl px-3 py-3 text-sm transition ${index === 0 ? "bg-cyan/10 text-cyan" : "text-slate-500 hover:bg-white/5 hover:text-white"}`}><Icon size={16} />{label as string}</button>; })}</div>
      <Link href="/" className="mt-14 flex items-center gap-2 px-3 text-xs font-semibold text-slate-500 hover:text-white"><ArrowLeft size={14} /> Back to website</Link>
    </aside>
    <section className="relative overflow-hidden">
      <div className="pointer-events-none absolute -right-40 top-24 h-96 w-96 rounded-full bg-violet/[.07] blur-3xl" />
      <div className="pointer-events-none absolute -left-24 top-1/2 h-80 w-80 rounded-full bg-cyan/[.05] blur-3xl" />
      <header className="relative flex items-center justify-between border-b border-white/[.07] bg-black/10 px-5 py-4 backdrop-blur-xl lg:px-8">
        <div><p className="text-xs font-bold tracking-[.18em] text-cyan">VVAI ADMIN CONSOLE</p><h1 className="mt-1 text-lg font-semibold text-white">Overview</h1></div>
        <div className="flex items-center gap-3"><Bell size={18} className="text-slate-400" /><CircleUserRound size={28} className="text-cyan" /></div>
      </header>
      <div className="relative px-5 py-7 lg:px-8">
        <div className="flex flex-wrap items-end justify-between gap-4">
          <div><Badge>LOCAL MOCK DATA</Badge><h2 className="mt-4 text-3xl font-semibold tracking-tight text-white">Good evening, Admin.</h2><p className="mt-2 text-sm text-slate-500">Here&apos;s the latest studio snapshot.</p></div>
          <Button size="sm"><Activity size={15} /> Generate Mock Report</Button>
        </div>
        <div className="mt-8 grid gap-4 sm:grid-cols-2 xl:grid-cols-4">{dashboardStats.map(([label, value, change]) => <Card key={label} className="bg-white/[.025] p-5 transition hover:border-cyan/30 hover:bg-white/[.04]"><p className="text-xs font-semibold text-slate-500">{label}</p><p className="mt-3 text-3xl font-semibold text-white">{value}</p><p className="mt-2 text-xs font-bold text-cyan">{change} this month</p></Card>)}</div>
        <div className="mt-5 grid gap-5 xl:grid-cols-[1fr_320px]">
          <Card className="overflow-hidden bg-white/[.025]">
            <div className="flex flex-wrap items-center justify-between gap-4 border-b border-white/10 p-5"><div><h3 className="font-semibold text-white">Active projects</h3><p className="mt-1 text-xs text-slate-500">Private client delivery status</p></div><div className="relative"><Search className="absolute left-3 top-3 text-slate-600" size={15} /><Input className="h-10 w-48 pl-9" placeholder="Search projects" /></div></div>
            <div className="overflow-x-auto"><table className="w-full min-w-[620px] text-left text-sm"><thead className="text-[10px] font-bold tracking-[.15em] text-slate-600"><tr><th className="px-5 py-4">PROJECT</th><th>SERVICE</th><th>STATUS</th><th>PROGRESS</th><th /></tr></thead><tbody>{adminProjects.map(([name, service, status, progress]) => <tr key={name} className="border-t border-white/[.06]"><td className="px-5 py-4 font-semibold text-white">{name}</td><td className="text-slate-500">{service}</td><td><span className="rounded-full border border-cyan/20 bg-cyan/10 px-2 py-1 text-[10px] font-bold text-cyan">{status}</span></td><td><div className="flex items-center gap-2"><span className="h-1.5 w-16 overflow-hidden rounded-full bg-white/10"><span className="block h-full rounded-full bg-cyan" style={{ width: progress }} /></span><span className="text-xs text-slate-500">{progress}</span></div></td><td><MoreHorizontal className="text-slate-600" size={17} /></td></tr>)}</tbody></table></div>
          </Card>
          <Card className="bg-white/[.025] p-5"><h3 className="font-semibold text-white">Upcoming sessions</h3><p className="mt-1 text-xs text-slate-500">Mock appointment queue</p><div className="mt-5 space-y-5">{[["10:00","F&B dashboard review","JUN 04"],["14:30","New discovery","JUN 05"],["16:00","Workflow planning","JUN 06"]].map(([time,title,date]) => <div key={title} className="flex gap-3"><span className="rounded-lg border border-cyan/15 bg-cyan/[.07] px-2 py-2 text-center text-[10px] font-bold leading-4 text-cyan">{date}</span><span><strong className="block text-sm text-white">{title}</strong><span className="mt-1 block text-xs text-slate-500">{time} MYT</span></span></div>)}</div></Card>
        </div>
      </div>
    </section>
  </main>;
}
