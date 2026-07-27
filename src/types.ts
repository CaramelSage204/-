export type UserRole = 'Pacjent' | 'Psycholog' | 'Student';
export type Gender = 'Kobieta' | 'Mężczyzna';

export interface Review {
  id: string;
  rating: number;
  text: string;
  patientName: string;
  date: string;
}

export interface PsychologistOffer {
  id: string;
  name: string;
  title: string;
  rating: number;
  ratingCount: number;
  price: number; // in WKT
  age: number;
  tags: string[];
  bio: string;
  specializations: string[];
  diplomas: { name: string; verificationStatus: string }[];
  timeSlots: string[]; // dates like "10.07.2026 o 13:00"
  reviews: Review[];
  avatarLetter: string;
}

export interface PatientOffer {
  id: string;
  name: string;
  age: number;
  gender: Gender;
  title: string;
  description: string;
  date: string;
  avatarLetter: string;
  views?: number;
  responses?: number;
}

export interface ChatMessage {
  id: string;
  senderId: string; // "user" or "other"
  text: string;
  timestamp: string;
}

export interface TherapyNote {
  id: string;
  title: string;
  text: string;
  date: string;
}

export interface Chat {
  id: string;
  contactId: string;
  contactName: string;
  contactRole: UserRole;
  avatarLetter: string;
  lastMessage: string;
  timestamp: string;
  messages: ChatMessage[];
  notes: TherapyNote[];
}

export interface Appointment {
  id: string;
  psychologistId: string;
  psychologistName: string;
  patientName: string;
  dateTime: string; // e.g. "10.07.2026 o 13:00"
  rate: number;
  privateNote?: string;
  status: 'Wolny' | 'Rezerwacja' | 'Zakończone';
}

export interface WalletTransaction {
  id: string;
  type: 'deposit' | 'withdraw' | 'booking' | 'income';
  amount: number;
  title: string;
  date: string;
}

export interface UserProfile {
  name: string;
  surname: string;
  age: number;
  email: string;
  role: UserRole;
  gender: Gender;
  phone: string;
  bio: string;
  balance: number; // in WKT
  specializations: string[];
  defaultPrice: number;
  transactions: WalletTransaction[];
}

export interface Notification {
  id: string;
  text: string;
  date: string;
  read: boolean;
}
