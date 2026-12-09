/**
 * Real testimonials only.
 *
 * Every entry here must be something a real customer actually wrote. No
 * invented quotes, no composites, no "representative examples". Publishing a
 * fake consumer review is a banned practice under the Digital Markets,
 * Competition and Consumers Act 2024 and the CMA can fine for it directly.
 *
 * PERMISSION. Quoting a customer is fine. Publishing their NAME alongside it
 * is processing their personal data for a new purpose, so it needs their
 * agreement. Until you hold that in writing, set namePermission to 'pending'
 * and the component withholds the name and shows `withheld` instead. Nothing
 * is lost: the quote still runs.
 *
 * Ask by email and keep the reply. One line is enough:
 *   "Would you mind if we quoted that on our website, with your name?"
 */

export type Testimonial = {
  id: string;
  /** Their words, unaltered. Trim only whole sentences, never reword. */
  quote: string;
  /** Their name. Only shown once namePermission is 'confirmed'. */
  name: string;
  /** Shown instead of the name while permission is pending. */
  withheld: string;
  /** What the work was. Keep it accurate. */
  context: string;
  /** When they said it. */
  date: string;
  namePermission: 'confirmed' | 'pending';
};

export const testimonials: Testimonial[] = [
  {
    id: 'training-nov-2026',
    quote:
      'Thank you again for arranging the training, it has been very helpful. I hope to be able to work with you again in the future.',
    name: 'Tatiana Amdur',
    withheld: 'Training client',
    context: 'Training arranged by VRhino',
    date: 'November 2026',
    // Sent by email on 27 November 2026. She has not yet been asked whether
    // her name may be published, so it is withheld until she says yes.
    namePermission: 'pending',
  },
  {
    id: 'booking-2026',
    quote: 'Just paid, thank you for organising!',
    name: '',
    withheld: 'Event booking',
    context: 'After booking a session',
    date: '2026',
    // Arrived unsigned, so there is no name to publish either way.
    namePermission: 'pending',
  },
];

/** True once there is enough real material to be worth showing a block. */
export const hasTestimonials = testimonials.length > 0;
