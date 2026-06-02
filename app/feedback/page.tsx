"use client";

import { useState } from "react";
import { Star } from "lucide-react";
import { PageShell } from "@/components/page-shell";
import { SectionHeading } from "@/components/section-heading";
import { Card } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { MockForm } from "@/components/ui/mock-form";
import { Textarea } from "@/components/ui/textarea";
import { cn } from "@/lib/utils";

export default function FeedbackPage() {
  const [score, setScore] = useState(5);
  return <PageShell><section className="mx-auto max-w-3xl px-5 py-24 lg:px-8">
    <SectionHeading eyebrow="FEEDBACK" title="Help us sharpen the signal." text="Share a quick note about your experience. In this MVP, your feedback is not sent to a server." />
    <Card className="mt-10 p-6 md:p-8">
      <p className="text-sm font-semibold text-white">How would you rate the experience?</p>
      <div className="my-6 flex gap-2">{[1,2,3,4,5].map((item) => <button key={item} onClick={() => setScore(item)} aria-label={`${item} stars`}><Star className={cn("transition", item <= score ? "fill-cyan text-cyan" : "text-slate-700")} /></button>)}</div>
      <MockForm buttonLabel="Submit Mock Feedback" successMessage={`Feedback captured locally with a ${score}/5 rating.`}><Input required placeholder="Your name" /><Input required type="email" placeholder="Email address" /><Textarea required placeholder="What worked well? What could be better?" /></MockForm>
    </Card>
  </section></PageShell>;
}
