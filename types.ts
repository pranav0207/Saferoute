
export type DisasterType = 'flood' | 'cyclone' | 'tsunami' | 'earthquake' | 'fire';

export interface Supplies {
  food: boolean;
  water: boolean;
  medical: boolean;
  power: boolean;
}

export interface Shelter {
  id: string;
  name: string;
  address: string;
  lat: number;
  lng: number;
  status: 'open' | 'closed';
  totalCapacity: number;
  currentOccupancy: number;
  supplies: Supplies;
  safetyScore: number; // 0 - 100
  suitableFor: DisasterType[];
  description: string;
}

export interface UserLocation {
  lat: number;
  lng: number;
}

export interface Alert {
  id: string;
  type: 'danger' | 'warning' | 'info';
  message: string;
  timestamp: string;
}
