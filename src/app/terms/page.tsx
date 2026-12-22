import type { Metadata } from "next";
import Link from "next/link";
import { ArrowLeft } from "lucide-react";

export const metadata: Metadata = {
  title: "Terms & Conditions — AKL Studio",
  description:
    "AKL Studio terms of service: scope of work, revisions, payment, hosting, and ownership.",
};

const sections = [
  {
    title: "Scope of Work",
    body: "Only the work agreed upon before the project starts is included. Anything not listed in the agreed scope — new features, pages, sections, redesigns, extra encoding or content — is out of scope.",
  },
  {
    title: "Out-of-Scope Work",
    body: "Out-of-scope requests will be quoted separately, including any effect on the timeline. Work begins only after the client approves the quote and pays for the additional work.",
  },
  {
    title: "Revisions & Bug Fixes",
    body: "Two (2) rounds of minor revisions are included. One round = one consolidated list of changes. Additional rounds, or changes that alter the original brief, are quoted separately. Bug fixes are free forever for the Basic Google Sheets Setup only, limited to the delivered sheet. For all other services, bug fixes are covered during the revision rounds; fixes after delivery are quoted separately unless covered by a maintenance plan.",
  },
  {
    title: "Encoding & Content",
    body: "If encoding is included, it covers one list only. The client is responsible for the accuracy of all content and data provided, and must review everything before go-live.",
  },
  {
    title: "Payment",
    body: "50% down payment before work starts, remaining 50% before go-live/handover. The down payment is non-refundable once work has begun.",
  },
  {
    title: "Cancellation",
    body: "If the client cancels after work has begun, payment is due for all work completed to date.",
  },
  {
    title: "Hosting & Maintenance",
    body: "Monthly hosting/maintenance is billed separately. Unpaid hosting may result in the site being paused. Post-launch support beyond bug fixes is quoted separately.",
  },
  {
    title: "Ownership",
    body: "Ownership of the final deliverables transfers to the client upon full payment.",
  },
  {
    title: "Timeline",
    body: "Timelines are estimates and start once the down payment and all materials are received. Additional requests or late materials/approvals extend the timeline.",
  },
];

export default function TermsPage() {
  return (
    <main className="flex-1 relative overflow-hidden">
      <div className="pointer-events-none fixed top-0 left-1/4 w-[500px] h-[500px] bg-accent/8 blur-[160px] rounded-full -z-10" />
      <div className="pointer-events-none fixed bottom-1/4 right-1/4 w-[550px] h-[550px] bg-accent/6 blur-[170px] rounded-full -z-10" />

      <div className="max-w-3xl mx-auto w-full px-4 sm:px-6 lg:px-8 py-16 sm:py-24">
        <Link
          href="/"
          className="inline-flex items-center gap-2 text-sm font-medium text-ink-2 hover:text-accent transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent rounded px-2 py-1 -ml-2 mb-10"
        >
          <ArrowLeft size={16} />
          <span>Back to AKL Studio</span>
        </Link>

        <div className="flex items-center gap-2 text-accent font-mono text-xs uppercase tracking-widest font-semibold mb-4">
          <span className="text-accent">{"///"}</span>
          <span>AKL Studio</span>
        </div>

        <h1 className="text-3xl sm:text-4xl md:text-5xl font-display font-extrabold tracking-tight text-white leading-[1.12] mb-12">
          Terms &amp; Conditions
        </h1>

        <div className="space-y-4">
          {sections.map((section, index) => (
            <section key={section.title} className="glass-card rounded-2xl p-6 sm:p-7">
              <h2 className="flex items-baseline gap-3 font-display font-bold text-white text-base sm:text-lg mb-2.5">
                <span className="font-mono text-accent text-sm tabular-nums">
                  {String(index + 1).padStart(2, "0")}
                </span>
                <span>{section.title}</span>
              </h2>
              <p className="text-sm sm:text-base text-ink-2 leading-relaxed font-sans">
                {section.body}
              </p>
            </section>
          ))}
        </div>

        <footer className="mt-16 pt-8 border-t border-white/10 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs font-sans text-ink-3">
          <span>© 2026 AKL Studio. All rights reserved.</span>
          <Link href="/" className="hover:text-accent transition-colors font-medium">
            studio.aklmn.me
          </Link>
        </footer>
      </div>
    </main>
  );
}
