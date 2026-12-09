/* Content that appears in more than one place, or as a list of similar items.
   Text is plain text (it is escaped when written to the page). Where a value is marked HTML
   it may contain links and {{tokens}}. */
const pillars = require('./pillars');

const values = [
  { title: 'Youth Empowerment', text: 'We invest in young people’s skills, leadership, creativity and civic participation.' },
  { title: 'Integrity & Accountability', text: 'Ethical conduct, transparency and responsible resource management.' },
  { title: 'Community Ownership', text: 'Communities at the centre of planning, decisions and implementation.' },
  { title: 'Innovation & Technology', text: 'Practical ideas and digital tools that solve local problems.' },
  { title: 'Equity & Inclusion', text: 'Programs that reach and include everyone, especially those most often left out.' },
];

const frameworks = [
  { icon: 'landmark', label: 'South Sudan National Development Strategy (NDS)' },
  { icon: 'heart-pulse', label: 'Ministry of Health and Ministry of Culture objectives' },
  { icon: 'globe', label: 'Sustainable Development Goals (SDGs)' },
  { icon: 'map', label: 'African Union Agenda 2063' },
  { icon: 'sprout', label: 'Climate-resilience frameworks' },
];

// The four numbers shown on the home and Impact pages. Counts come from the lists above,
// so they can never disagree with the pages. Only publish verified program results here.
const stats = (site) => [
  { value: pillars.length, label: 'Interconnected program pillars' },
  { value: values.length, label: 'Core values guiding our work' },
  { value: site.reg.year, label: 'Registered with the RRC, South Sudan' },
  { value: frameworks.length, label: 'Global and national frameworks we align with' },
];

const boardRoles = ['Chairperson', 'Vice-Chair', 'Secretary', 'Treasurer'];
const departmentCount = 5; // department names to be confirmed

// "Support a pillar" cards on the home page, in display order (pillar ids).
const supportOrder = ['data', 'youth', 'culture'];

// Four photos used by the home photo strip and the "make an impact" panel.
const strip = [
  { file: 'strip-health', alt: 'Community members at a school health club session' },
  { file: 'strip-renk', alt: 'People collecting water at a community water point' },
  { file: 'strip-sewing', alt: 'A young woman learning to sew at a vocational school' },
  { file: 'strip-fishing', alt: 'Young men preparing fishing nets beside a wetland' },
];

const faq = [
  { q: 'What does SYNC stand for?', a: 'SYNC stands for Sustaining Youth, Nature & Communities. “SYNC” is always written in capitals, and “the Foundation” is used on second mention.' },
  { q: 'Is SYNC Foundation registered?', a: 'Yes. We are a Registered National Organization with the {{reg.body}}, Reg. No. {{reg.number}}, under {{reg.act}}.' },
  { q: 'Where do you work?', a: 'We are based in Juba and work where the needs are greatest: remote communities, informal settlements and fragile ecosystems.' },
  { q: 'How can my organisation partner with you?', html: true, a: 'We welcome NGOs, UN agencies, government and donors. Send us a message on the <a href="get-involved.html#partner">Get involved</a> page and our team will reply.' },
  { q: 'How can I volunteer or donate?', html: true, a: 'Young people can apply to the Youth Volunteer Corps on the <a href="get-involved.html#volunteer">Get involved</a> page. Our donation details will be published on the <a href="donate.html">Donate</a> page; until then, contact us and we will help.' },
];

const news = [
  { id: 'registered', tag: 'Organisation', date: '3 February 2026', media: { brand: true },
    title: 'SYNC Foundation is registered with the RRC',
    text: 'The Relief and Rehabilitation Commission (RRC) registered SYNC Foundation as a National Organization under {{reg.act}}. Our registration number is {{reg.number}}.' },
  { id: 'website', tag: 'Organisation', date: 'December 2026',
    media: { photo: 'news-site', alt: 'A view over Juba', width: 800, height: 500 },
    title: 'Our new website is live',
    text: 'Our programs, values and ways to get involved are now in one place. The site is built to load quickly on mobile data.' },
];

