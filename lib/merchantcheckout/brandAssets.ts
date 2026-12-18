/**
 * Generic merchant checkout branding.
 *
 * A placeholder merchant on the same Coop checkout as Ethiopian Airlines. To
 * rebrand: change MERCHANT_NAME, drop a new logo into public/MERCHANT/ and
 * update the logo constants (W/H are the image's intrinsic size, used only for
 * aspect ratio), then set NEXT_PUBLIC_MERCHANT_RETURN_URL.
 *
 * Bank-side tokens (Coop cyan, page background, accent) are re-exported from
 * the airline brand file so both checkouts stay visually identical.
 */

export {
  BANK_NAME,
  CARD_BORDER,
  COOP_CYAN,
  COOP_CYAN_DARK,
  COOP_CYAN_TEXT,
  COOP_LOGO_SRC,
  PAGE_BG,
  PRIMARY_ACCENT,
  PRIMARY_ACCENT_DARK,
  PRIMARY_ACCENT_SOFT,
} from "@/lib/ethioairlines/brandAssets";

export const MERCHANT_NAME = "Partner Company";
/** Two-letter fallback shown if the logo fails to load. */
export const MERCHANT_INITIALS = "PC";
export const MERCHANT_LOGO_SRC = "/MERCHANT/merchant-logo.svg";
export const MERCHANT_LOGO_W = 480;
export const MERCHANT_LOGO_H = 120;

/** Neutral slate: used for the logo fallback and the divider, never buttons. */
export const MERCHANT_COLOR = "#1e293b";
export const MERCHANT_COLOR_MUTED = "#94a3b8";

const DEFAULT_RETURN_URL = "https://www.coopbankoromiasc.com/";
const BASE_ALLOWED_HOSTS = ["coopbankoromiasc.com"];

function hostOf(value: string | undefined): string | null {
  if (!value?.trim()) return null;
  try {
    return new URL(value.trim()).hostname.toLowerCase();
  } catch {
    return null;
  }
}

/**
 * Only ever link to an https URL on an allow-listed host -- the bank's domain
 * plus whatever host NEXT_PUBLIC_MERCHANT_RETURN_URL names. Rendering an
 * arbitrary URL echoed back by an API would be an open redirect.
 */
export function safeMerchantUrl(candidate: unknown): string | null {
  if (typeof candidate !== "string" || !candidate.trim()) return null;
  const envHost = hostOf(process.env.NEXT_PUBLIC_MERCHANT_RETURN_URL);
  const allowedHosts = envHost
    ? [...BASE_ALLOWED_HOSTS, envHost]
    : BASE_ALLOWED_HOSTS;
  try {
    const url = new URL(candidate.trim());
    if (url.protocol !== "https:") return null;
    const host = url.hostname.toLowerCase();
    const allowed = allowedHosts.some(
      (suffix) => host === suffix || host.endsWith(`.${suffix}`)
    );
    return allowed ? url.toString() : null;
  } catch {
    return null;
  }
}

/** Confirm response first, then env, then a hardcoded floor -- all allow-listed. */
export function resolveMerchantReturnUrl(fromConfirm?: unknown): string {
  return (
    safeMerchantUrl(fromConfirm) ??
    safeMerchantUrl(process.env.NEXT_PUBLIC_MERCHANT_RETURN_URL) ??
    DEFAULT_RETURN_URL
  );
}
