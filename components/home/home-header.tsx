"use client";

import { useState } from "react";
import { Avatar, AvatarFallback } from "@/components/ui/avatar";
import { ProfileSheet } from "@/components/profile/profile-sheet";
import { useAuthStore } from "@/hooks/use-auth-store";
import { mallConfig } from "@/data/mall";

function initialsOf(name: string) {
  return name
    .trim()
    .split(/\s+/)
    .slice(0, 2)
    .map((part) => part[0]?.toUpperCase())
    .join("");
}

export function HomeHeader() {
  const [profileOpen, setProfileOpen] = useState(false);
  const user = useAuthStore((s) => s.user);

  return (
    <div className="flex items-center justify-between pt-2">
      <div className="flex items-center gap-2.5">
        <div
          className="flex h-11 w-11 items-center justify-center rounded-2xl shadow-soft"
          style={{ background: mallConfig.brand.bannerGradient }}
        >
          <span className="font-display text-lg font-bold text-white">{mallConfig.brand.logoMonogram}</span>
        </div>
        <div>
          <p className="font-display text-lg font-bold leading-tight">{mallConfig.brand.name}</p>
          <p className="text-xs text-muted-foreground">{mallConfig.brand.tagline}</p>
        </div>
      </div>

      <button onClick={() => setProfileOpen(true)} aria-label="Профіль" className="flex flex-col items-center">
        <Avatar className="h-10 w-10 shadow-soft ring-2 ring-card">
          <AvatarFallback>{user ? initialsOf(user.name) : "Г"}</AvatarFallback>
        </Avatar>
      </button>

      <ProfileSheet open={profileOpen} onOpenChange={setProfileOpen} />
    </div>
  );
}
