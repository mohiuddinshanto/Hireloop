import { paths } from "./data";
import { ButtonLink, CheckIcon, Container, SectionHeading } from "./ui";

export default function Paths() {
  return <section className="pb-16 sm:pb-20"><Container><SectionHeading title="Two ways to use HireLoop" text="Whether you are building your career or your team, start with a clear next step." /><div className="mt-10 grid gap-5 md:grid-cols-2">{paths.map((path) => <div key={path.title} className="hl-glass flex flex-col rounded-3xl p-7 sm:p-10"><h3 className="hl-display text-2xl font-semibold">{path.title}</h3><p className="hl-muted mt-2">{path.text}</p><ul className="mt-7 space-y-3 text-[#D9D4E7]">{path.points.map((point) => <li key={point} className="flex gap-3"><CheckIcon className="mt-1 h-4 w-4 shrink-0 text-violet-300" /><span>{point}</span></li>)}</ul><ButtonLink href={path.cta.href} variant={path.cta.variant} className="mt-9 self-start">{path.cta.label}</ButtonLink></div>)}</div></Container></section>;
}
