
import React, { useState, useRef } from 'react';
import { Sighting, MissingPerson } from '../types';
import { analyzeSighting } from '../services/geminiService';

interface PublicPortalViewProps {
  onReport: (sighting: Sighting) => void;
  missingPeople: MissingPerson[];
}

const PublicPortalView: React.FC<PublicPortalViewProps> = ({ onReport, missingPeople }) => {
  const [step, setStep] = useState(1);
  const [loading, setLoading] = useState(false);
  const [photo, setPhoto] = useState<string | null>(null);
  const [formData, setFormData] = useState({
    reporterName: '',
    contactInfo: '',
    location: '',
  });
  const fileInputRef = useRef<HTMLInputElement>(null);

  const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file) {
      const reader = new FileReader();
      reader.onloadend = () => {
        setPhoto(reader.result as string);
        setStep(2);
      };
      reader.readAsDataURL(file);
    }
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!photo) return;

    setLoading(true);
    try {
      const result = await analyzeSighting(photo, missingPeople);
      
      const newSighting: Sighting = {
        id: Math.random().toString(36).substr(2, 9),
        personId: result.matchId || undefined,
        reporterName: formData.reporterName,
        contactInfo: formData.contactInfo,
        location: formData.location,
        timestamp: Date.now(),
        photoBase64: photo,
        aiMatchScore: result.score,
        aiAnalysis: result.analysis,
      };
      
      onReport(newSighting);
      alert(result.score > 70 
        ? "Report Submitted. Our AI flagged this as a potential match! Authorities have been notified." 
        : "Report Submitted successfully. Thank you for your help.");
      
      // Reset
      setStep(1);
      setPhoto(null);
      setFormData({ reporterName: '', contactInfo: '', location: '' });
    } catch (err) {
      alert("Error analyzing photo. Please try again.");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="max-w-2xl mx-auto">
      <div className="bg-white rounded-3xl shadow-xl border border-slate-100 overflow-hidden">
        <div className="bg-indigo-600 p-8 text-white text-center">
          <h2 className="text-3xl font-bold mb-2">Report a Sighting</h2>
          <p className="text-indigo-100">Upload a photo to help us find missing persons.</p>
        </div>

        <div className="p-8">
          {step === 1 ? (
            <div className="space-y-6">
              <div 
                onClick={() => fileInputRef.current?.click()}
                className="group cursor-pointer aspect-square bg-slate-50 border-4 border-dashed border-slate-200 rounded-3xl flex flex-col items-center justify-center transition-all hover:border-indigo-400 hover:bg-indigo-50"
              >
                <div className="w-20 h-20 bg-white rounded-2xl shadow-sm flex items-center justify-center mb-4 group-hover:scale-110 transition duration-300">
                  <svg className="w-10 h-10 text-indigo-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 9a2 2 0 012-2h.93a2 2 0 001.664-.89l.812-1.22A2 2 0 0110.07 4h3.86a2 2 0 011.664.89l.812 1.22A2 2 0 0018.07 7H19a2 2 0 012 2v9a2 2 0 01-2 2H5a2 2 0 01-2-2V9z" />
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 13a3 3 0 11-6 0 3 3 0 016 0z" />
                  </svg>
                </div>
                <p className="text-lg font-bold text-slate-900 mb-1">Take or Upload Photo</p>
                <p className="text-slate-500">Ensure the face is clearly visible</p>
                <input ref={fileInputRef} type="file" accept="image/*" capture="environment" className="hidden" onChange={handleFileChange} />
              </div>

              <div className="bg-amber-50 p-4 rounded-2xl flex gap-3 border border-amber-100">
                <svg className="w-6 h-6 text-amber-500 shrink-0" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 9v2m0 4h.01m-6.938 4h13.856c1.54 0 2.502-1.667 1.732-3L13.732 4c-.77-1.333-2.694-1.333-3.464 0L3.34 16c-.77 1.333.192 3 1.732 3z" />
                </svg>
                <p className="text-sm text-amber-800">
                  Your identity remains protected. We use this data only for searching for missing persons.
                </p>
              </div>
            </div>
          ) : (
            <form onSubmit={handleSubmit} className="space-y-6">
              <div className="relative group">
                <img src={photo!} alt="Preview" className="w-full h-64 object-cover rounded-2xl shadow-md" />
                <button 
                  type="button" 
                  onClick={() => setStep(1)}
                  className="absolute top-4 right-4 bg-white/90 backdrop-blur-md p-2 rounded-full shadow-lg text-slate-600 hover:text-indigo-600 transition"
                >
                  <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M11 5H6a2 2 0 00-2 2v11a2 2 0 002 2h11a2 2 0 002-2v-5m-1.414-9.414a2 2 0 112.828 2.828L11.828 15H9v-2.828l8.586-8.586z" />
                  </svg>
                </button>
              </div>

              <div className="space-y-4">
                <div>
                  <label className="block text-sm font-semibold text-slate-700 mb-1">Where did you see them?</label>
                  <input 
                    required
                    type="text" 
                    className="w-full px-4 py-3 rounded-xl border border-slate-200 focus:ring-2 focus:ring-indigo-500 outline-none transition"
                    placeholder="Location, street or landmark"
                    value={formData.location}
                    onChange={e => setFormData({...formData, location: e.target.value})}
                  />
                </div>
                <div>
                  <label className="block text-sm font-semibold text-slate-700 mb-1">Your Name (Optional)</label>
                  <input 
                    type="text" 
                    className="w-full px-4 py-3 rounded-xl border border-slate-200 focus:ring-2 focus:ring-indigo-500 outline-none transition"
                    placeholder="Anonymous"
                    value={formData.reporterName}
                    onChange={e => setFormData({...formData, reporterName: e.target.value})}
                  />
                </div>
                <div>
                  <label className="block text-sm font-semibold text-slate-700 mb-1">Contact Info (For follow-up)</label>
                  <input 
                    required
                    type="text" 
                    className="w-full px-4 py-3 rounded-xl border border-slate-200 focus:ring-2 focus:ring-indigo-500 outline-none transition"
                    placeholder="Phone number or email"
                    value={formData.contactInfo}
                    onChange={e => setFormData({...formData, contactInfo: e.target.value})}
                  />
                </div>
              </div>

              <div className="flex gap-4 pt-4">
                 <button 
                  type="submit" 
                  disabled={loading}
                  className={`flex-1 py-4 bg-indigo-600 text-white rounded-2xl font-bold shadow-xl flex items-center justify-center gap-2 ${loading ? 'opacity-70 cursor-not-allowed' : 'hover:bg-indigo-700 transition transform hover:-translate-y-1'}`}
                >
                  {loading ? (
                    <>
                      <svg className="animate-spin h-5 w-5 text-white" fill="none" viewBox="0 0 24 24">
                        <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4"></circle>
                        <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"></path>
                      </svg>
                      AI Cross-Referencing...
                    </>
                  ) : 'Submit Report'}
                </button>
              </div>
            </form>
          )}
        </div>
      </div>

      <div className="mt-8 text-center text-slate-500 text-sm">
        <p>Your contribution helps make communities safer.</p>
        <div className="flex justify-center gap-4 mt-2">
          <span className="flex items-center gap-1"><div className="w-2 h-2 rounded-full bg-green-500"></div> Active Matching</span>
          <span className="flex items-center gap-1"><div className="w-2 h-2 rounded-full bg-blue-500"></div> End-to-End Encryption</span>
        </div>
      </div>
    </div>
  );
};

export default PublicPortalView;
