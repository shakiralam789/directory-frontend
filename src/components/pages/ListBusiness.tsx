"use client";
import { useState } from "react";
import { Check, ArrowRight, CreditCard, Shield } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Checkbox } from "@/components/ui/checkbox";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import { categories } from "@/lib/mock-data";

const steps = [
  "Basic Info",
  "Categories",
  "Credentials",
  "Verification",
  "Services & Pricing",
  "Availability",
  "Review & Submit",
  "Payment",
];

const plans = [
  { name: "Starter", price: "$0", period: "/mo", features: ["Basic listing", "Category placement", "5 reviews displayed"], cta: "Select Free Plan" },
  { name: "Professional", price: "$49", period: "/mo", features: ["Verified badge", "Priority placement", "Unlimited reviews", "Analytics dashboard", "Booking integration"], cta: "Select Professional", popular: true },
  { name: "Enterprise", price: "$149", period: "/mo", features: ["Everything in Professional", "Featured placement", "Dedicated support", "API access", "Custom branding"], cta: "Select Enterprise" },
];

const ListBusiness = () => {
  const [currentStep, setCurrentStep] = useState(0);
  const next = () => setCurrentStep((s) => Math.min(s + 1, steps.length - 1));
  const back = () => setCurrentStep((s) => Math.max(s - 1, 0));

  return (
    <div className="min-h-screen bg-background">
      <Navbar />
      <div className="container max-w-2xl py-10">
        <h1 className="text-2xl font-bold font-display mb-1">List Your Business</h1>
        <p className="text-sm text-muted-foreground mb-8">
          Get verified and start connecting with clients searching for your services.
        </p>

        {/* Progress */}
        <div className="mb-8">
          <div className="flex items-center gap-0.5 mb-2">
            {steps.map((_, i) => (
              <div
                key={i}
                className={`h-1 flex-1 rounded-full ${i <= currentStep ? "bg-foreground" : "bg-muted"}`}
              />
            ))}
          </div>
          <p className="text-xs text-muted-foreground">
            Step {currentStep + 1} of {steps.length} — {steps[currentStep]}
          </p>
        </div>

        {/* Step 0: Basic Info */}
        {currentStep === 0 && (
          <Card>
            <CardContent className="p-6 space-y-4">
              <div><Label className="text-xs">Business Name *</Label><Input placeholder="Your Business Name" className="h-9" /></div>
              <div><Label className="text-xs">Entity Type *</Label>
                <Select><SelectTrigger className="h-9 text-sm"><SelectValue placeholder="Select type" /></SelectTrigger>
                  <SelectContent>
                    {["Individual", "Business", "Clinic", "Studio"].map((t) => (
                      <SelectItem key={t} value={t.toLowerCase()} className="text-sm">{t}</SelectItem>
                    ))}
                  </SelectContent>
                </Select>
              </div>
              <div><Label className="text-xs">Description *</Label><Textarea placeholder="Describe your services..." className="text-sm" /></div>
              <div className="grid gap-4 sm:grid-cols-2">
                <div><Label className="text-xs">Email *</Label><Input type="email" placeholder="contact@business.com" className="h-9" /></div>
                <div><Label className="text-xs">Phone *</Label><Input placeholder="(555) 000-0000" className="h-9" /></div>
              </div>
              <div><Label className="text-xs">Website</Label><Input placeholder="https://..." className="h-9" /></div>
              <div><Label className="text-xs">Address *</Label><Input placeholder="123 Main St, City, State ZIP" className="h-9" /></div>
            </CardContent>
          </Card>
        )}

        {/* Step 1: Categories */}
        {currentStep === 1 && (
          <Card>
            <CardContent className="p-6 space-y-4">
              <p className="text-sm font-medium">Select your categories</p>
              <div className="space-y-2">
                {categories.map((cat) => (
                  <div key={cat.id}>
                    <label className="flex items-center gap-2 cursor-pointer py-1">
                      <Checkbox />
                      <span className="text-sm">{cat.icon} {cat.name}</span>
                    </label>
                    {cat.children && (
                      <div className="ml-6 space-y-1">
                        {cat.children.map((sub) => (
                          <label key={sub.id} className="flex items-center gap-2 cursor-pointer py-0.5">
                            <Checkbox />
                            <span className="text-xs text-muted-foreground">{sub.name}</span>
                          </label>
                        ))}
                      </div>
                    )}
                  </div>
                ))}
              </div>
              <div><Label className="text-xs">Specialties (tags)</Label><Input placeholder="e.g. Anxiety, HIIT, Estate Planning..." className="h-9" /></div>
            </CardContent>
          </Card>
        )}

        {/* Step 2: Credentials */}
        {currentStep === 2 && (
          <Card>
            <CardContent className="p-6 space-y-4">
              <p className="text-sm font-medium">Upload your credentials</p>
              <p className="text-xs text-muted-foreground">Verified credentials build trust and improve your visibility.</p>
              {["Professional License", "Certifications", "Insurance", "Education"].map((cred) => (
                <div key={cred} className="flex items-center justify-between rounded-sm border p-3">
                  <span className="text-sm">{cred}</span>
                  <Button variant="outline" size="sm" className="h-7 text-xs">Upload</Button>
                </div>
              ))}
            </CardContent>
          </Card>
        )}

        {/* Step 3: Verification */}
        {currentStep === 3 && (
          <Card>
            <CardContent className="p-6 space-y-4">
              <p className="text-sm font-medium">Verification options</p>
              <p className="text-xs text-muted-foreground">Select the verification levels you want to apply for.</p>
              {[
                { label: "Identity Verification", desc: "Government ID check" },
                { label: "License Verification", desc: "Verify professional license" },
                { label: "Insurance Verification", desc: "Confirm active insurance" },
                { label: "Background Check", desc: "Third-party background screening" },
              ].map((opt) => (
                <label key={opt.label} className="flex items-start gap-3 rounded-sm border p-3 cursor-pointer hover:bg-secondary/50 transition-colors">
                  <Checkbox className="mt-0.5" />
                  <div>
                    <p className="text-sm font-medium">{opt.label}</p>
                    <p className="text-xs text-muted-foreground">{opt.desc}</p>
                  </div>
                </label>
              ))}
            </CardContent>
          </Card>
        )}

        {/* Step 4: Services */}
        {currentStep === 4 && (
          <Card>
            <CardContent className="p-6 space-y-4">
              <p className="text-sm font-medium">Services & Pricing</p>
              {[1, 2, 3].map((i) => (
                <div key={i} className="grid gap-3 sm:grid-cols-3 border-b pb-3">
                  <div><Label className="text-xs">Service Name</Label><Input placeholder="e.g. Consultation" className="h-8 text-sm" /></div>
                  <div><Label className="text-xs">Duration</Label><Input placeholder="60 min" className="h-8 text-sm" /></div>
                  <div><Label className="text-xs">Price</Label><Input placeholder="$100" className="h-8 text-sm" /></div>
                </div>
              ))}
              <Button variant="outline" size="sm" className="text-xs">+ Add service</Button>
            </CardContent>
          </Card>
        )}

        {/* Step 5: Availability */}
        {currentStep === 5 && (
          <Card>
            <CardContent className="p-6 space-y-4">
              <p className="text-sm font-medium">Set your availability</p>
              {["Monday", "Tuesday", "Wednesday", "Thursday", "Friday", "Saturday", "Sunday"].map((day) => (
                <div key={day} className="flex items-center gap-3">
                  <Checkbox />
                  <span className="text-sm w-24">{day}</span>
                  <Input placeholder="9:00 AM" className="h-8 text-sm w-28" />
                  <span className="text-xs text-muted-foreground">to</span>
                  <Input placeholder="5:00 PM" className="h-8 text-sm w-28" />
                </div>
              ))}
            </CardContent>
          </Card>
        )}

        {/* Step 6: Review */}
        {currentStep === 6 && (
          <Card>
            <CardContent className="p-6 space-y-4 text-center">
              <div className="mx-auto flex h-12 w-12 items-center justify-center rounded-full bg-secondary">
                <Check className="h-6 w-6" />
              </div>
              <p className="text-sm font-medium">Review & Submit</p>
              <p className="text-xs text-muted-foreground max-w-sm mx-auto">
                Review your details before proceeding to payment.
              </p>
              <div className="space-y-2 text-left border rounded-sm p-4">
                {["Basic Info", "Categories", "Credentials", "Verification", "Services", "Availability"].map((section) => (
                  <div key={section} className="flex items-center justify-between text-sm">
                    <span>{section}</span>
                    <Badge variant="outline" className="text-[10px]">Complete</Badge>
                  </div>
                ))}
              </div>
            </CardContent>
          </Card>
        )}

        {/* Step 7: Payment */}
        {currentStep === 7 && (
          <div className="space-y-6">
            <div className="text-center mb-2">
              <p className="text-sm font-medium">Choose your plan</p>
              <p className="text-xs text-muted-foreground">Select a plan to complete your listing. You can upgrade anytime.</p>
            </div>
            <div className="grid gap-4 sm:grid-cols-3">
              {plans.map((plan) => (
                <Card key={plan.name} className={`relative ${plan.popular ? "border-primary ring-1 ring-primary" : ""}`}>
                  {plan.popular && (
                    <Badge className="absolute -top-2.5 left-1/2 -translate-x-1/2 text-[10px]">Recommended</Badge>
                  )}
                  <CardContent className="p-5 space-y-4">
                    <div>
                      <p className="text-sm font-semibold">{plan.name}</p>
                      <p className="text-2xl font-bold font-display mt-1">{plan.price}<span className="text-xs font-normal text-muted-foreground">{plan.period}</span></p>
                    </div>
                    <div className="space-y-2">
                      {plan.features.map((f) => (
                        <div key={f} className="flex items-center gap-2 text-xs">
                          <Check className="h-3 w-3 text-muted-foreground" />
                          <span>{f}</span>
                        </div>
                      ))}
                    </div>
                    <Button variant={plan.popular ? "default" : "outline"} size="sm" className="w-full text-xs">
                      {plan.cta}
                    </Button>
                  </CardContent>
                </Card>
              ))}
            </div>

            <Card>
              <CardContent className="p-6 space-y-4">
                <p className="text-sm font-medium flex items-center gap-2"><CreditCard className="h-4 w-4" /> Payment Details</p>
                <div><Label className="text-xs">Cardholder Name</Label><Input placeholder="Full name on card" className="h-9" /></div>
                <div><Label className="text-xs">Card Number</Label><Input placeholder="1234 5678 9012 3456" className="h-9" /></div>
                <div className="grid gap-4 sm:grid-cols-3">
                  <div><Label className="text-xs">Expiry</Label><Input placeholder="MM/YY" className="h-9" /></div>
                  <div><Label className="text-xs">CVC</Label><Input placeholder="123" className="h-9" /></div>
                  <div><Label className="text-xs">ZIP Code</Label><Input placeholder="12345" className="h-9" /></div>
                </div>
                <div className="flex items-center gap-2 text-xs text-muted-foreground pt-2">
                  <Shield className="h-3.5 w-3.5" />
                  <span>Payments are securely processed. Your data is encrypted.</span>
                </div>
              </CardContent>
            </Card>
          </div>
        )}

        {/* Navigation */}
        <div className="flex justify-between mt-6">
          <Button variant="outline" onClick={back} disabled={currentStep === 0} className="text-xs">
            Back
          </Button>
          {currentStep < steps.length - 1 ? (
            <Button onClick={next} className="text-xs">
              Continue <ArrowRight className="ml-1 h-3 w-3" />
            </Button>
          ) : (
            <Button className="text-xs">Complete & Pay</Button>
          )}
        </div>
      </div>
      <Footer />
    </div>
  );
};

export default ListBusiness;
