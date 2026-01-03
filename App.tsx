
import React, { useState, useEffect } from 'react';
import { ViewState, MissingPerson, Sighting } from './types';
import { db } from './services/database';
import Layout from './components/Layout';
import HomeView from './views/HomeView';
import PublicPortalView from './views/PublicPortalView';
import AdminDashboardView from './views/AdminDashboardView';
import RegistrationView from './views/RegistrationView';

const App: React.FC = () => {
  const [view, setView] = useState<ViewState>('Home');
  const [missingPeople, setMissingPeople] = useState<MissingPerson[]>([]);
  const [sightings, setSightings] = useState<Sighting[]>([]);

  useEffect(() => {
    refreshData();
  }, []);

  const refreshData = () => {
    setMissingPeople(db.getMissingPersons());
    setSightings(db.getSightings());
  };

  const handleRegister = (person: MissingPerson) => {
    db.saveMissingPerson(person);
    refreshData();
    setView('AdminDashboard');
  };

  const handleSighting = (sighting: Sighting) => {
    db.saveSighting(sighting);
    refreshData();
    setView('PublicPortal');
  };

  const renderView = () => {
    switch (view) {
      case 'Home':
        return <HomeView setView={setView} />;
      case 'PublicPortal':
        return <PublicPortalView onReport={handleSighting} missingPeople={missingPeople} />;
      case 'AdminDashboard':
        return <AdminDashboardView 
                  missingPeople={missingPeople} 
                  sightings={sightings} 
                  onRegisterRequest={() => setView('Registration')} 
                />;
      case 'Registration':
        return <RegistrationView onComplete={handleRegister} onCancel={() => setView('AdminDashboard')} />;
      default:
        return <HomeView setView={setView} />;
    }
  };

  return (
    <Layout currentView={view} setView={setView}>
      {renderView()}
    </Layout>
  );
};

export default App;
