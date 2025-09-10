import {
  FileText,
  Clock,
  CheckCircle,
  Phone,
  Upload,
  Search,
  AlertCircle,
  ArrowRight,
} from "lucide-react";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import Link from "next/link";
import { Header } from "../header/page";
import { Footer } from "../footer";

export default function ClaimsPage() {
  return (
    <div className="min-h-screen bg-background">
      <Header />
      <section className="bg-gradient-to-br from-primary/10 via-green-50 to-emerald-50 py-20">
        <div className="container mx-auto px-4 text-center">
          <h1 className="text-5xl font-bold text-gray-900 mb-6 text-balance">
            File & Track Your Claims
          </h1>
          <p className="text-xl text-gray-600 mb-8 max-w-3xl mx-auto text-pretty">
            We're here to help you through every step of the claims process.
            File a new claim, track existing ones, or get support from our
            dedicated claims team.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Button size="lg" className="bg-primary hover:bg-primary/90">
              File New Claim
              <ArrowRight className="ml-2 h-5 w-5" />
            </Button>
            <Button
              size="lg"
              variant="outline"
              className="border-primary text-primary hover:bg-primary hover:text-white bg-transparent"
            >
              Track Existing Claim
            </Button>
          </div>
        </div>
      </section>

      <section className="py-20 bg-white">
        <div className="container mx-auto px-4">
          <div className="text-center mb-16">
            <h2 className="text-4xl font-bold text-gray-900 mb-4">
              Simple Claims Process
            </h2>
            <p className="text-xl text-gray-600 max-w-2xl mx-auto text-pretty">
              Our streamlined process makes filing and tracking claims easy and
              stress-free.
            </p>
          </div>
          <div className="grid md:grid-cols-3 gap-8">
            <Card className="text-center border-0 shadow-sm hover:shadow-md transition-shadow">
              <CardContent className="p-8">
                <div className="bg-primary/10 rounded-full w-16 h-16 flex items-center justify-center mx-auto mb-6">
                  <FileText className="h-8 w-8 text-primary" />
                </div>
                <h3 className="text-xl font-bold text-gray-900 mb-4">
                  1. Report Your Claim
                </h3>
                <p className="text-gray-600 text-pretty">
                  File your claim online, by phone, or through our mobile app.
                  Provide basic details about the incident.
                </p>
              </CardContent>
            </Card>
            <Card className="text-center border-0 shadow-sm hover:shadow-md transition-shadow">
              <CardContent className="p-8">
                <div className="bg-primary/10 rounded-full w-16 h-16 flex items-center justify-center mx-auto mb-6">
                  <Search className="h-8 w-8 text-primary" />
                </div>
                <h3 className="text-xl font-bold text-gray-900 mb-4">
                  2. We Investigate
                </h3>
                <p className="text-gray-600 text-pretty">
                  Our claims team reviews your case, investigates the details,
                  and determines coverage.
                </p>
              </CardContent>
            </Card>
            <Card className="text-center border-0 shadow-sm hover:shadow-md transition-shadow">
              <CardContent className="p-8">
                <div className="bg-primary/10 rounded-full w-16 h-16 flex items-center justify-center mx-auto mb-6">
                  <CheckCircle className="h-8 w-8 text-primary" />
                </div>
                <h3 className="text-xl font-bold text-gray-900 mb-4">
                  3. Get Resolution
                </h3>
                <p className="text-gray-600 text-pretty">
                  Receive your settlement quickly and efficiently. We keep you
                  informed throughout the process.
                </p>
              </CardContent>
            </Card>
          </div>
        </div>
      </section>

      <section className="py-20 bg-gray-50">
        <div className="container mx-auto px-4">
          <div className="max-w-2xl mx-auto">
            <div className="text-center mb-12">
              <h2 className="text-4xl font-bold text-gray-900 mb-4">
                File a New Claim
              </h2>
              <p className="text-xl text-gray-600 text-pretty">
                Start your claim process by providing some basic information
                about the incident.
              </p>
            </div>
            <Card className="border-0 shadow-lg">
              <CardHeader>
                <CardTitle className="text-2xl text-center">
                  Claim Information
                </CardTitle>
              </CardHeader>
              <CardContent className="space-y-6">
                <div className="grid md:grid-cols-2 gap-4">
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-2">
                      Policy Number
                    </label>
                    <Input placeholder="Enter your policy number" />
                  </div>
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-2">
                      Date of Incident
                    </label>
                    <Input type="date" />
                  </div>
                </div>
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">
                    Type of Claim
                  </label>
                  <select className="w-full p-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-primary focus:border-transparent">
                    <option>Select claim type</option>
                    <option>Auto Accident</option>
                    <option>Home Damage</option>
                    <option>Health/Medical</option>
                    <option>Business Loss</option>
                    <option>Other</option>
                  </select>
                </div>
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">
                    Description of Incident
                  </label>
                  <Textarea
                    placeholder="Please describe what happened in detail..."
                    className="min-h-[120px]"
                  />
                </div>
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">
                    Upload Documents
                  </label>
                  <div className="border-2 border-dashed border-gray-300 rounded-lg p-8 text-center hover:border-primary transition-colors">
                    <Upload className="h-12 w-12 text-gray-400 mx-auto mb-4" />
                    <p className="text-gray-600 mb-2">
                      Drag and drop files here, or click to browse
                    </p>
                    <p className="text-sm text-gray-500">
                      Supported formats: PDF, JPG, PNG (Max 10MB)
                    </p>
                    <Button variant="outline" className="mt-4 bg-transparent">
                      Choose Files
                    </Button>
                  </div>
                </div>
                <Button
                  className="w-full bg-primary hover:bg-primary/90"
                  size="lg"
                >
                  Submit Claim
                  <ArrowRight className="ml-2 h-5 w-5" />
                </Button>
              </CardContent>
            </Card>
          </div>
        </div>
      </section>

      <section className="py-20 bg-white">
        <div className="container mx-auto px-4">
          <div className="max-w-2xl mx-auto text-center">
            <h2 className="text-4xl font-bold text-gray-900 mb-4">
              Track Your Claim
            </h2>
            <p className="text-xl text-gray-600 mb-8 text-pretty">
              Enter your claim number to check the status and get updates on
              your claim.
            </p>
            <div className="flex gap-4 mb-8">
              <Input
                placeholder="Enter claim number (e.g., CLM-2024-001234)"
                className="flex-1"
              />
              <Button className="bg-primary hover:bg-primary/90">
                Track Claim
              </Button>
            </div>
            <div className="bg-gray-50 rounded-lg p-6">
              <div className="flex items-center gap-3 mb-4">
                <Clock className="h-6 w-6 text-primary" />
                <h3 className="text-lg font-semibold">
                  Claim Status: Under Review
                </h3>
              </div>
              <div className="space-y-3 text-left">
                <div className="flex items-center gap-3">
                  <CheckCircle className="h-5 w-5 text-primary" />
                  <span className="text-gray-600">
                    Claim submitted - Jan 15, 2024
                  </span>
                </div>
                <div className="flex items-center gap-3">
                  <CheckCircle className="h-5 w-5 text-primary" />
                  <span className="text-gray-600">
                    Initial review completed - Jan 16, 2024
                  </span>
                </div>
                <div className="flex items-center gap-3">
                  <Clock className="h-5 w-5 text-yellow-500" />
                  <span className="text-gray-600">
                    Investigation in progress - Current
                  </span>
                </div>
                <div className="flex items-center gap-3">
                  <div className="h-5 w-5 rounded-full border-2 border-gray-300"></div>
                  <span className="text-gray-400">
                    Settlement processing - Pending
                  </span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section className="py-20 bg-red-50">
        <div className="container mx-auto px-4">
          <div className="max-w-4xl mx-auto">
            <div className="bg-white rounded-2xl p-8 shadow-lg">
              <div className="flex items-start gap-4">
                <div className="bg-red-100 rounded-full p-3">
                  <AlertCircle className="h-8 w-8 text-red-600" />
                </div>
                <div className="flex-1">
                  <h2 className="text-2xl font-bold text-gray-900 mb-4">
                    Emergency Claims Support
                  </h2>
                  <p className="text-gray-600 mb-6 text-pretty">
                    For urgent claims requiring immediate attention, contact our
                    24/7 emergency hotline.
                  </p>
                  <div className="flex flex-col sm:flex-row gap-4">
                    <Button className="bg-red-600 hover:bg-red-700">
                      <Phone className="mr-2 h-5 w-5" />
                      Call Emergency Line: 1-800-URGENT-1
                    </Button>
                    <Button
                      variant="outline"
                      className="border-red-600 text-red-600 hover:bg-red-600 hover:text-white bg-transparent"
                    >
                      Live Chat Support
                    </Button>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      <Footer />
    </div>
  );
}
