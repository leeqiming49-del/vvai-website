import { CalendarDays, Mail, MapPin } from "lucide-react";
import { AppointmentForm } from "@/components/appointment-form";
import { PageShell } from "@/components/page-shell";
import { SectionHeading } from "@/components/section-heading";
import { Card } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { MockForm } from "@/components/ui/mock-form";
import { Textarea } from "@/components/ui/textarea";

export default function ContactPage() {
  return <PageShell><section className="mx-auto max-w-7xl px-5 py-24 lg:px-8">
    <SectionHeading eyebrow="CONTACT" title="Start a private conversation." text="Tell us what you're building, where the friction is, and what a strong outcome would look like." />
    <div className="mt-12 grid gap-5 lg:grid-cols-2">
      <Card className="p-6 md:p-8"><h2 className="text-xl font-semibold text-white">Send a message</h2><p className="mb-6 mt-2 text-sm text-slate-500">Prototype form. Messages stay in this browser session only.</p><MockForm buttonLabel="Send Mock Message" successMessage="Message captured locally. No email was sent."><Input required placeholder="Your name" /><Input required type="email" placeholder="Email address" /><Input placeholder="Company or project" /><Textarea required placeholder="Tell us about the opportunity..." /></MockForm></Card>
      <div className="space-y-5">
        <Card className="p-6 md:p-8"><div className="flex items-center gap-3"><CalendarDays className="text-cyan" /><h2 className="text-xl font-semibold text-white">Book a session</h2></div><p className="mb-6 mt-3 text-sm text-slate-500">Choose a preferred date and time for a private discovery call.</p><AppointmentForm /></Card>
        <Card className="grid gap-4 p-6 text-sm text-slate-400 sm:grid-cols-2"><span className="flex gap-2"><Mail className="text-cyan" size={17} /> hello@vvai.studio</span><span className="flex gap-2"><MapPin className="text-cyan" size={17} /> Kuala Lumpur, MY</span></Card>
      </div>
    </div>
  </section></PageShell>;
}
