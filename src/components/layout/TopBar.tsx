"use client";
// src/components/layout/TopBar.tsx

import { Bell, Search, Menu, Moon, Sun } from "lucide-react";
import { useState, useEffect } from "react";
import Link from "next/link";
import { cn } from "@/lib/utils";

interface TopBarProps {
  onMenuClick?: () => void;
  theme?: "light" | "dark";
  onToggleTheme?: () => void;
}

export function TopBar({ onMenuClick, theme = "light", onToggleTheme }: TopBarProps) {
  const [search, setSearch] = useState("");
  const [user, setUser] = useState<{ name: string } | null>(null);

  const isDark = theme === "dark";

  useEffect(() => {
    fetch("/api/v1/auth/me")
      .then((r) => r.json())
      .then((data) => {
        if (data.success) setUser(data.data.user);
      })
      .catch((err) => console.error("Failed to load user info in topbar", err));
  }, []);

  return (
    <header className={cn(
      "h-14 flex items-center justify-between px-4 md:px-6 shrink-0 gap-3 border-b transition-colors duration-300",
      isDark
        ? "bg-gray-900 border-gray-800"
        : "bg-white border-gray-200"
    )}>
      {/* Left side: Menu toggle for mobile + Search */}
      <div className="flex items-center gap-2 flex-1 md:flex-initial">
        {onMenuClick && (
          <button
            onClick={onMenuClick}
            className={cn(
              "md:hidden p-2 rounded-lg transition-colors shrink-0",
              isDark
                ? "text-gray-400 hover:text-white hover:bg-gray-800"
                : "text-gray-500 hover:text-gray-700 hover:bg-gray-100"
            )}
            title="Open Menu"
          >
            <Menu size={20} />
          </button>
        )}
        <div className="relative w-full md:w-96">
          <Search size={15} className={cn("absolute left-3 top-1/2 -translate-y-1/2", isDark ? "text-gray-500" : "text-gray-400")} />
          <input
            type="text"
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            placeholder="Search calls, contacts..."
            className={cn(
              "w-full pl-9 pr-4 py-2 text-sm border rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent transition-colors",
              isDark
                ? "bg-gray-800 border-gray-700 text-gray-200 placeholder-gray-500"
                : "bg-gray-50 border-gray-200 text-gray-900 placeholder-gray-400"
            )}
          />
        </div>
      </div>

      {/* Right side */}
      <div className="flex items-center gap-2">

        {/* Theme Toggle Button */}
        {onToggleTheme && (
          <button
            onClick={onToggleTheme}
            title={isDark ? "Switch to Light Mode" : "Switch to Dark Mode"}
            className={cn(
              "p-2 rounded-lg transition-all duration-200 hover:scale-105",
              isDark
                ? "text-yellow-400 hover:text-yellow-300 hover:bg-gray-800"
                : "text-gray-500 hover:text-indigo-600 hover:bg-gray-100"
            )}
          >
            {isDark ? <Sun size={18} /> : <Moon size={18} />}
          </button>
        )}

        {/* Notifications */}
        <Link
          href="/notifications"
          className={cn(
            "relative p-2 rounded-lg transition-colors flex items-center justify-center",
            isDark
              ? "text-gray-400 hover:text-white hover:bg-gray-800"
              : "text-gray-500 hover:text-gray-700 hover:bg-gray-100"
          )}
          title="Notifications"
        >
          <Bell size={18} />
          <span className="absolute top-1 right-1 w-2 h-2 bg-red-500 rounded-full" />
        </Link>

        {/* Profile Avatar */}
        <Link
          href="/settings/profile"
          className="w-8 h-8 rounded-full bg-blue-500 hover:bg-blue-600 flex items-center justify-center text-white text-xs font-bold cursor-pointer transition-colors uppercase select-none"
          title="My Profile"
        >
          {user ? user.name.charAt(0) : "U"}
        </Link>
      </div>
    </header>
  );
}
