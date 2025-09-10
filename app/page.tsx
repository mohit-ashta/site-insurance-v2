"use client";

import type React from "react";

import { useState } from "react";
import {
  Shield,
  Car,
  Home,
  Heart,
  Building,
  Phone,
  CheckCircle,
  Star,
  ArrowRight,
  Award,
  Clock,
  DollarSign,
} from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Card, CardContent, CardHeader } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import Link from "next/link";
import { WaveUpDivider } from "@/lib/svg/layer";
import { cardData, featureCards } from "@/lib/json-data";
import { Header } from "./header/page";
import { Footer } from "./footer";

const insuranceTypes = [
  {
    icon: Car,
    title: "Auto Insurance",
    description:
      "Comprehensive coverage for your vehicle with competitive rates and excellent customer service.",
    features: [
      "Collision Coverage",
      "Comprehensive Coverage",
      "Liability Protection",
      "Roadside Assistance",
    ],
    startingPrice: "$89/month",
  },
  {
    icon: Home,
    title: "Home Insurance",
    description:
      "Protect your home and belongings with our comprehensive homeowner's insurance policies.",
    features: [
      "Property Protection",
      "Personal Belongings",
      "Liability Coverage",
      "Additional Living Expenses",
    ],
    startingPrice: "$125/month",
  },
  {
    icon: Heart,
    title: "Health Insurance",
    description:
      "Quality healthcare coverage for you and your family with extensive provider networks.",
    features: [
      "Medical Coverage",
      "Prescription Drugs",
      "Preventive Care",
      "Emergency Services",
    ],
    startingPrice: "$299/month",
  },
  {
    icon: Building,
    title: "Business Insurance",
    description:
      "Comprehensive business protection including liability, property, and workers' compensation.",
    features: [
      "General Liability",
      "Property Coverage",
      "Workers' Comp",
      "Business Interruption",
    ],
    startingPrice: "$199/month",
  },
];

const testimonials = [
  {
    name: "Sarah Johnson",
    role: "Homeowner",
    content:
      "SecureLife made the claims process incredibly smooth after the storm damage. Their customer service is outstanding.",
    rating: 5,
    image: "/professional-woman-smiling.png",
  },
  {
    name: "Michael Chen",
    role: "Business Owner",
    content:
      "As a small business owner, I needed comprehensive coverage at a reasonable price. SecureLife delivered exactly that.",
    rating: 5,
    image: "/professional-man-suit.png",
  },
  {
    name: "Emily Rodriguez",
    role: "Family of Four",
    content:
      "The health insurance plan covers everything we need. The peace of mind is worth every penny.",
    rating: 5,
    image: "/happy-mother-with-family.png",
  },
];

