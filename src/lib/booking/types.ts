export type AgeGroup = 'adult' | 'child' | 'family' | 'all';
export type BookingType = 'adult' | 'minor';
export type BookingStatus = 'confirmed' | 'cancelled_by_user' | 'cancelled_by_admin';

export interface Activity {
  id: string;
  name: string;
  description: string | null;
  duration_minutes: number;
  max_participants: number;
  min_age: number | null;
  max_age: number | null;
  age_group: AgeGroup;
  active: number;
}

export interface TimeSlot {
  id: string;
  activity_id: string;
  starts_at: string;
  capacity_total: number;
  capacity_remaining: number;
  active: number;
  activity_name?: string;
}

export interface Participant {
  id: string;
  booking_id: string;
  full_name: string;
  birth_date: string | null;
  is_minor: number;
}

export interface Booking {
  id: string;
  time_slot_id: string;
  status: BookingStatus;
  booking_type: BookingType;
  contact_name: string;
  contact_email: string;
  contact_phone: string | null;
  guardian_name: string | null;
  guardian_email: string | null;
  consent_accepted: number;
  access_token: string;
  created_at: string;
  cancelled_at: string | null;
}
