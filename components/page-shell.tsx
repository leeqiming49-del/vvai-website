import { Navbar } from "@/components/navbar";
import { Footer } from "@/components/footer";
import { PageBackdrop } from "@/components/page-backdrop";

export function PageShell({ children }: { children: React.ReactNode }) {
  return <><Navbar /><main className="relative isolate overflow-hidden"><PageBackdrop />{children}</main><Footer /></>;
}
