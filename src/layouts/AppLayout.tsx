import type { ReactNode } from "react";
import { SiteFooter } from "../components/common/SiteFooter";

export function AppLayout({ children }: { children: ReactNode }) {
  return (
    <div className="min-h-screen bg-slate-50 text-slate-900">
      <header className="border-b bg-white/80 backdrop-blur">
        <div className="mx-auto flex max-w-6xl items-center justify-between px-4 py-4">
          <div className="flex items-center gap-2">
            <div className="h-8 w-8 rounded-xl bg-slate-900" />
            <div className="font-semibold tracking-tight">RealEstate</div>
          </div>

          <nav className="hidden gap-6 text-sm text-slate-600 md:flex">
            <a className="hover:text-slate-900" href="#search">Search</a>
            <a className="hover:text-slate-900" href="#featured">Featured</a>
            <a className="hover:text-slate-900" href="#why">Why us</a>
            <a className="hover:text-slate-900" href="#faqs">FAQs</a>
            <a className="hover:text-slate-900" href="#contact">Contact</a>
          </nav>

          <a
            href="#contact"
            className="rounded-xl bg-slate-900 px-4 py-2 text-sm font-medium text-white hover:bg-slate-800"
          >
            Book a call
          </a>
        </div>
      </header>

      <main className="mx-auto w-full max-w-6xl flex-1 px-4 py-10">
        {children}
      </main>

      <SiteFooter />
    </div>
  );
}
