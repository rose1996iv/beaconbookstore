import type { Metadata } from "next";
import { redirect } from "next/navigation";

import { CheckoutPageContent } from "@/components/checkout/checkout-page-content";
import { Container } from "@/components/ui/container";
import { getAuthSession } from "@/lib/auth";
import { getCmsBookBySlug } from "@/lib/cms/repository";
import { createMetadata } from "@/lib/site";

type CheckoutPageProps = {
  searchParams?: Promise<{
    buyNow?: string;
    variant?: string;
    quantity?: string;
  }>;
};

export const metadata: Metadata = createMetadata({
  title: "Checkout",
  description: "Secure checkout powered by Stripe for Beacon Bookstore orders.",
  path: "/checkout",
});

export default async function CheckoutPage({ searchParams }: CheckoutPageProps) {
  const params = (await searchParams) ?? {};
  const session = await getAuthSession();
  const callback = new URLSearchParams();

  if (params.buyNow) callback.set("buyNow", params.buyNow);
  if (params.variant) callback.set("variant", params.variant);
  if (params.quantity) callback.set("quantity", params.quantity);

  const callbackUrl = callback.toString()
    ? `/checkout?${callback.toString()}`
    : "/checkout";

  if (!session?.user) {
    redirect(`/account?callbackUrl=${encodeURIComponent(callbackUrl)}`);
  }

  const quantity = Number(params.quantity ?? "1");
  const buyNowBook = params.buyNow ? await getCmsBookBySlug(params.buyNow) : null;

  return (
    <Container className="py-16">
      <CheckoutPageContent
        buyNowBook={buyNowBook}
        buyNowVariant={params.variant === "pdf" ? "pdf" : "print"}
        quantity={Number.isFinite(quantity) && quantity > 0 ? quantity : 1}
      />
    </Container>
  );
}
