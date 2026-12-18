/** Settings for the /realtor-kit free-kit page. Kept in one place so going live is a one-line change. */
export const REALTOR_KIT = {
  /**
   * false = preview. The form validates but sends nothing and shows a "not connected yet" state.
   * Set to true only after PDF delivery (download link + consent record + unsubscribe) exists on the backend.
   */
  deliveryConnected: false,
  /** Shown under the form (CASL sender identification). Postal code still to be confirmed. */
  mailingAddress: "Unit 103, 8828 Heather Street, Vancouver, BC",
  contactEmail: "sony@bluluma.com",
  housvisUrl: "https://housvis.bluluma.com",
  /** Stored with each lead so we can prove which consent wording the person saw. */
  consentTextVersion: "realtor-kit-2026-12-18",
} as const;
