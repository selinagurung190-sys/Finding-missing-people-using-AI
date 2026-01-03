
import React from 'react';
import { ViewState } from '../types';

interface HomeViewProps {
  setView: (view: ViewState) => void;
}

const HomeView: React.FC<HomeViewProps> = ({ setView }) => {
  return (
    <div className="space-y-12">
      <section className="text-center py-12 px-4 bg-white rounded-3xl shadow-sm border border-slate-100">
        <h1 className="text-4xl md:text-6xl font-extrabold text-slate-900 mb-6 tracking-tight">
          Find Missing People with <span className="text-indigo-600">AI</span>
        </h1>
        <p className="text-xl text-slate-600 max-w-2xl mx-auto mb-10 leading-relaxed">
          Leveraging cutting-edge computer vision and Google Gemini AI to help authorities and NGOs track sightings and reconnect families faster than ever.
        </p>
        <div className="flex flex-col sm:flex-row justify-center gap-4">
          <button 
            onClick={() => setView('PublicPortal')}
            className="px-8 py-4 bg-indigo-600 text-white rounded-2xl font-bold shadow-xl hover:bg-indigo-700 transform transition hover:-translate-y-1 active:translate-y-0"
          >
            Report a Sighting
          </button>
          <button 
            onClick={() => setView('AdminDashboard')}
            className="px-8 py-4 bg-slate-900 text-white rounded-2xl font-bold shadow-xl hover:bg-slate-800 transform transition hover:-translate-y-1 active:translate-y-0"
          >
            Admin Dashboard
          </button>
        </div>
      </section>

      <section className="grid grid-cols-1 md:grid-cols-3 gap-8">
        {[
          {
            title: 'Instant AI Matching',
            desc: 'Our Gemini-powered engine analyzes facial features and geometric markers in seconds.',
            icon: 'M13 10V3L4 14h7v7l9-11h-7z',
            color: 'bg-amber-100 text-amber-600'
          },
          {
            title: 'Secure Registry',
            desc: 'Encrypted database of missing persons managed by verified administrators and NGOs.',
            icon: 'M9 12l2 2 4-4m5.618-4.016A11.955 11.955 0 0112 2.944a11.955 11.955 0 01-8.618 3.04A12.02 12.02 0 003 9c0 5.591 3.824 10.29 9 11.622 5.176-1.332 9-6.03 9-11.622 0-1.042-.133-2.052-.382-3.016z',
            color: 'bg-blue-100 text-blue-600'
          },
          {
            title: 'Community Driven',
            desc: 'Mobile-friendly portal allows public citizens to upload photos of potential sightings instantly.',
            icon: 'M17 20h5v-2a3 3 0 00-5.356-1.857M17 20H7m10 0v-2c0-.656-.126-1.283-.356-1.857M7 20H2v-2a3 3 0 015.356-1.857M7 20v-2c0-.656.126-1.283.356-1.857m0 0a5.002 5.002 0 019.288 0M15 7a3 3 0 11-6 0 3 3 0 016 0zm6 3a2 2 0 11-4 0 2 2 0 014 0zM7 10a2 2 0 11-4 0 2 2 0 014 0z',
            color: 'bg-green-100 text-green-600'
          }
        ].map((item, i) => (
          <div key={i} className="bg-white p-8 rounded-3xl shadow-sm border border-slate-100 flex flex-col items-center text-center">
            <div className={`p-4 rounded-2xl mb-6 ${item.color}`}>
              <svg className="w-8 h-8" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d={item.icon} />
              </svg>
            </div>
            <h3 className="text-xl font-bold text-slate-900 mb-3">{item.title}</h3>
            <p className="text-slate-500 leading-relaxed">{item.desc}</p>
          </div>
        ))}
      </section>

      <section className="bg-indigo-600 rounded-3xl p-8 md:p-12 text-white overflow-hidden relative">
        <div className="relative z-10 flex flex-col md:flex-row items-center justify-between gap-8">
          <div className="max-w-xl">
            <h2 className="text-3xl font-bold mb-4">Urgent: Help us identify sightings</h2>
            <p className="text-indigo-100 text-lg mb-6">
              Every second counts. If you see someone you suspect might be missing, please use our public portal to upload a photo. AI will do the initial check immediately.
            </p>
            <button 
              onClick={() => setView('PublicPortal')}
              className="px-6 py-3 bg-white text-indigo-600 rounded-xl font-bold hover:bg-slate-50 transition shadow-lg"
            >
              Start Sighting Report
            </button>
          </div>
          <div className="w-full md:w-1/3 flex justify-center">
             <div className="bg-white/10 backdrop-blur-md rounded-2xl p-4 border border-white/20">
                <div className="animate-pulse flex space-x-4">
                  <div className="rounded-full bg-indigo-200 h-12 w-12"></div>
                  <div className="flex-1 space-y-4 py-1">
                    <div className="h-4 bg-indigo-200 rounded w-3/4"></div>
                    <div className="space-y-2">
                      <div className="h-4 bg-indigo-200 rounded"></div>
                      <div className="h-4 bg-indigo-200 rounded w-5/6"></div>
                    </div>
                  </div>
                </div>
                <div className="mt-4 text-xs text-indigo-100 text-center font-mono">SCANNING DATABASE...</div>
             </div>
          </div>
        </div>
      </section>
    </div>
  );
};

export default HomeView;
