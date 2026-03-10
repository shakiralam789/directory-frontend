import { Suspense } from "react";
import { ProviderSearchPage } from "@/features/providers/components/ProviderSearchPage";

export default function Page() {
  return (
    <Suspense fallback={null}>
      <ProviderSearchPage />
    </Suspense>
  );
}

