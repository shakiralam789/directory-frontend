import ProviderProfile from "@/components/pages/ProviderProfile";

export default function Page({ params }: { params: { id: string } }) {
  return <ProviderProfile id={params.id} />;
}

