import room1 from '../assets/room1.png'
import room2 from '../assets/room2.png'
import room3 from '../assets/room3.png'

export const hotel = {
  address: [
    'Lot 1 & 2 Blk 1 Fields Avenue,',
    'Balibago, Angeles City',
    'Pampanga, Philippines',
  ],
  phone: '(0919) 003-4003',
  email: 'reservations@iotel.ph',
}

export const stayRates = [
  {
    name: 'Flexible Stay',
    duration: '6 hours',
    description: 'A quick reset between plans.',
    price: 'PHP 600',
  },
  {
    name: 'Standard Stay',
    duration: '12 hours',
    description: 'A little more time to settle in.',
    price: 'PHP 1,200',
  },
  {
    name: 'Full Stay',
    duration: '22 hours',
    description: 'Make a whole day of feeling at home.',
    price: 'PHP 1,400',
  },
]

export const rooms = [
  {
    name: 'New York Room',
    category: 'Essential',
    description: 'Warm earth tones and a polished city feel make this an easy place to settle in.',
    size: '18 m²',
    guests: '1 guest',
    maxGuests: 1,
    image: room1,
    imageAlt: 'New York Room with warm wood tones and a red upholstered headboard',
    features: ['Queen bed', 'Room safe', 'Rain shower'],
  },
  {
    name: 'Astro Room',
    category: 'Signature',
    description: 'Soft purple lighting gives this compact room a restful, otherworldly feel.',
    size: '20 m²',
    guests: '2 guests',
    maxGuests: 2,
    image: room2,
    imageAlt: 'Astro Room with purple ambient lighting and a modern interior',
    features: ['Queen bed', 'Ambient lighting', 'Smart TV'],
  },
  {
    name: 'Electro Room',
    category: 'Signature',
    description: 'Green ambient lighting gives this compact room its own lively, modern character.',
    size: '22 m²',
    guests: '3 guests',
    maxGuests: 3,
    image: room3,
    imageAlt: 'Electro Room with green ambient lighting and a modern interior',
    features: ['Queen bed', 'Green ambient lighting', 'Smart TV'],
  },
]

export const roomFeatures = [
  {
    category: 'Connectivity',
    items: ['Free WiFi and wired Internet access'],
  },
  {
    category: 'Entertainment',
    items: ['32 inch LED TV with Netflix and YouTube'],
  },
  {
    category: 'Lighting',
    items: ['Work, sleep, and ambient mood lighting'],
  },
  {
    category: 'Bathroom',
    items: ['Separate toilet and shower area for maximized usage'],
  },
  {
    category: 'Comfort',
    items: [
      'Padded headboard for best acoustic treatment',
      'Quality linens and blanket',
      'Easy control of air conditioning unit',
    ],
  },
  {
    category: 'Convenience',
    items: [
      'Luggage storage under the bed',
      'Top-opening safety deposit box',
      'Bedside and work table outlets',
      'Clothes hanger',
    ],
  },
]

export const hotelAmenities = [
  '24 Hour Kiosk Machines for Self-check-in and Self-check-out',
  'Flexibility in duration of stay for walk-in guests',
  'Unlimited Self-service coffee and hot drinking water',
  'Hearty local and international breakfast and lunch sets',
  'Vending machine with drinks and snacks',
  'On-site money changing services',
  'Partnership with specialty restaurants and fitness gym',
  'Laundry Service',
]
