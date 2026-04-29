export interface Drive {
  id: string;
  name: string;
  location: string;
  date: string;
  time: string;
  organizer: string;
  organizerType: 'NGO' | 'Organization' | 'Individual';
  volunteersNeeded: number;
  volunteersRegistered: number;
  description?: string;
  specialInstructions?: string;
  ngoDetails?: {
    ngoId: string;
    address: string;
    website?: string;
    description: string;
  };
}

export const mockDrives: Drive[] = [
  {
    id: '1',
    name: 'Clean Marine Drive Beach',
    location: 'Marine Drive, Mumbai',
    date: 'March 5, 2026',
    time: '7:00 AM - 11:00 AM',
    organizer: 'Ocean Warriors NGO',
    organizerType: 'NGO',
    volunteersNeeded: 50,
    volunteersRegistered: 32,
    description: 'Join us in cleaning the Marine Drive beach to protect our marine life and environment.',
    specialInstructions: 'Bring your own gloves and bags. Wear comfortable shoes and clothing.',
    ngoDetails: {
      ngoId: 'OW123',
      address: '123 Marine Drive, Mumbai, India',
      website: 'https://oceanwarriors.org',
      description: 'Ocean Warriors is a non-profit organization dedicated to marine conservation and cleanup efforts.',
    },
  },
  {
    id: '2',
    name: 'Green Park Cleanliness Drive',
    location: 'Lodhi Garden, New Delhi',
    date: 'March 8, 2026',
    time: '6:00 AM - 9:00 AM',
    organizer: 'Clean Delhi Initiative',
    organizerType: 'Organization',
    volunteersNeeded: 30,
    volunteersRegistered: 18,
    description: 'Help us keep Lodhi Garden clean and green for the community and wildlife.',
    specialInstructions: 'Bring your own gloves and bags. Wear comfortable shoes and clothing.',
    ngoDetails: {
      ngoId: 'CDI234',
      address: '234 Connaught Place, New Delhi, India',
      website: 'https://cleandelhiinitiative.org',
      description: 'Clean Delhi Initiative is an organization committed to making Delhi cleaner and greener through community-driven cleanliness campaigns.',
    },
  },
  {
    id: '3',
    name: 'Lake Restoration Project',
    location: 'Bellandur Lake, Bangalore',
    date: 'March 12, 2026',
    time: '8:00 AM - 12:00 PM',
    organizer: 'Bangalore Lakes Trust',
    organizerType: 'NGO',
    volunteersNeeded: 75,
    volunteersRegistered: 45,
    description: 'Join us in restoring Bellandur Lake by cleaning and maintaining its surroundings.',
    specialInstructions: 'Bring your own gloves and bags. Wear comfortable shoes and clothing.',
    ngoDetails: {
      ngoId: 'BLT456',
      address: '456 Bellandur Lake, Bangalore, India',
      website: 'https://bangalorelakes.org',
      description: 'Bangalore Lakes Trust is a non-profit organization dedicated to the conservation and restoration of lakes in Bangalore.',
    },
  },
  {
    id: '4',
    name: 'Street Cleanup Campaign',
    location: 'MG Road, Pune',
    date: 'March 15, 2026',
    time: '7:30 AM - 10:30 AM',
    organizer: 'Pune Clean Streets',
    organizerType: 'Organization',
    volunteersNeeded: 40,
    volunteersRegistered: 25,
    description: 'Help us clean MG Road to make it a safer and cleaner place for everyone.',
    specialInstructions: 'Bring your own gloves and bags. Wear comfortable shoes and clothing.',
    ngoDetails: {
      ngoId: 'PCS567',
      address: '567 MG Road, Pune, India',
      website: 'https://punecleanstreets.org',
      description: 'Pune Clean Streets is an organization dedicated to maintaining clean and safe streets in Pune through regular cleanup campaigns.',
    },
  },
  {
    id: '5',
    name: 'Coastal Cleanup Initiative',
    location: 'Elliot\'s Beach, Chennai',
    date: 'March 20, 2026',
    time: '6:30 AM - 10:00 AM',
    organizer: 'Beach Warriors Chennai',
    organizerType: 'NGO',
    volunteersNeeded: 60,
    volunteersRegistered: 38,
    description: 'Join us in cleaning Elliot\'s Beach to protect our coastal environment and wildlife.',
    specialInstructions: 'Bring your own gloves and bags. Wear comfortable shoes and clothing.',
    ngoDetails: {
      ngoId: 'BWC789',
      address: '789 Elliot\'s Beach, Chennai, India',
      website: 'https://beachwarriors.org',
      description: 'Beach Warriors Chennai is a non-profit organization dedicated to coastal conservation and cleanup efforts.',
    },
  },
  {
    id: '6',
    name: 'River Bank Cleaning Drive',
    location: 'Sabarmati Riverfront, Ahmedabad',
    date: 'March 22, 2026',
    time: '7:00 AM - 11:00 AM',
    organizer: 'Sabarmati Clean Team',
    organizerType: 'Organization',
    volunteersNeeded: 45,
    volunteersRegistered: 28,
    description: 'Join us in cleaning the Sabarmati Riverfront to protect our river and environment.',
    specialInstructions: 'Bring your own gloves and bags. Wear comfortable shoes and clothing.',
    ngoDetails: {
      ngoId: 'SCT890',
      address: '890 Sabarmati Riverfront, Ahmedabad, India',
      website: 'https://sabarmaticlean.org',
      description: 'Sabarmati Clean Team is an organization focused on maintaining the cleanliness and beauty of the Sabarmati Riverfront.',
    },
  },
];