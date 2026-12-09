/* Site-wide facts. Change a fact here and it updates everywhere it is used.
   In pages, read these with tokens such as {{reg.number}} or {{site.location}}. */
module.exports = {
  name: 'SYNC Foundation',
  tagline: 'Sustaining Youth, Nature & Communities',
  description:
    'SYNC Foundation is a youth-led South Sudanese organisation that inspires, equips and supports youth and communities to lead sustainable development.',
  location: 'Juba, South Sudan',
  url: '', // e.g. 'https://www.syncfoundation.org' once the domain is confirmed

  // Registration details (RRC certificate valid to 3 February 2027: update after renewal).
  reg: {
    number: '6257',
    status: 'Registered National Organization',
    body: 'Relief and Rehabilitation Commission (RRC), Republic of South Sudan',
    act: 'Chapter 3, Section 10 of the NGOs Act, 2016',
    date: '3 February 2026',
    year: '2026',
  },

  // Main navigation. "Programs" also opens the mega menu.
  nav: [
    { key: 'home', label: 'Home', href: 'index.html' },
    { key: 'about', label: 'About', href: 'about.html' },
    { key: 'programs', label: 'Programs', href: 'programs.html', mega: true },
    { key: 'impact', label: 'Impact', href: 'impact.html' },
    { key: 'news', label: 'News', href: 'news.html' },
    { key: 'contact', label: 'Contact', href: 'contact.html' },
  ],

  // Footer link columns. The Programs column is built from the pillars.
  footer: {
    organisation: [
      { label: 'About us', href: 'about.html', icon: 'info' },
      { label: 'Team & governance', href: 'about.html#team', icon: 'users' },
      { label: 'Impact', href: 'impact.html', icon: 'bar-chart' },
      { label: 'News & stories', href: 'news.html', icon: 'newspaper' },
      { label: 'Careers', href: 'get-involved.html#careers', icon: 'briefcase' },
    ],
    getInvolved: [
      { label: 'Partner with us', href: 'get-involved.html#partner', icon: 'handshake' },
      { label: 'Volunteer', href: 'get-involved.html#volunteer', icon: 'users' },
      { label: 'Donate', href: 'donate.html', icon: 'heart' },
      { label: 'Contact', href: 'contact.html', icon: 'mail' },
    ],
  },
};
