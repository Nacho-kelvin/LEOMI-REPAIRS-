// Central business configuration. Update details here and they change everywhere.
export const SITE_ORIGIN = 'https://www.leomiappliancerepair.co.ke'

export const SITE = {
  name: 'Leomi Appliances Solutions',
  shortName: 'Leomi',
  tagline: 'Fast. Reliable. Trusted.',
  phoneDisplay: '0796 844 777',
  phoneTel: '+254796844777',
  whatsappNumber: '254796844777',
  email: 'leomiappliancerepair@gmail.com',
  // Deliberately no street address or base town: the business keeps its location private.
  coverage: 'Nairobi and Kiambu County',
  // Open every day of the week. Booking slots follow src/config/booking.js.
  hours: [{ days: 'Every day', time: '7:00 AM – 10:00 PM' }],
  // Optional: set VITE_FORMSPREE_ENDPOINT in .env (see .env.example).
  formEndpoint: (import.meta.env.VITE_FORMSPREE_ENDPOINT || '').trim(),
  // Optional: your Google Business "write a review" link. When set, a Review Us on Google button appears.
  googleReviewUrl: (import.meta.env.VITE_GOOGLE_REVIEW_URL || '').trim(),
}

export const whatsappLink = (message = 'Hello Leomi, I would like to book an appliance repair. Please assist me.') =>
  `https://wa.me/${SITE.whatsappNumber}?text=${encodeURIComponent(message)}`

export const telLink = `tel:${SITE.phoneTel}`

export const mailLink = (subject = 'Appliance repair enquiry') =>
  `mailto:${SITE.email}?subject=${encodeURIComponent(subject)}`

export const NAV_LINKS = [
  { to: '/', label: 'Home', end: true },
  { to: '/services', label: 'Our Services' },
  { to: '/about', label: 'About Us' },
  { to: '/contact', label: 'Contact' },
]

// Extra pages linked from the footer rather than the main navigation.
export const MORE_LINKS = [
  { to: '/how-it-works', label: 'How It Works' },
  { to: '/pricing-and-quotes', label: 'Pricing & Quotes' },
  { to: '/brands', label: 'Brands We Repair' },
  { to: '/care-guide', label: 'Appliance Care Guide' },
  { to: '/service-areas', label: 'Service Areas' },
  { to: '/faqs', label: 'FAQs' },
]

// Coverage list. Availability is always confirmed with the customer first.
export const SERVICE_AREAS = [
  { name: 'Nairobi CBD', county: 'Nairobi County' },
  { name: 'Westlands', county: 'Nairobi County' },
  { name: 'Kilimani', county: 'Nairobi County' },
  { name: 'Kasarani', county: 'Nairobi County' },
  { name: 'Thika', county: 'Kiambu County' },
  { name: 'Ruiru', county: 'Kiambu County' },
  { name: 'Juja', county: 'Kiambu County' },
  { name: 'Kikuyu', county: 'Kiambu County' },
  { name: 'Limuru', county: 'Kiambu County' },
  { name: 'Ruaka', county: 'Kiambu County' },
]

