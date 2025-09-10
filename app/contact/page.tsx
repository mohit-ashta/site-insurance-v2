import {
  Phone,
  Mail,
  MapPin,
  Clock,
  MessageCircle,
  ArrowRight,
  Send,
} from "lucide-react";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import Link from "next/link";
import { Header } from "../header/page";
import { Footer } from "../footer";

export default function ContactPage() {
  return (
    <div className="min-h-screen bg-background">
      <Header />

      <section className="bg-gradient-to-br from-primary/10 via-green-50 to-emerald-50 py-20">
        <div className="container mx-auto px-4 text-center">
          <h1 className="text-5xl font-bold text-gray-900 mb-6 text-balance">
            Get in Touch
          </h1>
          <p className="text-xl text-gray-600 mb-8 max-w-3xl mx-auto text-pretty">
            We're here to help with all your insurance needs. Contact our
            friendly team for quotes, support, or any questions you may have.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Button size="lg" className="bg-primary hover:bg-primary/90">
              <Phone className="mr-2 h-5 w-5" />
              Call Now: 1-800-SECURE-1
            </Button>
            <Button
              size="lg"
              variant="outline"
              className="border-primary text-primary hover:bg-primary hover:text-white bg-transparent"
            >
              <MessageCircle className="mr-2 h-5 w-5" />
              Start Live Chat
            </Button>
          </div>
        </div>
      </section>

      <section className="py-20 bg-white">
        <div className="container mx-auto px-4">
          <div className="text-center mb-16">
            <h2 className="text-4xl font-bold text-gray-900 mb-4">
              Multiple Ways to Reach Us
            </h2>
            <p className="text-xl text-gray-600 max-w-2xl mx-auto text-pretty">
              Choose the contact method that works best for you. We're available
              24/7 for your convenience.
            </p>
          </div>
          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
            <Card className="text-center border-0 shadow-sm hover:shadow-md transition-shadow">
              <CardContent className="p-8">
                <div className="bg-primary/10 rounded-full w-16 h-16 flex items-center justify-center mx-auto mb-6">
                  <Phone className="h-8 w-8 text-primary" />
                </div>
                <h3 className="text-xl font-bold text-gray-900 mb-4">
                  Phone Support
                </h3>
                <p className="text-gray-600 mb-4 text-pretty">
                  Speak directly with our insurance experts for immediate
                  assistance.
                </p>
                <p className="text-primary font-semibold">1-800-SECURE-1</p>
                <p className="text-sm text-gray-500">24/7 Available</p>
              </CardContent>
            </Card>
            <Card className="text-center border-0 shadow-sm hover:shadow-md transition-shadow">
              <CardContent className="p-8">
                <div className="bg-primary/10 rounded-full w-16 h-16 flex items-center justify-center mx-auto mb-6">
                  <Mail className="h-8 w-8 text-primary" />
                </div>
                <h3 className="text-xl font-bold text-gray-900 mb-4">
                  Email Support
                </h3>
                <p className="text-gray-600 mb-4 text-pretty">
                  Send us detailed questions and receive comprehensive
                  responses.
                </p>
                <p className="text-primary font-semibold">
                  info@securelife.com
                </p>
                <p className="text-sm text-gray-500">
                  Response within 24 hours
                </p>
              </CardContent>
            </Card>
            <Card className="text-center border-0 shadow-sm hover:shadow-md transition-shadow">
              <CardContent className="p-8">
                <div className="bg-primary/10 rounded-full w-16 h-16 flex items-center justify-center mx-auto mb-6">
                  <MessageCircle className="h-8 w-8 text-primary" />
                </div>
                <h3 className="text-xl font-bold text-gray-900 mb-4">
                  Live Chat
                </h3>
                <p className="text-gray-600 mb-4 text-pretty">
                  Get instant answers to your questions through our live chat
                  system.
                </p>
                <p className="text-primary font-semibold">Available Now</p>
                <p className="text-sm text-gray-500">Average wait: 2 minutes</p>
              </CardContent>
            </Card>
            <Card className="text-center border-0 shadow-sm hover:shadow-md transition-shadow">
              <CardContent className="p-8">
                <div className="bg-primary/10 rounded-full w-16 h-16 flex items-center justify-center mx-auto mb-6">
                  <MapPin className="h-8 w-8 text-primary" />
                </div>
                <h3 className="text-xl font-bold text-gray-900 mb-4">
                  Office Visit
                </h3>
                <p className="text-gray-600 mb-4 text-pretty">
                  Visit one of our local offices for face-to-face consultation.
                </p>
                <p className="text-primary font-semibold">Find Locations</p>
                <p className="text-sm text-gray-500">50+ offices nationwide</p>
              </CardContent>
            </Card>
          </div>
        </div>
      </section>

      <section className="py-20 bg-gray-50">
        <div className="container mx-auto px-4">
          <div className="max-w-4xl mx-auto">
            <div className="text-center mb-12">
              <h2 className="text-4xl font-bold text-gray-900 mb-4">
                Send Us a Message
              </h2>
              <p className="text-xl text-gray-600 text-pretty">
                Fill out the form below and we'll get back to you within 24
                hours.
              </p>
            </div>
            <div className="grid lg:grid-cols-2 gap-12">
              <Card className="border-0 shadow-lg">
                <CardHeader>
                  <CardTitle className="text-2xl">Contact Form</CardTitle>
                </CardHeader>
                <CardContent className="space-y-6">
                  <div className="grid md:grid-cols-2 gap-4">
                    <div>
                      <label className="block text-sm font-medium text-gray-700 mb-2">
                        First Name
                      </label>
                      <Input placeholder="Enter your first name" />
                    </div>
                    <div>
                      <label className="block text-sm font-medium text-gray-700 mb-2">
                        Last Name
                      </label>
                      <Input placeholder="Enter your last name" />
                    </div>
                  </div>
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-2">
                      Email Address
                    </label>
                    <Input
                      type="email"
                      placeholder="Enter your email address"
                    />
                  </div>
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-2">
                      Phone Number
                    </label>
                    <Input type="tel" placeholder="Enter your phone number" />
                  </div>
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-2">
                      Subject
                    </label>
                    <select className="w-full p-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-primary focus:border-transparent">
                      <option>Select a subject</option>
                      <option>Get a Quote</option>
                      <option>Policy Questions</option>
                      <option>Claims Support</option>
                      <option>Billing Inquiry</option>
                      <option>General Information</option>
                      <option>Other</option>
                    </select>
                  </div>
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-2">
                      Message
                    </label>
                    <Textarea
                      placeholder="Tell us how we can help you..."
                      className="min-h-[120px]"
                    />
                  </div>
                  <Button
                    className="w-full bg-primary hover:bg-primary/90"
                    size="lg"
                  >
                    Send Message
                    <Send className="ml-2 h-5 w-5" />
                  </Button>
                </CardContent>
              </Card>

              <div className="space-y-8">
                <Card className="border-0 shadow-sm">
                  <CardContent className="p-6">
                    <div className="flex items-start gap-4">
                      <div className="bg-primary/10 rounded-full p-3">
                        <Clock className="h-6 w-6 text-primary" />
                      </div>
                      <div>
                        <h3 className="font-semibold text-gray-900 mb-2">
                          Business Hours
                        </h3>
                        <div className="space-y-1 text-gray-600">
                          <p>Monday - Friday: 8:00 AM - 8:00 PM</p>
                          <p>Saturday: 9:00 AM - 5:00 PM</p>
                          <p>Sunday: 10:00 AM - 4:00 PM</p>
                          <p className="text-primary font-medium">
                            24/7 Emergency Claims
                          </p>
                        </div>
                      </div>
                    </div>
                  </CardContent>
                </Card>

                <Card className="border-0 shadow-sm">
                  <CardContent className="p-6">
                    <div className="flex items-start gap-4">
                      <div className="bg-primary/10 rounded-full p-3">
                        <MapPin className="h-6 w-6 text-primary" />
                      </div>
                      <div>
                        <h3 className="font-semibold text-gray-900 mb-2">
                          Headquarters
                        </h3>
                        <div className="space-y-1 text-gray-600">
                          <p>SecureLife Insurance</p>
                          <p>123 Insurance Plaza</p>
                          <p>New York, NY 10001</p>
                          <Button
                            variant="link"
                            className="p-0 h-auto text-primary"
                          >
                            Get Directions
                            <ArrowRight className="ml-1 h-4 w-4" />
                          </Button>
                        </div>
                      </div>
                    </div>
                  </CardContent>
                </Card>

                <Card className="border-0 shadow-sm">
                  <CardContent className="p-6">
                    <div className="flex items-start gap-4">
                      <div className="bg-primary/10 rounded-full p-3">
                        <Phone className="h-6 w-6 text-primary" />
                      </div>
                      <div>
                        <h3 className="font-semibold text-gray-900 mb-2">
                          Department Numbers
                        </h3>
                        <div className="space-y-1 text-gray-600">
                          <p>Sales: 1-800-QUOTE-ME</p>
                          <p>Claims: 1-800-CLAIMS-1</p>
                          <p>Billing: 1-800-BILLING</p>
                          <p>Emergency: 1-800-URGENT-1</p>
                        </div>
                      </div>
                    </div>
                  </CardContent>
                </Card>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section className="py-20 bg-white">
        <div className="container mx-auto px-4">
          <div className="text-center mb-16">
            <h2 className="text-4xl font-bold text-gray-900 mb-4">
              Frequently Asked Questions
            </h2>
            <p className="text-xl text-gray-600 max-w-2xl mx-auto text-pretty">
              Quick answers to common questions. Can't find what you're looking
              for? Contact us directly.
            </p>
          </div>
          <div className="max-w-3xl mx-auto space-y-6">
            <Card className="border-0 shadow-sm">
              <CardContent className="p-6">
                <h3 className="font-semibold text-gray-900 mb-2">
                  How quickly can I get a quote?
                </h3>
                <p className="text-gray-600 text-pretty">
                  Most quotes can be generated instantly online or within 5
                  minutes over the phone. Complex commercial policies may take
                  24-48 hours.
                </p>
              </CardContent>
            </Card>
            <Card className="border-0 shadow-sm">
              <CardContent className="p-6">
                <h3 className="font-semibold text-gray-900 mb-2">
                  What information do I need for a quote?
                </h3>
                <p className="text-gray-600 text-pretty">
                  Basic personal information, details about what you want to
                  insure, and your coverage preferences. Specific requirements
                  vary by insurance type.
                </p>
              </CardContent>
            </Card>
            <Card className="border-0 shadow-sm">
              <CardContent className="p-6">
                <h3 className="font-semibold text-gray-900 mb-2">
                  How do I file a claim?
                </h3>
                <p className="text-gray-600 text-pretty">
                  You can file claims online, through our mobile app, or by
                  calling our 24/7 claims hotline. Emergency claims are
                  processed immediately.
                </p>
              </CardContent>
            </Card>
            <Card className="border-0 shadow-sm">
              <CardContent className="p-6">
                <h3 className="font-semibold text-gray-900 mb-2">
                  Do you offer discounts?
                </h3>
                <p className="text-gray-600 text-pretty">
                  Yes! We offer various discounts including multi-policy, safe
                  driver, home security, and loyalty discounts. Ask about
                  available discounts when getting your quote.
                </p>
              </CardContent>
            </Card>
          </div>
        </div>
      </section>
      <Footer />
    </div>
  );
}
