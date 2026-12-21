/**
 * Settings for the /realtor-kit free-kit page. Imported by the page AND by netlify/functions,
 * so keep it free of imports and browser APIs.
 * Sending is controlled on the server only: Netlify env REALTOR_KIT_SEND_ENABLED (default off).
 */
export const REALTOR_KIT = {
  brand: "Bluluma",
  source: "realtor-kit",
  /** Shown under the form and in every email (CASL sender identification). */
  mailingAddress: "Unit 103, 8828 Heather Street, Vancouver, BC",
  contactEmail: "sony@bluluma.com",
  siteUrl: "https://bluluma.com",
  housvisUrl: "https://housvis.bluluma.com",
  /**
   * true = the form needs the box ticked (the approved spec). If set to false, an unticked submission
   * gets the one kit email only and is never put on the marketing list; the server already handles it.
   * Change the consent wording, errConsent and the version below together with this.
   */
  consentRequired: true as boolean,
  /** Stored with each lead so we can prove which consent wording the person saw. */
  consentTextVersion: "realtor-kit-2026-12-18",
  /** The server stores its own copy of this wording, never text sent by the browser. */
  consentText: {
    en: "Yes, email me the free kit and a few follow-up emails about Bluluma's realtor tools and services. I can unsubscribe at any time.",
    zh: "是的，請寄給我免費小幫手包，以及幾封關於 Bluluma 地產工具與服務的後續 email。我可以隨時取消訂閱。",
  },
} as const;
