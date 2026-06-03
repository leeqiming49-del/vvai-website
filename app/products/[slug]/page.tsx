import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowLeft, ArrowRight, CheckCircle2 } from "lucide-react";
import { PageShell } from "@/components/page-shell";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { products } from "@/lib/data";

export function generateStaticParams() { return products.map(({ slug }) => ({ slug })); }

export default async function ProductDetailPage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const product = products.find((item) => item.slug === slug);
  if (!product) notFound();
  const Icon = product.icon;
  return <PageShell>
    <section className="mx-auto max-w-7xl px-5 py-16 lg:px-8">
      <Link href="/products" className="inline-flex items-center gap-2 text-sm text-slate-400 hover:text-white"><ArrowLeft size={15} /> Back to products</Link>
      <div className="mt-10 grid gap-6 lg:grid-cols-[1fr_360px]">
        <div>
          <Card className={`relative overflow-hidden border-cyan/15 bg-gradient-to-br ${product.gradient} p-8 md:p-12`}>
            <div className="absolute -right-12 -top-12 h-56 w-56 rounded-full border border-cyan/15 bg-cyan/5 blur-2xl" />
            <Icon className="text-cyan" size={42} />
            <Badge className="mt-20">{product.eyebrow}</Badge>
            <h1 className="mt-5 text-5xl font-semibold tracking-[-.06em] text-white md:text-7xl">{product.name}</h1>
            <p className="mt-5 max-w-2xl text-lg leading-8 text-slate-300">{product.description}</p>
          </Card>
          <div className="mt-6 grid gap-4 md:grid-cols-2">
            <Card className="bg-white/[.025] p-6"><p className="text-xs font-bold tracking-[.18em] text-cyan">THE SOLUTION</p><p className="mt-4 leading-7 text-slate-400">{product.longDescription}</p></Card>
            <Card className="bg-white/[.025] p-6"><p className="text-xs font-bold tracking-[.18em] text-cyan">WHAT THE MVP INCLUDES</p><div className="mt-4 space-y-3">{product.features.map((feature) => <div key={feature} className="flex gap-2 text-sm text-slate-300"><CheckCircle2 size={17} className="mt-0.5 shrink-0 text-cyan" />{feature}</div>)}</div></Card>
          </div>
        </div>
        <div className="space-y-4">
          <Card className="border-cyan/15 bg-gradient-to-br from-cyan/[.07] to-violet/[.04] p-6"><p className="text-xs font-bold tracking-[.18em] text-slate-500">AVAILABILITY</p><p className="mt-3 text-2xl font-semibold text-white">{product.status}</p><p className="mt-2 text-sm leading-6 text-slate-400">This solution is available as a custom project request. VvAI will scope it around the workflow, dashboard, or automation need you want to improve.</p><p className="mt-3 text-xs font-bold tracking-[.14em] text-cyan">{product.availability}</p><Button className="mt-5 w-full" asChild><Link href="/contact">Start a Project <ArrowRight size={15} /></Link></Button></Card>
          <Card className="bg-white/[.025] p-6"><p className="text-xs font-bold tracking-[.18em] text-cyan">NOT A CHECKOUT PRODUCT</p><p className="mt-3 text-sm leading-6 text-slate-400">VvAI Solutions are custom directions, prototypes, or request-based systems. The only current external product is VvAI Starter on Whop.</p></Card>
        </div>
      </div>
    </section>
  </PageShell>;
}
