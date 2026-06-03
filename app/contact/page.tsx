import Link from "next/link";
import { CalendarDays, ExternalLink, Instagram, Mail, MapPin, MessageCircle, ShoppingBag } from "lucide-react";
import { AppointmentForm } from "@/components/appointment-form";
import { PageShell } from "@/components/page-shell";
import { SectionHeading } from "@/components/section-heading";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { MockForm } from "@/components/ui/mock-form";
import { Textarea } from "@/components/ui/textarea";
import { contactInfo } from "@/lib/data";

export default function ContactPage() {
  return <PageShell><section className="mx-auto max-w-7xl px-5 py-24 lg:px-8">
    <SectionHeading eyebrow="START A PROJECT" title="Tell VvAI what needs to work better." text="Share the workflow, repeated task, dashboard idea, or website need. The best MVP starts with a clear business problem." />
    <div className="mt-12 grid gap-5 lg:grid-cols-2">
      <Card className="border-cyan/15 bg-white/[.025] p-6 md:p-8"><h2 className="text-xl font-semibold text-white">Project request</h2><p className="mb-6 mt-2 text-sm text-slate-500">Prototype form. Messages stay in this browser session only.</p><MockForm buttonLabel="Start a Project" successMessage="Project request captured locally. No email was sent."><Input required placeholder="Your name" /><Input required type="email" placeholder="Email address" /><Input placeholder="Business or project name" /><Textarea required placeholder="What manual process, dashboard, or digital tool would you like to improve?" /></MockForm></Card>
      <div className="space-y-5">
        <Card className="bg-white/[.025] p-6 md:p-8"><div className="flex items-center gap-3"><CalendarDays className="text-cyan" /><h2 className="text-xl font-semibold text-white">Request a discovery session</h2></div><p className="mb-6 mt-3 text-sm text-slate-500">Choose a preferred date and time to discuss the workflow and possible MVP.</p><AppointmentForm /></Card>
        <Card className="bg-white/[.025] p-6">
          <p className="text-xs font-bold tracking-[.18em] text-cyan">CONTACT VVAI</p>
          <div className="mt-5 grid gap-4 text-sm text-slate-400 sm:grid-cols-2">
            <Link href={contactInfo.emailUrl} className="flex gap-2 transition hover:text-white"><Mail className="shrink-0 text-cyan" size={17} /> {contactInfo.email}</Link>
            <span className="flex gap-2"><MapPin className="shrink-0 text-cyan" size={17} /> {contactInfo.location}</span>
            <Link href={contactInfo.instagramUrl} target="_blank" rel="noreferrer" className="flex gap-2 transition hover:text-white"><Instagram className="shrink-0 text-cyan" size={17} /> Instagram <ExternalLink size={13} /></Link>
            <Link href={contactInfo.whopUrl} target="_blank" rel="noreferrer" className="flex gap-2 transition hover:text-white"><ShoppingBag className="shrink-0 text-cyan" size={17} /> Whop <ExternalLink size={13} /></Link>
            <Link href={contactInfo.whatsappUrl} target="_blank" rel="noreferrer" className="flex gap-2 transition hover:text-white"><MessageCircle className="shrink-0 text-cyan" size={17} /> {contactInfo.whatsapp} <ExternalLink size={13} /></Link>
          </div>
          <Button className="mt-6 w-full" variant="outline" asChild><Link href={contactInfo.whatsappUrl} target="_blank" rel="noreferrer"><MessageCircle size={16} /> Chat on WhatsApp</Link></Button>
          <Button className="mt-3 w-full" variant="ghost" asChild><Link href={contactInfo.feedbackFormUrl} target="_blank" rel="noreferrer">Feedback & Early Access <ExternalLink size={15} /></Link></Button>
        </Card>
      </div>
    </div>
  </section></PageShell>;
}
