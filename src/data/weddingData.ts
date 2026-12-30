export interface WeddingEvent {
  id: string;
  number: string;
  title: string;
  shortDate: string;
  upperDate: string;
  time: string;
  venue: string;
  venueKey: 'pali' | 'sirohi';
  dressCode?: string;
  caption: string;
  image: string;
  startIso: string; // Local IST for .ics calendar generation (YYYYMMDDTHHMMSS)
  endIso: string;
  mapsQuery: string;
}

export interface VenuePin {
  key: 'pali' | 'sirohi';
  lat: number;
  lng: number;
  label: string;
  shortAddress: string;
  fullAddress: string;
  mapsQuery: string;
  events: string[];
}

export const COUPLE_DATA = {
  groomName: 'Mahavir (Rahul)',
  brideName: 'Devika',
  shortPair: 'Rahul & Devika',
  monogram: 'R & D',
  groomParents: 'Mrs. Manju Devi & Mr. Sukhraj Ji Borana Chouhan',
  groomGrandparents: 'Mrs. Vidya Devi & Mr. Narayanlal Ji Borana Chouhan',
  brideParents: 'Mrs. Santosh Devi & Mr. Suresh Ji Gorona Gehlot',
  brideGrandparents: 'Mrs. Geeta Devi & Mr. Ramchandra Gorona Gehlot',
  weddingDateDisplay: '15th February 2027',
  weddingTimeDisplay: 'Morning — 10:09 AM',
  weddingTargetIso: '2027-02-15T10:09:00+05:30',
  weddingVenue:
    'Ramchandra ji (Bhura ji) Malviya Luhar from Chadwal, Kalandri (Sirohi, Rajasthan) 307802',
  shlokaEnvelopeLine1: 'वक्रतुण्ड महाकाय सूर्यकोटि समप्रभ।',
  shlokaEnvelopeLine2: 'निर्विघ्नं कुरु मे देव सर्वकार्येषु सर्वदा॥',
  shlokaScrollLine1: 'वक्रतुण्ड महाकाय सूर्यकोटि समप्रभ,',
  shlokaScrollLine2: 'निर्विघ्नं कुरु मे देव सर्वकार्येषु सर्वदा ॥',
};

export const MEMORY_PHOTOS = [
  {
    id: 'memory-1',
    index: '01 / 03',
    webp: '/assets/optimized/memory_01.webp',
    src: '/assets/optimized/memory_01.jpg',
    alt: 'Mahavir (Rahul) and Devika beneath a royal palace archway',
    tilt: -2.2,
    objectPosition: 'object-[50%_62%]',
  },
  {
    id: 'memory-2',
    index: '02 / 03',
    webp: '/assets/optimized/memory_02.webp',
    src: '/assets/optimized/memory_02.jpg',
    alt: 'Mahavir (Rahul) and Devika standing before a carved wooden heritage gate',
    tilt: 2.1,
    objectPosition: 'object-[50%_78%]',
  },
  {
    id: 'memory-3',
    index: '03 / 03',
    webp: '/assets/optimized/memory_03.webp',
    src: '/assets/optimized/memory_03.jpg',
    alt: 'Mahavir (Rahul) and Devika inside an ornate emerald Rajasthani palace chamber',
    tilt: -1.8,
    objectPosition: 'object-[50%_72%]',
  },
];

