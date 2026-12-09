/**
 * Single source of truth for every fact that appears on the site.
 *
 * Three states, and the difference matters:
 *   a value   the fact, rendered normally
 *   null      deliberately not used; the site omits it entirely, no gap left
 *   TODO(...) not supplied yet; renders as a visible amber chip so it cannot
 *             ship unnoticed
 *
 * Answers supplied by VRhino on 9 December 2026.
 */

export const TODO = (hint: string) => `TODO:${hint}` as const;
export const isTodo = (v: string | null | undefined): v is string =>
  typeof v === 'string' && v.startsWith('TODO:');
export const todoHint = (v: string) => v.replace(/^TODO:/, '');

export const site = {
  name: 'VRhino',
  legalName: 'VRHINO LIMITED',

  /**
   * Verified against Companies House on 2026-11-11.
   * https://find-and-update.company-information.service.gov.uk/company/16965400
   * Status: Active. Incorporated 15 January 2026.
   * Note: the official record includes "5th Floor", which the original brief omitted.
   */
  companyNumber: '16965400',
  registeredOffice: '167-169 Great Portland Street, 5th Floor, London, England, W1W 5PF',
  incorporatedOn: '15 January 2026',
  jurisdiction: 'Registered in England and Wales',

  url: process.env.NEXT_PUBLIC_SITE_URL ?? 'https://vrhino.org',

  /**
   * NOTE: a gmail.com address cannot be used as the FROM address for the
   * site's automated email. Gmail's DMARC policy makes other senders fail,
   * so FROM_EMAIL must be on vrhino.org once the domain is verified in
   * Resend. This address is fine as the one shown to visitors.
   */
  email: 'info.vrhino@gmail.com',

  /**
   * Not used. Omitted from the site rather than left blank.
   * Typed as string | null so the guards that hide them stay meaningful:
   * `as const` would otherwise narrow these to the literal null and make the
   * "if we have one, show it" branches unreachable.
   */
  phone: null as string | null,
  social: {
    instagram: null as string | null,
    tiktok: null as string | null,
  },

  /**
   * The founders chose not to be named yet. With no names the story still
   * reads as two brothers; nothing renders a gap.
   */
  founders: [
    { name: null as string | null, role: 'Co-founder' },
    { name: null as string | null, role: 'Co-founder' },
  ],

  replyWithinWorkingDays: '1',

  /**
   * AGE GUIDANCE: drafted by Claude at VRhino's request, NOT confirmed by VRhino.
   *
   * 13 is chosen because it is the age range the programmes are built around,
   * and because most consumer headsets set their minimum at 12 or 13. It is a
   * defensible starting point, not a verified fact about your kit.
   *
   * Confirm it against two things before launch:
   *   1. the stated minimum age for the headset model you actually use, which
   *      is the binding constraint and differs between models;
   *   2. your own risk assessment and, once you have cover, your insurer's
   *      terms, which often set their own minimum.
   *
   * If your headset says 12, or your insurer says 14, change it here.
   */
  ageGuidance: '13 and over',

  /** The longer form, shown on the home page safety strip. */
  ageGuidanceNote:
    'Younger children can take part at private events where a parent or carer is there and happy for them to. Tell us the ages on the enquiry form and we will say what works.',

  sessionDuration: '75 minutes',

  /**
   * Figures shown on the Events and Schools pages. Kept here rather than in
   * the pages so every supplied fact lives in one file.
   */
  sessions: {
    eventsGroupSize: '8 to 30',
    spacePerHeadset: '2m x 2m per headset',
    /** The taster workshop is a fixed format and stays 60 minutes. */
    schoolsWorkshopLength: '60 minutes',
    schoolsMaxGroup: '40 per session',
    schoolsVenue: 'Any space',
  },

  mission:
    'Help young people build confidence, fitness and discipline through safe, accessible VR.',

  /**
   * Legal and commercial settings used by the privacy policy and terms.
   *
   * Values given as plain data are factual or follow a standard position
   * (HMRC requires business records to be kept six years, for example).
   * Values wrapped in TODO are commercial decisions that must not be invented:
   * they bind you contractually, so they render as amber chips until set.
   */
  legal: {
    lastUpdated: '11 November 2026',

    /** Where the Supabase project is hosted. Named in the privacy policy. */
    dataRegion: 'London (eu-west-2)',

    /**
     * No cover held. The insurance clause is removed from the terms entirely
     * rather than left as a promise that cannot be kept. Set a value here and
     * the clause returns.
     */
    insurance: null as string | null,

    retention: {
      /** Enquiries that do not become bookings. */
      enquiryMonths: 12,
      /** Booking and payment records. Six years is the HMRC requirement. */
      bookingYears: 6,
    },

    booking: {
      /** How long a written quote stays open. */
      quoteValidDays: 30,
      depositPercent: 41,
      balanceDueDays: 7,
      fullRefundNoticeDays: 7,
      partRefundNoticeDays: 3,
    },
  },

  values: [
    { name: 'Safety', body: 'No contact. Supervised sessions. Kit cleaned between users.' },
    { name: 'Accessibility', body: 'We bring the kit to you, so cost and travel stop fewer people taking part.' },
    { name: 'Discipline', body: 'Technique and repetition, not button mashing.' },
    { name: 'Innovation', body: 'We use VR where it genuinely teaches something, and say so when it does not.' },
    { name: 'Community', body: 'Built for youth clubs, schools and gyms, not just for people who can afford a headset.' },
  ],
} as const;

export type SiteConfig = typeof site;

/**
 * "working day" or "working days" to match the number.
 *
 * Needed because the reply time is one day: every call site hard-coded the
 * plural, which read as "1 working days" on the form, the book page, the
 * terms and the customer's confirmation email.
 */
export function workingDaysUnit(value: string | number): string {
  return String(value).trim() === '1' ? 'working day' : 'working days';
}
