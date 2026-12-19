"use client";

import {
  createContext,
  useCallback,
  useEffect,
  useMemo,
  useRef,
  useState,
  type ReactNode,
} from "react";
import {
  DEFAULT_NOTIFICATION_SETTINGS,
  type Notification,
  type NotificationSettings,
  MAX_QUEUED_EVENTS,
  MIN_GAP_BETWEEN_NOTIFICATIONS,
} from "@/components/notifications/notification.types";
import { getSupabaseBrowser } from "@/lib/supabase-browser";

type NotificationState = {
  queue: Notification[];
  visible: Notification | null;
  settings: NotificationSettings;
};

function initialState(): NotificationState {
  return {
    queue: [],
    visible: null,
    settings: { ...DEFAULT_NOTIFICATION_SETTINGS },
  };
}

const NotificationContext = createContext<{
  notifications: Notification[];
  settings: NotificationSettings;
  updateSettings: (next: Partial<NotificationSettings>) => void;
  enqueue: (notification: Notification) => void;
  dismiss: () => void;
} | null>(null);

export function NotificationProvider({
  children,
}: {
  children: ReactNode;
}) {
  const [state, setState] = useState<NotificationState>(initialState());
  const supabase = getSupabaseBrowser();
  const timeoutRef = useRef<ReturnType<typeof setTimeout> | null>(null);
  const gapRef = useRef<ReturnType<typeof setTimeout> | null>(null);
  const displayedIds = useRef<Set<string>>(new Set());

  const clearTimeouts = useCallback(() => {
    if (timeoutRef.current) {
      clearTimeout(timeoutRef.current);
      timeoutRef.current = null;
    }
    if (gapRef.current) {
      clearTimeout(gapRef.current);
      gapRef.current = null;
    }
  }, []);

  const dismissCurrent = useCallback(() => {
    setState((prev) => {
      if (prev.visible) {
        displayedIds.current.add(prev.visible.id);
      }
      return { ...prev, visible: null };
    });
    clearTimeouts();
  }, [clearTimeouts]);

  const dismiss = useCallback(() => {
    dismissCurrent();
    gapRef.current = setTimeout(() => {
      setState((prev) => {
        if (prev.visible || prev.queue.length === 0) return prev;
        const next = prev.queue[0];
        if (displayedIds.current.has(next.id)) {
          return { ...prev, queue: prev.queue.slice(1) };
        }
        return { ...prev, visible: next, queue: prev.queue.slice(1) };
      });
    }, MIN_GAP_BETWEEN_NOTIFICATIONS);
  }, [dismissCurrent]);

  const showNext = useCallback(() => {
    clearTimeouts();
    setState((prev) => {
      if (prev.visible) return prev;
      const next = prev.queue[0];
      if (!next) return prev;
      if (displayedIds.current.has(next.id)) {
        return { ...prev, queue: prev.queue.slice(1) };
      }
      return { ...prev, visible: next, queue: prev.queue.slice(1) };
    });
  }, [clearTimeouts]);

  const enqueue = useCallback((notification: Notification) => {
    if (displayedIds.current.has(notification.id)) return;
    if (state.queue.some((n) => n.id === notification.id)) return;
    if (state.visible?.id === notification.id) return;

    setState((prev) => {
      if (prev.queue.length >= MAX_QUEUED_EVENTS) return prev;
      const exists = prev.queue.some((n) => n.id === notification.id);
      if (exists) return prev;
      return {
        ...prev,
        queue: [...prev.queue, notification],
      };
    });
  }, [state.queue, state.visible]);

  const updateSettings = useCallback((next: Partial<NotificationSettings>) => {
    setState((prev) => ({
      ...prev,
      settings: { ...prev.settings, ...next },
    }));
  }, []);

  useEffect(() => {
    if (!state.visible) return;
    const duration =
      state.visible.type === "review_approved"
        ? state.settings.reviewPopupDuration
        : state.settings.purchasePopupDuration;

    timeoutRef.current = setTimeout(() => {
      dismissCurrent();
      gapRef.current = setTimeout(() => {
        showNext();
      }, MIN_GAP_BETWEEN_NOTIFICATIONS);
    }, duration);

    return () => {
      if (timeoutRef.current) clearTimeout(timeoutRef.current);
    };
  }, [state.visible, state.settings, dismissCurrent, showNext]);

  useEffect(() => {
    if (state.visible || state.queue.length === 0) return;
    showNext();
  }, [state.visible, state.queue, showNext]);

  useEffect(() => {
    if (!supabase) return;

    const channel = supabase.channel("public_notifications");

    channel
      .on(
        "broadcast",
        { event: "review_approved" },
        (payload: unknown) => {
          const notification = parseReviewNotification(payload);
          if (notification) enqueue(notification);
        },
      )
      .on(
        "broadcast",
        { event: "recent_purchase" },
        (payload: unknown) => {
          const notification = parsePurchaseNotification(payload);
          if (notification) enqueue(notification);
        },
      )
      .subscribe();

    return () => {
      supabase.removeChannel(channel);
      clearTimeouts();
    };
  }, [supabase, enqueue, clearTimeouts]);

  useEffect(() => {
    const ids = displayedIds.current;
    return () => {
      clearTimeouts();
      ids.clear();
    };
  }, [clearTimeouts]);

  const value = useMemo(
    () => ({
      notifications: state.visible ? [state.visible] : [],
      settings: state.settings,
      updateSettings,
      enqueue,
      dismiss,
    }),
    [state.visible, state.settings, updateSettings, enqueue, dismiss],
  );

  return (
    <NotificationContext.Provider value={value}>
      {children}
    </NotificationContext.Provider>
  );
}

function parseReviewNotification(payload: unknown): Notification | null {
  if (!payload || typeof payload !== "object") return null;
  const record = payload as Record<string, unknown>;
  if (record.type !== "review_approved") return null;
  return {
    id: String(record.id ?? `review-${Date.now()}`),
    type: "review_approved",
    createdAt: String(record.createdAt ?? new Date().toISOString()),
    customerName: String(record.customerName ?? ""),
    productName: String(record.productName ?? ""),
    rating: Number(record.rating ?? 0),
    reviewExcerpt: String(record.reviewExcerpt ?? ""),
    isVerifiedPurchase: Boolean(record.isVerifiedPurchase),
  };
}

function parsePurchaseNotification(payload: unknown): Notification | null {
  if (!payload || typeof payload !== "object") return null;
  const record = payload as Record<string, unknown>;
  if (record.type !== "recent_purchase") return null;
  return {
    id: String(record.id ?? `purchase-${Date.now()}`),
    type: "recent_purchase",
    createdAt: String(record.createdAt ?? new Date().toISOString()),
    customerName: String(record.customerName ?? ""),
    productName: String(record.productName ?? ""),
    productImage: record.productImage ? String(record.productImage) : null,
    quantity: record.quantity ? Number(record.quantity) : undefined,
  };
}

export { NotificationContext };
export type { NotificationState };
