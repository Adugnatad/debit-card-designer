import type { Metadata } from "next";

import MerchantCheckout from "@/components/merchantcheckout/MerchantCheckout";
import MerchantInvalidKeyNotice from "@/components/merchantcheckout/InvalidKeyNotice";
import {
  normalizeAccountParam,
  parseCheckoutKey,
} from "@/lib/ethioairlines/checkoutKey";
import { MERCHANT_NAME } from "@/lib/merchantcheckout/brandAssets";

type SearchParams = Promise<Record<string, string | string[] | undefined>>;

function first(value: string | string[] | undefined): string | undefined {
  return Array.isArray(value) ? value[0] : value;
}

// A checkout URL carries a payment credential -- keep it out of search indexes.
export const metadata: Metadata = {
  title: `Pay with Coop Bank · ${MERCHANT_NAME}`,
  robots: { index: false, follow: false },
};

/**
 * Generic merchant checkout: /merchant-checkout?key=<token>[&account=<13 digits>]
 *
 * Same flow, UI and API routes (/api/portal/harbor -> beacon -> anchor) as the
 * Ethiopian Airlines checkout on `/?key=`, with merchant branding. Unlike the
 * root route there is no landing page to fall back to, so a missing key is
 * treated the same as a malformed one.
 */
export default async function MerchantCheckoutPage({
  searchParams,
}: {
  searchParams: SearchParams;
}) {
  const sp = await searchParams;
  const parsed = parseCheckoutKey(first(sp.key));

  if (parsed.status !== "ok") {
    return <MerchantInvalidKeyNotice />;
  }

  return (
    <MerchantCheckout
      checkoutKey={parsed.key}
      bookingRef={parsed.bookingRef}
      expiresAtMs={parsed.expiresAtMs}
      initialAccount={normalizeAccountParam(first(sp.account))}
    />
  );
}
