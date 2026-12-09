/* The seven program pillars: one record each, used by the Programs page, the mega menu,
   the footer, the home page, the Impact page and the Donate page.
   Keys:
     id, icon, tag      colour class is-<id>, Lucide icon, short label for tags
     name, title        short name (menus) and full name (Programs page)
     summary            one line for the mega menu
     goal, focus        Programs page
     photo, alt, note   Programs page photo (file in assets/img/photos) and optional caption
     home               card on the home page "How we help" row (optional)
     support            card on the home page "Support a pillar" row (optional)
     report             card on the Impact page (optional)
     gift               card on the Donate page (optional)
     footer             link text in the footer, if listed there (optional) */
module.exports = [
  {
    id: 'health', icon: 'heart-pulse', tag: 'Health',
    name: 'Community Health',
    title: 'Community Health, Immunization & Public Health Promotion',
    summary: 'Immunization, surveillance, maternal and child health.',
    goal: 'Community-led, evidence-based public health that reaches every household.',
    focus: [
      'Routine immunization strengthening',
      'Community disease surveillance',
      'Maternal, newborn and child health (MNCH)',
      'Nutrition screening',
      'Public health promotion',
    ],
    photo: 'p-health',
    alt: 'Community members gathered at a school health club session in Upper Nile',
    home: { title: 'Community health', text: 'Immunization, surveillance, maternal and child health and nutrition screening.' },
    report: { title: 'People reached with health services', text: 'Immunization, MNCH and nutrition screening, by county and year.' },
    gift: { title: 'Healthier families', text: 'Community health outreach, immunization support and nutrition screening.' },
    footer: 'Health',
  },
  {
    id: 'wash', icon: 'droplet', tag: 'WASH',
    name: 'Water, Sanitation & Hygiene',
    title: 'Water, Sanitation & Hygiene (WASH) for Health & Dignity',
    summary: 'Clean water, safe sanitation and hygiene for dignity.',
    goal: 'Clean water, safe sanitation and hygiene practices that protect health, safety and dignity.',
    focus: [
      'Access to clean, safe water',
      'Safe sanitation',
      'Hygiene promotion, including school and community hygiene clubs',
      'Dignity and safety for women and girls',
    ],
    photo: 'p-wash',
    alt: 'People collecting water at a community water point in Renk',
    home: { title: 'Water & hygiene', text: 'Clean water, safe sanitation and hygiene that protect health and dignity.' },
    report: { title: 'Water points and hygiene', text: 'Water points mapped, built or restored, and people reached with hygiene promotion.' },
    gift: { title: 'Clean water and dignity', text: 'Safe water, sanitation and hygiene for communities and schools.' },
    footer: 'WASH',
  },
  {
    id: 'food', icon: 'sprout', tag: 'Food Security',
    name: 'Food Security & Livelihoods',
    title: 'Food Security, Climate-Resilient Livelihoods & Community Nutrition',
    summary: 'Climate-smart farming, savings groups and nutrition.',
    goal: 'Households that can feed themselves, earn a living and withstand a changing climate.',
    focus: [
      'Climate-smart agriculture',
      'Village savings and loan associations (VSLAs)',
      'Community nutrition education',
      'Resilient livelihoods',
    ],
    photo: 'p-food',
    alt: 'Women working together to clear farmland',
    home: { title: 'Food security', text: 'Climate-smart farming, savings groups and nutrition education.' },
    report: { title: 'Households and savings groups', text: 'Households using climate-smart practices and active savings groups.' },
    footer: 'Food Security',
  },
  {
    id: 'youth', icon: 'users', tag: 'Youth',
    name: 'Youth Empowerment & Skills',
    title: 'Youth Empowerment & Skills Development',
    summary: 'Skills, leadership and civic participation.',
    goal: 'Young people with the skills, confidence and opportunities to lead change.',
    focus: [
      'Skills development',
      'Leadership and civic participation',
      'Creativity and enterprise',
      'The Youth Volunteer Corps',
    ],
    photo: 'p-youth',
    alt: 'Young men preparing fishing nets beside a wetland',
    support: {
      photo: 'gift-youth', alt: 'A young woman learning to sew at a vocational school',
      title: 'Skills and leadership for young people',
      text: 'Support training, volunteering and civic leadership through the Youth Volunteer Corps.',
    },
    report: { title: 'Young people trained', text: 'Youth trained, volunteering and leading community projects.' },
    gift: { title: 'Young leaders', text: 'Skills training and the Youth Volunteer Corps.' },
    footer: 'Youth',
  },
  {
    id: 'data', icon: 'bar-chart', tag: 'Data & Innovation',
    name: 'Data & Digital Innovation',
    title: 'Data, Digital Innovation & Systems Strengthening',
    summary: 'Data, digital tools and stronger systems.',
    goal: 'Good data and digital tools so communities and partners can plan and act on evidence.',
    focus: [
      'Data collection and use',
      'Mapping and geographic information systems (GIS)',
      'Digital innovation',
      'Strengthening local systems',
    ],
    photo: 'p-data',
    alt: 'Young people learning digital skills together at a workshop',
    support: {
      photo: 'gift-data', alt: 'Young people learning digital skills together at a workshop',
      title: 'Digital skills and data for decisions',
      text: 'Help young people use data and digital tools to map needs and plan solutions.',
    },
    report: { title: 'Data for decisions', text: 'Maps, dashboards and data sets shared with communities and partners.' },
  },
  {
    id: 'culture', icon: 'palette', tag: 'Culture & Heritage',
    name: 'Culture, Arts & Heritage',
    title: 'Cultural Heritage, Arts & Traditional Knowledge',
    summary: 'Heritage, arts and traditional knowledge.',
    goal: 'Heritage, arts and traditional knowledge kept alive as a source of identity and resilience.',
    focus: [
      'Cultural heritage',
      'Arts and creative expression',
      'Traditional knowledge, including care for land and nature',
    ],
    photo: 'p-culture',
    alt: 'Women in traditional Didinga dress standing together',
    support: {
      photo: 'gift-culture', alt: 'Women in traditional Didinga dress standing together',
      title: 'Heritage, arts and traditional knowledge',
      text: 'Help keep cultural heritage and traditional knowledge alive for the next generation.',
    },
  },
  {
    id: 'gbv', icon: 'shield-check', tag: 'GBV & Protection',
    name: 'GBV Prevention & Peacebuilding',
    title: 'GBV Prevention, Protection & Social Support, and Peacebuilding',
    summary: 'Prevention, survivor support and peace.',
    goal: 'Safe communities where survivors are supported and differences are resolved peacefully.',
    focus: [
      'Prevention of gender-based violence (GBV)',
      'Protection and social support for survivors',
      'Peacebuilding within and between communities',
    ],
    photo: 'p-gbv',
    alt: 'Cattle walking along a road near Juba',
    note: 'To protect survivors, this pillar uses illustrations, hands, backs or landscapes, never identifiable people.',
    report: {
      title: 'Safer communities',
      text: 'Community members reached by prevention and peacebuilding activities. We never publish details that could identify survivors.',
    },
  },
];
