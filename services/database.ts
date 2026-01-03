
import { MissingPerson, Sighting } from '../types';

const MP_STORAGE_KEY = 'mp_tracker_people';
const SIGHTING_STORAGE_KEY = 'mp_tracker_sightings';

export const db = {
  getMissingPersons: (): MissingPerson[] => {
    const data = localStorage.getItem(MP_STORAGE_KEY);
    return data ? JSON.parse(data) : [];
  },
  
  saveMissingPerson: (person: MissingPerson) => {
    const people = db.getMissingPersons();
    people.push(person);
    localStorage.setItem(MP_STORAGE_KEY, JSON.stringify(people));
  },

  updateMissingPerson: (updated: MissingPerson) => {
    const people = db.getMissingPersons().map(p => p.id === updated.id ? updated : p);
    localStorage.setItem(MP_STORAGE_KEY, JSON.stringify(people));
  },

  getSightings: (): Sighting[] => {
    const data = localStorage.getItem(SIGHTING_STORAGE_KEY);
    return data ? JSON.parse(data) : [];
  },

  saveSighting: (sighting: Sighting) => {
    const sightings = db.getSightings();
    sightings.push(sighting);
    localStorage.setItem(SIGHTING_STORAGE_KEY, JSON.stringify(sightings));
  },
  
  clearAll: () => {
    localStorage.removeItem(MP_STORAGE_KEY);
    localStorage.removeItem(SIGHTING_STORAGE_KEY);
  }
};
