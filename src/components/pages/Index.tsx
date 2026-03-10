import { useState } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { Search, ArrowRight, ShieldCheck, Clock, CheckCircle, MapPin, Heart, Scale, Wrench, Dumbbell, TrendingUp, GraduationCap, type LucideIcon } from "lucide-react";
import { motion } from "framer-motion";
import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import ProviderCard from "@/components/ProviderCard";
import { categories, providers } from "@/lib/mock-data";

const ScrollReveal = ({ children, className = "" }: { children: React.ReactNode; className?: string }) => (
  <motion.div
    initial={{ opacity: 0, y: 32 }}
    whileInView={{ opacity: 1, y: 0 }}
    viewport={{ once: true, margin: "-60px" }}
    transition={{ duration: 0.5, ease: "easeOut" }}
    className={className}
  >
    {children}
  </motion.div>
);

const Index = () => {
  const [query, setQuery] = useState("");
  const [location, setLocation] = useState("");
  const router = useRouter();

  const iconMap: Record<string, LucideIcon> = {
    Heart, Scale, Wrench, Dumbbell, TrendingUp, GraduationCap,
  };

  const featured = providers.filter((p) => p.featured);
  const recent = providers.slice(-3);

  const handleSearch = (e: React.FormEvent) => {
    e.preventDefault();
    const params = new URLSearchParams();
    if (query) params.set("q", query);
    if (location) params.set("loc", location);
    router.push(`/search?${params.toString()}`);
  };

  return (
    <div className="min-h-screen bg-background">
      <Navbar />

      {/* Hero — Search-dominant with abstract background */}
      <section className="border-b relative overflow-hidden">
        {/* Animated grid background */}
        <div className="absolute inset-0 -z-0 overflow-hidden">
          {/* Moving grid */}
          <motion.div
            className="absolute inset-0"
            animate={{ y: [0, -60] }}
            transition={{ duration: 8, repeat: Infinity, ease: "linear" }}
            style={{
              backgroundImage: `
                linear-gradient(to right, hsl(var(--primary) / 0.06) 1px, transparent 1px),
                linear-gradient(to bottom, hsl(var(--primary) / 0.06) 1px, transparent 1px)
              `,
              backgroundSize: "60px 60px",
              width: "100%",
              height: "calc(100% + 60px)",
            }}
          />
          {/* Radial fade so edges dissolve */}
          <div
            className="absolute inset-0"
            style={{
              background: `radial-gradient(ellipse 70% 60% at 50% 50%, transparent 0%, hsl(var(--background)) 100%)`,
            }}
          />
        </div>

        <div className="container max-w-3xl py-20 text-center relative z-10">
          <motion.h1
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            className="text-4xl font-bold font-display tracking-tight md:text-5xl lg:text-6xl"
          >
            Find trusted providers.
          </motion.h1>
          <motion.p
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.15 }}
            className="mt-4 text-base text-muted-foreground max-w-lg mx-auto"
          >
            Search verified professionals across health, legal, contracting, finance, and more.
          </motion.p>

          <motion.form
            onSubmit={handleSearch}
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.3 }}
            className="mt-8 flex gap-2 max-w-xl mx-auto"
          >
            <div className="relative flex-1">
              <Search className="absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-muted-foreground" />
              <Input
                value={query}
                onChange={(e) => setQuery(e.target.value)}
                placeholder="Keyword, provider, or service..."
                className="pl-9 h-11"
              />
            </div>
            <div className="relative w-36">
              <MapPin className="absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-muted-foreground" />
              <Input
                value={location}
                onChange={(e) => setLocation(e.target.value)}
                placeholder="City or ZIP"
                className="pl-9 h-11"
              />
            </div>
            <Button type="submit" className="h-11 px-6">
              Search
            </Button>
          </motion.form>
        </div>
      </section>

      {/* Categories */}
      <ScrollReveal>
        <section className="container py-14">
          <div className="flex items-center justify-between mb-6">
            <h2 className="text-lg font-semibold font-display">Browse categories</h2>
            <Link href="/search" className="text-xs text-muted-foreground hover:text-foreground transition-colors">
              View all →
            </Link>
          </div>
          <div className="grid grid-cols-2 gap-3 sm:grid-cols-3 md:grid-cols-6">
            {categories.map((cat, i) => (
              <motion.div
                key={cat.id}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.35, delay: i * 0.05 }}
              >
                <Link href={`/search?category=${cat.slug}`}>
                  <Card className="group cursor-pointer transition-all hover:bg-secondary/50 hover:shadow-sm">
                    <CardContent className="flex flex-col items-center gap-2 p-5 text-center">
                      {(() => {
                        const IconComp = iconMap[cat.icon];
                        return IconComp ? <IconComp className="h-5 w-5" /> : <span className="text-2xl">{cat.icon}</span>;
                      })()}
                      <span className="text-xs font-medium leading-tight">{cat.name}</span>
                      <span className="text-[10px] text-muted-foreground">{cat.count} providers</span>
                    </CardContent>
                  </Card>
                </Link>
              </motion.div>
            ))}
          </div>
        </section>
      </ScrollReveal>

      {/* Featured Verified Providers */}
      <ScrollReveal>
        <section className="container py-14 border-t">
          <div className="flex items-center justify-between mb-6">
            <h2 className="text-lg font-semibold font-display">Featured providers</h2>
            <Link href="/search?sort=featured" className="text-xs text-muted-foreground hover:text-foreground transition-colors">
              View all →
            </Link>
          </div>
          <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
            {featured.map((p, i) => (
              <motion.div
                key={p.id}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.35, delay: i * 0.08 }}
              >
                <ProviderCard provider={p} />
              </motion.div>
            ))}
          </div>
        </section>
      </ScrollReveal>

      {/* Recently Added */}
      <ScrollReveal>
        <section className="container py-14 border-t">
          <div className="flex items-center justify-between mb-6">
            <h2 className="text-lg font-semibold font-display">Recently added</h2>
          </div>
          <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {recent.map((p, i) => (
              <motion.div
                key={p.id}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.35, delay: i * 0.08 }}
              >
                <ProviderCard provider={p} />
              </motion.div>
            ))}
          </div>
        </section>
      </ScrollReveal>

      {/* Verification Explainer */}
      <ScrollReveal>
        <section className="border-t">
          <div className="container max-w-3xl py-14 text-center">
            <h2 className="text-lg font-semibold font-display mb-6">How verification works</h2>
            <div className="grid gap-6 md:grid-cols-3">
              {[
                { icon: ShieldCheck, title: "Identity & License", desc: "Every provider's credentials are verified against official records." },
                { icon: CheckCircle, title: "Insurance & Compliance", desc: "Active insurance and industry compliance are confirmed before listing." },
                { icon: Clock, title: "Ongoing Monitoring", desc: "Credentials are re-verified periodically to maintain trust." },
              ].map((item, i) => (
                <motion.div
                  key={item.title}
                  className="space-y-2"
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.35, delay: i * 0.1 }}
                >
                  <item.icon className="h-5 w-5 mx-auto" />
                  <p className="text-sm font-semibold">{item.title}</p>
                  <p className="text-xs text-muted-foreground leading-relaxed">{item.desc}</p>
                </motion.div>
              ))}
            </div>
          </div>
        </section>
      </ScrollReveal>

      {/* CTA */}
      <ScrollReveal>
        <section className="border-t bg-primary text-primary-foreground">
          <div className="container max-w-2xl py-14 text-center">
            <h2 className="text-xl font-bold font-display">List your business on Thotic</h2>
            <p className="mt-2 text-sm opacity-70">
              Get verified. Get found. Reach clients actively searching for your services.
            </p>
            <Button asChild variant="secondary" className="mt-6">
              <Link href="/list">
                Get started <ArrowRight className="ml-2 h-4 w-4" />
              </Link>
            </Button>
          </div>
        </section>
      </ScrollReveal>

      <Footer />
    </div>
  );
};

export default Index;
