
import React from 'react';
import { Shelter } from '../types';

interface ShelterCardProps {
  shelter: Shelter;
  distance?: number;
}

export const ShelterCard: React.FC<ShelterCardProps> = ({ shelter, distance }) => {
  const occupancyRate = (shelter.currentOccupancy / shelter.totalCapacity) * 100;
  const isFull = occupancyRate >= 95;
  const isClosed = shelter.status === 'closed';

  return (
    <div className={`bg-white rounded-xl shadow-sm border overflow-hidden transition-all hover:shadow-md ${isClosed ? 'opacity-75 grayscale' : ''}`}>
      <div className="p-4">
        <div className="flex justify-between items-start mb-2">
          <h3 className="text-lg font-bold text-gray-900 leading-tight">{shelter.name}</h3>
          <span className={`px-2 py-1 rounded text-xs font-bold uppercase tracking-wider ${
            isClosed ? 'bg-gray-200 text-gray-700' : isFull ? 'bg-red-100 text-red-700' : 'bg-green-100 text-green-700'
          }`}>
            {isClosed ? 'Closed' : isFull ? 'Near Full' : 'Open'}
          </span>
        </div>
        
        <p className="text-sm text-gray-500 mb-4">
          <i className="fas fa-map-marker-alt mr-1.5 text-gray-400"></i>
          {shelter.address} {distance !== undefined && `• ${distance.toFixed(2)} km`}
        </p>

        <div className="space-y-3">
          <div>
            <div className="flex justify-between text-xs mb-1">
              <span className="font-semibold text-gray-700">Capacity</span>
              <span>{shelter.currentOccupancy} / {shelter.totalCapacity}</span>
            </div>
            <div className="w-full bg-gray-200 rounded-full h-2">
              <div 
                className={`h-2 rounded-full transition-all duration-500 ${
                  occupancyRate > 90 ? 'bg-red-500' : occupancyRate > 60 ? 'bg-orange-400' : 'bg-green-500'
                }`}
                style={{ width: `${Math.min(occupancyRate, 100)}%` }}
              ></div>
            </div>
          </div>

          <div className="grid grid-cols-2 gap-2">
            <div className={`flex items-center text-xs p-1.5 rounded ${shelter.supplies.food ? 'bg-blue-50 text-blue-700' : 'bg-gray-50 text-gray-400'}`}>
              <i className="fas fa-utensils mr-2"></i> Food
            </div>
            <div className={`flex items-center text-xs p-1.5 rounded ${shelter.supplies.water ? 'bg-blue-50 text-blue-700' : 'bg-gray-50 text-gray-400'}`}>
              <i className="fas fa-tint mr-2"></i> Water
            </div>
            <div className={`flex items-center text-xs p-1.5 rounded ${shelter.supplies.medical ? 'bg-blue-50 text-blue-700' : 'bg-gray-50 text-gray-400'}`}>
              <i className="fas fa-first-aid mr-2"></i> Medical
            </div>
            <div className={`flex items-center text-xs p-1.5 rounded ${shelter.supplies.power ? 'bg-blue-50 text-blue-700' : 'bg-gray-50 text-gray-400'}`}>
              <i className="fas fa-bolt mr-2"></i> Power
            </div>
          </div>
        </div>

        <div className="mt-4 pt-4 border-t flex items-center justify-between">
          <div className="flex space-x-1">
             {shelter.suitableFor.map(type => (
               <span key={type} className="text-[10px] bg-gray-100 text-gray-600 px-1.5 py-0.5 rounded capitalize">
                 {type}
               </span>
             ))}
          </div>
          <div className="flex items-center text-sm font-bold text-yellow-600">
            <i className="fas fa-star mr-1"></i>
            {shelter.safetyScore}
          </div>
        </div>
      </div>
    </div>
  );
};
