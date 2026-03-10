import Link from "next/link";

const Footer = () => (
  <footer className="border-t bg-background py-10">
    <div className="container">
      <div className="grid gap-8 md:grid-cols-4">
        <div>
          <Link href="/" className="inline-block mb-3 text-sm font-semibold">
            Thotic Directory
          </Link>
          <p className="text-xs text-muted-foreground leading-relaxed">
            The trusted directory for verified providers across every industry.
          </p>
        </div>
        <div>
          <p className="text-xs font-semibold uppercase tracking-wider mb-3">Platform</p>
          <div className="space-y-2">
            {["Search Providers", "Browse Categories", "How Verification Works"].map((item) => (
              <Link key={item} href="/search" className="block text-xs text-muted-foreground hover:text-foreground transition-colors">{item}</Link>
            ))}
          </div>
        </div>
        <div>
          <p className="text-xs font-semibold uppercase tracking-wider mb-3">For Providers</p>
          <div className="space-y-2">
            {["List Your Business", "Pricing", "Provider Dashboard"].map((item) => (
              <Link key={item} href="/list" className="block text-xs text-muted-foreground hover:text-foreground transition-colors">{item}</Link>
            ))}
          </div>
        </div>
        <div>
          <p className="text-xs font-semibold uppercase tracking-wider mb-3">Company</p>
          <div className="space-y-2">
            {["About", "Terms", "Privacy", "Contact"].map((item) => (
              <span key={item} className="block text-xs text-muted-foreground">{item}</span>
            ))}
          </div>
        </div>
      </div>
      <div className="mt-8 border-t pt-6 text-center text-xs text-muted-foreground">
        © 2026 Thotic. All rights reserved.
      </div>
    </div>
  </footer>
);

export default Footer;
