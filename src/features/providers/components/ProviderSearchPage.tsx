"use client";

import { useState, useMemo } from "react";
import { useSearchParams } from "next/navigation";
import { toast } from "sonner";
import { Search, SlidersHorizontal, LayoutGrid, List, X, Bookmark, MapPin } from "lucide-react";
import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Checkbox } from "@/components/ui/checkbox";
import { Slider } from "@/components/ui/slider";
import { Sheet, SheetContent, SheetHeader, SheetTitle, SheetTrigger } from "@/components/ui/sheet";
import { Separator } from "@/components/ui/separator";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import ProviderCard from "@/components/ProviderCard";
import { useProviders, useCategories } from "../api/useProviders";
import type { ViewMode, SortOption } from "@/lib/types";

const sortOptions: { value: SortOption; label: string }[] = [
  { value: "relevance", label: "Relevance" },
  { value: "rating", label: "Top Rated" },
  { value: "reviews", label: "Most Reviewed" },
  { value: "recent", label: "Recently Added" },
  { value: "featured", label: "Featured" },
];

export function ProviderSearchPage() {
  const searchParams = useSearchParams();
  const { data: providers = [] } = useProviders();
  const { data: categories = [] } = useCategories();

  const [viewMode, setViewMode] = useState<ViewMode>("card");
  const [sortBy, setSortBy] = useState<SortOption>((searchParams.get("sort") as SortOption) || "relevance");
  const [query, setQuery] = useState(searchParams.get("q") || "");
  const [locationFilter, setLocationFilter] = useState(searchParams.get("loc") || "");
  const [selectedCategories, setSelectedCategories] = useState<string[]>(
    searchParams.get("category") ? [searchParams.get("category")!] : [],
  );
  const [minRating, setMinRating] = useState(0);
  const [verifiedOnly, setVerifiedOnly] = useState(false);
  const [filterOpen, setFilterOpen] = useState(false);

  const appliedFilters = useMemo(() => {
    const filters: string[] = [];
    if (query) filters.push(`"${query}"`);
    if (locationFilter) filters.push(locationFilter);
    selectedCategories.forEach((c) => filters.push(c));
    if (minRating > 0) filters.push(`${minRating}+ stars`);
    if (verifiedOnly) filters.push("Verified only");
    return filters;
  }, [query, locationFilter, selectedCategories, minRating, verifiedOnly]);

  const filtered = useMemo(() => {
    let results = [...providers];

    if (query) {
      const q = query.toLowerCase();
      results = results.filter(
        (p) =>
          p.name.toLowerCase().includes(q) ||
          p.description.toLowerCase().includes(q) ||
          p.specialties.some((s) => s.toLowerCase().includes(q)) ||
          p.category.toLowerCase().includes(q),
      );
    }

    if (locationFilter) {
      const loc = locationFilter.toLowerCase();
      results = results.filter(
        (p) => p.location.city.toLowerCase().includes(loc) || p.location.zip.includes(loc),
      );
    }

    if (selectedCategories.length > 0) {
      results = results.filter((p) =>
        selectedCategories.some(
          (c) =>
            p.category.toLowerCase().includes(c.toLowerCase()) ||
            (p.subcategory && p.subcategory.toLowerCase().includes(c.toLowerCase())),
        ),
      );
    }

    if (minRating > 0) {
      results = results.filter((p) => p.rating >= minRating);
    }

    if (verifiedOnly) {
      results = results.filter((p) => p.verification.identity && p.verification.license);
    }

    switch (sortBy) {
      case "rating":
        results.sort((a, b) => b.rating - a.rating);
        break;
      case "reviews":
        results.sort((a, b) => b.reviewCount - a.reviewCount);
        break;
      case "featured":
        results.sort((a, b) => (b.featured ? 1 : 0) - (a.featured ? 1 : 0));
        break;
      default:
        break;
    }

    return results;
  }, [providers, query, locationFilter, selectedCategories, minRating, verifiedOnly, sortBy]);

  const clearFilter = (filter: string) => {
    if (filter.startsWith('"')) setQuery("");
    else if (filter === locationFilter) setLocationFilter("");
    else if (filter.includes("stars")) setMinRating(0);
    else if (filter === "Verified only") setVerifiedOnly(false);
    else setSelectedCategories((prev) => prev.filter((c) => c !== filter));
  };

  const FilterPanel = () => (
    <div className="space-y-6">
      <div>
        <p className="text-xs font-semibold uppercase tracking-wider mb-3">Category</p>
        <div className="space-y-2">
          {categories.map((cat) => (
            <label key={cat.id} className="flex items-center gap-2 cursor-pointer">
              <Checkbox
                checked={selectedCategories.includes(cat.slug)}
                onCheckedChange={(checked) => {
                  setSelectedCategories((prev) =>
                    checked ? [...prev, cat.slug] : prev.filter((c) => c !== cat.slug),
                  );
                }}
              />
              <span className="text-xs">{cat.name}</span>
              <span className="text-[10px] text-muted-foreground ml-auto">{cat.count}</span>
            </label>
          ))}
        </div>
      </div>

      <Separator />

      <div>
        <p className="text-xs font-semibold uppercase tracking-wider mb-3">Minimum Rating</p>
        <Slider
          value={[minRating]}
          onValueChange={([v]) => setMinRating(v)}
          min={0}
          max={5}
          step={0.5}
          className="w-full"
        />
        <p className="text-xs text-muted-foreground mt-1">
          {minRating > 0 ? `${minRating}+ stars` : "Any rating"}
        </p>
      </div>

      <Separator />

      <div>
        <label className="flex items-center gap-2 cursor-pointer">
          <Checkbox checked={verifiedOnly} onCheckedChange={(c) => setVerifiedOnly(!!c)} />
          <span className="text-xs font-medium">Verified providers only</span>
        </label>
      </div>
    </div>
  );

  return (
    <div className="min-h-screen bg-background">
      <Navbar />

      <div className="sticky top-14 z-40 border-b bg-background/95 backdrop-blur supports-[backdrop-filter]:bg-background/60">
        <div className="container flex items-center gap-2 py-3">
          <div className="relative flex-1 max-w-md">
            <Search className="absolute left-3 top-1/2 h-3.5 w-3.5 -translate-y-1/2 text-muted-foreground" />
            <Input
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              placeholder="Search providers..."
              className="pl-9 h-9 text-sm"
            />
          </div>
          <div className="relative w-32">
            <MapPin className="absolute left-3 top-1/2 h-3.5 w-3.5 -translate-y-1/2 text-muted-foreground" />
            <Input
              value={locationFilter}
              onChange={(e) => setLocationFilter(e.target.value)}
              placeholder="Location"
              className="pl-9 w-full h-9 text-sm"
            />
          </div>
          <Select value={sortBy} onValueChange={(v) => setSortBy(v as SortOption)}>
            <SelectTrigger className="w-40 h-9 text-xs">
              <SelectValue />
            </SelectTrigger>
            <SelectContent>
              {sortOptions.map((o) => (
                <SelectItem key={o.value} value={o.value} className="text-xs">
                  {o.label}
                </SelectItem>
              ))}
            </SelectContent>
          </Select>
          <div className="flex border rounded-md">
            <Button
              variant={viewMode === "card" ? "default" : "ghost"}
              size="icon"
              className="h-9 w-9 rounded-r-none"
              onClick={() => setViewMode("card")}
            >
              <LayoutGrid className="h-3.5 w-3.5" />
            </Button>
            <Button
              variant={viewMode === "list" ? "default" : "ghost"}
              size="icon"
              className="h-9 w-9 rounded-l-none"
              onClick={() => setViewMode("list")}
            >
              <List className="h-3.5 w-3.5" />
            </Button>
          </div>

          <Sheet open={filterOpen} onOpenChange={setFilterOpen}>
            <SheetTrigger asChild>
              <Button variant="outline" size="sm" className="h-9 lg:hidden">
                <SlidersHorizontal className="h-3.5 w-3.5 mr-1" /> Filters
              </Button>
            </SheetTrigger>
            <SheetContent side="left" className="w-72">
              <SheetHeader>
                <SheetTitle className="text-sm font-semibold">Filters</SheetTitle>
              </SheetHeader>
              <div className="mt-4">
                <FilterPanel />
              </div>
            </SheetContent>
          </Sheet>
        </div>

        {appliedFilters.length > 0 && (
          <div className="container flex items-center gap-2 pb-3 flex-wrap">
            {appliedFilters.map((f) => (
              <Badge key={f} variant="secondary" className="text-[10px] gap-1 pl-2 pr-1 py-0.5">
                {f}
                <button onClick={() => clearFilter(f)} className="hover:bg-foreground/10 rounded-sm p-0.5">
                  <X className="h-2.5 w-2.5" />
                </button>
              </Badge>
            ))}
            <button
              onClick={() => {
                setQuery("");
                setLocationFilter("");
                setSelectedCategories([]);
                setMinRating(0);
                setVerifiedOnly(false);
              }}
              className="text-[10px] text-muted-foreground hover:text-foreground"
            >
              Clear all
            </button>
          </div>
        )}
      </div>

      <div className="container py-6">
        <div className="flex gap-8">
          <aside className="hidden lg:block w-56 shrink-0">
            <div className="sticky top-36">
              <p className="text-xs font-semibold mb-4">Filters</p>
              <FilterPanel />
            </div>
          </aside>

          <div className="flex-1">
            <div className="flex items-center justify-between mb-4">
              <p className="text-xs text-muted-foreground">
                {filtered.length} result{filtered.length !== 1 ? "s" : ""}
              </p>
              <Button
                variant="ghost"
                size="sm"
                className="h-7 text-xs gap-1"
                onClick={() => {
                  toast.success("Search saved", {
                    description: `You'll be notified when new providers match "${query || "your filters"}".`,
                  });
                }}
              >
                <Bookmark className="h-3 w-3" /> Save search
              </Button>
            </div>

            {filtered.length === 0 ? (
              <div className="py-20 text-center">
                <p className="text-sm text-muted-foreground">No providers found matching your criteria.</p>
                <Button
                  variant="outline"
                  size="sm"
                  className="mt-4"
                  onClick={() => {
                    setQuery("");
                    setSelectedCategories([]);
                    setMinRating(0);
                    setVerifiedOnly(false);
                  }}
                >
                  Clear filters
                </Button>
              </div>
            ) : viewMode === "list" ? (
              <div className="space-y-2">
                {filtered.map((p) => (
                  <ProviderCard key={p.id} provider={p} viewMode="list" />
                ))}
              </div>
            ) : (
              <div className="grid gap-4 sm:grid-cols-2 xl:grid-cols-3">
                {filtered.map((p) => (
                  <ProviderCard key={p.id} provider={p} />
                ))}
              </div>
            )}
          </div>
        </div>
      </div>

      <Footer />
    </div>
  );
}

