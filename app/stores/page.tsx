import { Suspense } from "react";
import { StoresView } from "@/components/stores/stores-view";

export default function StoresPage() {
  return (
    <Suspense>
      <StoresView />
    </Suspense>
  );
}
