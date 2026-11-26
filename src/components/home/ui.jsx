import Link from "next/link";
import "./home.css";

export function Container({ className = "", ...props }) {
  return <div className={`mx-auto w-full max-w-6xl px-4 sm:px-6 lg:px-8 ${className}`} {...props} />;
}

const variants = { primary: "hl-btn-primary", ghost: "hl-btn-ghost", outline: "hl-btn-outline" };
const sizes = { md: "", sm: "hl-btn-sm", lg: "hl-btn-lg" };

export function ButtonLink({ variant = "primary", size = "md", className = "", ...props }) {
  return <Link className={`hl-btn ${variants[variant]} ${sizes[size]} ${className}`} {...props} />;
}

export function SectionHeading({ title, text }) {
  return <div><h2 className="hl-display max-w-xl text-3xl font-semibold sm:text-4xl">{title}</h2>{text && <p className="hl-muted mt-3 max-w-md">{text}</p>}</div>;
}

const iconProps = { "aria-hidden": true, fill: "none", strokeWidth: 2, viewBox: "0 0 24 24" };

export function SearchIcon({ className = "" }) {
  return <svg {...iconProps} className={className} stroke="currentColor"><circle cx="11" cy="11" r="7" /><path d="m20 20-3.5-3.5" strokeLinecap="round" /></svg>;
}

export function PinIcon({ className = "" }) {
  return <svg {...iconProps} className={className} stroke="currentColor"><path d="M12 21s7-6.2 7-11.5A7 7 0 0 0 5 9.5C5 14.8 12 21 12 21Z" /><circle cx="12" cy="9.5" r="2.5" /></svg>;
}

export function CheckIcon({ className = "" }) {
  return <svg aria-hidden="true" viewBox="0 0 20 20" className={className} fill="currentColor"><path d="M8.3 14.3 4.5 10.5l1.4-1.4 2.4 2.4 5.8-5.8 1.4 1.4z" /></svg>;
}
