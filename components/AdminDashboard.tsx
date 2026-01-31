
import React from 'react';
import { Shelter, Supplies } from '../types';

interface AdminDashboardProps {
  shelters: Shelter[];
  setShelters: React.Dispatch<React.SetStateAction<Shelter[]>>;
}

export const AdminDashboard: React.FC<AdminDashboardProps> = ({ shelters, setShelters }) => {
  const updateStatus = (id: string, status: 'open' | 'closed') => {
    setShelters(prev => prev.map(s => s.id === id ? { ...s, status } : s));
  };

  const updateOccupancy = (id: string, val: number) => {
    setShelters(prev => prev.map(s => s.id === id ? { ...s, currentOccupancy: Math.max(0, s.currentOccupancy + val) } : s));
  };

  const toggleSupply = (id: string, supply: keyof Supplies) => {
    setShelters(prev => prev.map(s => s.id === id ? { 
      ...s, 
      supplies: { ...s.supplies, [supply]: !s.supplies[supply] } 
    } : s));
  };

  return (
    <div className="space-y-6">
      <div className="bg-white p-6 rounded-xl shadow-sm border">
        <div className="flex items-center justify-between mb-6">
          <h2 className="text-2xl font-bold">Admin Management Console</h2>
          <span className="bg-gray-100 text-gray-600 px-3 py-1 rounded-full text-sm font-medium">
            5 Shelters Active
          </span>
        </div>

        <div className="overflow-x-auto">
          <table className="w-full text-left">
            <thead>
              <tr className="border-b text-gray-400 text-sm uppercase font-semibold">
                <th className="pb-4">Shelter Name</th>
                <th className="pb-4">Status</th>
                <th className="pb-4">Occupancy</th>
                <th className="pb-4">Resources</th>
                <th className="pb-4 text-right">Actions</th>
              </tr>
            </thead>
            <tbody className="divide-y">
              {shelters.map(shelter => (
                <tr key={shelter.id} className="hover:bg-gray-50 transition-colors">
                  <td className="py-4 font-medium">{shelter.name}</td>
                  <td className="py-4">
                    <select 
                      value={shelter.status} 
                      onChange={(e) => updateStatus(shelter.id, e.target.value as any)}
                      className={`px-3 py-1 rounded border text-sm focus:outline-none focus:ring-2 focus:ring-red-500 ${
                        shelter.status === 'open' ? 'bg-green-50 text-green-700' : 'bg-red-50 text-red-700'
                      }`}
                    >
                      <option value="open">Open</option>
                      <option value="closed">Closed</option>
                    </select>
                  </td>
                  <td className="py-4">
                    <div className="flex items-center space-x-2">
                      <button 
                        onClick={() => updateOccupancy(shelter.id, -10)}
                        className="w-6 h-6 flex items-center justify-center rounded border bg-white hover:bg-gray-100 text-xs"
                      >
                        <i className="fas fa-minus"></i>
                      </button>
                      <span className="text-sm font-mono">{shelter.currentOccupancy}/{shelter.totalCapacity}</span>
                      <button 
                         onClick={() => updateOccupancy(shelter.id, 10)}
                        className="w-6 h-6 flex items-center justify-center rounded border bg-white hover:bg-gray-100 text-xs"
                      >
                        <i className="fas fa-plus"></i>
                      </button>
                    </div>
                  </td>
                  <td className="py-4">
                    <div className="flex space-x-2">
                      {(Object.keys(shelter.supplies) as Array<keyof Supplies>).map(supply => (
                        <button
                          key={supply}
                          onClick={() => toggleSupply(shelter.id, supply)}
                          title={supply}
                          className={`w-8 h-8 rounded-full flex items-center justify-center transition-colors ${
                            shelter.supplies[supply] ? 'bg-blue-600 text-white' : 'bg-gray-200 text-gray-400'
                          }`}
                        >
                          <i className={`fas ${
                            supply === 'food' ? 'fa-utensils' : 
                            supply === 'water' ? 'fa-tint' : 
                            supply === 'medical' ? 'fa-first-aid' : 'fa-bolt'
                          } text-xs`}></i>
                        </button>
                      ))}
                    </div>
                  </td>
                  <td className="py-4 text-right">
                    <button className="text-gray-400 hover:text-red-600">
                      <i className="fas fa-edit"></i>
                    </button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
};
