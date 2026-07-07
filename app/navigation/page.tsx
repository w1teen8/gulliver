import { Suspense } from "react";
import { NavigationView } from "@/components/navigation/navigation-view";

export default function NavigationPage() {
  return (
    <Suspense>
      <NavigationView />
    </Suspense>
  );
}
