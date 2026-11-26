import { NextResponse } from "next/server";
import { redirect } from "next/navigation";
import { PLAN_PRICE_ID, stripe } from "@/lib/stripe";
import { getUserSession } from "@/lib/core/session";

export async function POST(request) {
  try {
    const user = await getUserSession();
    if (!user) redirect("/login?redirect=%2Fplans");

    const formData = await request.formData();
    const planId = String(formData.get("plan_id") || "");
    const priceId = PLAN_PRICE_ID[planId];
    if (!priceId || !planId.startsWith(`${user.role}_`) || planId.endsWith("_free")) {
      return NextResponse.json({ error: "Invalid plan selection" }, { status: 400 });
    }

    const appUrl = (process.env.BETTER_AUTH_URL || new URL(request.url).origin).replace(/\/$/, "");
    const session = await stripe.checkout.sessions.create({
      customer_email: user.email,
      client_reference_id: user.id,
      metadata: { planId, userId: user.id },
      line_items: [{ price: priceId, quantity: 1 }],
      mode: "subscription",
      subscription_data: { metadata: { planId, userId: user.id } },
      success_url: `${appUrl}/plans/success?session_id={CHECKOUT_SESSION_ID}`,
      cancel_url: `${appUrl}/plans`,
    });

    return NextResponse.redirect(session.url, 303);
  } catch (error) {
    if (error?.digest?.startsWith("NEXT_REDIRECT")) throw error;
    return NextResponse.json(
      { error: "Could not start checkout" },
      { status: error.statusCode || 500 }
    );
  }
}
