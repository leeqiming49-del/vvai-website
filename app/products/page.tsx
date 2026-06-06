import Link from "next/link";
import { ExternalLink } from "lucide-react";
import { ProductCard } from "@/components/product-card";
import { PageShell } from "@/components/page-shell";
import { SectionHeading } from "@/components/section-heading";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { products, whopProducts } from "@/lib/data";

export default function ProductsPage() {
  return <PageShell><section className="mx-auto max-w-7xl px-5 py-16 md:py-24 lg:px-8">
    <SectionHeading eyebrow="VVAI SOLUTIONS" title="Useful systems for practical business problems." text="Start with a clear need: understand P&L, track sales, improve operations, collect feedback, build a credible website, or reduce repeated manual work." />
    {whopProducts[0] && <Card className="mt-8 border-cyan/15 bg-gradient-to-r from-cyan/[.055] to-violet/[.04] p-5 md:hidden">
      <p className="text-xs font-bold tracking-[.18em] text-cyan">LOOKING FOR VVAI STARTER?</p>
      <h2 className="mt-3 text-xl font-semibold text-white">{whopProducts[0].name}</h2>
      <p className="mt-2 text-sm leading-6 text-slate-400">{whopProducts[0].description}</p>
      <Button className="mt-5 w-full" variant="outline" asChild><Link href={whopProducts[0].externalUrl} target="_blank" rel="noreferrer">Join on Whop <ExternalLink size={15} /></Link></Button>
    </Card>}
    <div className="mt-10 grid gap-4 md:mt-12 md:grid-cols-2 md:gap-5 xl:grid-cols-3">{products.map((product) => <ProductCard key={product.slug} product={product} />)}</div>
    <div className="mt-14 rounded-2xl border border-cyan/15 bg-gradient-to-r from-cyan/[.055] to-violet/[.04] p-6 text-sm leading-6 text-slate-400">These VvAI Solutions are custom project directions, not finished checkout products. Use "Discuss Project" to request a workflow, dashboard, website, or automation system scoped around your business need.</div>
    {whopProducts.length > 0 && <section className="mt-16 md:mt-24">
      <SectionHeading eyebrow="DIGITAL PRODUCTS" title="Available on Whop." text="Explore VvAI digital products through the official external product pages." />
      <div className="mt-8 grid gap-5 md:mt-10 md:grid-cols-2 xl:grid-cols-3">{whopProducts.map((product) => <Card key={product.externalUrl} className="border-cyan/15 bg-gradient-to-br from-cyan/[.055] to-violet/[.04] p-5 md:p-6"><div className="flex flex-wrap items-center justify-between gap-3"><p className="text-xs font-bold tracking-[.18em] text-cyan">{product.category}</p><span className="rounded-full border border-cyan/20 bg-cyan/10 px-3 py-1 text-[10px] font-bold tracking-[.14em] text-cyan">{product.priceOrStatus}</span></div><h3 className="mt-5 text-2xl font-semibold text-white">{product.name}</h3><p className="mt-2 text-xs font-bold tracking-[.16em] text-cyan/70">{product.status.toUpperCase()}</p><p className="mt-3 text-sm leading-6 text-slate-300">{product.description}</p><p className="mt-4 border-t border-white/10 pt-4 text-sm leading-6 text-slate-500">{product.fullDescription}</p><p className="mt-4 text-xs leading-5 text-slate-500"><span className="font-bold tracking-wide text-slate-300">FOR:</span> {product.targetUsers}</p><Button className="mt-6" variant="outline" asChild><Link href={product.externalUrl} target="_blank" rel="noreferrer">Join on Whop <ExternalLink size={15} /></Link></Button></Card>)}</div>
    </section>}
  </section></PageShell>;
}
