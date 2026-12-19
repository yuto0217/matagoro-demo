import type { Content } from './types'

/** English. Translated from ja.ts (same facts only). Readings of names to be confirmed with the inn */
export const en: Content = {
  meta: {
    title: 'Kumomi Onsen Amimoto Matagoro | A fisherman’s hot spring guesthouse in Kumomi, Nishi-Izu (sample site)',
    description:
      'A sample website for Amimoto Matagoro in Kumomi, Matsuzaki, Shizuoka. A guesthouse run by a fisherman, with freshly caught seafood and a free-flowing hot spring open 24 hours, 2 minutes’ walk from Kumomi Beach.',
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
    onsen: 'Hot Springs',
    sightseeing: 'Things to Do',
    guide: 'Before You Book',
    access: 'Access',
    faq: 'FAQ',
    story: 'Our Story',
    news: 'Journal',
  },
  pages: {
    cuisine: { title: 'Dining', lead: 'Freshly caught seafood, as only a fisherman’s guesthouse can serve. Plans with spiny lobster or abalone too.' },
    rooms: { title: 'Rooms', lead: 'Bright, sunny rooms along the Ota River.' },
    plans: { title: 'Stay plans', lead: '' },
    facilities: { title: 'Facilities', lead: 'Hot spring bath and fishing arrangements.' },
    onsen: { title: 'Hot spring', lead: 'Free-flowing Kumomi Onsen, open 24 hours.' },
    sightseeing: { title: 'Things to do', lead: 'Two minutes’ walk to Kumomi Beach. We can arrange boat and rock fishing.' },
    guide: { title: 'Before you book', lead: 'A few things we would like you to know before booking.' },
    access: { title: 'Access', lead: 'One minute on foot from the Kumomi Onsen bus stop.' },
    faq: { title: 'FAQ', lead: 'Frequently asked questions. Please feel free to call us with anything else.' },
    story: { title: 'Our story', lead: 'The story of a fisherman’s guesthouse in Kumomi, Nishi-Izu.' },
    news: { title: 'News', lead: 'News and seasonal notes from the guesthouse.' },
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
    title: ['At a fisherman’s inn,', 'the bounty of Kumomi.'],
    message: {
      heading: 'A guesthouse run by a fisherman\nin Kumomi, Nishi-Izu',
      body: [
        'Matagoro is a guesthouse run by a fisherman in Kumomi Onsen, Nishi-Izu, two minutes’ walk from Kumomi Beach.',
        'We cook with freshly caught seafood and vegetables we grow ourselves, choosing lively seasonal fish and serving generous portions.',
        'The bath is a free-flowing natural hot spring, open 24 hours.',
        'Our owner loves fishing and can arrange boat and rock fishing for you. Enjoy the sea of Kumomi to the full.',
      ],
      signature: 'Amimoto Matagoro',
    },
    cards: {
      story: 'The story of a fisherman’s guesthouse in Kumomi.',
      cuisine: 'Freshly caught seafood in generous portions.',
      onsen: 'A free-flowing hot spring, open 24 hours.',
      rooms: 'Bright, sunny rooms along the Ota River.',
      sightseeing: 'Two minutes to Kumomi Beach; fishing trips arranged.',
      guide: 'Fishing arrangements and meal plans. Please read before booking.',
      access: 'One minute on foot from the Kumomi Onsen bus stop.',
    },
    location: {
      heading: 'Kumomi Onsen, Nishi-Izu',
      rows: [
        { label: 'To Kumomi Beach', value: '2 min on foot' },
        { label: 'From the Kumomi Onsen bus stop', value: '1 min on foot' },
        { label: 'From Nagaizumi-Numazu IC (by car)', value: 'About 120 min' },
      ],
    },
  },
  story: {
    chapters: [
      {
        title: 'A fisherman’s guesthouse in Kumomi',
        body: ['Matagoro is a guesthouse run by a fisherman, along the Ota River in Kumomi Onsen, Nishi-Izu. Kumomi Beach is two minutes away on foot.'],
      },
      {
        title: 'Freshly caught seafood, and plenty of it',
        body: ['We cook with freshly caught seafood and vegetables we grow ourselves, choosing lively seasonal fish and serving generous portions. There are also plans with spiny lobster or live-grilled abalone.'],
      },
      {
        title: 'A free-flowing hot spring, 24 hours',
        body: ['The bath is free-flowing natural hot spring water from Kumomi Onsen, open 24 hours, after a day at the sea or early in the morning.'],
      },
      {
        title: 'Fishing in the sea of Kumomi',
        body: ['Our owner loves fishing and can arrange boat fishing and trips to the rocks (reservation required). Feel free to ask him about fishing.'],
      },
    ],
  },
  rooms: {
    labels: { size: 'Size', beds: 'Bedding', capacity: 'Guests', view: 'View', facilities: 'Facilities' },
    priceFrom: 'From {price} per adult',
    items: [
      {
        type: 'washitsu',
        name: 'Japanese-style room',
        text: 'A bright, sunny tatami room along the Ota River.',
        size: '',
        beds: 'Futon',
        capacity: '',
        view: 'Ota River',
        facilities: ['Air conditioning', 'TV'],
      },
    ],
    amenities: {
      heading: 'Amenities',
      items: ['Please ask us about amenities'],
    },
  },
  onsen: {
    baths: [
      {
        name: 'Free-flowing hot spring',
        hours: '24 hours',
        text: 'Free-flowing natural hot spring water from Kumomi Onsen, open 24 hours.',
      },
    ],
    spring: {
      heading: 'About the hot spring',
      items: [
        { label: 'Hot spring', value: 'Kumomi Onsen' },
        { label: 'Source', value: 'Free-flowing' },
        { label: 'Hours', value: '24 hours' },
      ],
      note: 'Please ask us about the spring’s properties.',
    },
    rules: {
      heading: 'Bathing',
      items: ['Open 24 hours', 'Please ask us about private use'],
    },
  },
  cuisine: {
    promises: [
      'Freshly caught seafood',
      'Lively seasonal fish',
      'Vegetables we grow ourselves',
      'Please tell us about food allergies before booking',
    ],
    meals: [
      {
        name: 'Dinner',
        style: '',
        time: '',
        text: 'Freshly caught seafood and home-grown vegetables in generous portions. Some plans include spiny lobster or live-grilled abalone.',
      },
      {
        name: 'Breakfast',
        style: '',
        time: '',
        text: 'A Japanese breakfast.',
      },
    ],
    menu: {
      heading: 'Sample dishes',
      note: 'Menus change with the season and plan.',
      items: ['Sashimi of seasonal local fish', 'Spiny lobster (lobster plan)', 'Live-grilled abalone (abalone plan)', 'Home-grown vegetables'],
    },
    allergy: {
      heading: 'Allergies',
      text: 'Please contact us about food allergies before booking.',
    },
  },
  facilities: {
    items: [
      { name: 'Hot spring', hours: '24 hours', text: 'A free-flowing natural hot spring. See “Hot spring” for details.' },
      { name: 'Fishing arrangements', hours: '', text: 'Boat fishing and trips to the rocks. Please book in advance.' },
    ],
  },
  plans: {
    note: 'Prices are per adult per night, including tax, and vary by date and number of guests.',
    perPerson: 'Per adult',
    empty: 'There are no plans available at the moment.',
    book: 'Book this plan',
  },
  access: {
    address: '467 Kumomi, Matsuzaki-cho, Kamo-gun, Shizuoka 410-3615',
    map: 'Map',
    mapQuery: '静岡県賀茂郡松崎町雲見467',
    routes: [
      { label: 'By car', value: 'About 120 minutes from Nagaizumi-Numazu IC via the Izu Jukan Expressway and Route 136 (via Toi).' },
      { label: 'By bus', value: 'From Izukyu Shimoda Station, take the Tokai Bus (via Matsuzaki) to Kumomi Onsen, then walk 1 minute.' },
    ],
    parking: { heading: 'Parking', text: 'Please ask us about parking.' },
    shuttle: {
      heading: 'Shopping',
      text: 'There is no convenience store nearby. Please buy drinks and snacks on the way.',
    },
  },
  sightseeing: {
    spots: [
      { name: 'Kumomi Beach', distance: '2 min on foot', text: 'A beach just a short walk away, for swimming in summer.' },
      { name: 'Mt. Eboshi (Kumomi Sengen Shrine)', distance: '', text: 'A peak rising above the Kumomi shore. From the top you can see Mt. Fuji across the sea.' },
      { name: 'Senganmon', distance: '', text: 'A rock in the sea with a great hole through it.' },
    ],
    course: {
      heading: 'On the sea of Kumomi',
      lead: 'Fishing we can arrange.',
      steps: [
        { time: 'Morning', title: 'Boat fishing', text: 'Book in advance and we will arrange a boat.' },
        { time: 'Daytime', title: 'Rock fishing', text: 'Take a boat out to the rocks to fish.' },
        { time: 'Evening', title: 'Hot spring and seafood', text: 'A 24-hour hot spring and freshly caught seafood.' },
      ],
    },
  },
  guide: {
    info: {
      heading: 'Information',
      items: [
        { label: 'Hot spring', value: 'Open 24 hours' },
        { label: 'Room only', value: 'Room-only plans are available' },
        { label: 'Fishing', value: 'Book boat and rock fishing in advance' },
        { label: 'Shopping', value: 'No convenience store nearby' },
      ],
    },
    cancel: {
      heading: 'Cancellation policy',
      items: [],
      note: 'Please contact us for the cancellation policy.',
    },
    before: [
      { title: 'Book fishing in advance', text: 'If you would like boat or rock fishing, please tell us when booking.' },
      { title: 'No convenience store nearby', text: 'Please buy drinks and snacks on the way.' },
      { title: 'Room-only stays', text: 'Plans without meals are also available.' },
    ],
  },
  faq: {
    groups: [
      {
        heading: 'Hot spring and meals',
        items: [
          { q: 'Until what time can we use the hot spring?', a: 'It is open 24 hours.' },
          { q: 'Can we eat spiny lobster or abalone?', a: 'Yes. Some plans include spiny lobster or live-grilled abalone.' },
        ],
      },
      {
        heading: 'Access and fishing',
        items: [
          { q: 'Is it close to the bus stop?', a: 'One minute on foot from the Kumomi Onsen bus stop.' },
          { q: 'Can you arrange fishing?', a: 'Yes. Boat fishing and trips to the rocks. Please book in advance.' },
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
      hero: ['The sea of Kumomi,', 'then a hot spring.'],
      concept: 'A fisherman’s guesthouse in Kumomi, Nishi-Izu, with freshly caught seafood and a 24-hour hot spring.',
      points: [
        { title: 'Two minutes to Kumomi Beach', body: 'A guesthouse run by a fisherman along the Ota River.' },
        { title: 'Free-flowing hot spring', body: 'Kumomi Onsen water, open 24 hours.' },
        { title: 'Freshly caught seafood', body: 'Seasonal fish in generous portions.' },
      ],
      roomsCatch: 'Bright riverside rooms to relax in.',
      roomsLead: 'Bright, sunny Japanese-style rooms along the Ota River.',
      roomText: 'A tatami room where futons are laid out for the night.',
      info: [
        { label: 'Hot spring', value: 'Free-flowing (24 hours)' },
        { label: 'Meals', value: 'Freshly caught seafood' },
        { label: 'Room only', value: 'Available' },
        { label: 'Fishing', value: 'Boat and rock fishing arranged' },
      ],
    },
    b: {
      hero: 'Unwind in the waters of Kumomi',
      intro:
        'Along the Ota River in Kumomi Onsen, Nishi-Izu, stands a guesthouse run by a fisherman. Kumomi Beach is two minutes away, and the free-flowing hot spring is open 24 hours. In the evening, freshly caught seafood in generous portions.',
      closing: 'Take it easy by the sea and the hot spring of Kumomi.',
      roomText: 'Bright, sunny Japanese-style rooms along the Ota River, with futons laid out at night.',
      closingTitle: 'A fisherman’s guesthouse in Kumomi, Nishi-Izu',
      closingBody: [
        'Along the Ota River in Kumomi Onsen, Nishi-Izu, stands a guesthouse run by a fisherman.',
        'We cook with freshly caught seafood and vegetables we grow ourselves.',
        'The bath is a free-flowing hot spring, open 24 hours.',
        'Take it easy by the sea and the hot spring of Kumomi.',
      ],
      articles: {
        plans: { title: 'A night at Matagoro in Kumomi', text: 'Our stay plans and rates. You can also check availability for your dates here.' },
        cuisine: { title: 'Fresh seafood from a fisherman’s inn', text: 'Lively seasonal fish in generous portions. Plans with spiny lobster or abalone too.' },
        onsen: { title: 'Kumomi Onsen, free-flowing', text: 'A free-flowing natural hot spring you can enjoy any time, 24 hours a day.' },
        sightseeing: { title: 'Fishing in Kumomi', text: 'Two minutes to Kumomi Beach. We also arrange boat fishing and trips to the rocks.' },
      },
    },
    c: {
      cards: {
        cuisine: 'Freshly caught seafood.',
        onsen: 'A free-flowing hot spring, 24 hours.',
        rooms: 'Bright riverside rooms.',
        sightseeing: 'Two minutes to Kumomi Beach.',
        guide: 'Fishing and meal plans.',
        access: 'One minute from the bus stop.',
        story: 'The story of a fisherman’s inn.',
      },
    },
  },
  news: {
    heading: 'News',
    lead: 'News and seasonal notes from the inn.',
    more: 'All news',
    empty: 'No news yet.',
    back: 'Back to home',
    loadFailed: 'Could not load the news.',
  },
  footer: { credit: 'Made by Site Create (sample site for a proposal)', sitemap: 'Site map' },
  booking: {
    title: 'Reservation',
    lead: 'Choose your dates on the calendar and book directly.',
    demoNote: 'This is a sample site for a proposal. You can try booking, but it is not sent to the inn and no stay is confirmed.',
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
    toGuestInfo: 'Enter your details',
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
      messagePlaceholder: 'e.g. Two children (one elementary school, one preschool).',
    },
    confirmTitle: 'Review your booking',
    done: {
      title: 'Your booking has been received',
      number: 'Booking number',
      note: 'This is a sample site, so no confirmation email is sent and the inn is not notified.',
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
