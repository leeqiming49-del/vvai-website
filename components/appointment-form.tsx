"use client";

import { useState } from "react";
import { Input } from "@/components/ui/input";
import { MockForm } from "@/components/ui/mock-form";
import { CalendarPicker } from "@/components/ui/calendar-picker";

export function AppointmentForm() {
  const [appointmentDate, setAppointmentDate] = useState("");
  const [showCalendar, setShowCalendar] = useState(false);
  return <MockForm buttonLabel="Request Appointment" successMessage="Appointment request saved locally for this prototype.">
    <div className="grid gap-4 sm:grid-cols-2"><Input required placeholder="Your name" /><Input required type="email" placeholder="Email address" /></div>
    <button type="button" onClick={() => setShowCalendar((value) => !value)} className="w-full rounded-xl border border-cyan/20 bg-cyan/[.06] px-4 py-3 text-left text-sm font-semibold text-cyan md:hidden">{appointmentDate ? "Change selected date" : "Choose a date"}</button>
    <div className={showCalendar ? "block" : "hidden md:block"}>
      <CalendarPicker value={appointmentDate} onChange={(value) => { setAppointmentDate(value); setShowCalendar(false); }} />
    </div>
    <Input required type="time" aria-label="Preferred appointment time" />
    <Input placeholder="What should we discuss?" />
  </MockForm>;
}
