import AsyncStorage from '@react-native-async-storage/async-storage';
import { create } from 'zustand';
import { createJSONStorage, persist } from 'zustand/middleware';

export type CampusEvent = { id: string; title: string; description: string; date: string };
type SavedState = {
  savedEvents: CampusEvent[];
  darkMode: boolean;
  toggleSaved: (event: CampusEvent) => void;
  setDarkMode: (value: boolean) => void;
  clearPersistedData: () => void;
};

export const campusEvents: CampusEvent[] = [
  { id: '1', title: 'Campus Career Fair', description: 'Meet company representatives and explore career opportunities.', date: 'January 15, 2027' },
  { id: '2', title: 'IT Week Opening', description: 'A week of technology activities, talks, and competitions.', date: 'January 20, 2027' },
  { id: '3', title: 'Web Development Workshop', description: 'Learn the basics of building responsive websites.', date: 'January 24, 2027' },
  { id: '4', title: 'Programming Study Group', description: 'Review programming concepts with fellow students.', date: 'January 28, 2027' }
];

export const useSavedStore = create<SavedState>()(
  persist(
    (set, get) => ({
      savedEvents: [],
      darkMode: false,
      toggleSaved: event => {
        const exists = get().savedEvents.some(item => item.id === event.id);
        set(state => ({ savedEvents: exists
          ? state.savedEvents.filter(item => item.id !== event.id)
          : [...state.savedEvents, event] }));
      },
      setDarkMode: value => set({ darkMode: value }),
      clearPersistedData: () => set({ savedEvents: [], darkMode: false })
    }),
    {
      name: 'campus:v1:saved-and-theme',
      version: 1,
      storage: createJSONStorage(() => AsyncStorage),
      partialize: state => ({ savedEvents: state.savedEvents, darkMode: state.darkMode })
    }
  )
);