// Detailed coverage explorer. Keep these lists broad, and always confirm exact
// availability before booking a technician.
export const SERVICE_AREA_COVERAGE = [
  {
    county: 'Kiambu County',
    regions: [
      {
        name: 'Thika',
        areas: ['Thika Town', 'Bendor', 'Makongeni', 'Kiganjo', 'Gatuanyaga', 'Chania', 'Section 9', 'Juja Road'],
      },
      {
        name: 'Ruiru',
        areas: ['Ruiru Town', 'Kahawa Sukari', 'Kahawa Wendani', 'Kimbo', 'Githurai 45', 'Mwihoko', 'Membley', 'Tatu City', 'Kiuu'],
      },
      {
        name: 'Juja',
        areas: ['Juja Town', 'Witeithie', 'Kalimoni', 'Kenyatta Road', 'Gate C', 'Juja Farm', 'Mugutha', 'Mangu'],
      },
      {
        name: 'Kiambu Town',
        areas: ['Kiambu Town', 'Ndumberi', 'Ting’ang’a', 'Cianda', 'Kirigiti', 'Muchatha', 'Kamburu'],
      },
      {
        name: 'Kiambaa',
        areas: ['Kiambaa', 'Karuri', 'Ndenderu', 'Ruaka', 'Banana', 'Kihara', 'Kiawara'],
      },
      {
        name: 'Kabete',
        areas: ['Kabete', 'Lower Kabete', 'Uthiru', 'Wangige', 'Muchatha', 'Muguga'],
      },
      {
        name: 'Kikuyu',
        areas: ['Kikuyu Town', 'Zambezi', 'Muguga', 'Sigona', 'Gikambura', 'Kinoo', 'Nderu'],
      },
      {
        name: 'Limuru',
        areas: ['Limuru Town', 'Tigoni', 'Ngecha', 'Kamirithu', 'Mabroukie', 'Ndeiya', 'Kamburu'],
      },
      {
        name: 'Githunguri',
        areas: ['Githunguri', 'Githiga', 'Ikinu', 'Ngewa', 'Kanjai', 'Kiahuria'],
      },
      {
        name: 'Gatundu',
        areas: ['Gatundu Town', 'Githobokoni', 'Kiamwangi', 'Ndarugu', 'Wanjohi', 'Chania'],
      },
      {
        name: 'Lari',
        areas: ['Lari', 'Kimende', 'Kijabe', 'Kinale', 'Escarpment', 'Mazaruni'],
      },
    ],
  },
  {
    county: 'Nairobi County',
    regions: [
      {
        name: 'Westlands',
        areas: ['Westlands', 'Parklands', 'Highridge', 'Kitisuru', 'Loresho', 'Runda', 'Muthaiga', 'Spring Valley', 'Riverside', 'Kangemi', 'Mountain View', 'Gigiri', 'Karura'],
      },
      {
        name: 'Dagoretti',
        areas: ['Kawangware', 'Gatina', 'Waithaka', 'Ngando', 'Riruta', 'Uthiru', 'Karen', 'Hardy', 'Mutuini', 'Kibera Drive'],
      },
      {
        name: 'Lang’ata',
        areas: ['Lang’ata', 'Nairobi West', 'South C', 'South B', 'Otiende', 'Karen', 'Mugumo-ini', 'Wilson Airport'],
      },
      {
        name: 'Kibra',
        areas: ['Kibera', 'Laini Saba', 'Makina', 'Sarangombe', 'Soweto East', 'Woodley', 'Ayany'],
      },
      {
        name: 'Roysambu',
        areas: ['Roysambu', 'Kahawa', 'Zimmerman', 'Githurai 44', 'Lucky Summer', 'Mirema', 'Thome', 'Garden Estate'],
      },
      {
        name: 'Kasarani',
        areas: ['Kasarani', 'Clay City', 'Mwiki', 'Seasons', 'Hunters', 'Njiru', 'Ruai', 'Kamulu', 'Chokaa'],
      },
      {
        name: 'Ruaraka',
        areas: ['Ruaraka', 'Baba Dogo', 'Utalii', 'Lucky Summer', 'Mathare North', 'Korogocho'],
      },
      {
        name: 'Embakasi',
        areas: ['Embakasi', 'Upper Savannah', 'Mihango', 'Utawala', 'Imara Daima', 'Pipeline', 'Embakasi Village', 'Tassia', 'Mukuru kwa Njenga', 'Kwa Reuben', 'Umoja', 'Komarock', 'Kayole', 'Dandora'],
      },
      {
        name: 'Makadara',
        areas: ['Makadara', 'Hamza', 'Viwandani', 'Maringo', 'Kaloleni', 'Bahati', 'Jericho', 'Lumumba'],
      },
      {
        name: 'Kamukunji',
        areas: ['Eastleigh', 'Pumwani', 'California', 'Airbase', 'Mlango Kubwa', 'Shauri Moyo', 'Ziwani'],
      },
      {
        name: 'Starehe',
        areas: ['Nairobi CBD', 'Ngara', 'Pangani', 'Kariokor', 'Ziwani', 'Muthaiga North', 'Kariobangi'],
      },
      {
        name: 'Mathare',
        areas: ['Mathare', 'Huruma', 'Mabatini', 'Ngei', 'Kiamaiko', 'Kosovo', 'Bondeni'],
      },
      {
        name: 'Kilimani',
        areas: ['Kilimani', 'Kileleshwa', 'Lavington', 'Hurlingham', 'Valley Arcade', 'Adams Arcade'],
      },
      {
        name: 'Nairobi Central',
        areas: ['CBD', 'Upper Hill', 'Industrial Area', 'Nairobi South', 'Enterprise Road', 'Community Area'],
      },
    ],
  },
]

// CUSTOMER REVIEWS
// The invented placeholder reviews were removed. Add ONLY real comments from real customers who agreed
// to be quoted. As soon as this list has one or more entries, the home page automatically swaps the
// "share your feedback" invitation for a reviews slider. Entry format:
//   { quote: 'Exactly what the customer said.', name: 'First name and initial', place: 'Area' },
export const TESTIMONIALS = []
