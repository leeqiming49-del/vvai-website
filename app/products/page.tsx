import { ProductCard } from "@/components/product-card";
import { PageShell } from "@/components/page-shell";
import { SectionHeading } from "@/components/section-heading";
import { products } from "@/lib/data";

export default function ProductsPage() {
  return <PageShell><section className="mx-auto max-w-7xl px-5 py-24 lg:px-8">
    <SectionHeading eyebrow="PRODUCTS" title="Private systems for high-leverage work." text="Each product is a focused starting point. The final system is shaped around your operational reality, data, and ambitions." />
    <div className="mt-12 grid gap-5 md:grid-cols-3">{products.map((product) => <ProductCard key={product.slug} product={product} />)}</div>
    <div className="mt-14 rounded-2xl border border-white/10 bg-white/[.025] p-6 text-sm leading-6 text-slate-400">All offers are prototype packages for this MVP showcase. No checkout or payment is processed online.</div>
  </section></PageShell>;
}