export const WEDDING_EVENTS: WeddingEvent[] = [
  {
    id: 'path-muhurat',
    number: '01',
    title: 'Path muhurat',
    shortDate: 'Sun, 7 Feb 2027',
    upperDate: 'SUN, 7 FEB 2027',
    time: 'Afternoon — 01:30 PM',
    venue:
      'Narayanlal ji Malviya Lohar, Guda Mehram, Rani Station, Pali Rajasthan -306503',
    venueKey: 'pali',
    caption: 'Join us as we celebrate this special occasion together.',
    image: '/assets/extracted/event_01.jpg',
    startIso: '20270207T133000',
    endIso: '20270207T163000',
    mapsQuery: 'Guda Mehram, Rani Station, Pali, Rajasthan 306503',
  },
  {
    id: 'vinayak-puja',
    number: '02',
    title: 'Vinayak Puja',
    shortDate: 'Thu, 11 Feb 2027',
    upperDate: 'THU, 11 FEB 2027',
    time: 'Afternoon — 04:30 PM',
    venue:
      'Narayanlal ji Malviya Lohar, Guda Mehram, Rani Station, Pali Rajasthan -306503',
    venueKey: 'pali',
    caption: 'Join us as we celebrate this special occasion together.',
    image: '/assets/extracted/event_02.jpg',
    startIso: '20270211T163000',
    endIso: '20270211T190000',
    mapsQuery: 'Guda Mehram, Rani Station, Pali, Rajasthan 306503',
  },
  {
    id: 'haldi',
    number: '03',
    title: 'Haldi',
    shortDate: 'Sat, 13 Feb 2027',
    upperDate: 'SAT, 13 FEB 2027',
    time: 'Afternoon — 04:30 PM',
    venue:
      'Narayanlal ji Malviya Lohar, Guda Mehram, Rani Station, Pali Rajasthan -306503',
    venueKey: 'pali',
    dressCode: 'Dress Code — Yellow',
    caption:
      'Turmeric, marigolds and laughter — a golden morning to bless the couple.',
    image: '/assets/extracted/event_03.jpg',
    startIso: '20270213T163000',
    endIso: '20270213T193000',
    mapsQuery: 'Guda Mehram, Rani Station, Pali, Rajasthan 306503',
  },
  {
    id: 'preetibhoj',
    number: '04',
    title: 'Preetibhoj',
    shortDate: 'Sun, 14 Feb 2027',
    upperDate: 'SUN, 14 FEB 2027',
    time: 'Evening — 06:00 PM',
    venue:
      'Narayanlal ji Malviya Lohar, Guda Mehram, Rani Station, Pali Rajasthan -306503',
    venueKey: 'pali',
    dressCode: 'Dress Code — Traditional',
    caption: 'Join us as we celebrate this special occasion together.',
    image: '/assets/extracted/event_04.jpg',
    startIso: '20270214T180000',
    endIso: '20270214T200000',
    mapsQuery: 'Guda Mehram, Rani Station, Pali, Rajasthan 306503',
  },
  {
    id: 'bandoli',
    number: '05',
    title: 'Bandoli',
    shortDate: 'Sun, 14 Feb 2027',
    upperDate: 'SUN, 14 FEB 2027',
    time: '08:00 PM',
    venue:
      'Narayanlal ji Malviya Lohar, Guda Mehram, Rani Station, Pali Rajasthan -306503',
    venueKey: 'pali',
    dressCode: 'Dress Code — Traditional',
    caption: 'Join us as we celebrate this special occasion together.',
    image: '/assets/extracted/event_05.jpg',
    startIso: '20270214T200000',
    endIso: '20270214T230000',
    mapsQuery: 'Guda Mehram, Rani Station, Pali, Rajasthan 306503',
  },
  {
    id: 'wedding',
    number: '06',
    title: 'Wedding',
    shortDate: 'Mon, 15 Feb 2027',
    upperDate: 'MON, 15 FEB 2027',
    time: 'Morning — 10:09 AM',
    venue:
      'Ramchandra ji (Bhura ji) Malviya Luhar from Chadwal, Kalandri (Sirohi, Rajasthan) 307802',
    venueKey: 'sirohi',
    caption:
      'The sacred thaali ceremony under the floral mandapam, amid nadaswaram and blessings.',
    image: '/assets/extracted/event_06.jpg',
    startIso: '20270215T100900',
    endIso: '20270215T140000',
    mapsQuery: 'Kalandri, Sirohi, Rajasthan 307802',
  },
];

export const VENUE_PINS: VenuePin[] = [
  {
    key: 'pali',
    lat: 25.3596,
    lng: 73.3212,
    label: 'Path muhurat, Vinayak Puja +3 · Tap for details',
    shortAddress: 'Guda Mehram, Rani Station, Pali',
    fullAddress:
      'Narayanlal ji Malviya Lohar, Guda Mehram, Rani Station, Pali Rajasthan -306503',
    mapsQuery: 'Guda Mehram, Rani Station, Pali, Rajasthan 306503',
    events: ['path-muhurat', 'vinayak-puja', 'haldi', 'preetibhoj', 'bandoli'],
  },
  {
    key: 'sirohi',
    lat: 24.9412,
    lng: 72.7128,
    label: 'Wedding · Tap for details',
    shortAddress: 'Kalandri, Sirohi, Rajasthan',
    fullAddress:
      'Ramchandra ji (Bhura ji) Malviya Luhar from Chadwal, Kalandri (Sirohi, Rajasthan) 307802',
    mapsQuery: 'Kalandri, Sirohi, Rajasthan 307802',
    events: ['wedding'],
  },
];

export function downloadEventIcs(event: WeddingEvent) {
  const ics = [
    'BEGIN:VCALENDAR',
    'VERSION:2.0',
    'PRODID:-//Mahavir & Devika Wedding//EN',
    'BEGIN:VEVENT',
    `DTSTART;TZID=Asia/Kolkata:${event.startIso}`,
    `DTEND;TZID=Asia/Kolkata:${event.endIso}`,
    `SUMMARY:${event.title} — Mahavir (Rahul) & Devika Wedding`,
    `DESCRIPTION:${event.caption}${event.dressCode ? ' | ' + event.dressCode : ''}`,
    `LOCATION:${event.venue}`,
    'END:VEVENT',
    'END:VCALENDAR',
  ].join('\r\n');

  const blob = new Blob([ics], { type: 'text/calendar;charset=utf-8' });
  const url = URL.createObjectURL(blob);
  const a = document.createElement('a');
  a.href = url;
  a.download = `${event.id}-mahavir-devika.ics`;
  document.body.appendChild(a);
  a.click();
  document.body.removeChild(a);
  URL.revokeObjectURL(url);
}

export function getGoogleMapsUrl(query: string) {
  return `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(query)}`;
}
