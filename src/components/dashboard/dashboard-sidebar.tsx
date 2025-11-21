"use client";

import Link from "next/link";
import { LayoutDashboard, Bell, MessageCircle, User, Settings } from "lucide-react";
import { useAuth } from "@/app/contexts/auth-context";
import { usePathname } from "next/navigation";

export default function DashboardSidebar() {
  const { user, logout } = useAuth();
  const pathname = usePathname();

  const navItems = [
    {
      icon: LayoutDashboard,
      label: "Dashboard",
      href: "/dashboard",
      badge: null,
    },
    {
      icon: Bell,
      label: "Notifications",
      href: "/dashboard/notifications",
      badge: 3,
    },
    {
      icon: MessageCircle,
      label: "Messages",
      href: "/dashboard/messages",
      badge: 7,
    },
  ];

  return (
    <div className="w-64 bg-green-900 text-white flex flex-col">
      {/* Logo */}
      <div className="p-8">
        <Link href="/">
          <h1 className="text-4xl font-bold">
            <span className="text-white">F</span>reely
          </h1>
        </Link>
      </div>

      {/* Navigation */}
      <nav className="flex-1 px-4 space-y-2">
        {navItems.map((item) => {
          const isActive = pathname === item.href;
          return (
            <Link
              key={item.href}
              href={item.href}
              className={`flex items-center gap-3 px-4 py-3 rounded-lg transition-colors ${
                isActive
                  ? "bg-green-700"
                  : "hover:bg-green-800"
              }`}
            >
              <item.icon className="h-5 w-5" />
              <span className="flex-1">{item.label}</span>
              {item.badge && (
                <span className="bg-white text-green-900 text-xs font-semibold px-2 py-1 rounded-full">
                  {item.badge}
                </span>
              )}
            </Link>
          );
        })}
      </nav>

      {/* User Section */}
      <div className="p-4 border-t border-green-800">
        <div className="flex items-center gap-3 px-4 py-3">
          <div className="h-10 w-10 rounded-full bg-green-700 flex items-center justify-center">
            <User className="h-6 w-6" />
          </div>
          <div className="flex-1">
            <p className="font-semibold text-sm">{user?.name || "John Doe"}</p>
            <p className="text-xs text-green-300">Freelancer</p>
          </div>
        </div>
        <Link
          href="/dashboard/settings"
          className="flex items-center gap-3 px-4 py-3 rounded-lg hover:bg-green-800 transition-colors mt-2"
        >
          <Settings className="h-5 w-5" />
          <span>Settings</span>
        </Link>
      </div>
    </div>
  );
}
