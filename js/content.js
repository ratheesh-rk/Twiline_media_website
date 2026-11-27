/* ════════════════════════════════════════════════════════════════
   TWILINE MEDIA — SITE CONTENT
   This is the one file to edit for contact settings, projects, team
   and testimonials. Every page reads from it.

   Anything marked  sample: true  is a PLACEHOLDER. It shows a small
   "Sample" tag on the site. Replace it with real content (and delete
   the sample line) before going live.
   ════════════════════════════════════════════════════════════════ */

window.TWILINE = {

  /* ── Contact & integrations ─────────────────────────────────── */
  config: {
    email: 'twilinemedia@gmail.com',
    whatsapp: '919995243891',              // country code + number, digits only
    phoneDisplay: '+91 99952 43891',

    // Booking link (Calendly, Cal.com…). Empty = "Book a call" goes to the contact page.
    bookingUrl: '',

    // Contact form: free access key from https://web3forms.com (sends enquiries to your email).
    // Empty = the form opens the visitor's email app with everything filled in.
    web3formsKey: '',

    // Google Analytics 4 measurement ID, e.g. 'G-XXXXXXXXXX'.
    // Empty = no analytics. When set, visitors are asked for consent first.
    gaId: '',

    // Show the founders / partners section on the home and About pages.
    // Switch to true once the partner details below are filled in.
    showTeam: false,

    // Social profiles (leave empty to hide)
    linkedin: '',
    instagram: '',
  },

  /* ── Projects ─────────────────────────────────────────────
     Projects now live in  data/projects.json  and are added through
     the admin at https://app.pagescms.org (sign in with GitHub, open
     this repository, then "Projects"). Leave this list empty.      */
  projects: [],

  /* ── Team (About page + home preview) ────────────────────────
     photo: path to a square photo, or '' to show initials          */
  /* The three co-founders & partners — fill in one block per person.
       name     → Name
       role     → Role or focus, e.g. 'Co-founder · Strategy & Growth'
       bio      → 1–2 line bio
       photo    → A photo, ideally all three shot the same way.
                  Square, about 800 × 800 px, saved in assets/img/team/
                  e.g. 'assets/img/team/partner-1.jpg'  ('' shows initials)
       linkedin → LinkedIn URL, optional ('' hides the link)
     When a partner's details are in, delete their  sample: true  line. */
  team: [
    {
      sample: true,
      name: 'Partner name',
      role: 'Co-founder · Role or focus',
      bio: '1–2 line bio — background, what they lead at Twiline and what they care about.',
      photo: '',
      linkedin: '',
    },
    {
      sample: true,
      name: 'Partner name',
      role: 'Co-founder · Role or focus',
      bio: '1–2 line bio — background, what they lead at Twiline and what they care about.',
      photo: '',
      linkedin: '',
    },
    {
      sample: true,
      name: 'Partner name',
      role: 'Co-founder · Role or focus',
      bio: '1–2 line bio — background, what they lead at Twiline and what they care about.',
      photo: '',
      linkedin: '',
    },
  ],

  /* ── Testimonials ─────────────────────────────────────────────
     Real quotes only, with permission. The section stays hidden
     until at least one is added.
     Example:
     { quote: '…', name: 'Jane Doe', role: 'Founder, Acme' }       */
  testimonials: [],
};
