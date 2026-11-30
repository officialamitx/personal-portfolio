/**
 * Central identity + contact configuration.
 * Contact details mirror the public portfolio at amitnewport.netlify.app.
 */
const EMAIL = 'amitmahor44@gmail.com'

export const site = {
  name: 'AMIT',
  callsign: 'PLAYER-01',
  role: 'FULL STACK WEB DEVELOPER',
  status: 'AVAILABLE FOR WORK',
  location: 'DELHI, INDIA',
  experience: '1 YEAR in off-page SEO',
  education: 'BCA // MDCE',
  // portfolio: 'https://amitnewport.netlify.app/',
  email: EMAIL,
  phone: '+91 9654771252',
  phoneHref: '+919654771252',
  github: 'https://github.com/amit20070',
  linkedin: 'https://www.linkedin.com/in/amit-koli-21542a376/',
  // Real delivery: any endpoint accepting a JSON POST (Formspree, FormSubmit,
  // a serverless function…). Defaults to FormSubmit's AJAX relay.
  contactEndpoint:
    import.meta.env.VITE_CONTACT_ENDPOINT || `https://formsubmit.co/ajax/${EMAIL}`,
  nav: [
    { id: 'lobby', label: 'LOBBY', index: '01', path: '/' },
    { id: 'profile', label: 'PROFILE', index: '02', path: '/profile' },
    { id: 'inventory', label: 'INVENTORY', index: '03', path: '/inventory' },
    { id: 'missions', label: 'MISSIONS', index: '04', path: '/missions' },
    { id: 'experience', label: 'EXPERIENCE', index: '05', path: '/experience' },
    { id: 'contact', label: 'CONTACT', index: '06', path: '/contact' },
  ],
}