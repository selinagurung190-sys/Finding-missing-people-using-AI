
export interface MissingPerson {
  id: string;
  name: string;
  age: number;
  gender: string;
  description: string;
  lastSeenLocation: string;
  lastSeenDate: string;
  photoBase64: string;
  facialFeatures?: any; // Stores extracted feature markers
  status: 'Missing' | 'Found' | 'Pending';
  createdAt: number;
}

export interface Sighting {
  id: string;
  personId?: string; // Links to MissingPerson if match found
  reporterName: string;
  contactInfo: string;
  location: string;
  timestamp: number;
  photoBase64: string;
  aiMatchScore: number;
  aiAnalysis: string;
}

export type ViewState = 'Home' | 'PublicPortal' | 'AdminDashboard' | 'Registration' | 'About';
