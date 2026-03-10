import Link from "next/link";
import {
  ArrowLeft, Star, MapPin, Phone, Mail, Globe, CheckCircle,
  ShieldCheck, BadgeCheck, Calendar, MessageSquare, Bookmark,
  Share2, Clock, ThumbsUp, ExternalLink
} from "lucide-react";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Label } from "@/components/ui/label";
import { Progress } from "@/components/ui/progress";
import { Avatar, AvatarFallback } from "@/components/ui/avatar";
import { Separator } from "@/components/ui/separator";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import RatingDisplay from "@/components/RatingDisplay";
import VerificationBadges from "@/components/VerificationBadges";
import ProviderCard from "@/components/ProviderCard";
import { providers } from "@/lib/mock-data";

const credentialIcons: Record<string, React.ReactNode> = {
  license: <ShieldCheck className="h-4 w-4" />,
  certification: <BadgeCheck className="h-4 w-4" />,
  insurance: <CheckCircle className="h-4 w-4" />,
  education: <Star className="h-4 w-4" />,
};

type ProviderProfileProps = {
  id: string;
};

const ProviderProfile = ({ id }: ProviderProfileProps) => {
  const provider = providers.find((p) => p.id === id);

  if (!provider) {
    return (
      <div className="min-h-screen bg-background">
        <Navbar />
        <div className="container py-20 text-center">
          <h1 className="text-xl font-bold font-display">Provider not found</h1>
          <Button asChild variant="outline" className="mt-4">
            <Link to="/search">Back to Search</Link>
          </Button>
        </div>
      </div>
    );
  }

  const ratingDist = [0, 0, 0, 0, 0];
  provider.reviews?.forEach((r) => { ratingDist[r.rating - 1]++; });

  const related = providers.filter((p) => p.id !== provider.id && p.category === provider.category).slice(0, 3);

  return (
    <div className="min-h-screen bg-background">
      <Navbar />

      {/* Back nav */}
      <div className="border-b">
        <div className="container py-2.5">
          <Link to="/search" className="inline-flex items-center gap-1 text-xs text-muted-foreground hover:text-foreground transition-colors">
            <ArrowLeft className="h-3 w-3" /> Back to results
          </Link>
        </div>
      </div>

      {/* Section 1: Hero */}
      <section className="border-b">
        <div className="container py-8">
          <div className="flex flex-col gap-6 md:flex-row md:items-start md:justify-between">
            <div className="flex gap-5">
              <img
                src={provider.image}
                alt={provider.name}
                className="h-24 w-24 rounded-sm object-cover md:h-28 md:w-28"
              />
              <div className="space-y-2">
                <div className="flex items-center gap-2">
                  <h1 className="text-2xl font-bold font-display">{provider.name}</h1>
                  {provider.verification.identity && (
                    <BadgeCheck className="h-5 w-5 text-foreground" />
                  )}
                </div>
                <div className="flex items-center gap-2 text-sm text-muted-foreground">
                  <Badge variant="outline" className="text-xs">{provider.category}</Badge>
                  {provider.subcategory && <span>· {provider.subcategory}</span>}
                  <span>· {provider.entityType}</span>
                </div>
                <RatingDisplay rating={provider.rating} reviewCount={provider.reviewCount} size="md" />
                <div className="flex items-center gap-1 text-sm text-muted-foreground">
                  <MapPin className="h-3.5 w-3.5" />
                  {provider.location.address}, {provider.location.city}, {provider.location.state} {provider.location.zip}
                </div>
              </div>
            </div>
            <div className="flex items-center gap-2">
              <Button size="sm" className="gap-1.5">
                <Calendar className="h-3.5 w-3.5" /> Book Appointment
              </Button>
              <Button size="sm" variant="outline" className="gap-1.5">
                <MessageSquare className="h-3.5 w-3.5" /> Message
              </Button>
              <Button size="icon" variant="ghost" className="h-8 w-8">
                <Bookmark className="h-3.5 w-3.5" />
              </Button>
              <Button size="icon" variant="ghost" className="h-8 w-8">
                <Share2 className="h-3.5 w-3.5" />
              </Button>
            </div>
          </div>
        </div>
      </section>

      <div className="container grid gap-8 py-8 lg:grid-cols-3">
        {/* Main */}
        <div className="space-y-6 lg:col-span-2">
          {/* About */}
          <Card>
            <CardHeader className="pb-3">
              <CardTitle className="text-sm font-semibold uppercase tracking-wider">About</CardTitle>
            </CardHeader>
            <CardContent className="space-y-4">
              <p className="text-sm text-muted-foreground leading-relaxed">{provider.fullDescription || provider.description}</p>
              <div className="grid gap-3 sm:grid-cols-3 text-sm">
                {provider.yearsInBusiness && (
                  <div><span className="text-xs text-muted-foreground">Experience</span><p className="font-medium">{provider.yearsInBusiness} years</p></div>
                )}
                {provider.languages && (
                  <div><span className="text-xs text-muted-foreground">Languages</span><p className="font-medium">{provider.languages.join(", ")}</p></div>
                )}
                {provider.priceRange && (
                  <div><span className="text-xs text-muted-foreground">Price range</span><p className="font-medium">{provider.priceRange}</p></div>
                )}
              </div>
            </CardContent>
          </Card>

          {/* Credentials & Verification */}
          {provider.credentials && provider.credentials.length > 0 && (
            <Card>
              <CardHeader className="pb-3">
                <CardTitle className="text-sm font-semibold uppercase tracking-wider">Credentials & Verification</CardTitle>
              </CardHeader>
              <CardContent className="space-y-3">
                {provider.credentials.map((cred) => (
                  <div key={cred.name} className="flex items-center justify-between rounded-sm border p-3">
                    <div className="flex items-center gap-3">
                      <div className="flex h-8 w-8 items-center justify-center rounded-sm bg-secondary">
                        {credentialIcons[cred.type]}
                      </div>
                      <div>
                        <p className="text-sm font-medium">{cred.name}</p>
                        {cred.issuer && <p className="text-xs text-muted-foreground">{cred.issuer}</p>}
                      </div>
                    </div>
                    {cred.verified && (
                      <Badge variant="outline" className="text-[10px] gap-1">
                        <CheckCircle className="h-2.5 w-2.5" /> Verified
                      </Badge>
                    )}
                  </div>
                ))}
              </CardContent>
            </Card>
          )}

          {/* Specialties */}
          <Card>
            <CardHeader className="pb-3">
              <CardTitle className="text-sm font-semibold uppercase tracking-wider">Specialties</CardTitle>
            </CardHeader>
            <CardContent>
              <div className="flex flex-wrap gap-2">
                {provider.specialties.map((s) => (
                  <Badge key={s} variant="secondary" className="text-xs cursor-pointer hover:bg-primary hover:text-primary-foreground transition-colors">
                    {s}
                  </Badge>
                ))}
              </div>
            </CardContent>
          </Card>

          {/* Services */}
          {provider.services && provider.services.length > 0 && (
            <Card>
              <CardHeader className="pb-3">
                <CardTitle className="text-sm font-semibold uppercase tracking-wider">Services</CardTitle>
              </CardHeader>
              <CardContent>
                <div className="space-y-0 divide-y">
                  {provider.services.map((s) => (
                    <div key={s.name} className="flex items-center justify-between py-3">
                      <div>
                        <p className="text-sm font-medium">{s.name}</p>
                        {s.duration && <p className="text-xs text-muted-foreground">{s.duration}</p>}
                      </div>
                      {s.price && <span className="text-sm font-semibold">{s.price}</span>}
                    </div>
                  ))}
                </div>
              </CardContent>
            </Card>
          )}

          {/* Reviews */}
          {provider.reviews && provider.reviews.length > 0 && (
            <Card>
              <CardHeader className="flex-row items-center justify-between pb-3">
                <CardTitle className="text-sm font-semibold uppercase tracking-wider">Reviews & Ratings</CardTitle>
                <Button variant="outline" size="sm" className="h-7 text-xs gap-1">
                  <MessageSquare className="h-3 w-3" /> Write a review
                </Button>
              </CardHeader>
              <CardContent className="space-y-6">
                <div className="flex items-start gap-8">
                  <div className="text-center">
                    <p className="text-4xl font-bold font-display">{provider.rating}</p>
                    <div className="flex justify-center mt-1">
                      {Array.from({ length: 5 }).map((_, i) => (
                        <Star key={i} className={`h-3.5 w-3.5 ${i < Math.round(provider.rating) ? "fill-foreground text-foreground" : "fill-muted text-muted"}`} />
                      ))}
                    </div>
                    <p className="mt-1 text-xs text-muted-foreground">{provider.reviewCount} reviews</p>
                  </div>
                  <div className="flex-1 space-y-1.5">
                    {[5, 4, 3, 2, 1].map((star) => (
                      <div key={star} className="flex items-center gap-2 text-xs">
                        <span className="w-2 text-right">{star}</span>
                        <Star className="h-3 w-3 fill-foreground text-foreground" />
                        <Progress value={provider.reviewCount > 0 ? (ratingDist[star - 1] / provider.reviewCount) * 100 : 0} className="h-1.5 flex-1" />
                        <span className="w-3 text-right text-muted-foreground">{ratingDist[star - 1]}</span>
                      </div>
                    ))}
                  </div>
                </div>

                <Separator />

                {provider.reviews.map((review) => (
                  <div key={review.id} className="space-y-2">
                    <div className="flex items-center justify-between">
                      <div className="flex items-center gap-3">
                        <Avatar className="h-8 w-8">
                          <AvatarFallback className="bg-secondary text-xs">{review.initials}</AvatarFallback>
                        </Avatar>
                        <div>
                          <div className="flex items-center gap-2">
                            <span className="text-sm font-medium">{review.author}</span>
                            {review.verified && <Badge variant="outline" className="text-[10px] px-1.5 py-0">Verified</Badge>}
                          </div>
                          <div className="flex">
                            {Array.from({ length: 5 }).map((_, i) => (
                              <Star key={i} className={`h-3 w-3 ${i < review.rating ? "fill-foreground text-foreground" : "fill-muted text-muted"}`} />
                            ))}
                          </div>
                        </div>
                      </div>
                      <span className="text-xs text-muted-foreground">{review.date}</span>
                    </div>
                    <p className="text-sm text-muted-foreground leading-relaxed">{review.content}</p>
                    {review.helpful !== undefined && (
                      <button className="flex items-center gap-1 text-xs text-muted-foreground hover:text-foreground transition-colors">
                        <ThumbsUp className="h-3 w-3" /> Helpful ({review.helpful})
                      </button>
                    )}
                    <Separator />
                  </div>
                ))}
              </CardContent>
            </Card>
          )}

          {/* Related */}
          {related.length > 0 && (
            <div>
              <h3 className="text-sm font-semibold uppercase tracking-wider mb-4">Related providers</h3>
              <div className="grid gap-4 sm:grid-cols-3">
                {related.map((p) => <ProviderCard key={p.id} provider={p} />)}
              </div>
            </div>
          )}
        </div>

        {/* Sidebar */}
        <div className="space-y-4">
          {/* Contact */}
          <Card>
            <CardHeader className="pb-3">
              <CardTitle className="text-sm font-semibold uppercase tracking-wider">Contact</CardTitle>
            </CardHeader>
            <CardContent className="space-y-3">
              <div className="flex items-start gap-3">
                <MapPin className="mt-0.5 h-4 w-4 text-muted-foreground" />
                <div>
                  <p className="text-xs text-muted-foreground">Location</p>
                  <p className="text-sm">{provider.location.address}</p>
                  <p className="text-sm">{provider.location.city}, {provider.location.state} {provider.location.zip}</p>
                </div>
              </div>
              <Separator />
              <div className="flex items-start gap-3">
                <Phone className="mt-0.5 h-4 w-4 text-muted-foreground" />
                <div>
                  <p className="text-xs text-muted-foreground">Phone</p>
                  <a href={`tel:${provider.contact.phone}`} className="text-sm font-medium hover:underline">{provider.contact.phone}</a>
                </div>
              </div>
              {provider.contact.email && (
                <>
                  <Separator />
                  <div className="flex items-start gap-3">
                    <Mail className="mt-0.5 h-4 w-4 text-muted-foreground" />
                    <div>
                      <p className="text-xs text-muted-foreground">Email</p>
                      <a href={`mailto:${provider.contact.email}`} className="text-sm font-medium hover:underline">{provider.contact.email}</a>
                    </div>
                  </div>
                </>
              )}
              {provider.contact.website && (
                <>
                  <Separator />
                  <div className="flex items-start gap-3">
                    <Globe className="mt-0.5 h-4 w-4 text-muted-foreground" />
                    <div>
                      <p className="text-xs text-muted-foreground">Website</p>
                      <a href={provider.contact.website} target="_blank" rel="noopener noreferrer" className="text-sm font-medium hover:underline inline-flex items-center gap-1">
                        {provider.contact.website.replace("https://", "")} <ExternalLink className="h-3 w-3" />
                      </a>
                    </div>
                  </div>
                </>
              )}
              <div className="pt-2 space-y-2">
                <Button className="w-full h-9 text-xs">
                  <Calendar className="mr-1.5 h-3.5 w-3.5" /> Book Appointment
                </Button>
                <Button variant="outline" className="w-full h-9 text-xs">
                  <Phone className="mr-1.5 h-3.5 w-3.5" /> Call Now
                </Button>
              </div>
            </CardContent>
          </Card>

          {/* Verification Status */}
          <Card>
            <CardHeader className="pb-3">
              <CardTitle className="text-sm font-semibold uppercase tracking-wider">Verification</CardTitle>
            </CardHeader>
            <CardContent>
              <VerificationBadges verification={provider.verification} />
            </CardContent>
          </Card>

          {/* Availability */}
          {provider.availability && (
            <Card>
              <CardHeader className="pb-3">
                <CardTitle className="text-sm font-semibold uppercase tracking-wider">Availability</CardTitle>
              </CardHeader>
              <CardContent>
                <div className="flex items-center gap-2">
                  <Clock className="h-4 w-4 text-muted-foreground" />
                  <span className="text-sm">{provider.availability}</span>
                </div>
              </CardContent>
            </Card>
          )}

          {/* Hours */}
          {provider.hours && (
            <Card>
              <CardHeader className="pb-3">
                <CardTitle className="text-sm font-semibold uppercase tracking-wider">Hours</CardTitle>
              </CardHeader>
              <CardContent>
                {provider.hours.map((h) => (
                  <div key={h.day} className="flex items-center justify-between py-1.5 text-sm">
                    <span className="text-muted-foreground">{h.day}</span>
                    <span className="font-medium">{h.time}</span>
                  </div>
                ))}
              </CardContent>
            </Card>
          )}

          {/* Booking Form */}
          <Card>
            <CardHeader className="pb-3">
              <CardTitle className="text-sm font-semibold uppercase tracking-wider">Request Appointment</CardTitle>
            </CardHeader>
            <CardContent className="space-y-3">
              <div><Label className="text-xs">Name</Label><Input placeholder="Your name" className="h-8 text-sm" /></div>
              <div><Label className="text-xs">Email</Label><Input type="email" placeholder="you@email.com" className="h-8 text-sm" /></div>
              <div><Label className="text-xs">Phone</Label><Input placeholder="(555) 000-0000" className="h-8 text-sm" /></div>
              <div className="grid grid-cols-2 gap-2">
                <div><Label className="text-xs">Date</Label><Input type="date" className="h-8 text-sm" /></div>
                <div><Label className="text-xs">Time</Label><Input type="time" className="h-8 text-sm" /></div>
              </div>
              <div><Label className="text-xs">Message</Label><Textarea placeholder="Describe what you need..." className="text-sm min-h-[60px]" /></div>
              <Button className="w-full h-9 text-xs">Submit Request</Button>
              <p className="text-center text-[10px] text-muted-foreground">Typically responds within 24 hours</p>
            </CardContent>
          </Card>
        </div>
      </div>

      <Footer />
    </div>
  );
};

export default ProviderProfile;
