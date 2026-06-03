"use client";

import { useState } from "react";
import Link from "next/link";
import { ExternalLink, Star } from "lucide-react";
import { PageShell } from "@/components/page-shell";
import { SectionHeading } from "@/components/section-heading";
import { Card } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { MockForm } from "@/components/ui/mock-form";
import { Textarea } from "@/components/ui/textarea";
import { cn } from "@/lib/utils";
import { contactInfo } from "@/lib/data";
import { Button } from "@/components/ui/button";

export default function FeedbackPage() {
  const [score, setScore] = useState(5);
  return <PageShell><section className="mx-auto max-w-3xl px-5 py-24 lg:px-8">
    <SectionHeading eyebrow="PRODUCT FEEDBACK" title="Help VvAI improve the next iteration." text="Share a quick note about a VvAI product or MVP experience. In this prototype, your feedback is not sent to a server." />
    <Card className="mt-10 border-cyan/15 bg-gradient-to-r from-cyan/[.055] to-violet/[.04] p-6 md:flex md:items-center md:justify-between md:gap-6">
      <div><p className="text-xs font-bold tracking-[.18em] text-cyan">FEEDBACK & EARLY ACCESS</p><h2 className="mt-3 text-xl font-semibold text-white">Prefer the official VvAI form?</h2><p className="mt-2 text-sm leading-6 text-slate-400">Open the Google Form to share feedback or register early interest.</p></div>
      <Button className="mt-5 shrink-0 md:mt-0" asChild><Link href={contactInfo.feedbackFormUrl} target="_blank" rel="noreferrer">Open Feedback Form <ExternalLink size={15} /></Link></Button>
    </Card>
    <Card className="mt-5 border-cyan/15 bg-white/[.025] p-6 md:p-8">
      <p className="text-sm font-semibold text-white">How useful was the experience?</p>
      <div className="my-6 flex gap-2">{[1,2,3,4,5].map((item) => <button key={item} onClick={() => setScore(item)} aria-label={`${item} stars`}><Star className={cn("transition", item <= score ? "fill-cyan text-cyan" : "text-slate-700")} /></button>)}</div>
      <MockForm buttonLabel="Submit Feedback" successMessage={`Feedback captured locally with a ${score}/5 rating.`}><Input required placeholder="Your name" /><Input required type="email" placeholder="Email address" /><Textarea required placeholder="What worked well? What would make this system more useful?" /></MockForm>
    </Card>
  </section></PageShell>;
}
