
import { Shelter, Alert } from './types';

export const INITIAL_SHELTERS: Shelter[] = [
  {
    id: '1',
    name: 'Central High Community Center',
    address: '123 Main St, Cityville',
    lat: 40.7128,
    lng: -74.0060,
    status: 'open',
    totalCapacity: 500,
    currentOccupancy: 342,
    supplies: { food: true, water: true, medical: true, power: true },
    safetyScore: 95,
    suitableFor: ['flood', 'earthquake', 'cyclone'],
    description: 'Main city hub with medical staff and backup generators.'
  },
  {
    id: '2',
    name: 'Hilltop Sports Complex',
    address: '45 Ridge Rd, Cityville',
    lat: 40.7300,
    lng: -73.9850,
    status: 'open',
    totalCapacity: 800,
    currentOccupancy: 780,
    supplies: { food: true, water: true, medical: false, power: true },
    safetyScore: 88,
    suitableFor: ['flood', 'tsunami'],
    description: 'High elevation facility, safe from coastal surges.'
  },
  {
    id: '3',
    name: 'Old Town Library',
    address: '88 Library Ln, Cityville',
    lat: 40.7000,
    lng: -74.0200,
    status: 'closed',
    totalCapacity: 200,
    currentOccupancy: 0,
    supplies: { food: false, water: false, medical: false, power: false },
    safetyScore: 40,
    suitableFor: ['fire'],
    description: 'Under renovation, currently unsafe for occupancy.'
  },
  {
    id: '4',
    name: 'Westside Transit Hub',
    address: '200 West Ave, Cityville',
    lat: 40.7100,
    lng: -74.0500,
    status: 'open',
    totalCapacity: 1200,
    currentOccupancy: 210,
    supplies: { food: false, water: true, medical: true, power: false },
    safetyScore: 70,
    suitableFor: ['cyclone', 'earthquake'],
    description: 'Large area, primarily used for temporary transit.'
  },
  {
    id: '5',
    name: 'St. Mary’s Shelter',
    address: '15 Church St, Cityville',
    lat: 40.7250,
    lng: -74.0150,
    status: 'open',
    totalCapacity: 150,
    currentOccupancy: 45,
    supplies: { food: true, water: true, medical: true, power: true },
    safetyScore: 92,
    suitableFor: ['flood', 'cyclone', 'fire'],
    description: 'Small but well-equipped local parish shelter.'
  }
];

export const INITIAL_ALERTS: Alert[] = [
  {
    id: 'a1',
    type: 'danger',
    message: 'Flash Flood Warning: Move to higher ground immediately in the Downtown area.',
    timestamp: new Date().toISOString()
  },
  {
    id: 'a2',
    type: 'warning',
    message: 'Heavy rain expected to continue for the next 6 hours.',
    timestamp: new Date().toISOString()
  }
];
