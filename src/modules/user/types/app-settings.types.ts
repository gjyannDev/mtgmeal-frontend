// Time Slot Types
export interface TimeSlot {
  open: string;
  close: string;
}

// Day Hours Types
export interface DayHours {
  isOpen: boolean;
  slots: TimeSlot[];
}

// Business Hours Types
export interface BusinessHours {
  monday: DayHours;
  tuesday: DayHours;
  wednesday: DayHours;
  thursday: DayHours;
  friday: DayHours;
  saturday: DayHours;
  sunday: DayHours;
}

// Business Info Types
export interface BusinessInfo {
  businessName: string;
  address: string;
  city: string;
  state: string;
  postalCode: string;
  country: string;
  phoneNumber: string;
  email: string;
  website?: string;
  description?: string;
}

// Subscription Settings Types
export interface SubscriptionSettings {
  maxActiveSubscriptionsPerWeek: number;
  allowNewSubscriptions: boolean;
  subscriptionCutoffTime: string; // Format: "HH:mm" (e.g., "03:00")
}

// App Settings Types
export interface AppSettings {
  _id: string;
  subscriptionSettings: SubscriptionSettings;
  businessHours: BusinessHours;
  businessInfo: BusinessInfo;
  isActive: boolean;
  createdAt: string;
  updatedAt: string;
}

// Delivery Area Types
export interface DeliveryArea {
  _id: string;
  areaName: string;
  deliveryFee: number;
  createdAt: string;
  updatedAt: string;
}

// Input types for creating/updating
export type UpdateAppSettingsDto = Partial<
  Omit<AppSettings, "_id" | "createdAt" | "updatedAt">
>;
export type UpdateSubscriptionSettingsDto = Partial<SubscriptionSettings>;
export type UpdateBusinessHoursDto = Partial<BusinessHours>;
export type UpdateBusinessInfoDto = Partial<BusinessInfo>;

export type CreateDeliveryAreaDto = {
  areaName: string;
  deliveryFee: number;
};
export type UpdateDeliveryAreaDto = Partial<CreateDeliveryAreaDto>;

// Day names for iteration
export const DAY_NAMES = [
  "monday",
  "tuesday",
  "wednesday",
  "thursday",
  "friday",
  "saturday",
  "sunday",
] as const;

export type DayName = (typeof DAY_NAMES)[number];
