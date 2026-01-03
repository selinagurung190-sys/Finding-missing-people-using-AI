
import React, { useState } from 'react';
import { MissingPerson, Sighting } from '../types';

interface AdminDashboardViewProps {
  missingPeople: MissingPerson[];
  sightings: Sighting[];
  onRegisterRequest: () => void;
}

const AdminDashboardView: React.FC<AdminDashboardViewProps> = ({ missingPeople, sightings, onRegisterRequest }) => {
  const [activeTab, setActiveTab] = useState<'cases' | 'sightings'>('cases');

  return (
    <div className="space-y-8">
      <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-4">
        <div>
          <h1 className="text-3xl font-bold text-slate-900">Admin Control Center</h1>
          <p className="text-slate-500">Manage missing person cases and evaluate AI-flagged sightings.</p>
        </div>
        <button 
          onClick={onRegisterRequest}
          className="px-6 py-3 bg-indigo-600 text-white rounded-xl font-bold shadow-lg hover:bg-indigo-700 transition flex items-center gap-2"
        >
          <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 4v16m8-8H4" />
          </svg>
          Register New Case
        </button>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
        {[
          { label: 'Total Cases', value: missingPeople.length, color: 'text-indigo-600' },
          { label: 'Active Sightings', value: sightings.length, color: 'text-amber-600' },
          { label: 'Recent Matches', value: sightings.filter(s => s.aiMatchScore > 80).length, color: 'text-green-600' },
          { label: 'Pending Cases', value: missingPeople.filter(p => p.status === 'Missing').length, color: 'text-red-600' }
        ].map((stat, i) => (
          <div key={i} className="bg-white p-6 rounded-3xl shadow-sm border border-slate-100">
            <p className="text-sm font-semibold text-slate-400 mb-1 uppercase tracking-wider">{stat.label}</p>
            <p className={`text-4xl font-bold ${stat.color}`}>{stat.value}</p>
          </div>
        ))}
      </div>

      <div className="bg-white rounded-3xl shadow-sm border border-slate-100 overflow-hidden">
        <div className="flex border-b border-slate-100">
          <button 
            onClick={() => setActiveTab('cases')}
            className={`px-8 py-4 font-bold transition ${activeTab === 'cases' ? 'text-indigo-600 border-b-2 border-indigo-600 bg-indigo-50/30' : 'text-slate-400 hover:text-slate-600'}`}
          >
            Registered Cases
          </button>
          <button 
            onClick={() => setActiveTab('sightings')}
            className={`px-8 py-4 font-bold transition ${activeTab === 'sightings' ? 'text-indigo-600 border-b-2 border-indigo-600 bg-indigo-50/30' : 'text-slate-400 hover:text-slate-600'}`}
          >
            AI Sightings Feed
          </button>
        </div>

        <div className="p-4">
          {activeTab === 'cases' ? (
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              {missingPeople.length === 0 ? (
                <div className="col-span-full py-20 text-center text-slate-400">
                  <svg className="w-16 h-16 mx-auto mb-4 opacity-20" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1} d="M19 11H5m14 0a2 2 0 012 2v6a2 2 0 01-2 2H5a2 2 0 01-2-2v-6a2 2 0 012-2m14 0V9a2 2 0 00-2-2M5 11V9a2 2 0 012-2m0 0V5a2 2 0 012-2h6a2 2 0 012 2v2M7 7h10" />
                  </svg>
                  No registered cases found.
                </div>
              ) : (
                missingPeople.map(person => (
                  <div key={person.id} className="group border border-slate-100 rounded-2xl overflow-hidden hover:shadow-md transition">
                    <div className="h-48 overflow-hidden relative">
                      <img src={person.photoBase64} alt={person.name} className="w-full h-full object-cover group-hover:scale-105 transition duration-500" />
                      <div className="absolute top-4 right-4 bg-red-500 text-white text-[10px] font-bold px-2 py-1 rounded-full uppercase">
                        {person.status}
                      </div>
                    </div>
                    <div className="p-4">
                      <h3 className="font-bold text-slate-900 mb-1">{person.name}</h3>
                      <p className="text-xs text-slate-500 mb-3 flex items-center gap-1">
                        <svg className="w-3 h-3" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z" />
                          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 11a3 3 0 11-6 0 3 3 0 016 0z" />
                        </svg>
                        {person.lastSeenLocation}
                      </p>
                      <div className="text-xs text-slate-400 line-clamp-2 italic">
                        {person.description}
                      </div>
                    </div>
                  </div>
                ))
              )}
            </div>
          ) : (
            <div className="space-y-4">
               {sightings.length === 0 ? (
                 <div className="py-20 text-center text-slate-400">
                    No sightings reported yet.
                 </div>
               ) : (
                 sightings.sort((a, b) => b.timestamp - a.timestamp).map(sighting => {
                   const matchedPerson = missingPeople.find(p => p.id === sighting.personId);
                   const isHighConfidence = sighting.aiMatchScore > 80;

                   return (
                     <div key={sighting.id} className={`flex flex-col md:flex-row bg-white border rounded-3xl overflow-hidden ${isHighConfidence ? 'border-amber-400 ring-2 ring-amber-100 shadow-xl' : 'border-slate-100 shadow-sm'}`}>
                        <div className="w-full md:w-48 h-48 md:h-auto shrink-0 relative">
                          <img src={sighting.photoBase64} alt="Sighting" className="w-full h-full object-cover" />
                          <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent flex items-end p-3">
                            <span className="text-white text-[10px] font-bold bg-indigo-600 px-2 py-1 rounded">SIGHTING PHOTO</span>
                          </div>
                        </div>

                        <div className="p-6 flex-1">
                           <div className="flex flex-col md:flex-row justify-between gap-4 mb-4">
                              <div>
                                <div className="flex items-center gap-2 mb-1">
                                  <h4 className="font-bold text-slate-900">Reported by {sighting.reporterName}</h4>
                                  <span className={`px-2 py-0.5 rounded text-[10px] font-bold ${isHighConfidence ? 'bg-amber-100 text-amber-700' : 'bg-slate-100 text-slate-500'}`}>
                                    MATCH CONFIDENCE: {sighting.aiMatchScore}%
                                  </span>
                                </div>
                                <p className="text-xs text-slate-400 flex items-center gap-1">
                                  <svg className="w-3 h-3" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z" />
                                  </svg>
                                  {new Date(sighting.timestamp).toLocaleString()} • {sighting.location}
                                </p>
                              </div>
                              {matchedPerson && (
                                <div className="flex items-center gap-3 bg-slate-50 p-2 rounded-xl border border-slate-100">
                                  <img src={matchedPerson.photoBase64} alt="Matched" className="w-10 h-10 rounded-lg object-cover" />
                                  <div className="pr-2">
                                    <p className="text-[10px] font-bold text-slate-400 uppercase tracking-tight">Potentially Match With</p>
                                    <p className="text-sm font-bold text-indigo-600">{matchedPerson.name}</p>
                                  </div>
                                </div>
                              )}
                           </div>

                           <div className="bg-slate-50 p-4 rounded-2xl border border-slate-100 mb-4">
                              <p className="text-xs font-bold text-slate-400 uppercase mb-2 flex items-center gap-1">
                                <svg className="w-4 h-4 text-indigo-500" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9.663 17h4.673M12 3v1m6.364 1.636l-.707.707M21 12h-1M4 12H3m3.343-5.657l-.707-.707m2.828 9.9a5 5 0 117.072 0l-.548.547A3.374 3.374 0 0014 18.469V19a2 2 0 11-4 0v-.531c0-.895-.356-1.754-.988-2.386l-.548-.547z" />
                                </svg>
                                AI Analysis
                              </p>
                              <p className="text-sm text-slate-600 leading-relaxed italic">
                                "{sighting.aiAnalysis}"
                              </p>
                           </div>

                           <div className="flex gap-2">
                             <button className="px-4 py-2 bg-slate-900 text-white text-xs font-bold rounded-lg hover:bg-slate-800 transition">Contact Reporter</button>
                             <button className="px-4 py-2 bg-indigo-50 text-indigo-600 text-xs font-bold rounded-lg hover:bg-indigo-100 transition">Update Status</button>
                           </div>
                        </div>
                     </div>
                   );
                 })
               )}
            </div>
          )}
        </div>
      </div>
    </div>
  );
};

export default AdminDashboardView;
