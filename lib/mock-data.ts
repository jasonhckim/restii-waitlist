// Mock data for development

import type { WaitlistEntry } from '@/types';

export const mockWaitlist: WaitlistEntry[] = [
  {
    id: '1',
    guestName: 'Emily Wilson',
    guestPhone: '+17145557890',
    partySize: 3,
    joinedAt: new Date(Date.now() - 10 * 60 * 1000), // 10 minutes ago
    status: 'waiting',
  },
  {
    id: '2',
    guestName: 'Robert Brown',
    guestPhone: '+17145551234',
    partySize: 2,
    joinedAt: new Date(Date.now() - 5 * 60 * 1000), // 5 minutes ago
    status: 'waiting',
  },
  {
    id: '3',
    guestName: 'Lisa Anderson',
    guestPhone: '+17145555678',
    partySize: 4,
    joinedAt: new Date(Date.now() - 2 * 60 * 1000), // 2 minutes ago
    status: 'waiting',
  },
];
