import { Input } from "@/components/ui/input";
import { MockForm } from "@/components/ui/mock-form";

export function AppointmentForm() {
  return <MockForm buttonLabel="Request Appointment" successMessage="Appointment request saved locally for this prototype.">
    <div className="grid gap-4 sm:grid-cols-2"><Input required placeholder="Your name" /><Input required type="email" placeholder="Email address" /></div>
    <div className="grid gap-4 sm:grid-cols-2"><Input required type="date" /><Input required type="time" /></div>
    <Input placeholder="What should we discuss?" />
  </MockForm>;
}
