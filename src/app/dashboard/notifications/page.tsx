"use client";

import DashboardSidebar from "@/components/dashboard/dashboard-sidebar";
import { Avatar, AvatarImage, AvatarFallback } from "@/components/ui/avatar";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { 
  MessageCircle, 
  CheckCircle, 
  FileText, 
  AlertCircle,
  DollarSign,
  UserPlus,
  X
} from "lucide-react";
import { useState } from "react";

type NotificationType = 
  | "NEW_MESSAGE" 
  | "DELIVERABLE_APPROVED" 
  | "PROJECT_UPDATE"
  | "PAYMENT_RECEIVED"
  | "NEW_CLIENT"
  | "DEADLINE_REMINDER";

type Notification = {
  id: number;
  type: NotificationType;
  title: string;
  message: string;
  timestamp: string;
  read: boolean;
  avatar?: string;
};

// Mock data - replace with actual data from your backend
const mockNotifications: Notification[] = [
  {
    id: 1,
    type: "NEW_MESSAGE",
    title: "New message from Sarah Chen",
    message: "Hi! I reviewed your portfolio and I'm interested in hiring you for my e-commerce project.",
    timestamp: "5 minutes ago",
    read: false,
    avatar: "/profile-circle.svg",
  },
  {
    id: 2,
    type: "DELIVERABLE_APPROVED",
    title: "Deliverable approved",
    message: "Your wireframes for the Mobile App project have been approved by Michael Rodriguez.",
    timestamp: "2 hours ago",
    read: false,
  },
  {
    id: 3,
    type: "PAYMENT_RECEIVED",
    title: "Payment received",
    message: "You received $2,500 for the E-commerce Website project.",
    timestamp: "1 day ago",
    read: true,
  },
  {
    id: 4,
    type: "PROJECT_UPDATE",
    title: "Project status updated",
    message: "The Logo Design & Branding project has been marked as completed.",
    timestamp: "2 days ago",
    read: true,
  },
  {
    id: 5,
    type: "NEW_CLIENT",
    title: "New client connection",
    message: "Emma Davis wants to connect with you for a potential project.",
    timestamp: "3 days ago",
    read: true,
    avatar: "/profile-circle.svg",
  },
  {
    id: 6,
    type: "DEADLINE_REMINDER",
    title: "Deadline approaching",
    message: "The Mobile App Development project deadline is in 2 days.",
    timestamp: "1 week ago",
    read: true,
  },
];

const notificationConfig = {
  NEW_MESSAGE: {
    icon: MessageCircle,
    color: "text-blue-600",
    bgColor: "bg-blue-100",
  },
  DELIVERABLE_APPROVED: {
    icon: CheckCircle,
    color: "text-green-600",
    bgColor: "bg-green-100",
  },
  PROJECT_UPDATE: {
    icon: FileText,
    color: "text-purple-600",
    bgColor: "bg-purple-100",
  },
  PAYMENT_RECEIVED: {
    icon: DollarSign,
    color: "text-green-600",
    bgColor: "bg-green-100",
  },
  NEW_CLIENT: {
    icon: UserPlus,
    color: "text-indigo-600",
    bgColor: "bg-indigo-100",
  },
  DEADLINE_REMINDER: {
    icon: AlertCircle,
    color: "text-orange-600",
    bgColor: "bg-orange-100",
  },
};

export default function NotificationsPage() {
  const [notifications, setNotifications] = useState(mockNotifications);

  const markAsRead = (id: number) => {
    setNotifications(
      notifications.map((notif) =>
        notif.id === id ? { ...notif, read: true } : notif
      )
    );
  };

  const markAllAsRead = () => {
    setNotifications(notifications.map((notif) => ({ ...notif, read: true })));
  };

  const deleteNotification = (id: number) => {
    setNotifications(notifications.filter((notif) => notif.id !== id));
  };

  const unreadCount = notifications.filter((n) => !n.read).length;

  return (
    <div className="flex min-h-screen bg-background">
      <DashboardSidebar />

      <div className="flex-1">
        {/* Header */}
        <div className="bg-card border-b border-border px-8 py-6">
          <div className="flex items-center justify-between">
            <div>
              <h1 className="text-3xl font-bold text-foreground">Notifications</h1>
              <p className="text-muted-foreground mt-1">
                {unreadCount > 0
                  ? `You have ${unreadCount} unread notification${unreadCount > 1 ? "s" : ""}`
                  : "You're all caught up!"}
              </p>
            </div>
            {unreadCount > 0 && (
              <Button
                onClick={markAllAsRead}
                variant="outline"
                className="border-green-700 text-green-700 hover:bg-green-50"
              >
                Mark all as read
              </Button>
            )}
          </div>
        </div>

        {/* Notifications List */}
        <div className="px-8 py-6">
          {notifications.length === 0 ? (
            <Card>
              <CardContent className="p-12 text-center">
                <CheckCircle className="h-16 w-16 text-muted-foreground mx-auto mb-4" />
                <h3 className="text-xl font-semibold text-foreground mb-2">
                  No notifications
                </h3>
                <p className="text-muted-foreground">
                  You don't have any notifications at the moment
                </p>
              </CardContent>
            </Card>
          ) : (
            <div className="space-y-3">
              {notifications.map((notification) => {
                const config = notificationConfig[notification.type];
                const IconComponent = config.icon;

                return (
                  <Card
                    key={notification.id}
                    className={`transition-all duration-200 hover:shadow-md ${
                      !notification.read ? "border-green-700 bg-green-50/50" : ""
                    }`}
                  >
                    <CardContent className="p-4">
                      <div className="flex items-start gap-4">
                        {/* Icon or Avatar */}
                        <div
                          className={`h-12 w-12 rounded-full ${config.bgColor} flex items-center justify-center flex-shrink-0`}
                        >
                          {notification.avatar ? (
                            <Avatar className="h-12 w-12">
                              <AvatarImage src={notification.avatar} />
                              <AvatarFallback>
                                <IconComponent className={`h-6 w-6 ${config.color}`} />
                              </AvatarFallback>
                            </Avatar>
                          ) : (
                            <IconComponent className={`h-6 w-6 ${config.color}`} />
                          )}
                        </div>

                        {/* Content */}
                        <div className="flex-1 min-w-0">
                          <div className="flex items-start justify-between gap-2 mb-1">
                            <h3 className="font-semibold text-foreground">
                              {notification.title}
                              {!notification.read && (
                                <span className="ml-2 inline-block h-2 w-2 bg-green-600 rounded-full"></span>
                              )}
                            </h3>
                            <Button
                              variant="ghost"
                              size="icon"
                              className="h-8 w-8 -mt-1"
                              onClick={() => deleteNotification(notification.id)}
                            >
                              <X className="h-4 w-4" />
                            </Button>
                          </div>
                          <p className="text-sm text-muted-foreground mb-2">
                            {notification.message}
                          </p>
                          <div className="flex items-center gap-3">
                            <span className="text-xs text-muted-foreground">
                              {notification.timestamp}
                            </span>
                            {!notification.read && (
                              <Button
                                variant="link"
                                size="sm"
                                className="h-auto p-0 text-xs text-green-700 hover:text-green-800"
                                onClick={() => markAsRead(notification.id)}
                              >
                                Mark as read
                              </Button>
                            )}
                          </div>
                        </div>
                      </div>
                    </CardContent>
                  </Card>
                );
              })}
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
