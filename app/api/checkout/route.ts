import { NextResponse } from "next/server";

import { getAuthSession } from "@/lib/auth";
import { getStripeClient } from "@/lib/stripe";
import type { CartItem } from "@/lib/types";

type CheckoutRequestBody = {
  items?: CartItem[];
};

export async function POST(request: Request) {
  try {
    const session = await getAuthSession();

    if (!session?.user?.email) {
      return NextResponse.json(
        { error: "Please sign in before starting checkout." },
        { status: 401 },
      );
    }

    const body = (await request.json()) as CheckoutRequestBody;
    const items = body.items ?? [];

    if (!items.length) {
      return NextResponse.json(
        { error: "No items were provided for checkout." },
        { status: 400 },
      );
    }

    const stripe = getStripeClient();
    const origin = new URL(request.url).origin;

    const checkoutSession = await stripe.checkout.sessions.create({
      mode: "payment",
      payment_method_types: ["card"],
      success_url: `${origin}/checkout/success?session_id={CHECKOUT_SESSION_ID}`,
      cancel_url: `${origin}/checkout/cancel`,
      line_items: items.map((item) => ({
        quantity: item.quantity,
        price_data: {
          currency: item.stripeCurrency,
          unit_amount: Math.round(item.stripeAmount * 100),
          product_data: {
            name: item.title,
            description: `${item.author} | Beacon Bookstore`,
          },
        },
      })),
      metadata: {
        source: "beaconbookstore-demo",
        customerEmail: session.user.email,
        containsDigital: String(items.some((item) => item.deliveryType === "digital")),
      },
    });

    return NextResponse.json({ url: checkoutSession.url });
  } catch (error) {
    const message =
      error instanceof Error
        ? error.message
        : "Unable to create Stripe Checkout session.";

    return NextResponse.json({ error: message }, { status: 500 });
  }
}

