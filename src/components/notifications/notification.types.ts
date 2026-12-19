export type NotificationType = "review_approved" | "recent_purchase";

export interface BaseNotification {
  id: string;
  type: NotificationType;
  createdAt: string;
}

export interface ReviewNotification extends BaseNotification {
  type: "review_approved";
  customerName: string;
  productName: string;
  rating: number;
  reviewExcerpt: string;
  isVerifiedPurchase: boolean;
}

export interface PurchaseNotification extends BaseNotification {
  type: "recent_purchase";
  customerName: string;
  productName: string;
  productImage?: string | null;
  quantity?: number;
}

export type Notification = ReviewNotification | PurchaseNotification;

export interface NotificationSettings {
  reviewNotificationsEnabled: boolean;
  purchaseNotificationsEnabled: boolean;
  reviewPopupDuration: number;
  purchasePopupDuration: number;
  enableProductImages: boolean;
  enableCustomerFirstNames: boolean;
  maxVisiblePopups: number;
}

export const DEFAULT_NOTIFICATION_SETTINGS: NotificationSettings = {
  reviewNotificationsEnabled: true,
  purchaseNotificationsEnabled: true,
  reviewPopupDuration: 7000,
  purchasePopupDuration: 7000,
  enableProductImages: true,
  enableCustomerFirstNames: true,
  maxVisiblePopups: 1,
};

export const MIN_GAP_BETWEEN_NOTIFICATIONS = 2000;
export const MAX_QUEUED_EVENTS = 50;