// Hero slider on the home page. In a title, *text* gets the hand-drawn underline.
// The first slide carries the page heading (h1).
const slides = [
  { img: 'hero', pos: '62% 25%', alt: 'Two women winnowing harvested grain outdoors in South Sudan',
    eyebrow: 'Youth-led non-profit', title: 'Sustaining *Youth,* Nature & Communities',
    lead: 'We inspire, equip and support young people and communities to lead sustainable development across South Sudan.',
    primary: ['Donate now', 'donate.html'], secondary: ['Explore our programs', 'programs.html'] },
  { img: 'hero-youth', pos: '60% 35%', alt: 'A young woman smiling at her sewing machine in a vocational skills class',
    eyebrow: 'Youth Empowerment', title: 'Young people with the skills to lead',
    lead: 'We invest in young people’s skills, leadership, creativity and civic participation.',
    primary: ['Join the Youth Volunteer Corps', 'get-involved.html#volunteer'], secondary: ['Our youth program', 'programs.html#youth'] },
  { img: 'hero-wash', pos: '55% 45%', alt: 'People filling containers at a community water point',
    eyebrow: 'Water, Sanitation & Hygiene', title: 'Clean water that protects health and dignity',
    lead: 'Clean water, safe sanitation and hygiene practices that protect health, safety and dignity.',
    primary: ['Donate now', 'donate.html'], secondary: ['Explore WASH', 'programs.html#wash'] },
  { img: 'hero-food', pos: '65% 50%', alt: 'Women working the land on a farm',
    eyebrow: 'Food Security', title: 'Climate-smart livelihoods for resilient households',
    lead: 'Climate-smart agriculture, savings groups and nutrition education for resilient households.',
    primary: ['Donate now', 'donate.html'], secondary: ['Explore food security', 'programs.html#food'] },
  { img: 'hero-health', pos: '60% 40%', alt: 'Community members gathered at a school health club session in Upper Nile',
    eyebrow: 'Community Health', title: 'Community-led health that reaches every household',
    lead: 'Community-led, evidence-based public health: routine immunization, surveillance, maternal, newborn and child health, and nutrition screening.',
    primary: ['Donate now', 'donate.html'], secondary: ['Explore health', 'programs.html#health'] },
];

// Call-to-action banners. Use with {{cta <key>}}.
const ctas = {
  involved: {
    eyebrow: 'Get involved', title: 'Share our vision? Work with us.',
    text: 'Partner with us, join the Youth Volunteer Corps or support the work with a gift.',
    primary: ['Get involved', 'get-involved.html'], secondary: ['Donate', 'donate.html'],
  },
  pillar: {
    eyebrow: 'Partner with us', title: 'Support a pillar that matters to you',
    text: 'We welcome partners for any one pillar or for work that connects several.',
    primary: ['Partner with us', 'get-involved.html#partner'], secondary: ['Donate', 'donate.html'],
  },
};

// Form definitions. Used by {{form <key>}}. Field ids are "<prefix>-<name>".
const forms = {
  partner: {
    prefix: 'p', title: 'Tell us about your organisation', submit: 'Send enquiry',
    rows: [
      [
        { name: 'name', label: 'Full name', auto: 'name', required: 'Enter your full name.' },
        { name: 'organisation', label: 'Organisation', auto: 'organization', required: 'Enter the name of your organisation.' },
      ],
      { name: 'email', label: 'Email', type: 'email', auto: 'email', required: 'Enter a full email address, like name@example.org' },
      { name: 'type', label: 'Type of organisation', select: ['NGO', 'UN agency', 'Government', 'Donor or foundation', 'Private sector', 'Other'] },
      { name: 'message', label: 'How would you like to work together?', area: true, id: 'msg',
        required: 'Tell us briefly how you would like to work together.', help: 'For example, the pillar, location and timing you have in mind.' },
    ],
  },
  volunteer: {
    prefix: 'v', title: 'Join the Corps', submit: 'Send application',
    rows: [
      [
        { name: 'name', label: 'Full name', auto: 'name', required: 'Enter your full name.', help: 'As you would like us to address you.' },
        { name: 'phone', label: 'Phone', type: 'tel', auto: 'tel', required: 'Enter a phone number we can call or message.' },
      ],
      [
        { name: 'email', label: 'Email', type: 'email', auto: 'email', error: 'Enter a full email address, like name@example.org' },
        { name: 'location', label: 'Town or county', id: 'place', required: 'Tell us where you live, so we can match you to a project.' },
      ],
    ],
    choices: {
      legend: 'Which pillars interest you?', name: 'pillars',
      options: [
        ['Health', 'Health'],
        ['WASH', 'Water, sanitation & hygiene (WASH)'],
        ['Food Security', 'Food security & climate'],
        ['Data', 'Data & digital innovation'],
        ['Culture', 'Culture & heritage'],
      ],
    },
  },
  contact: {
    prefix: 'c', title: 'Send a message', submit: 'Send message',
    rows: [
      [
        { name: 'name', label: 'Full name', auto: 'name', required: 'Enter your full name.', help: 'As you would like us to address you.' },
        { name: 'email', label: 'Email', type: 'email', auto: 'email', required: 'Enter a full email address, like name@example.org' },
      ],
      { name: 'topic', label: 'Topic', select: ['General question', 'Partnership', 'Volunteering', 'Donations', 'Media'] },
      { name: 'message', label: 'Message', area: true, id: 'msg', required: 'Write a short message so we know how to help.' },
    ],
  },
};

module.exports = { values, frameworks, stats, boardRoles, departmentCount, supportOrder, strip, faq, news, slides, ctas, forms };
