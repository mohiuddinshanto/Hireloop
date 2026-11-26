import { ButtonLink, Container } from "./ui";

export default function FinalCta() {
  return <section className="pb-20 sm:pb-28"><Container><div className="hl-glass relative overflow-hidden rounded-3xl px-6 py-14 text-center sm:px-12 sm:py-20"><div aria-hidden="true" className="absolute inset-x-12 top-0 h-px bg-gradient-to-r from-transparent via-[#A78BFA] to-transparent" /><h2 className="hl-display mx-auto max-w-2xl text-3xl font-semibold sm:text-5xl">Your next role or hire starts here</h2><p className="hl-muted mx-auto mt-4 max-w-md">Join HireLoop and take the next step with confidence.</p><div className="mt-9 flex flex-col justify-center gap-3 sm:flex-row"><ButtonLink href="/signup">Get Started</ButtonLink><ButtonLink href="/jobs" variant="ghost">Browse Jobs</ButtonLink></div></div></Container></section>;
}
