export type Role = 'passenger' | 'driver' | 'admin';
export type Language = 'en' | 'hi';
export type VehicleType = 'car' | 'bike';

export interface User {
  id: string;
  name: string;
  phone: string;
  avatar: string;
  rating: number;
  tripsCount: number;
  isVerified: boolean;
  kycStatus: 'unverified' | 'pending' | 'verified';
  vehicle?: {
    model: string;
    number: string;
    color: string;
    type: VehicleType;
  };
}

export interface Ride {
  id: string;
  driverId: string;
  driverName: string;
  driverAvatar: string;
  driverRating: number;
  driverIsVerified: boolean;
  driverTripsCount: number;
  vehicleType: VehicleType;
  vehicleModel: string;
  vehicleNumber: string;
  vehicleColor: string;
  from: string;
  to: string;
  fromEn: string;
  toEn: string;
  fromHi: string;
  toHi: string;
  time: string;
  date: string;
  price: number;
  seatsTotal: number;
  seatsAvailable: number;
  womenOnly: boolean;
  largeLuggage: boolean;
  extraHelmet?: boolean;
  acAvailable?: boolean;
  musicSystem?: boolean;
  distanceKm: number;
  durationMin: number;
  nearbyPickupEn?: string;
  nearbyPickupHi?: string;
  nearbyPickupDistanceEn?: string;
  nearbyPickupDistanceHi?: string;
  stopovers?: string[];
  status: 'active' | 'completed' | 'cancelled';
}

export interface Message {
  id: string;
  senderId: string;
  text: string;
  timestamp: string;
}

export interface ChatThread {
  id: string;
  rideId: string;
  driverId: string;
  passengerId: string;
  driverName: string;
  driverAvatar: string;
  passengerName: string;
  messages: Message[];
}

export interface Transaction {
  id: string;
  type: 'credit' | 'debit';
  amount: number;
  titleEn: string;
  titleHi: string;
  date: string;
  status: 'success' | 'pending' | 'failed';
}

export interface Notification {
  id: string;
  titleEn: string;
  titleHi: string;
  descEn: string;
  descHi: string;
  time: string;
  read: boolean;
  type: 'booking' | 'payment' | 'chat' | 'system';
}
