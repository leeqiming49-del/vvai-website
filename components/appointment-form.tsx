"use client";

import { useState } from "react";
import { Input } from "@/components/ui/input";
import { MockForm } from "@/components/ui/mock-form";
import { CalendarPicker } from "@/components/ui/calendar-picker";

export function AppointmentForm() {
  const [appointmentDate, setAppointmentDate] = useState("");
  return <MockForm buttonLabel="Request Appointment" successMessage="Appointment request saved locally for this prototype.">
    <div className="grid gap-4 sm:grid-cols-2"><Input required placeholder="Your name" /><Input required type="email" placeholder="Email address" /></div>
    <CalendarPicker value={appointmentDate} onChange={setAppointmentDate} />
    <Input required type="time" aria-label="Preferred appointment time" />
    <Input placeholder="What should we discuss?" />
  </MockForm>;
}
