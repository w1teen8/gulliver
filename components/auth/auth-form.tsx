"use client";

import { useState } from "react";
import { toast } from "sonner";
import { User, Phone } from "lucide-react";
import { Tabs, TabsList, TabsTrigger, TabsContent } from "@/components/ui/tabs";
import { IconInput } from "@/components/ui/icon-input";
import { Button } from "@/components/ui/button";
import { useAuthStore } from "@/hooks/use-auth-store";
import { formatUkrainianPhone, isValidUkrainianPhone } from "@/lib/phone";

export function AuthForm({ onSuccess }: { onSuccess: () => void }) {
  const register = useAuthStore((s) => s.register);
  const login = useAuthStore((s) => s.login);

  const [tab, setTab] = useState<"register" | "login">("register");

  const [name, setName] = useState("");
  const [phone, setPhone] = useState("");
  const [phoneTouched, setPhoneTouched] = useState(false);

  const [loginPhone, setLoginPhone] = useState("");
  const [loginPhoneTouched, setLoginPhoneTouched] = useState(false);

  const phoneError = phoneTouched && phone && !isValidUkrainianPhone(phone);
  const loginPhoneError = loginPhoneTouched && loginPhone && !isValidUkrainianPhone(loginPhone);

  function handleRegister() {
    setPhoneTouched(true);
    const result = register({ name, phone });
    if (!result.ok) {
      toast.error(result.error ?? "Помилка реєстрації");
      return;
    }
    toast.success("Акаунт створено", { description: name.trim() });
    onSuccess();
  }

  function handleLogin() {
    setLoginPhoneTouched(true);
    const result = login({ phone: loginPhone });
    if (!result.ok) {
      toast.error(result.error ?? "Помилка входу");
      return;
    }
    toast.success("Вхід виконано");
    onSuccess();
  }

  return (
    <Tabs value={tab} onValueChange={(v) => setTab(v as "register" | "login")}>
      <TabsList className="w-full">
        <TabsTrigger value="register">Зареєструватися</TabsTrigger>
        <TabsTrigger value="login">Увійти</TabsTrigger>
      </TabsList>

      <TabsContent value="register">
        <div className="flex flex-col gap-3">
          <div>
            <p className="mb-1.5 text-xs font-semibold text-muted-foreground">Ваше ім'я</p>
            <IconInput icon={User} value={name} onChange={(e) => setName(e.target.value)} placeholder="Ім'я" />
          </div>
          <div>
            <p className="mb-1.5 text-xs font-semibold text-muted-foreground">Телефон</p>
            <IconInput
              icon={Phone}
              value={phone}
              onChange={(e) => setPhone(formatUkrainianPhone(e.target.value))}
              onBlur={() => setPhoneTouched(true)}
              placeholder="+380 XX XXX XX XX"
              inputMode="tel"
              type="tel"
            />
            {phoneError && <p className="mt-1.5 text-xs text-destructive">Вкажіть коректний номер телефону</p>}
          </div>
          <Button size="lg" className="mt-1 w-full" onClick={handleRegister}>
            Зареєструватися
          </Button>
        </div>
      </TabsContent>

      <TabsContent value="login">
        <div className="flex flex-col gap-3">
          <div>
            <p className="mb-1.5 text-xs font-semibold text-muted-foreground">Телефон</p>
            <IconInput
              icon={Phone}
              value={loginPhone}
              onChange={(e) => setLoginPhone(formatUkrainianPhone(e.target.value))}
              onBlur={() => setLoginPhoneTouched(true)}
              placeholder="+380 XX XXX XX XX"
              inputMode="tel"
              type="tel"
            />
            {loginPhoneError && <p className="mt-1.5 text-xs text-destructive">Вкажіть коректний номер телефону</p>}
          </div>
          <Button size="lg" className="mt-1 w-full" onClick={handleLogin}>
            Увійти
          </Button>
        </div>
      </TabsContent>
    </Tabs>
  );
}
