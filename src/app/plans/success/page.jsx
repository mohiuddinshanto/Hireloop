import Link from "next/link";
import { redirect } from "next/navigation";
import { stripe } from "@/lib/stripe";
import { getUserSession } from "@/lib/core/session";

export const dynamic = "force-dynamic";

export default async function SuccessPage({ searchParams }) {
  const user = await getUserSession();
  if (!user) redirect("/login?redirect=%2Fplans");

  const { session_id: sessionId } = await searchParams;
  if (!sessionId) redirect("/plans");

  let checkout;
  try {
    checkout = await stripe.checkout.sessions.retrieve(sessionId, { expand: ["line_items"] });
  } catch {
    redirect("/plans");
  }

  const belongsToUser = checkout.client_reference_id === user.id || checkout.metadata?.userId === user.id;
  const isPaid = checkout.status === "complete" && ["paid", "no_payment_required"].includes(checkout.payment_status);
  if (!belongsToUser || !isPaid) redirect("/plans");

  const planName = checkout.line_items?.data?.[0]?.description || "Your subscription";
  const dashboard = user.role === "recruiter" ? "/dashboard/recruiter" : user.role === "admin" ? "/dashboard/admin" : "/dashboard/seeker";

  return <main className="flex min-h-[70vh] items-center justify-center bg-[#080808] px-4 py-12 text-white"><section className="w-full max-w-lg rounded-3xl border border-white/10 bg-white/[.03] p-8 text-center shadow-2xl sm:p-10"><div aria-hidden="true" className="mx-auto flex h-16 w-16 items-center justify-center rounded-full border border-emerald-400/30 bg-emerald-400/10 text-3xl text-emerald-300">✓</div><p className="mt-6 text-sm font-semibold uppercase tracking-[.16em] text-violet-300">Payment received</p><h1 className="mt-3 text-3xl font-bold">Thank you for subscribing</h1><p className="mt-4 text-zinc-400">Your payment for {planName} is confirmed. Your account plan will update as Stripe confirms the subscription.</p><div className="mt-8 flex flex-col justify-center gap-3 sm:flex-row"><Link href={dashboard} className="rounded-full bg-violet-600 px-6 py-3 font-semibold hover:bg-violet-500">Go to dashboard</Link><Link href="/" className="rounded-full border border-white/15 px-6 py-3 font-semibold hover:bg-white/5">Back to HireLoop</Link></div></section></main>;
}
