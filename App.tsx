
import React, { useState, useEffect, useCallback } from 'react';
import { Layout } from './components/Layout';
import { ShelterCard } from './components/ShelterCard';
import { AdminDashboard } from './components/AdminDashboard';
import { Shelter, DisasterType, UserLocation, Alert } from './types';
import { INITIAL_SHELTERS, INITIAL_ALERTS } from './constants';
import { getAIRecomeendation } from './services/geminiService';

const App: React.FC = () => {
  const [activeTab, setActiveTab] = useState<'user' | 'admin'>('user');
  const [shelters, setShelters] = useState<Shelter[]>(INITIAL_SHELTERS);
  const [alerts, setAlerts] = useState<Alert[]>(INITIAL_ALERTS);
  const [disasterType, setDisasterType] = useState<DisasterType>('flood');
  const [userLocation, setUserLocation] = useState<UserLocation | null>(null);
  const [aiRec, setAiRec] = useState<string | null>(null);
  const [loadingAi, setLoadingAi] = useState(false);
  const [searchTerm, setSearchTerm] = useState('');

  // Geolocation detection
  useEffect(() => {
    if ("geolocation" in navigator) {
      navigator.geolocation.getCurrentPosition(
        (pos) => {
          setUserLocation({ lat: pos.coords.latitude, lng: pos.coords.longitude });
        },
        (err) => console.warn("Location permission denied. Using default values.")
      );
    }
  }, []);

  const handleAIRec = useCallback(async () => {
    setLoadingAi(true);
    try {
      const rec = await getAIRecomeendation(shelters, userLocation, disasterType);
      setAiRec(rec);
    } catch (err) {
      setAiRec("Unable to connect to AI assistant. Please manually review the list below.");
    } finally {
      setLoadingAi(false);
    }
  }, [shelters, userLocation, disasterType]);

  const filteredShelters = shelters.filter(s => 
    s.name.toLowerCase().includes(searchTerm.toLowerCase()) || 
    s.address.toLowerCase().includes(searchTerm.toLowerCase())
  );

  return (
    <Layout activeTab={activeTab} setActiveTab={setActiveTab}>
      {activeTab === 'user' ? (
        <div className="space-y-8 animate-in fade-in duration-500">
          
          {/* Emergency Alert Section */}
          <div className="space-y-3">
            {alerts.map(alert => (
              <div 
                key={alert.id} 
                className={`p-4 rounded-xl border-l-4 flex items-start space-x-3 shadow-sm ${
                  alert.type === 'danger' ? 'bg-red-50 border-red-500 text-red-800' : 
                  alert.type === 'warning' ? 'bg-yellow-50 border-yellow-500 text-yellow-800' : 
                  'bg-blue-50 border-blue-500 text-blue-800'
                }`}
              >
                <i className={`fas ${
                  alert.type === 'danger' ? 'fa-exclamation-triangle' : 
                  alert.type === 'warning' ? 'fa-info-circle' : 'fa-bullhorn'
                } mt-1`}></i>
                <div>
                  <p className="font-bold">Emergency Alert</p>
                  <p className="text-sm">{alert.message}</p>
                </div>
              </div>
            ))}
          </div>

          {/* AI Recommendation Engine */}
          <div className="bg-white rounded-2xl shadow-md overflow-hidden border border-purple-100">
            <div className="bg-gradient-to-r from-purple-600 to-blue-600 p-4 text-white flex items-center justify-between">
              <div className="flex items-center space-x-3">
                <i className="fas fa-robot text-2xl animate-pulse"></i>
                <div>
                  <h2 className="font-bold text-lg">AI Smart Advisor</h2>
                  <p className="text-xs text-purple-100">Analyzing real-time capacity and safety</p>
                </div>
              </div>
              <div className="flex items-center space-x-2">
                <select 
                  value={disasterType}
                  onChange={(e) => setDisasterType(e.target.value as DisasterType)}
                  className="bg-white/20 border border-white/30 text-white text-xs rounded px-2 py-1 outline-none"
                >
                  <option value="flood" className="text-black">Flood</option>
                  <option value="cyclone" className="text-black">Cyclone</option>
                  <option value="earthquake" className="text-black">Earthquake</option>
                  <option value="tsunami" className="text-black">Tsunami</option>
                  <option value="fire" className="text-black">Fire</option>
                </select>
                <button 
                  onClick={handleAIRec}
                  disabled={loadingAi}
                  className="bg-white text-purple-700 px-4 py-1.5 rounded-lg text-sm font-bold hover:bg-purple-50 transition-colors disabled:opacity-50"
                >
                  {loadingAi ? 'Thinking...' : 'Get Advice'}
                </button>
              </div>
            </div>
            <div className="p-6">
              {aiRec ? (
                <div className="prose prose-sm max-w-none text-gray-700 leading-relaxed italic">
                  "{aiRec}"
                </div>
              ) : (
                <div className="text-center py-4 text-gray-400">
                  <p className="text-sm">Select disaster type and click 'Get Advice' for a smart recommendation based on your current context.</p>
                </div>
              )}
            </div>
          </div>

          {/* Search & Stats */}
          <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
            <div className="relative flex-grow max-w-md">
              <i className="fas fa-search absolute left-3 top-1/2 -translate-y-1/2 text-gray-400"></i>
              <input 
                type="text" 
                placeholder="Search by name or street..."
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
                className="w-full pl-10 pr-4 py-2 rounded-xl border border-gray-200 focus:ring-2 focus:ring-red-500 outline-none transition-all"
              />
            </div>
            <div className="flex space-x-4">
              <div className="bg-white px-4 py-2 rounded-xl border shadow-sm text-center">
                <p className="text-[10px] text-gray-400 uppercase font-bold tracking-widest">Total Open</p>
                <p className="text-xl font-black text-green-600">{shelters.filter(s => s.status === 'open').length}</p>
              </div>
              <div className="bg-white px-4 py-2 rounded-xl border shadow-sm text-center">
                <p className="text-[10px] text-gray-400 uppercase font-bold tracking-widest">Available Spots</p>
                <p className="text-xl font-black text-blue-600">
                  {shelters.reduce((acc, s) => acc + (s.status === 'open' ? s.totalCapacity - s.currentOccupancy : 0), 0)}
                </p>
              </div>
            </div>
          </div>

          {/* Shelter Grid */}
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {filteredShelters.map(shelter => (
              <ShelterCard key={shelter.id} shelter={shelter} />
            ))}
          </div>

          {filteredShelters.length === 0 && (
            <div className="text-center py-20 bg-white rounded-2xl border-2 border-dashed border-gray-200">
              <i className="fas fa-search-location text-5xl text-gray-200 mb-4"></i>
              <p className="text-gray-500">No shelters found matching your search.</p>
            </div>
          )}
        </div>
      ) : (
        <AdminDashboard shelters={shelters} setShelters={setShelters} />
      )}
    </Layout>
  );
};

export default App;
