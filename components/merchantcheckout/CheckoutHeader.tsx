"use client";

import { useState } from "react";
import Image from "next/image";
import { ShieldCheck, Store } from "lucide-react";
import {
  COOP_CYAN_DARK,
  COOP_CYAN_TEXT,
  COOP_LOGO_SRC,
  MERCHANT_COLOR,
  MERCHANT_COLOR_MUTED,
  MERCHANT_LOGO_H,
  MERCHANT_LOGO_SRC,
  MERCHANT_LOGO_W,
  MERCHANT_NAME,
} from "@/lib/merchantcheckout/brandAssets";

const LOGO_HEIGHT = 26;
const LOGO_WIDTH = Math.round((MERCHANT_LOGO_W / MERCHANT_LOGO_H) * LOGO_HEIGHT);

/** Text lockup shown if the merchant logo fails to load. */
function MerchantTextMark() {
  return (
    <span className="flex items-center gap-1.5">
      <Store size={17} style={{ color: MERCHANT_COLOR }} />
      <span
        className="text-[0.9375rem] font-bold tracking-tight"
        style={{ color: MERCHANT_COLOR }}
      >
        {MERCHANT_NAME}
      </span>
    </span>
  );
}

/** Same layout as the airline header: Coop mark | divider | merchant mark. */
export default function CheckoutHeader() {
  const [merchantLogoFailed, setMerchantLogoFailed] = useState(false);
  const [coopLogoFailed, setCoopLogoFailed] = useState(false);

  return (
    <header className="px-4 pt-4 sm:pt-0">
      <div className="mx-auto flex h-12 w-full max-w-4xl items-center justify-between gap-3 bg-white px-4 md:h-14">
        <div className="flex w-full min-w-0 items-center justify-between sm:w-auto sm:justify-start sm:gap-4">
          {coopLogoFailed ? (
            <span className="text-[0.8125rem] font-bold tracking-tight text-[#00adef]">
              Coop Bank
            </span>
          ) : (
            <Image
              src={COOP_LOGO_SRC}
              alt="Cooperative Bank of Oromia"
              width={80}
              height={LOGO_HEIGHT}
              priority
              onError={() => setCoopLogoFailed(true)}
              className="h-[31px] w-auto sm:h-[26px]"
            />
          )}

          <span
            aria-hidden
            className="block h-5 w-px shrink-0"
            style={{ backgroundColor: MERCHANT_COLOR_MUTED, opacity: 0.6 }}
          />

          {merchantLogoFailed ? (
            <MerchantTextMark />
          ) : (
            <Image
              src={MERCHANT_LOGO_SRC}
              alt={MERCHANT_NAME}
              width={LOGO_WIDTH}
              height={LOGO_HEIGHT}
              priority
              onError={() => setMerchantLogoFailed(true)}
              className="h-[30px] w-auto sm:h-[26px]"
            />
          )}
        </div>

        <span
          className="hidden shrink-0 items-center gap-1.5 rounded-full px-3 py-[0.3125rem] text-[0.6875rem] font-semibold tracking-[0.01em] sm:inline-flex"
          style={{
            color: COOP_CYAN_TEXT,
            backgroundColor: "rgba(0, 173, 239, 0.09)",
          }}
        >
          <ShieldCheck size={13} strokeWidth={2.25} style={{ color: COOP_CYAN_DARK }} />
          Secure payment
        </span>
      </div>
    </header>
  );
}
