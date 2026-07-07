"use client";

import Link from "next/link";
import { toast } from "sonner";
import { Heart, Bell, Info, MessageSquarePlus, LogOut, ChevronRight } from "lucide-react";
import { Sheet, SheetContent, SheetHeader, SheetTitle } from "@/components/ui/sheet";
import { Avatar, AvatarFallback } from "@/components/ui/avatar";
import { Button } from "@/components/ui/button";
import { Switch } from "@/components/ui/switch";
import { Separator } from "@/components/ui/separator";
import { AuthForm } from "@/components/auth/auth-form";
import { useAuthStore } from "@/hooks/use-auth-store";
import { useFavoritesStore } from "@/hooks/use-favorites-store";

function initialsOf(name: string) {
  return name
    .trim()
    .split(/\s+/)
    .slice(0, 2)
    .map((part) => part[0]?.toUpperCase())
    .join("");
}

export function ProfileSheet({ open, onOpenChange }: { open: boolean; onOpenChange: (open: boolean) => void }) {
  const user = useAuthStore((s) => s.user);
  const logout = useAuthStore((s) => s.logout);
  const notificationsEnabled = useAuthStore((s) => s.notificationsEnabled);
  const setNotificationsEnabled = useAuthStore((s) => s.setNotificationsEnabled);
  const favoriteCount = useFavoritesStore((s) => s.favoriteIds.length);

  function handleLogout() {
    logout();
    onOpenChange(false);
    toast("Ви вийшли з акаунта");
  }

  return (
    <Sheet open={open} onOpenChange={onOpenChange}>
      <SheetContent>
        {user ? (
          <div className="flex flex-col gap-1">
            <SheetHeader>
              <div className="flex items-center gap-3">
                <Avatar className="h-14 w-14 ring-2 ring-primary/15">
                  <AvatarFallback className="text-lg">{initialsOf(user.name)}</AvatarFallback>
                </Avatar>
                <div className="min-w-0">
                  <SheetTitle className="truncate">{user.name}</SheetTitle>
                  <p className="truncate text-sm text-muted-foreground">{user.phone}</p>
                </div>
              </div>
            </SheetHeader>

            <div className="mt-5 flex flex-col">
              <Link
                href="/stores?view=favorites"
                onClick={() => onOpenChange(false)}
                className="flex items-center justify-between py-3"
              >
                <span className="flex items-center gap-3 text-sm font-medium">
                  <Heart className="h-[18px] w-[18px] text-destructive" /> Обране
                </span>
                <span className="flex items-center gap-1 text-sm text-muted-foreground">
                  {favoriteCount}
                  <ChevronRight className="h-4 w-4" />
                </span>
              </Link>

              <Separator />

              <div className="flex items-center justify-between py-3">
                <span className="flex items-center gap-3 text-sm font-medium">
                  <Bell className="h-[18px] w-[18px] text-primary" /> Сповіщення про акції
                </span>
                <Switch checked={notificationsEnabled} onCheckedChange={setNotificationsEnabled} ariaLabel="Сповіщення про акції" />
              </div>

              <Separator />

              <button className="flex items-center gap-3 py-3 text-left text-sm font-medium" onClick={() => onOpenChange(false)}>
                <Info className="h-[18px] w-[18px] text-muted-foreground" /> Про застосунок
              </button>

              <button
                className="flex items-center gap-3 py-3 text-left text-sm font-medium"
                onClick={() => {
                  onOpenChange(false);
                  toast.success("Дякуємо за відгук!");
                }}
              >
                <MessageSquarePlus className="h-[18px] w-[18px] text-muted-foreground" /> Залишити відгук
              </button>

              <Separator className="mb-2" />

              <Button variant="outline" className="w-full gap-2 text-destructive" onClick={handleLogout}>
                <LogOut className="h-4 w-4" /> Вийти з акаунта
              </Button>
            </div>
          </div>
        ) : (
          <div className="flex flex-col gap-4">
            <SheetHeader>
              <SheetTitle>Увійти в акаунт</SheetTitle>
              <p className="text-sm text-muted-foreground">Щоб зберігати обране та отримувати акції персонально.</p>
            </SheetHeader>

            <AuthForm onSuccess={() => onOpenChange(false)} />
          </div>
        )}
      </SheetContent>
    </Sheet>
  );
}
