"use client";

import { useContext } from "react";
import { motion } from "motion/react";
import { NotificationContext } from "@/components/notifications/NotificationProvider";
import type { Notification } from "@/components/notifications/notification.types";
import { ReviewNotification } from "@/components/notifications/ReviewNotification";
import { RecentPurchaseNotification } from "@/components/notifications/RecentPurchaseNotification";

export function NotificationContainer() {
  const context = useContext(NotificationContext);
  if (!context) return null;
  const { notifications } = context;

  return (
    <div className="fixed bottom-0 z-50 pointer-events-none">
      <div className="flex flex-col items-end gap-3 px-4 pb-4 w-full pointer-events-auto">
        {notifications.map((notification) => (
          <NotificationCard
            key={notification.id}
            notification={notification}
          />
        ))}
      </div>
    </div>
  );
}

function NotificationCard({
  notification,
}: {
  notification: Notification;
}) {
  const context = useContext(NotificationContext);
  const dismiss = context?.dismiss;

  return (
    <motion.div
      initial={{ opacity: 0, y: 20, scale: 0.95 }}
      animate={{ opacity: 1, y: 0, scale: 1 }}
      exit={{ opacity: 0, y: 20, scale: 0.95 }}
      transition={{ duration: 0.3, ease: "easeOut" }}
      className="w-full max-w-md sm:max-w-[340px]"
    >
      {notification.type === "review_approved" ? (
        <ReviewNotification notification={notification} onDismiss={dismiss} />
      ) : (
        <RecentPurchaseNotification notification={notification} onDismiss={dismiss} />
      )}
    </motion.div>
  );
}
