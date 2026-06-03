import Link from "next/link";
import { ArrowRight, MessageSquareText } from "lucide-react";
import { PageShell } from "@/components/page-shell";
import { SectionHeading } from "@/components/section-heading";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";

export default function FeedbackPage() {
  return <PageShell><section className="mx-auto max-w-3xl px-5 py-24 lg:px-8">
    <SectionHeading eyebrow="FEEDBACK STATUS" title="Feedback collection is currently handled through VvAI products and private project conversations." text="If you want to discuss a business automation project, use the Contact page. If you joined VvAI Starter, feedback will be collected through the Whop product experience." />
    <Card className="mt-10 border-cyan/15 bg-white/[.025] p-6 md:p-8">
      <MessageSquareText className="text-cyan" />
      <h2 className="mt-6 text-xl font-semibold text-white">No public feedback form is active right now.</h2>
      <p className="mt-3 text-sm leading-6 text-slate-400">This keeps project requests in one place and keeps VvAI Starter feedback inside the Whop product flow.</p>
      <Button className="mt-6" asChild><Link href="/contact">Go to Contact <ArrowRight size={15} /></Link></Button>
    </Card>
  </section></PageShell>;
}
