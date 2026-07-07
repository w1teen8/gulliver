"use client";

import Link from "next/link";
import { Clock, MapPin, Phone, Wifi, ParkingSquare, Copy } from "lucide-react";
import { toast } from "sonner";
import { mallConfig } from "@/data/mall";

function copy(text: string, label: string) {
  navigator.clipboard?.writeText(text).then(() => {
    toast.success("Скопійовано", { description: label });
  });
}

export function InfoStrip() {
  const { contact, hours } = mallConfig;

  return (
    <div className="grid grid-cols-2 gap-2.5">
      <div className="col-span-2 flex items-start gap-3 rounded-xl bg-surface p-4 shadow-soft">
        <Clock className="mt-0.5 h-[18px] w-[18px] shrink-0 text-primary" />
        <div className="grid flex-1 grid-cols-1 gap-1 text-xs">
          <div className="flex justify-between">
            <span className="text-muted-foreground">Торгова галерея</span>
            <span className="font-semibold">{hours.shoppingGallery}</span>
          </div>
          <div className="flex justify-between">
            <span className="text-muted-foreground">Розваги</span>
            <span className="font-semibold">{hours.entertainment}</span>
          </div>
          <div className="flex justify-between">
            <span className="text-muted-foreground">Супермаркет</span>
            <span className="font-semibold">{hours.supermarket}</span>
          </div>
        </div>
      </div>

      <div className="flex items-start gap-2.5 rounded-xl bg-surface p-4 shadow-soft">
        <MapPin className="mt-0.5 h-[18px] w-[18px] shrink-0 text-primary" />
        <div className="min-w-0 text-xs">
          <p className="font-semibold">{contact.address}</p>
          <p className="mt-0.5 text-muted-foreground">{contact.city}</p>
        </div>
      </div>

      <button
        onClick={() => copy(contact.phone, contact.phone)}
        className="flex items-start gap-2.5 rounded-xl bg-surface p-4 text-left shadow-soft"
      >
        <Phone className="mt-0.5 h-[18px] w-[18px] shrink-0 text-primary" />
        <div className="min-w-0 text-xs">
          <p className="font-semibold">{contact.phone}</p>
          <p className="mt-0.5 text-muted-foreground">Інфо-стійка</p>
        </div>
      </button>

      <button
        onClick={() => copy(contact.wifiPassword, `${contact.wifiNetwork} · пароль`)}
        className="flex items-start gap-2.5 rounded-xl bg-surface p-4 text-left shadow-soft"
      >
        <Wifi className="mt-0.5 h-[18px] w-[18px] shrink-0 text-primary" />
        <div className="min-w-0 text-xs">
          <p className="truncate font-semibold">{contact.wifiNetwork}</p>
          <p className="mt-0.5 flex items-center gap-1 text-muted-foreground">
            {contact.wifiPassword} <Copy className="h-3 w-3" />
          </p>
        </div>
      </button>

      <Link href="/parking" className="flex items-start gap-2.5 rounded-xl bg-surface p-4 shadow-soft">
        <ParkingSquare className="mt-0.5 h-[18px] w-[18px] shrink-0 text-primary" />
        <div className="min-w-0 text-xs">
          <p className="font-semibold">{mallConfig.totalParkingSpots} місць</p>
          <p className="mt-0.5 text-muted-foreground">{mallConfig.parkingLevels.join(" · ")}</p>
        </div>
      </Link>
    </div>
  );
}
