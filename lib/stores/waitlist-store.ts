import { create } from 'zustand';
import type { WaitlistEntry, WaitlistInsights } from '@/types';
import { mockWaitlist } from '@/lib/mock-data';

interface WaitlistStore {
  entries: WaitlistEntry[];

  // CRUD operations
  addEntry: (entry: Omit<WaitlistEntry, 'id' | 'joinedAt' | 'status'>) => WaitlistEntry;
  removeEntry: (id: string) => void;

  // Status management
  notifyGuest: (id: string) => void;
  confirmEntry: (id: string) => void;

  // Queries
  getEntry: (id: string) => WaitlistEntry | undefined;
  getActiveEntries: () => WaitlistEntry[];
  getPosition: (id: string) => number;
  getInsights: (days: 7 | 30) => WaitlistInsights;
}

export const useWaitlistStore = create<WaitlistStore>((set, get) => ({
  entries: mockWaitlist,

  addEntry: (entryData) => {
    const newEntry: WaitlistEntry = {
      ...entryData,
      id: crypto.randomUUID(),
      joinedAt: new Date(),
      status: 'waiting',
    };

    set((state) => ({
      entries: [...state.entries, newEntry],
    }));

    return newEntry;
  },

  removeEntry: (id) => {
    set((state) => ({
      entries: state.entries.map((e) =>
        e.id === id ? { ...e, status: 'removed' as const, removedAt: new Date() } : e
      ),
    }));
  },

  notifyGuest: (id) => {
    set((state) => ({
      entries: state.entries.map((e) =>
        e.id === id ? { ...e, status: 'notified' as const, notifiedAt: new Date() } : e
      ),
    }));
  },

  confirmEntry: (id) => {
    set((state) => ({
      entries: state.entries.map((e) =>
        e.id === id ? { ...e, status: 'confirmed' as const, confirmedAt: new Date() } : e
      ),
    }));
  },

  getEntry: (id) => {
    return get().entries.find((e) => e.id === id);
  },

  getActiveEntries: () => {
    return get()
      .entries.filter((e) => e.status === 'waiting' || e.status === 'notified')
      .sort((a, b) => new Date(a.joinedAt).getTime() - new Date(b.joinedAt).getTime());
  },

  getPosition: (id) => {
    const active = get().getActiveEntries();
    const index = active.findIndex((e) => e.id === id);
    return index + 1; // 1-indexed position
  },

  getInsights: (days) => {
    const cutoff = new Date();
    cutoff.setDate(cutoff.getDate() - days);

    const relevant = get().entries.filter(
      (e) => new Date(e.joinedAt).getTime() >= cutoff.getTime()
    );

    return {
      joined: relevant.length,
      confirmed: relevant.filter((e) => e.status === 'confirmed').length,
      removed: relevant.filter((e) => e.status === 'removed').length,
    };
  },
}));