export default function InsuranceHomePage() {
  const [quoteForm, setQuoteForm] = useState({
    insuranceType: "",
    zipCode: "",
    email: "",
  });

  const handleQuoteSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    console.log("Quote form submitted:", quoteForm);
  };

  return (
    <div className="min-h-screen bg-background">
      <Header />

      {/* Hero Section */}
      <section className="relative py-20 lg:py-32 overflow-hidden">
        <div className="absolute inset-0 bg-gradient-to-br from-primary/10 via-background to-primary/5" />
        <div
          className="absolute inset-0 opacity-10"
          style={{
            backgroundImage:
              "url('/happy-family-at-home-with-insurance-protection.png')",
            backgroundSize: "cover",
            backgroundPosition: "center",
          }}
        />
        <div className="container mx-auto px-4 relative">
          <div className="max-w-4xl mx-auto text-center">
            <Badge className="mb-6 bg-primary/10 text-foreground border-primary/20 py-3 px-5 rounded-3xl">
              🛡️ Trusted by 500,000+ Families
            </Badge>
            <h1 className="text-4xl md:text-6xl lg:text-7xl font-bold text-balance mb-6">
              Comprehensive Coverage for Peace of Mind
            </h1>
            <p className="text-xl md:text-2xl text-muted-foreground text-balance mb-8 max-w-3xl mx-auto leading-relaxed">
              Protect what matters most with our comprehensive insurance
              solutions. From auto to home, health to business - we've got you
              covered with trusted protection and exceptional service.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center items-center mb-12">
              <Button
                variant="outline"
                size="lg"
                className="text-lg px-8 py-6 bg-transparent border-primary text-primary hover:bg-primary hover:text-primary-foreground"
              >
                <Phone className="mr-2 h-5 w-5" />
                Call (555) 123-4567
              </Button>
            </div>
            <div className="flex flex-wrap justify-center gap-8 text-sm text-muted-foreground">
              <div className="flex items-center gap-2">
                <CheckCircle className="h-4 w-4 text-primary" />
                <span>A+ Rated Company</span>
              </div>
              <div className="flex items-center gap-2">
                <CheckCircle className="h-4 w-4 text-primary" />
                <span>24/7 Claims Support</span>
              </div>
              <div className="flex items-center gap-2">
                <CheckCircle className="h-4 w-4 text-primary" />
                <span>No Hidden Fees</span>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Quick Quote Form */}
      <section className="py-16 bg-muted">
        <div className="container mx-auto px-4">
          <div className="max-w-4xl mx-auto">
            <div className="text-center mb-8">
              <h2 className="text-2xl md:text-3xl font-bold mb-4">
                Get Your Free Quote in Minutes
              </h2>
              <p className="text-muted-foreground">
                No obligation. No hidden fees. Just honest insurance quotes.
              </p>
            </div>
            <Card className="border-0 shadow-lg">
              <CardContent className="p-8">
                <form
                  onSubmit={handleQuoteSubmit}
                  className="grid md:grid-cols-4 gap-4"
                >
                  <div>
                    <label className="block text-sm font-medium mb-2">
                      Insurance Type
                    </label>
                    <select
                      className="w-full p-3 border rounded-lg bg-background"
                      value={quoteForm.insuranceType}
                      onChange={(e) =>
                        setQuoteForm({
                          ...quoteForm,
                          insuranceType: e.target.value,
                        })
                      }
                    >
                      <option value="">Select Type</option>
                      <option value="auto">Auto Insurance</option>
                      <option value="home">Home Insurance</option>
                      <option value="health">Health Insurance</option>
                      <option value="business">Business Insurance</option>
                    </select>
                  </div>
                  <div>
                    <label className="block text-sm font-medium mb-2">
                      ZIP Code
                    </label>
                    <Input
                      placeholder="Enter ZIP code"
                      value={quoteForm.zipCode}
                      onChange={(e) =>
                        setQuoteForm({ ...quoteForm, zipCode: e.target.value })
                      }
                      className="h-12"
                    />
                  </div>
                  <div>
                    <label className="block text-sm font-medium mb-2">
                      Email Address
                    </label>
                    <Input
                      type="email"
                      placeholder="Enter email"
                      value={quoteForm.email}
                      onChange={(e) =>
                        setQuoteForm({ ...quoteForm, email: e.target.value })
                      }
                      className="h-12"
                    />
                  </div>
                  <div className="flex items-end">
                    <Button
                      type="submit"
                      size="lg"
                      className="w-full h-12 bg-primary hover:bg-primary/90"
                    >
                      Get Quote
                    </Button>
                  </div>
                </form>
              </CardContent>
            </Card>
          </div>
        </div>
      </section>

      {/* Insurance Coverage Types */}
      <section id="coverage" className="py-20">
        <div className="container mx-auto px-4">
          <div className="text-center mb-16">
            <h2 className="text-3xl md:text-4xl font-bold text-balance mb-4">
              Comprehensive Insurance Solutions
            </h2>
            <p className="text-xl text-muted-foreground text-balance max-w-2xl mx-auto">
              From individuals to businesses, we provide tailored insurance
              coverage that fits your unique needs and budget.
            </p>
          </div>

          <div className="grid md:grid-cols-2 gap-8">
            {insuranceTypes.map((insurance, index) => (
              <Card
                key={index}
                className="border-0 shadow-lg hover:shadow-xl transition-shadow"
              >
                <CardHeader>
                  <div className="flex items-start gap-4">
                    <div className="h-12 w-12 bg-primary/10 rounded-lg flex items-center justify-center">
                      <insurance.icon className="h-6 w-6 text-primary" />
                    </div>
                    <div className="flex-1">
                      <div className="flex items-center justify-between mb-2">
                        <h3 className="text-xl font-semibold">
                          {insurance.title}
                        </h3>
                        <Badge
                          variant="secondary"
                          className="bg-primary/10 text-primary"
                        >
                          From {insurance.startingPrice}
                        </Badge>
                      </div>
                      <p className="text-muted-foreground">
                        {insurance.description}
                      </p>
                    </div>
                  </div>
                </CardHeader>
                <CardContent>
                  <div className="grid grid-cols-2 gap-2 mb-6">
                    {insurance.features.map((feature, featureIndex) => (
                      <div
                        key={featureIndex}
                        className="flex items-center gap-2 text-sm"
                      >
                        <CheckCircle className="h-4 w-4 text-primary" />
                        <span>{feature}</span>
                      </div>
                    ))}
                  </div>
                  <div className="flex gap-2">
                    <Button className="flex-1 bg-primary hover:bg-primary/90">
                      Get Quote
                    </Button>
                    <Button
                      variant="outline"
                      className="flex-1 bg-transparent border-primary text-primary hover:bg-primary hover:text-primary-foreground"
                    >
                      Learn More
                    </Button>
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* Why Choose Us */}
      <section className="py-20 bg-muted">
        <div className="container mx-auto px-4">
          <div className="text-center mb-16">
            <h2 className="text-3xl md:text-4xl font-bold text-balance mb-4">
              Why Choose SecureLife Insurance?
            </h2>
            <p className="text-xl text-muted-foreground text-balance max-w-2xl mx-auto">
              We're committed to providing exceptional service and comprehensive
              coverage that you can trust.
            </p>
          </div>

          <div className="grid md:grid-cols-3 gap-8">
            {featureCards.map(({ id, title, description, icon: Icon }) => (
              <Card
                key={id}
                className="border-0 text-center bg-foreground/90 shadow-2xl"
              >
                <CardHeader>
                  <div className="h-16 w-16 bg-white rounded-full flex items-center justify-center mx-auto mb-4">
                    <Icon className="h-8 w-8 text-primary" />
                  </div>
                  <h3 className="text-xl font-semibold text-white">{title}</h3>
                </CardHeader>
                <CardContent>
                  <p className="text-white">{description}</p>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* Statistics */}
      <section className="py-20">
        <div className="container mx-auto px-4">
          <div className="grid md:grid-cols-4 gap-8 text-center">
            <div>
              <div className="text-4xl md:text-5xl font-bold text-primary mb-2">
                500K+
              </div>
              <div className="text-muted-foreground">Satisfied Customers</div>
            </div>
            <div>
              <div className="text-4xl md:text-5xl font-bold text-primary mb-2">
                $2.5B
              </div>
              <div className="text-muted-foreground">Claims Paid</div>
            </div>
            <div>
              <div className="text-4xl md:text-5xl font-bold text-primary mb-2">
                50+
              </div>
              <div className="text-muted-foreground">Years Experience</div>
            </div>
            <div>
              <div className="text-4xl md:text-5xl font-bold text-primary mb-2">
                98%
              </div>
              <div className="text-muted-foreground">Customer Satisfaction</div>
            </div>
          </div>
        </div>
      </section>

      {/* Customer Testimonials */}
      <section className="py-20 bg-muted">
        <div className="container mx-auto px-4">
          <div className="text-center mb-16">
            <h2 className="text-3xl md:text-4xl font-bold text-balance mb-4">
              What Our Customers Say
            </h2>
            <p className="text-xl text-muted-foreground text-balance max-w-2xl mx-auto">
              Don't just take our word for it. Here's what real customers have
              to say about their experience.
            </p>
          </div>

          <div className="grid md:grid-cols-3 gap-8">
            {testimonials.map((testimonial, index) => (
              <Card key={index} className="border-0 shadow-lg">
                <CardContent className="p-6">
                  <div className="flex items-center gap-1 mb-4">
                    {[...Array(testimonial.rating)].map((_, i) => (
                      <Star
                        key={i}
                        className="h-4 w-4 fill-yellow-400 text-yellow-400"
                      />
                    ))}
                  </div>
                  <p className="text-muted-foreground mb-6 line-clamp-3">
                    "{testimonial.content}"
                  </p>
                  <div className="flex items-center gap-3">
                    <img
                      src={testimonial.image || "/placeholder.svg"}
                      alt={testimonial.name}
                      className="h-12 w-12 rounded-full object-cover"
                    />
                    <div>
                      <div className="font-semibold">{testimonial.name}</div>
                      <div className="text-sm text-muted-foreground">
                        {testimonial.role}
                      </div>
                    </div>
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* Educational Resources */}
      <section className="py-20">
        <div className="container mx-auto px-4">
          <div className="text-center mb-16">
            <h2 className="text-3xl md:text-4xl font-bold text-balance mb-4">
              Insurance Education Center
            </h2>
            <p className="text-xl text-muted-foreground text-balance max-w-2xl mx-auto">
              Learn about insurance with our comprehensive guides and resources.
            </p>
          </div>

          <div className="grid md:grid-cols-3 gap-8">
            {cardData.map(
              ({ id, title, description, buttonText, icon: Icon }) => (
                <Card
                  key={id}
                  className="border-0 shadow-xl rounded-3xl hover:shadow-xl transition-shadow pt-0"
                >
                  <div className="h-48 bg-gradient-to-br from-primary/10 rounded-t-3xl to-primary/5 flex items-center justify-center">
                    <Icon className="h-16 w-16 text-primary" />
                  </div>
                  <CardHeader>
                    <h3 className="text-xl font-semibold">{title}</h3>
                  </CardHeader>
                  <CardContent>
                    <p className="text-muted-foreground mb-4">{description}</p>
                    <Button
                      variant="outline"
                      className="w-full bg-foreground transition-all duration-500 cursor-pointer text-white hover:bg-primary hover:text-primary-foreground p-2 rounded-xl"
                    >
                      {buttonText}
                      <ArrowRight className="ml-2 h-4 w-4" />
                    </Button>
                  </CardContent>
                </Card>
              )
            )}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-20 bg-foreground text-primary-foreground mb-10">
        <div className="container mx-auto px-4">
          <div className="max-w-4xl mx-auto text-center">
            <h2 className="text-3xl md:text-4xl font-bold text-balance mb-6">
              Ready to Get Protected?
            </h2>
            <p className="text-xl text-primary-foreground/80 text-balance mb-8 max-w-2xl mx-auto">
              Join hundreds of thousands of satisfied customers who trust
              SecureLife for their insurance needs.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <Button
                size="lg"
                className="text-lg px-8 py-6 bg-primary hover:bg-primary/50 text-foreground hover:text-white transition-all duration-500 cursor-pointer"
              >
                Get Free Quote Now
                <ArrowRight className="ml-2 h-5 w-5" />
              </Button>
              <Button
                variant="outline"
                size="lg"
                className="text-lg px-8 py-6 border-primary-foreground text-primary-foreground hover:bg-primary-foreground hover:text-primary bg-transparent cursor-pointer"
              >
                <Phone className="mr-2 h-5 w-5" />
                Call (555) 123-4567
              </Button>
            </div>
          </div>
        </div>
      </section>

      <Footer />
    </div>
  );
}
