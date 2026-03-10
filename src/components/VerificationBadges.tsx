import { Shield, ShieldCheck, BadgeCheck, CheckCircle } from "lucide-react";

interface VerificationBadgesProps {
  verification: {
    identity: boolean;
    license: boolean;
    insurance: boolean;
    background: boolean;
  };
  compact?: boolean;
}

const badges = [
  { key: "identity" as const, label: "ID Verified", icon: BadgeCheck },
  { key: "license" as const, label: "Licensed", icon: ShieldCheck },
  { key: "insurance" as const, label: "Insured", icon: Shield },
  { key: "background" as const, label: "Background Check", icon: CheckCircle },
];

const VerificationBadges = ({ verification, compact = false }: VerificationBadgesProps) => {
  const verified = badges.filter((b) => verification[b.key]);

  if (compact) {
    return (
      <div className="flex items-center gap-1">
        {verified.map((b) => (
          <div
            key={b.key}
            className="flex h-5 w-5 items-center justify-center rounded-sm bg-foreground/5"
            title={b.label}
          >
            <b.icon className="h-3 w-3 text-foreground/70" />
          </div>
        ))}
      </div>
    );
  }

  return (
    <div className="flex flex-wrap gap-2">
      {verified.map((b) => (
        <div
          key={b.key}
          className="flex items-center gap-1.5 rounded-sm border px-2 py-1 text-xs font-medium"
        >
          <b.icon className="h-3 w-3" />
          {b.label}
        </div>
      ))}
    </div>
  );
};

export default VerificationBadges;
