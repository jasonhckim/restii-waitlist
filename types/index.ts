// Core data types for RESTII Waitlist

export interface WaitlistEntry {
  id: string;
  guestName: string;
  guestPhone: string;
  partySize: number;
  joinedAt: Date;
  status: 'waiting' | 'notified' | 'confirmed' | 'removed';
  notifiedAt?: Date;
  confirmedAt?: Date;
  removedAt?: Date;
  isRegistered?: boolean; // opted in for RESTII promotions
}

// SMS Types
export type SMSTemplateType = 'waitlist-ready' | 'custom';

export interface SMSTemplate {
  id: string;
  name: string;
  type: SMSTemplateType;
  template: string; // Uses {{guestName}}, {{partySize}}, etc.
  isDefault: boolean;
}

export type NotificationStatus = 'sent' | 'delivered' | 'failed' | 'pending';

export interface NotificationLog {
  id: string;
  type: SMSTemplateType;
  phone: string;
  message: string;
  sentAt: Date;
  status: NotificationStatus;
  relatedId?: string; // waitlistId
}

// Insights
export interface WaitlistInsights {
  joined: number;
  confirmed: number;
  removed: number;
}
