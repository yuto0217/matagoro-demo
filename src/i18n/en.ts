import type { Content } from './types'

/** English. Translated from ja.ts (same facts only). Readings of names to be confirmed with the inn */
export const en: Content = {
  meta: {
    title: 'Kumomi Onsen Amimoto Matagoro | A fisherman’s hot spring guesthouse in Kumomi, Nishi-Izu (sample site)',
    description:
      'A sample website for Amimoto Matagoro in Kumomi, Matsuzaki, Shizuoka. A guesthouse run by a fisherman, with freshly caught seafood and a source-fed natural hot spring open 24 hours, 1 minute’s walk from the sea.',
  },
  demo: {
    notice: 'This website is a sample created for a proposal.',
  },
  innName: 'Amimoto Matagoro',
  area: 'NISHIIZU · KUMOMI ONSEN',
  nav: {
    home: 'Home',
    cuisine: 'Dining',
    rooms: 'Rooms',
    plans: 'Plans',
    facilities: 'Facilities',
    onsen: 'Hot Spring',
    sightseeing: 'Things to Do',
    guide: 'Before You Book',
    access: 'Access',
    faq: 'FAQ',
    story: 'Our Story',
    news: 'Journal',
  },
  pages: {
    cuisine: { title: 'Dining', lead: 'We are fishermen. Dinner is seafood caught that day.' },
    rooms: { title: 'Rooms', lead: 'We have five rooms, all along the river.' },
    plans: { title: 'Stay plans', lead: '' },
    facilities: { title: 'Facilities', lead: 'The hot spring bath, fishing arrangements and parking.' },
    onsen: { title: 'Hot spring', lead: 'Kumomi Onsen water, fed straight from the source.' },
    sightseeing: { title: 'Things to do', lead: 'The sea is one minute’s walk away. We can also arrange boat fishing and rock fishing (by boat to the rocks).' },
    guide: { title: 'Before you book', lead: 'Fishing, shopping and other things we would like you to know first.' },
    access: { title: 'Access', lead: 'About 2 hours by car from Nagaizumi-Numazu IC, or 1 minute on foot from the Kumomi Onsen bus stop.' },
    faq: { title: 'FAQ', lead: 'About rates, meals and fishing. Please feel free to call us with anything else.' },
    story: { title: 'Our story', lead: 'The story of a guesthouse in Kumomi that goes to sea in its own boat.' },
    news: { title: 'Journal', lead: 'News and seasonal notes from the guesthouse.' },
  },
  ui: {
    menu: 'Menu',
    skip: 'Skip to content',
    reserveCta: 'Check availability',
    more: 'Learn more',
    roomCta: 'Check availability for this room',
    call: 'Call',
  },
  home: {
    title: ['Fresh from the sea of Kumomi,', 'at a fisherman’s inn.'],
    message: {
      heading: 'A guesthouse run by a fisherman\nin Kumomi, Nishi-Izu',
      body: [
        'Matagoro is a five-room guesthouse by the river in Kumomi Onsen. The sea is one minute’s walk away.',
        'We serve freshly caught seafood and vegetables we grow ourselves. There are also plans with spiny lobster or abalone. Stays with dinner and breakfast start at ¥8,800 per person.',
        'The bath is a natural hot spring, fed straight from the source and open 24 hours.',
        'We can also arrange boat fishing and rock fishing (by boat to the rocks). Please let us know when you book.',
      ],
      signature: 'Amimoto Matagoro',
    },
    cards: {
      story: 'A guesthouse in Kumomi that goes to sea in its own boat.',
      cuisine: 'Freshly caught seafood and home-grown vegetables.',
      onsen: 'A source-fed natural hot spring, open 24 hours.',
      rooms: 'Five bright rooms along the river.',
      plans: 'From ¥8,800 per person with dinner and breakfast.',
      sightseeing: 'One minute to the sea; fishing trips arranged.',
    },
    location: {
      heading: 'Kumomi Onsen, Nishi-Izu',
      rows: [
        { label: 'To the sea', value: '1 min on foot' },
        { label: 'From the Kumomi Onsen bus stop', value: '1 min on foot' },
        { label: 'From Nagaizumi-Numazu IC (by car)', value: 'About 2 hours' },
      ],
    },
  },
  story: {
    chapters: [
      {
        title: 'A guesthouse by the river in Kumomi',
        body: ['Matagoro is a guesthouse run by a fisherman in Kumomi Onsen, Nishi-Izu. We have five bright rooms along the river, and the sea is one minute’s walk away.'],
      },
      {
        title: 'Our fish comes from our own boat',
        body: ['We go out fishing in our own boat. Dinner is fish caught that day, with vegetables we grow ourselves. There are also plans with spiny lobster or abalone.'],
      },
      {
        title: 'The bath is ready at any hour',
        body: ['The bath is a natural hot spring, fed straight from the source. It is open 24 hours, so enjoy it as soon as you arrive, or first thing in the morning.'],
      },
      {
        title: 'We can help you go fishing',
        body: ['We arrange boat fishing and rock fishing (by boat to the rocks). If you would like to go, please let us know when you book.'],
      },
    ],
  },
  rooms: {
    labels: { size: 'Size', beds: 'Bedding', capacity: 'Guests', view: 'View', facilities: 'Facilities' },
    priceFrom: 'From {price} per adult (with dinner and breakfast, tax included)',
    items: [
      {
        type: 'washitsu',
        name: 'Riverside room',
        text: 'A bright, sunny room along the river.',
        size: '',
        beds: '',
        capacity: '',
        view: 'Ota River',
        facilities: [],
      },
    ],
    amenities: {
      heading: 'Your stay',
      items: ['We have five rooms', 'Check-in is from 15:00 and check-out is by 10:00', 'For 5 or more guests, or 2 or more rooms, please call us'],
    },
  },
  onsen: {
    baths: [
      {
        name: 'Source-fed hot spring',
        hours: '',
        text: 'A natural hot spring, fed straight from the source. Enjoy it late at night, early in the morning, or whenever you like.',
      },
    ],
    spring: {
      heading: 'About the hot spring',
      items: [
        { label: 'Hot spring', value: 'Kumomi Onsen' },
        { label: 'Water', value: 'Fed straight from the source' },
        { label: 'Hours', value: '24 hours' },
      ],
      note: '',
    },
    rules: {
      heading: 'Good times for a bath',
      items: ['Check-in is from 15:00. Start your stay with a soak', 'The sea is one minute’s walk away. Come back to the bath after swimming or fishing'],
    },
  },
  cuisine: {
    promises: [
      'We serve seafood from our own boat',
      'Our sashimi is fish caught that day',
      'We grow our own vegetables',
    ],
    meals: [
      {
        name: 'Dinner',
        style: '',
        time: '',
        text: 'Sashimi of fish caught that day, and dishes made with vegetables we grow ourselves. Plans with spiny lobster or abalone start at ¥11,000 per person.',
      },
      {
        name: 'Breakfast',
        style: '',
        time: '',
        text: 'Breakfast is included in all plans with two meals.',
      },
    ],
    menu: {
      heading: 'Sample dishes',
      note: 'Please call us to check when spiny lobster and abalone are available.',
      items: ['Sashimi of fish caught that day', 'Spiny lobster (spiny lobster plan)', 'Abalone (abalone plan)', 'Home-grown vegetables'],
    },
    allergy: {
      heading: 'Allergies',
      text: 'If you have a food allergy, please call us before booking.',
    },
  },
  facilities: {
    items: [
      { name: 'Hot spring', hours: '', text: 'A source-fed natural hot spring, open 24 hours.' },
      { name: 'Fishing arrangements', hours: '', text: 'Boat fishing and rock fishing (by boat to the rocks). Please let us know when you book.' },
      { name: 'Parking', hours: '', text: 'Six spaces, free of charge.' },
    ],
  },
  plans: {
    note: 'Prices are per adult per night, including tax. To book a stay without meals, please call us (+81-558-45-0732). Please also call to check when spiny lobster and abalone are available.',
    perPerson: 'Per adult',
    empty: 'There are no plans available at the moment.',
    book: 'Book this plan',
  },
  access: {
    address: '467 Kumomi, Matsuzaki-cho, Kamo-gun, Shizuoka 410-3615',
    map: 'Map',
    mapQuery: '静岡県賀茂郡松崎町雲見467',
    routes: [
      { label: 'By car', value: 'About 2 hours from Nagaizumi-Numazu IC (Shin-Tomei Expressway) via the Izu Jukan Expressway and Route 136 (through Toi).' },
      { label: 'By bus', value: 'From Izukyu Shimoda Station, take the Tokai Bus to Matsuzaki (about 50 minutes). Change there for Kumomi Onsen (about 20 minutes), then walk 1 minute. Please check the timetable before you travel.' },
    ],
    parking: { heading: 'Parking', text: 'We have six parking spaces, free of charge.' },
    shuttle: {
      heading: 'Shopping',
      text: 'There is no convenience store nearby. Please buy drinks and snacks on the way.',
    },
  },
  sightseeing: {
    spots: [
      { name: 'Kumomi Beach', distance: '1 min on foot to the sea', text: 'A beach with clear water and a view of Mt. Fuji beyond the offshore rocks. You can swim here in July and August.' },
      { name: 'Mt. Eboshi (Kumomi Sengen Shrine)', distance: '10 min on foot from the Kumomihama bus stop', text: 'A 163 m peak jutting into the sea. Climb the steep stone steps to the lookout at the top, and on a clear day you can see Mt. Fuji across Suruga Bay.' },
      { name: 'Senganmon Rock', distance: '30 min on foot from the Kumomi Onsen bus stop', text: 'A rock about 30 m high in the sea, with a great hole through it. It is also called the “torii gate of the sea”.' },
    ],
    course: {
      heading: 'Fishing',
      lead: 'We make the arrangements. If you would like to go, please let us know when you book.',
      steps: [
        { time: 'At sea', title: 'Boat fishing', text: 'Fish from a boat on the sea of Kumomi.' },
        { time: 'On the rocks', title: 'Rock fishing', text: 'Take a boat out to the rocks and fish from there.' },
      ],
    },
  },
  guide: {
    info: {
      heading: 'Information',
      items: [
        { label: 'Check-in', value: '15:00' },
        { label: 'Check-out', value: '10:00' },
        { label: 'Hot spring', value: 'Open 24 hours' },
        { label: 'Parking', value: '6 spaces (free)' },
        { label: 'Stays without meals', value: 'Available (book by phone: +81-558-45-0732)' },
      ],
    },
    cancel: {
      heading: 'Bookings by phone',
      items: [
        { label: 'Stays without meals', value: 'You can also stay without meals. Please call us for rates.' },
        { label: '5+ guests or 2+ rooms', value: 'Please call us to discuss numbers and rooms.' },
      ],
      note: '',
    },
    before: [
      { title: 'Let us know about fishing when you book', text: 'Boat fishing and rock fishing (by boat to the rocks) must be arranged in advance.' },
      { title: 'No convenience store nearby', text: 'Please buy drinks and snacks on the way.' },
      { title: 'Check the season for lobster and abalone', text: 'If you would like a spiny lobster or abalone plan, please call us to check when they are available.' },
    ],
  },
  faq: {
    groups: [
      {
        heading: 'Rates and booking',
        items: [
          { q: 'How much does it cost?', a: 'From ¥8,800 per adult with dinner and breakfast, tax included. Plans with spiny lobster or abalone start at ¥11,000.' },
          { q: 'Can we stay without meals?', a: 'Yes. Please call us (+81-558-45-0732) for rates and bookings.' },
          { q: 'How do we book?', a: 'Use “Check availability” on this website, or call us (+81-558-45-0732).' },
          { q: 'What are the check-in and check-out times?', a: 'Check-in is from 15:00 and check-out is by 10:00.' },
        ],
      },
      {
        heading: 'Hot spring and meals',
        items: [
          { q: 'What hours is the hot spring open?', a: 'It is open 24 hours.' },
          { q: 'Is the water fed straight from the source?', a: 'Yes. It is a source-fed natural hot spring.' },
          { q: 'Do you serve spiny lobster or abalone?', a: 'Yes. There is a plan with spiny lobster, one with abalone, and one with both. Please call us to check when they are available.' },
        ],
      },
      {
        heading: 'Access and fishing',
        items: [
          { q: 'Is there parking?', a: 'Yes. We have six spaces, free of charge.' },
          { q: 'Is it close to the bus stop?', a: 'One minute on foot from the Kumomi Onsen bus stop.' },
          { q: 'Can you arrange fishing?', a: 'Yes. We arrange boat fishing and rock fishing. Please write it in Requests when you book, or call us.' },
        ],
      },
    ],
  },
  reserve: {
    heading: 'Reservations and inquiries',
    lead: 'You can also book or ask questions by phone.',
    phoneLabel: 'Phone',
    phone: '+81-558-45-0732',
    hours: '',
    online: 'Check availability online',
    onlineNote: 'This is a sample site; bookings made here do not reach the guesthouse.',
  },
  variants: {
    a: {
      hero: ['By the sea of Kumomi,', 'soak in a hot spring.'],
      concept: 'A guesthouse run by a fisherman, with freshly caught seafood and a 24-hour hot spring. From ¥8,800 per person with dinner and breakfast.',
      points: [
        { title: 'One minute to the sea', body: 'A guesthouse run by a fisherman, by the river in Kumomi Onsen.' },
        { title: 'Straight from the source', body: 'Kumomi Onsen water, yours to enjoy 24 hours a day.' },
        { title: 'Fish from our own boat', body: 'Fish caught that day, with vegetables we grow ourselves.' },
      ],
      roomsCatch: 'Bright rooms along the river.',
      roomsLead: 'We have five rooms.',
      roomText: 'The Ota River flows by outside the window.',
      info: [
        { label: 'Check-in / out', value: '15:00 / 10:00' },
        { label: 'Rooms', value: '5' },
        { label: 'Hot spring', value: 'Source-fed, 24 hours' },
        { label: 'Parking', value: '6 spaces (free)' },
        { label: 'Stays without meals', value: 'Book by phone' },
        { label: 'Fishing', value: 'Arranged for you' },
      ],
    },
    b: {
      hero: 'Unwind in the waters of Kumomi',
      intro:
        'A five-room guesthouse run by a fisherman, by the river in Kumomi Onsen, Nishi-Izu. The sea is one minute’s walk away. The source-fed hot spring is yours at any hour, and dinner is freshly caught seafood.',
      closing: 'Take it easy by the sea and the hot spring of Kumomi.',
      roomText: 'Five bright, sunny rooms along the river.',
      closingTitle: 'We look forward to welcoming you to Kumomi',
      closingBody: ['At the end of a day by the sea, a source-fed hot spring and a dinner of freshly caught seafood await. The bath is open all night, so take your time and enjoy your evening in Kumomi.'],
      articles: {
        plans: { title: 'Spend a night in Kumomi at Matagoro', text: 'From ¥8,800 per person with dinner and breakfast. Plans with spiny lobster or abalone start at ¥11,000.' },
        cuisine: { title: 'Freshly caught seafood for dinner', text: 'Enjoy sashimi of fish caught that day and vegetables we grow ourselves. There are also plans with spiny lobster or abalone.' },
        onsen: { title: 'Kumomi Onsen, straight from the source', text: 'A source-fed natural hot spring. Enjoy it in the quiet of the night or the light of the morning.' },
        sightseeing: { title: 'Go fishing in the sea of Kumomi', text: 'We arrange boat fishing and rock fishing (by boat to the rocks). On a clear day you can see Mt. Fuji across the sea from the beach.' },
      },
    },
    c: {
      cards: {
        cuisine: 'Freshly caught seafood.',
        onsen: 'A source-fed hot spring, 24 hours.',
        rooms: 'Five bright riverside rooms.',
        plans: 'From ¥8,800 with dinner and breakfast.',
        sightseeing: 'One minute’s walk to the sea.',
        story: 'A guesthouse with its own fishing boat.',
      },
    },
  },
  news: {
    heading: 'Journal',
    lead: 'News and seasonal notes from the guesthouse.',
    more: 'All journal entries',
    empty: 'No entries yet.',
    back: 'Back to home',
    loadFailed: 'Could not load the journal.',
  },
  footer: { credit: 'Made by Site Create (sample site for a proposal)', sitemap: 'Site map' },
  booking: {
    title: 'Reservation',
    lead: 'Choose your dates on the calendar and book directly.',
    demoNote: 'This is a sample site for a proposal. You can try booking, but it is not sent to the guesthouse and no stay is confirmed.',
    steps: ['Dates & plan', 'Your details', 'Confirm'],
    plan: 'Plan',
    guests: 'Guests',
    guestsUnit: '{n}',
    calendarHelp: 'Choose your check-in date',
    pickCheckOut: 'Choose your check-out date',
    legend: { available: 'Available', few: 'Few left', full: 'Full', closed: 'Closed' },
    prevMonth: 'Previous month',
    nextMonth: 'Next month',
    checkIn: 'Check-in',
    checkOut: 'Check-out',
    nights: '{n} night(s)',
    maxNights: 'You can book up to {n} nights at a time.',
    notSelected: 'Not selected',
    total: 'Total (tax included)',
    breakdown: '{price} × {guests} guest(s) × {nights} night(s)',
    priceNote:
      'As this is a sample, totals use the per-adult prices listed on the Matsuzaki town portal site. For prices on weekends and holidays, over New Year, or for children, please call us (+81-558-45-0732). Please also call for 5 or more guests, or 2 or more rooms.',
    notes: [
      'Check-in is from 15:00 and check-out is by 10:00.',
      'We have six parking spaces, free of charge.',
      'If you would like boat fishing or rock fishing, please write it in Requests.',
      'Please call us to check when spiny lobster and abalone are available.',
      'There is no convenience store nearby. Please buy drinks and snacks on the way.',
      'To book a stay without meals, please call us.',
    ],
    toGuestInfo: 'Enter your details',
    pickDatesHint: 'Choose your check-in and check-out dates to continue.',
    back: 'Back',
    toConfirm: 'Review',
    submit: 'Book now',
    submitting: 'Sending…',
    required: 'Required',
    form: {
      name: 'Name',
      namePlaceholder: 'e.g. Jane Smith',
      email: 'Email',
      phone: 'Phone',
      arrival: 'Estimated arrival time',
      arrivalUndecided: 'Not sure yet',
      message: 'Requests (optional)',
      messagePlaceholder: 'e.g. We would like to go boat fishing (2 people). / Two children (one elementary school, one preschool).',
    },
    confirmTitle: 'Review your booking',
    done: {
      title: 'Your booking has been received',
      number: 'Booking number',
      note: 'This is a sample site, so no confirmation email is sent and the guesthouse is not notified.',
      backHome: 'Back to home',
    },
    unavailable: 'Some of the selected nights are full or closed. Please choose other dates.',
    errors: {
      loadFailed: 'Could not load availability. Please try again later.',
      full: 'Sorry, the selected dates have just become full. Please choose other dates.',
      invalid: 'Please check your entries.',
      generic: 'Could not send. Please try again later.',
    },
  },
}
