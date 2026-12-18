// Edit contact details here. WhatsApp numbers: country code + digits only (India = 91...).
export const boutique = {
  name: 'Sashwat & Bhagwati Collection',
  shortName: 'S&B Collection',
  monogram: 'S&B',
  logoImage: '', // later: put the logo in /public and set e.g. '/logo.png'
  owner: 'Babita Goenka',
  startingPrice: '₹10', // shown only as "starting from", no per-product prices
  teamSize: 9,
  cities: ['Patna', 'Katihar'],
  // The first contact is used for "Enquire" buttons on product cards.
  contacts: [
    { name: 'Babita Goenka', role: 'Founder', phone: '+91 9771576755', whatsapp: '919771576755' },
    { name: 'Sangita Agarwal', role: 'Team', phone: '+91 9835282932', whatsapp: '919835282932' }, // TODO: real name
  ],
  instagramUrl: 'https://www.instagram.com/shaswat_boutique/',
  facebookUrl: 'https://www.facebook.com/YOUR_FACEBOOK_PAGE/',
}

// The two collection lines shown as tabs. `id` must match the `line` column in categories.csv.
export const lines = [
  { id: 'sashwat', name: 'Sashwat Boutique', blurb: 'Custom boutique creations made to your design.' },
  { id: 'bhagwati', name: 'Bhagwati Collection', blurb: 'Devotional décor and accessories for your mandir.' },
]

export const analyticsId = import.meta.env.VITE_GA_MEASUREMENT_ID || ''
