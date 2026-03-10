import FeatureFlags from "@/components/pages/super-admin/FeatureFlags";

export default function Page() {
  return (
    <div className="min-h-screen bg-background">
      <div className="container py-6">
        <FeatureFlags />
      </div>
    </div>
  );
}

