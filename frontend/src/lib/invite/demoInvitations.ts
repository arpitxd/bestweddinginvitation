import type {
  InvitationRecord,
  KnownTemplateId,
  TemplateId,
  WeddingEventRecord,
} from '@/types/invitation';

export interface SeededInvitationBundle {
  invitation: InvitationRecord;
  events: WeddingEventRecord[];
}

function makeGallery(
  prefix: 'royal' | 'ivory' | 'lotus' | 'sunset' | 'coastal' | 'nikah'
): string[] {
  return Array.from(
    { length: 10 },
    (_, idx) => `/demo/${prefix}-gallery-${idx + 1}.svg`
  );
}

export const DEMO_INVITATIONS: Record<KnownTemplateId, SeededInvitationBundle> = {
  'royal-heritage': {
    invitation: {
      id: '00000000-0000-4000-8000-000000000001',
      workspace_id: '00000000-0000-4000-8000-000000000101',
      slug: 'aarav-weds-meera-demo',
      template_id: 'royal-heritage',
      plan_tier: 'signature',
      status: 'published',
      is_whitelabel: false,
      created_at: '2026-12-01T10:00:00.000Z',
      updated_at: '2026-12-01T10:00:00.000Z',
      content_json: {
        couple: {
          partner1Name: 'Aarav Singhania',
          partner1Parents: 'Son of Vikram & Sunita Singhania',
          partner1PhotoUrl: '/demo/royal-p1.svg',
          partner2Name: 'Meera Kapoor',
          partner2Parents: 'Daughter of Rajesh & Kavita Kapoor',
          partner2PhotoUrl: '/demo/royal-p2.svg',
          heroPhotoUrl: '/demo/royal-hero.svg',
          hashtag: '#AaravKiMeera',
        },
        primaryDateIso: '2027-02-14T18:30:00+05:30',
        story: {
          headline: 'From a Monsoon Coffee in Mumbai to Udaipur Palace Vows',
          message:
            'Five years of shared flights, late-night chaat runs, and endless laughter have brought us to the banks of Lake Pichola. Join our families for three days of music, traditions, and celebration.',
          youtubeUrl: 'https://www.youtube.com/watch?v=dQw4w9WgXcQ',
        },
        venueGuide: {
          mainVenueName: 'Jagmandir Courtyard & Palace Lawns',
          address: 'Lake Pichola, Udaipur, Rajasthan 313001',
          mapsUrl: 'https://maps.google.com/?q=Lake+Pichola+Udaipur',
          travelNotes: [
            'Maharana Pratap Airport (UDR) is 40 minutes from the palace.',
            'Shuttle boats depart from Bansi Ghat Jetty every 20 minutes.',
            'Dress code: Royal Indian festive & jewel tones for Sangeet and Phere.',
          ],
        },
        livestream: {
          enabled: true,
          url: 'https://youtube.com/live/royal-heritage-ceremony',
          note: 'Live broadcast begins at 6:15 PM IST for loved ones joining remotely.',
        },
        galleryUrls: makeGallery('royal'),
        music: {
          enabled: true,
          trackId: 'shehnai-royal',
        },
        families: {
          enabled: true,
          bestComplimentsFrom: [
            'Shri Rajesh Kapoor - Smt. Kavita Kapoor',
            'Shri Mahesh Kapoor - Smt. Renu Kapoor',
            'Shri Vikram Singhania - Smt. Sunita Singhania',
            'Shri Ajay Singhania - Smt. Pooja Singhania (Bhaiya - Bhabhi)',
          ],
          warmRegards: [
            'Smt. Kaushalya Devi Kapoor (Dadi)',
            'Shri Govind Ram Singhania - Smt. Savitri Singhania (Dada - Dadi)',
            'Shri Naresh Malhotra - Smt. Anju Malhotra (Mama - Mami)',
          ],
          invitingWithPleasure: [
            'Arjun, Riya & Kabir Kapoor',
            'Dev, Naina & Aryan Singhania',
            'All Cousins, Nephews, Nieces & Dear Friends',
          ],
        },
      },
    },
    events: [
      {
        id: 'evt-rh-1',
        invitation_id: '00000000-0000-4000-8000-000000000001',
        title: 'Mehendi & Courtyard High Tea',
        subtitle: 'Marigold & Folk Beats',
        description:
          'An afternoon of henna artistry, Rajasthani folk melodies, and artisanal chaat by the lily pond.',
        start_time: '2027-02-13T13:00:00+05:30',
        venue_name: 'Zenana Mahal Terrace',
        venue_address: 'City Palace Complex, Udaipur',
        maps_url: 'https://maps.google.com/?q=City+Palace+Udaipur',
        sort_order: 1,
      },
      {
        id: 'evt-rh-2',
        invitation_id: '00000000-0000-4000-8000-000000000001',
        title: 'Royal Sangeet Gala',
        subtitle: 'Music, Dance & Champagne',
        description:
          'Family performances followed by a midnight Sufi set under the palace arches.',
        start_time: '2027-02-13T20:00:00+05:30',
        venue_name: 'Darbar Hall Lawns',
        venue_address: 'Lake Pichola, Udaipur',
        maps_url: 'https://maps.google.com/?q=Lake+Pichola+Udaipur',
        sort_order: 2,
      },
      {
        id: 'evt-rh-3',
        invitation_id: '00000000-0000-4000-8000-000000000001',
        title: 'Baraat, Varmala & Sunset Phere',
        subtitle: 'The Sacred Wedding',
        description:
          'Baraat welcome at the palace gates followed by lakeside phere and a seated royal feast.',
        start_time: '2027-02-14T18:30:00+05:30',
        venue_name: 'Jagmandir Island Courtyard',
        venue_address: 'Lake Pichola, Udaipur',
        maps_url: 'https://maps.google.com/?q=Jagmandir+Udaipur',
        sort_order: 3,
      },
    ],
  },

  'ivory-minimalist': {
    invitation: {
      id: '00000000-0000-4000-8000-000000000002',
      workspace_id: '00000000-0000-4000-8000-000000000102',
      slug: 'kabir-and-ananya-demo',
      template_id: 'ivory-minimalist',
      plan_tier: 'signature',
      status: 'published',
      is_whitelabel: true,
      created_at: '2026-12-01T10:00:00.000Z',
      updated_at: '2026-12-01T10:00:00.000Z',
      content_json: {
        couple: {
          partner1Name: 'Kabir Malhotra',
          partner1Parents: 'Son of Rohan & Meenakshi Malhotra',
          partner1PhotoUrl: '/demo/ivory-p1.svg',
          partner2Name: 'Ananya Rao',
          partner2Parents: 'Daughter of Arvind & Nandini Rao',
          partner2PhotoUrl: '/demo/ivory-p2.svg',
          heroPhotoUrl: '/demo/ivory-hero.svg',
          hashtag: '#KabirFoundAnanya',
        },
        primaryDateIso: '2027-03-06T16:30:00+05:30',
        story: {
          headline: 'Quiet Mornings, Coastal Breezes & Forever Together',
          message:
            'We met over architectural sketches in Bengaluru and spent every weekend since chasing sea air. Come celebrate an intimate coastal wedding weekend with us in Alibaug.',
        },
        venueGuide: {
          mainVenueName: 'The Pavilion at Mandwa Estate',
          address: 'Sasawane Coastal Road, Alibaug, Maharashtra 402201',
          mapsUrl: 'https://maps.google.com/?q=Mandwa+Jetty+Alibaug',
          travelNotes: [
            'M2M Ro-Ro ferry from Mumbai Ferry Wharf reaches Mandwa in 55 minutes.',
            'Private estate shuttles will greet every ferry arrival.',
            'Dress code: Linen ivory, sage, sand, and champagne pastels.',
          ],
        },
        galleryUrls: makeGallery('ivory'),
        music: {
          enabled: true,
          trackId: 'acoustic-love',
        },
        branding: {
          customFooterText: 'Curated by Atelier Vows & Co.',
        },
        families: {
          enabled: true,
          bestComplimentsFrom: [
            'Mr. Arvind Rao & Mrs. Nandini Rao',
            'Mr. Srinivas Rao & Mrs. Geetha Rao',
            'Mr. Rohan Malhotra & Mrs. Meenakshi Malhotra',
          ],
          warmRegards: [
            'Mrs. Saroja Rao (Grandmother)',
            'Mr. Inder Malhotra & Mrs. Veena Malhotra (Grandparents)',
            'Mr. Karan Sethi & Mrs. Ritu Sethi',
          ],
          invitingWithPleasure: [
            'Aditi & Varun Rao',
            'Simran & Neel Malhotra',
            'Our Dearest Friends from Bengaluru & Delhi',
          ],
        },
      },
    },
    events: [
      {
        id: 'evt-im-1',
        invitation_id: '00000000-0000-4000-8000-000000000002',
        title: 'Welcome Coastal Brunch',
        subtitle: 'Artisanal Coffee & Acoustic Jazz',
        description:
          'Ease into the weekend under the frangipani trees with coastal small plates.',
        start_time: '2027-03-05T11:30:00+05:30',
        venue_name: 'Orchard Lawn',
        venue_address: 'Mandwa Estate, Alibaug',
        maps_url: 'https://maps.google.com/?q=Mandwa+Alibaug',
        sort_order: 1,
      },
      {
        id: 'evt-im-2',
        invitation_id: '00000000-0000-4000-8000-000000000002',
        title: 'Golden Hour Vows',
        subtitle: 'Ceremony & Sunset Toast',
        description:
          'Intimate garden vows followed by champagne and a candlelit long-table dinner.',
        start_time: '2027-03-06T16:30:00+05:30',
        venue_name: 'The Glass Pavilion',
        venue_address: 'Mandwa Estate, Alibaug',
        maps_url: 'https://maps.google.com/?q=Sasawane+Alibaug',
        sort_order: 2,
      },
    ],
  },

  'temple-lotus': {
    invitation: {
      id: '00000000-0000-4000-8000-000000000003',
      workspace_id: '00000000-0000-4000-8000-000000000103',
      slug: 'karthik-weds-divya-demo',
      template_id: 'temple-lotus',
      plan_tier: 'standard',
      status: 'published',
      is_whitelabel: false,
      created_at: '2026-12-01T10:00:00.000Z',
      updated_at: '2026-12-01T10:00:00.000Z',
      content_json: {
        couple: {
          partner1Name: 'Karthik Subramanian',
          partner1Parents: 'Son of Sundaram & Padma Subramanian',
          partner1PhotoUrl: '/demo/lotus-p1.svg',
          partner2Name: 'Divya Iyer',
          partner2Parents: 'Daughter of Narayanan & Lakshmi Iyer',
          partner2PhotoUrl: '/demo/lotus-p2.svg',
          heroPhotoUrl: '/demo/lotus-hero.svg',
          hashtag: '#KarthikDivyaKalyanam',
        },
        primaryDateIso: '2027-04-18T09:15:00+05:30',
        story: {
          headline: 'Sacred Mantras, Jasmine Garlands & Two Families United',
          message:
            'With the blessings of our elders, we invite you to share in our traditional Muhurtham morning filled with nadaswaram melodies, Kanjeevaram silk, and a festive banana-leaf Sadhya.',
        },
        venueGuide: {
          mainVenueName: 'Sri Lakshmi Heritage Mandapam',
          address: 'East Coast Road, Mahabalipuram, Tamil Nadu 603104',
          mapsUrl: 'https://maps.google.com/?q=Mahabalipuram+Tamil+Nadu',
          travelNotes: [
            'Chennai International Airport (MAA) is 65 minutes via ECR.',
            'Valet parking is available at the North Gopuram entrance.',
            'Dress code: Traditional silk sarees, veshtis, and festive Indian wear.',
          ],
        },
        galleryUrls: makeGallery('lotus'),
        music: {
          enabled: true,
          trackId: 'flute-serene',
        },
        families: {
          enabled: true,
          bestComplimentsFrom: [
            'Sri Narayanan Iyer - Smt. Lakshmi Iyer',
            'Sri Venkatesh Iyer - Smt. Kamala Iyer',
            'Sri Sundaram Subramanian - Smt. Padma Subramanian',
            'Sri Ramesh Subramanian - Smt. Uma Subramanian',
          ],
          warmRegards: [
            'Sri Krishnamurthy Iyer - Smt. Rukmini Iyer (Thatha - Paati)',
            'Smt. Meenakshi Ammal Subramanian (Paati)',
            'Sri Ganesan Raman - Smt. Vasanthi Raman (Mama - Mami)',
          ],
          invitingWithPleasure: [
            'Arun, Priya & Hari Iyer',
            'Vignesh, Deepa & Sanjay Subramanian',
            'All Relatives & Dear Well-Wishers',
          ],
        },
      },
    },
    events: [
      {
        id: 'evt-tl-1',
        invitation_id: '00000000-0000-4000-8000-000000000003',
        title: 'Nalangu & Carnatic Evening',
        subtitle: 'Music & Blessings',
        description:
          'Playful family rituals, filter coffee, and an evening Carnatic flute recital.',
        start_time: '2027-04-17T17:30:00+05:30',
        venue_name: 'Lotus Courtyard',
        venue_address: 'Mahabalipuram, Tamil Nadu',
        maps_url: 'https://maps.google.com/?q=Mahabalipuram+Tamil+Nadu',
        sort_order: 1,
      },
      {
        id: 'evt-tl-2',
        invitation_id: '00000000-0000-4000-8000-000000000003',
        title: 'Kashi Yatra & Muhurtham',
        subtitle: 'Auspicious Morning Rituals',
        description:
          'Traditional Kashi Yatra, Oonjal ceremony, Mangalya Dharanam, and grand Sadhya feast.',
        start_time: '2027-04-18T09:15:00+05:30',
        venue_name: 'Sri Lakshmi Heritage Mandapam',
        venue_address: 'East Coast Road, Mahabalipuram',
        maps_url: 'https://maps.google.com/?q=Shore+Temple+Mahabalipuram',
        sort_order: 2,
      },
    ],
  },

  'sunset-vows': {
    invitation: {
      id: '00000000-0000-4000-8000-000000000004',
      workspace_id: '00000000-0000-4000-8000-000000000104',
      slug: 'rohan-and-tara-demo',
      template_id: 'sunset-vows',
      plan_tier: 'signature',
      status: 'published',
      is_whitelabel: false,
      created_at: '2026-12-02T10:00:00.000Z',
      updated_at: '2026-12-02T10:00:00.000Z',
      content_json: {
        couple: {
          partner1Name: 'Rohan Deshmukh',
          partner1Parents: 'Son of Sanjay & Anjali Deshmukh',
          partner1PhotoUrl: '/templates/sunset-vows/groom-portrait.webp',
          partner2Name: 'Tara Oberoi',
          partner2Parents: 'Daughter of Harsh & Nandita Oberoi',
          partner2PhotoUrl: '/templates/sunset-vows/bride-portrait.webp',
          heroPhotoUrl: '/templates/sunset-vows/hero-lake-palace.webp',
          hashtag: '#TaraKiRohan',
        },
        primaryDateIso: '2027-05-15T17:30:00+05:30',
        story: {
          headline: 'Golden Light Across the Lake, Two Hearts & One Horizon',
          message:
            'What began as a chance train conversation between Mumbai and Pune turns into vows beside Fateh Sagar Lake. Join us for sunset cocktails, folk songs, and lakeside festivities.',
          youtubeUrl: 'https://www.youtube.com/watch?v=dQw4w9WgXcQ',
        },
        venueGuide: {
          mainVenueName: 'Chunda Courtyard & Fateh Sagar Lawns',
          address: 'Fateh Sagar Drive, Udaipur, Rajasthan 313001',
          mapsUrl: 'https://maps.google.com/?q=Fateh+Sagar+Lake+Udaipur',
          travelNotes: [
            'Maharana Pratap Airport (UDR) is 35 minutes by private transfer.',
            'Valet shuttle service runs between partner hotels and sunset jetty.',
            'Dress code: Rosewater pastels, terracotta silks & sunset gold.',
          ],
        },
        livestream: {
          enabled: true,
          url: 'https://youtube.com/live/sunset-vows-ceremony',
          note: 'Lakefront sunset phere stream opens at 5:15 PM IST.',
        },
        galleryUrls: [
          '/templates/sunset-vows/couple-polaroid.webp',
          '/templates/sunset-vows/hero-lake-palace.webp',
          '/templates/sunset-vows/bride-portrait.webp',
          '/templates/sunset-vows/groom-portrait.webp',
        ],
        music: {
          enabled: true,
          trackId: 'sunset-vows',
        },
        families: {
          enabled: true,
          bestComplimentsFrom: [
            'Mr. Harsh Oberoi - Mrs. Nandita Oberoi',
            'Mr. Dharma Oberoi - Mrs. Sunita Oberoi',
            'Mr. Sanjay Deshmukh - Mrs. Anjali Deshmukh',
            'Mr. Kalyan Deshmukh - Mrs. Navya Deshmukh (Bhaiya - Bhabhi)',
          ],
          warmRegards: [
            'Mr. Vijay Ahuja - Mrs. Namrata Ahuja',
            'Mr. Narendra Ahuja - Mrs. Supriya Ahuja',
            'Mr. Sudhir Rathore - Mrs. Dipti Rathore',
            'Mr. Anupam Jain - Mrs. Sangeeta Jain',
          ],
          invitingWithPleasure: [
            'Mr. Vivan Mehta - Mrs. Aashita Mehta',
            'Mr. Rajesh Mehta - Mrs. Malati Mehta',
            'Mr. Amit Doshi - Mrs. Nupur Doshi',
            'Mr. Ayan Doshi - Mrs. Shreya Doshi',
          ],
        },
      },
    },
    events: [
      {
        id: 'evt-sv-1',
        invitation_id: '00000000-0000-4000-8000-000000000004',
        title: 'Bougainvillea Welcome Hi-Tea',
        subtitle: 'Lakeside Sundowner',
        description:
          'Rajasthani savories, rose sharbat, and acoustic melodies as the sun sets over the Aravallis.',
        start_time: '2027-05-14T16:30:00+05:30',
        venue_name: 'Aravalli Verandah',
        venue_address: 'Fateh Sagar Drive, Udaipur',
        maps_url: 'https://maps.google.com/?q=Fateh+Sagar+Lake+Udaipur',
        sort_order: 1,
      },
      {
        id: 'evt-sv-2',
        invitation_id: '00000000-0000-4000-8000-000000000004',
        title: 'Haldi & Marigold Brunch',
        subtitle: 'Yellow & Terracotta Hues',
        description:
          'Festive poolside haldi rituals with floral showers and dhol rhythms.',
        start_time: '2027-05-15T10:30:00+05:30',
        venue_name: 'Lotus Pool Deck',
        venue_address: 'Chunda Courtyard, Udaipur',
        maps_url: 'https://maps.google.com/?q=Fateh+Sagar+Lake+Udaipur',
        sort_order: 2,
      },
      {
        id: 'evt-sv-3',
        invitation_id: '00000000-0000-4000-8000-000000000004',
        title: 'Sunset Varmala & Lakeside Dinner',
        subtitle: 'The Wedding Ceremony',
        description:
          'Exchange of garlands at golden hour followed by candlelight courtyard dinner.',
        start_time: '2027-05-15T17:30:00+05:30',
        venue_name: 'Fateh Sagar Stone Pavilion',
        venue_address: 'Udaipur, Rajasthan',
        maps_url: 'https://maps.google.com/?q=Fateh+Sagar+Lake+Udaipur',
        sort_order: 3,
      },
    ],
  },

  'coastal-breeze': {
    invitation: {
      id: '00000000-0000-4000-8000-000000000005',
      workspace_id: '00000000-0000-4000-8000-000000000105',
      slug: 'noah-and-chloe-demo',
      template_id: 'coastal-breeze',
      plan_tier: 'signature',
      status: 'published',
      is_whitelabel: true,
      created_at: '2026-12-03T10:00:00.000Z',
      updated_at: '2026-12-03T10:00:00.000Z',
      content_json: {
        couple: {
          partner1Name: "Noah D'Souza",
          partner1Parents: "Son of Francis & Maria D'Souza",
          partner1PhotoUrl: '/demo/coastal-p1.svg',
          partner2Name: 'Chloe Fernandes',
          partner2Parents: 'Daughter of Adrian & Clara Fernandes',
          partner2PhotoUrl: '/demo/coastal-p2.svg',
          heroPhotoUrl: '/demo/coastal-hero.svg',
          hashtag: '#NoahAndChloeGoa',
        },
        primaryDateIso: '2027-06-12T16:45:00+05:30',
        story: {
          headline: 'Salt Air, Acoustic Guitars & Vows Beneath the Palms',
          message:
            'Seven summers of coastal road trips have brought us back to South Goa. Pack light linens and join us for chapel hymns, barefoot beach toasts, and dancing under string lights.',
        },
        venueGuide: {
          mainVenueName: 'Arossim Palms Chapel & Beachfront Lawn',
          address: 'Arossim Beach Road, Cansaulim, South Goa 403712',
          mapsUrl: 'https://maps.google.com/?q=Arossim+Beach+Goa',
          travelNotes: [
            'Dabolim Airport (GOI) is 22 minutes away; Mopa Airport (GOX) is 70 minutes.',
            'Airport coach transfers leave every hour on Friday & Saturday.',
            'Resort check-in opens at 1:00 PM; coastal linen attire recommended.',
          ],
        },
        galleryUrls: makeGallery('coastal'),
        music: {
          enabled: true,
          trackId: 'acoustic-love',
        },
        branding: {
          customFooterText: 'Designed by Palm & Pearl Weddings',
        },
        families: {
          enabled: true,
          bestComplimentsFrom: [
            'Mr. Adrian Fernandes & Mrs. Clara Fernandes',
            'Mr. Francis D\'Souza & Mrs. Maria D\'Souza',
            'Mr. Joseph Fernandes & Mrs. Anita Fernandes',
          ],
          warmRegards: [
            'Mrs. Philomena Fernandes (Grandmother)',
            'Mr. Caetano D\'Souza & Mrs. Rosa D\'Souza (Godparents)',
            'Fr. Anthony Pereira',
          ],
          invitingWithPleasure: [
            'Ryan & Natasha Fernandes',
            'Gavin, Sarah & Liam D\'Souza',
            'The Bridal Party & Dear Friends from Goa & Mumbai',
          ],
        },
      },
    },
    events: [
      {
        id: 'evt-cb-1',
        invitation_id: '00000000-0000-4000-8000-000000000005',
        title: 'Sunset Roce & Welcome BBQ',
        subtitle: 'Beachside Traditions',
        description:
          'Traditional coconut-milk blessings followed by acoustic sunset music on the sand.',
        start_time: '2027-06-11T17:30:00+05:30',
        venue_name: 'Driftwood Cove',
        venue_address: 'Arossim Beach, South Goa',
        maps_url: 'https://maps.google.com/?q=Arossim+Beach+Goa',
        sort_order: 1,
      },
      {
        id: 'evt-cb-2',
        invitation_id: '00000000-0000-4000-8000-000000000005',
        title: 'Nuptial Mass & Garden Vows',
        subtitle: 'Sacred Ceremony',
        description:
          'Vows under our wooden floral arbor overlooking the Arabian Sea.',
        start_time: '2027-06-12T16:45:00+05:30',
        venue_name: 'Arossim Palms Chapel',
        venue_address: 'Cansaulim, South Goa',
        maps_url: 'https://maps.google.com/?q=Arossim+Beach+Goa',
        sort_order: 2,
      },
      {
        id: 'evt-cb-3',
        invitation_id: '00000000-0000-4000-8000-000000000005',
        title: 'Champagne Reception & First Dance',
        subtitle: 'Starlit Lawn',
        description:
          'Long-table coastal dinner, live brass band, and sparkler farewell.',
        start_time: '2027-06-12T19:30:00+05:30',
        venue_name: 'Sea Breeze Pavilion',
        venue_address: 'Arossim Beach Road, South Goa',
        maps_url: 'https://maps.google.com/?q=Arossim+Beach+Goa',
        sort_order: 3,
      },
    ],
  },

  'nikah-emerald': {
    invitation: {
      id: '00000000-0000-4000-8000-000000000006',
      workspace_id: '00000000-0000-4000-8000-000000000106',
      slug: 'zayd-and-amina-demo',
      template_id: 'nikah-emerald',
      plan_tier: 'signature',
      status: 'published',
      is_whitelabel: false,
      created_at: '2026-12-04T10:00:00.000Z',
      updated_at: '2026-12-04T10:00:00.000Z',
      content_json: {
        couple: {
          partner1Name: 'Zayd Qureshi',
          partner1Parents: 'Son of Tariq & Farhana Qureshi',
          partner1PhotoUrl: '/demo/nikah-p1.svg',
          partner2Name: 'Amina Siddiqui',
          partner2Parents: 'Daughter of Imtiaz & Shabana Siddiqui',
          partner2PhotoUrl: '/demo/nikah-p2.svg',
          heroPhotoUrl: '/demo/nikah-hero.svg',
          hashtag: '#ZaydAndAminaNikah',
        },
        primaryDateIso: '2027-07-17T18:00:00+05:30',
        story: {
          headline: 'United by Faith, Gratitude & Two Families',
          message:
            'In the name of Allah, our families warmly request the honour of your prayers and presence as we celebrate our Rasm-e-Heena, Nikah, and Walima in Hyderabad.',
          youtubeUrl: 'https://www.youtube.com/watch?v=dQw4w9WgXcQ',
        },
        venueGuide: {
          mainVenueName: 'Nizam Courtyard & Emerald Hall',
          address: 'Banjara Hills Road No. 12, Hyderabad, Telangana 500034',
          mapsUrl: 'https://maps.google.com/?q=Banjara+Hills+Hyderabad',
          travelNotes: [
            'Rajiv Gandhi International Airport (HYD) is 40 minutes via PVNR Expressway.',
            'Dedicated valet entrance & family seating zones at Gate B.',
            'Dress code: Emerald, ivory, champagne & traditional festive attire.',
          ],
        },
        livestream: {
          enabled: true,
          url: 'https://youtube.com/live/nikah-emerald-ceremony',
          note: 'Nikah Khutbah livestream begins at 5:45 PM IST.',
        },
        galleryUrls: makeGallery('nikah'),
        music: {
          enabled: true,
          trackId: 'shehnai-royal',
        },
        families: {
          enabled: true,
          bestComplimentsFrom: [
            'Janab Imtiaz Siddiqui & Begum Shabana Siddiqui',
            'Janab Faisal Siddiqui & Begum Rukhsar Siddiqui',
            'Janab Tariq Qureshi & Begum Farhana Qureshi',
          ],
          warmRegards: [
            'Janab Abdul Hameed Siddiqui & Begum Zubeda Siddiqui (Dada - Dadi)',
            'Janab Rashid Qureshi & Begum Nasreen Qureshi (Nana - Nani)',
            'Janab Salman Ansari & Begum Ayesha Ansari (Mamu - Mumani)',
          ],
          invitingWithPleasure: [
            'Sana, Arif & Hamza Siddiqui',
            'Yusuf, Mariam & Ilyas Qureshi',
            'All Cousins, Well-Wishers & Dear Friends',
          ],
        },
      },
    },
    events: [
      {
        id: 'evt-ne-1',
        invitation_id: '00000000-0000-4000-8000-000000000006',
        title: 'Mehndi & Rasm-e-Heena',
        subtitle: 'Marigold & Qawwali',
        description:
          'An intimate courtyard gathering with bespoke henna artists, attar favors, and soulful qawwali.',
        start_time: '2027-07-16T18:00:00+05:30',
        venue_name: 'Jasmine Bagh',
        venue_address: 'Banjara Hills, Hyderabad',
        maps_url: 'https://maps.google.com/?q=Banjara+Hills+Hyderabad',
        sort_order: 1,
      },
      {
        id: 'evt-ne-2',
        invitation_id: '00000000-0000-4000-8000-000000000006',
        title: 'Nikah Ceremony & Dua',
        subtitle: 'Sacred Qubool Hai',
        description:
          'Nikah solemnization beneath lantern-lit arabesque arches followed by sweet dates & sherbet.',
        start_time: '2027-07-17T18:00:00+05:30',
        venue_name: 'Emerald Grand Hall',
        venue_address: 'Banjara Hills, Hyderabad',
        maps_url: 'https://maps.google.com/?q=Banjara+Hills+Hyderabad',
        sort_order: 2,
      },
      {
        id: 'evt-ne-3',
        invitation_id: '00000000-0000-4000-8000-000000000006',
        title: 'Grand Walima Banquet',
        subtitle: 'Reception Feast',
        description:
          'Evening banquet hosted by the Qureshi family celebrating the newlyweds.',
        start_time: '2027-07-18T19:30:00+05:30',
        venue_name: 'Nizam Courtyard Lawns',
        venue_address: 'Road No. 12, Banjara Hills, Hyderabad',
        maps_url: 'https://maps.google.com/?q=Banjara+Hills+Hyderabad',
        sort_order: 3,
      },
    ],
  },
};

export function getDemoInvitationBundle(
  templateId: TemplateId
): SeededInvitationBundle {
  return (
    DEMO_INVITATIONS[templateId as KnownTemplateId] ??
    DEMO_INVITATIONS['royal-heritage']
  );
}
