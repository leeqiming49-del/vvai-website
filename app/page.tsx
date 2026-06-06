import Link from "next/link";
import { ArrowRight, BriefcaseBusiness, ChevronRight, GraduationCap, Store, UserRoundSearch, UsersRound, UtensilsCrossed } from "lucide-react";
import { PageShell } from "@/components/page-shell";
import { ProductCard } from "@/components/product-card";
import { SectionHeading } from "@/components/section-heading";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { HeroGeometric } from "@/components/ui/shape-landing-hero";
import { products, projects } from "@/lib/data";

const audienceCards = [
  ["F&B Owners", "Clearer daily operations and performance views.", UtensilsCrossed],
  ["Small Business Owners", "Simple systems that reduce manual work.", Store],
  ["Creators", "Organized offers, content, and product workflows.", UsersRound],
  ["Students", "Useful MVPs for ideas and real-world projects.", GraduationCap],
  ["Clients", "Focused digital tools built around a clear need.", BriefcaseBusiness],
  ["Recruiters", "A practical view of VvAI systems and capabilities.", UserRoundSearch],
] as const;

export default function Home() {
  return <PageShell>
    <HeroGeometric />
    <div className="relative overflow-hidden bg-[#030303]">
      <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(circle_at_15%_20%,rgba(77,244,255,.06),transparent_25%),radial-gradient(circle_at_85%_70%,rgba(156,124,255,.07),transparent_28%)]" />
      <section className="relative mx-auto max-w-7xl px-5 py-16 md:py-24 lg:px-8">
        <div className="flex items-end justify-between gap-6">
          <SectionHeading eyebrow="CORE SOLUTIONS" title="Automation built for real business problems." text="From F&B dashboards to customer feedback systems, VvAI focuses on tools that help owners see what is happening, reduce manual work, and make better decisions." />
          <Button variant="ghost" className="hidden md:flex" asChild><Link href="/products">View all <ChevronRight size={15} /></Link></Button>
        </div>
        <div className="mt-8 grid gap-4 md:hidden">{products.filter((product) => ["neural-command", "vision-layer", "workflow-automation"].includes(product.slug)).map((product) => <ProductCard key={product.slug} product={product} />)}</div>
        <div className="mt-5 md:hidden"><Button variant="outline" className="w-full" asChild><Link href="/products">View all solutions <ChevronRight size={15} /></Link></Button></div>
        <div className="mt-10 hidden gap-4 md:grid md:grid-cols-2 xl:grid-cols-3">{products.map((product) => <ProductCard key={product.slug} product={product} />)}</div>
      </section>
      <section className="relative hidden border-y border-white/[.07] bg-white/[.012] md:block">
        <div className="mx-auto max-w-7xl px-5 py-24 lg:px-8">
          <SectionHeading eyebrow="SELECTED WORK" title="Built around practical automation." text="A few examples of systems VvAI is designed to build, test, and improve for real users." />
          <div className="mt-10 grid gap-4 md:grid-cols-3">{projects.map(({ title, tag, stat, label, icon: Icon }) => <Card key={title} className="group relative overflow-hidden border-white/[.09] bg-white/[.025] p-6 transition duration-300 hover:-translate-y-1 hover:border-cyan/35">
            <div className="absolute inset-0 bg-gradient-to-br from-cyan/[.07] via-transparent to-violet/[.06] opacity-0 transition group-hover:opacity-100" />
            <div className="relative">
              <Icon className="text-cyan" />
              <p className="mt-10 text-xs font-bold tracking-[.18em] text-cyan/70">{tag.toUpperCase()}</p>
              <h3 className="mt-2 text-xl font-semibold text-white">{title}</h3>
              <div className="mt-6 border-t border-white/10 pt-5"><span className="text-base font-semibold text-white">{stat}</span><p className="mt-2 text-sm leading-6 text-slate-500">{label}</p></div>
            </div>
          </Card>)}</div>
        </div>
      </section>
      <section className="relative mx-auto max-w-7xl px-5 py-16 md:py-24 lg:px-8">
        <SectionHeading eyebrow="WHO VVAI HELPS" title="Who VvAI is built for." text="VvAI is designed for people who need practical systems, not complicated software." />
        <div className="mt-8 grid gap-3 sm:grid-cols-2 lg:grid-cols-3">{audienceCards.map(([title, text, Icon], index) => <Card key={title} className={`${index > 2 ? "hidden md:block" : ""} border-white/[.09] bg-white/[.025] p-5 transition hover:border-cyan/30 hover:bg-white/[.04]`}><Icon className="text-cyan" size={20} /><h3 className="mt-6 font-semibold text-white">{title}</h3><p className="mt-2 text-sm leading-6 text-slate-500">{text}</p></Card>)}</div>
      </section>
      <section className="relative mx-auto max-w-5xl px-5 py-20 text-center md:py-28">
        <Badge>PRACTICAL MVP SYSTEMS</Badge>
        <h2 className="mt-6 text-4xl font-semibold tracking-tight text-white md:text-6xl">Ready to turn your business process into a working system?</h2>
        <p className="mx-auto mt-5 max-w-2xl leading-7 text-slate-400">Start with a simple project request. VvAI can help map the problem, design the workflow, and build a practical MVP system.</p>
        <Button className="mt-8" size="lg" asChild><Link href="/contact">Start a Project <ArrowRight size={16} /></Link></Button>
      </section>
    </div>
  </PageShell>;
}
