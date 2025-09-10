import {
  Shield,
  Users,
  Award,
  Target,
  CheckCircle,
} from "lucide-react";
import { Card, CardContent } from "@/components/ui/card";
import { Header } from "../header/page";
import { Footer } from "../footer";

export default function AboutPage() {
  return (
    <div className="min-h-screen bg-background">
      <Header />
      <section className="bg-gradient-to-br from-primary/10 via-green-50 to-emerald-50 py-20">
        <div className="container mx-auto px-4 text-center">
          <h1 className="text-5xl font-bold text-gray-900 mb-6 text-balance">
            About SecureLife Insurance
          </h1>
          <p className="text-xl text-gray-600 mb-8 max-w-3xl mx-auto text-pretty">
            For over 50 years, we've been protecting families and businesses
            with comprehensive insurance solutions built on trust, reliability,
            and exceptional service.
          </p>
          <div className="flex flex-wrap justify-center gap-8 text-center">
            <div className="bg-white rounded-lg p-6 shadow-sm">
              <div className="text-3xl font-bold text-primary mb-2">50+</div>
              <div className="text-gray-600">Years of Service</div>
            </div>
            <div className="bg-white rounded-lg p-6 shadow-sm">
              <div className="text-3xl font-bold text-primary mb-2">2M+</div>
              <div className="text-gray-600">Customers Protected</div>
            </div>
            <div className="bg-white rounded-lg p-6 shadow-sm">
              <div className="text-3xl font-bold text-primary mb-2">99.8%</div>
              <div className="text-gray-600">Claims Satisfaction</div>
            </div>
          </div>
        </div>
      </section>

      <section className="py-20 bg-white">
        <div className="container mx-auto px-4">
          <div className="grid md:grid-cols-2 gap-12 items-center">
            <div>
              <h2 className="text-4xl font-bold text-gray-900 mb-6">
                Our Mission
              </h2>
              <p className="text-lg text-gray-600 mb-6 text-pretty">
                To provide comprehensive insurance protection that gives our
                customers peace of mind, knowing they're covered when life's
                unexpected moments happen.
              </p>
              <div className="space-y-4">
                <div className="flex items-start gap-3">
                  <CheckCircle className="h-6 w-6 text-primary mt-1 flex-shrink-0" />
                  <div>
                    <h3 className="font-semibold text-gray-900">
                      Customer-First Approach
                    </h3>
                    <p className="text-gray-600">
                      Every decision we make prioritizes our customers' needs
                      and satisfaction.
                    </p>
                  </div>
                </div>
                <div className="flex items-start gap-3">
                  <CheckCircle className="h-6 w-6 text-primary mt-1 flex-shrink-0" />
                  <div>
                    <h3 className="font-semibold text-gray-900">
                      Financial Stability
                    </h3>
                    <p className="text-gray-600">
                      Strong financial foundation ensures we're here when you
                      need us most.
                    </p>
                  </div>
                </div>
                <div className="flex items-start gap-3">
                  <CheckCircle className="h-6 w-6 text-primary mt-1 flex-shrink-0" />
                  <div>
                    <h3 className="font-semibold text-gray-900">Innovation</h3>
                    <p className="text-gray-600">
                      Continuously improving our services with modern technology
                      and solutions.
                    </p>
                  </div>
                </div>
              </div>
            </div>
            <div className="bg-gradient-to-br from-primary/10 to-green-50 rounded-2xl p-8">
              <Shield className="h-16 w-16 text-primary mb-6" />
              <h3 className="text-2xl font-bold text-gray-900 mb-4">
                Our Vision
              </h3>
              <p className="text-gray-600 text-pretty">
                To be the most trusted insurance partner, empowering individuals
                and businesses to pursue their dreams with confidence, knowing
                they're protected by comprehensive coverage and exceptional
                service.
              </p>
            </div>
          </div>
        </div>
      </section>

      <section className="py-20 bg-gray-50">
        <div className="container mx-auto px-4">
          <div className="text-center mb-16">
            <h2 className="text-4xl font-bold text-gray-900 mb-4">
              Our Core Values
            </h2>
            <p className="text-xl text-gray-600 max-w-2xl mx-auto text-pretty">
              These principles guide everything we do and shape how we serve our
              customers every day.
            </p>
          </div>
          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
            <Card className="text-center border-0 shadow-sm hover:shadow-md transition-shadow">
              <CardContent className="p-8">
                <div className="bg-primary/10 rounded-full w-16 h-16 flex items-center justify-center mx-auto mb-6">
                  <Shield className="h-8 w-8 text-primary" />
                </div>
                <h3 className="text-xl font-bold text-gray-900 mb-4">
                  Integrity
                </h3>
                <p className="text-gray-600 text-pretty">
                  We operate with honesty, transparency, and ethical practices
                  in all our interactions.
                </p>
              </CardContent>
            </Card>
            <Card className="text-center border-0 shadow-sm hover:shadow-md transition-shadow">
              <CardContent className="p-8">
                <div className="bg-primary/10 rounded-full w-16 h-16 flex items-center justify-center mx-auto mb-6">
                  <Users className="h-8 w-8 text-primary" />
                </div>
                <h3 className="text-xl font-bold text-gray-900 mb-4">
                  Community
                </h3>
                <p className="text-gray-600 text-pretty">
                  We're committed to supporting and strengthening the
                  communities we serve.
                </p>
              </CardContent>
            </Card>
            <Card className="text-center border-0 shadow-sm hover:shadow-md transition-shadow">
              <CardContent className="p-8">
                <div className="bg-primary/10 rounded-full w-16 h-16 flex items-center justify-center mx-auto mb-6">
                  <Award className="h-8 w-8 text-primary" />
                </div>
                <h3 className="text-xl font-bold text-gray-900 mb-4">
                  Excellence
                </h3>
                <p className="text-gray-600 text-pretty">
                  We strive for excellence in every aspect of our service and
                  coverage.
                </p>
              </CardContent>
            </Card>
            <Card className="text-center border-0 shadow-sm hover:shadow-md transition-shadow">
              <CardContent className="p-8">
                <div className="bg-primary/10 rounded-full w-16 h-16 flex items-center justify-center mx-auto mb-6">
                  <Target className="h-8 w-8 text-primary" />
                </div>
                <h3 className="text-xl font-bold text-gray-900 mb-4">
                  Innovation
                </h3>
                <p className="text-gray-600 text-pretty">
                  We embrace new technologies and approaches to better serve our
                  customers.
                </p>
              </CardContent>
            </Card>
          </div>
        </div>
      </section>

      <section className="py-20 bg-white">
        <div className="container mx-auto px-4">
          <div className="text-center mb-16">
            <h2 className="text-4xl font-bold text-gray-900 mb-4">
              Leadership Team
            </h2>
            <p className="text-xl text-gray-600 max-w-2xl mx-auto text-pretty">
              Meet the experienced professionals leading SecureLife Insurance
              into the future.
            </p>
          </div>
          <div className="grid md:grid-cols-3 gap-8">
            <Card className="text-center border-0 shadow-sm hover:shadow-md transition-shadow">
              <CardContent className="p-8">
                <img
                  src="/professional-woman-smiling.png"
                  alt="Sarah Johnson, CEO"
                  className="w-24 h-24 rounded-full mx-auto mb-6 object-cover"
                />
                <h3 className="text-xl font-bold text-gray-900 mb-2">
                  Sarah Johnson
                </h3>
                <p className="text-primary font-medium mb-4">
                  Chief Executive Officer
                </p>
                <p className="text-gray-600 text-sm text-pretty">
                  25+ years in insurance industry, leading digital
                  transformation and customer experience initiatives.
                </p>
              </CardContent>
            </Card>
            <Card className="text-center border-0 shadow-sm hover:shadow-md transition-shadow">
              <CardContent className="p-8">
                <img
                  src="/professional-man-suit.png"
                  alt="Michael Chen, CTO"
                  className="w-24 h-24 rounded-full mx-auto mb-6 object-cover"
                />
                <h3 className="text-xl font-bold text-gray-900 mb-2">
                  Michael Chen
                </h3>
                <p className="text-primary font-medium mb-4">
                  Chief Technology Officer
                </p>
                <p className="text-gray-600 text-sm text-pretty">
                  Technology visionary with expertise in AI, data analytics, and
                  digital insurance platforms.
                </p>
              </CardContent>
            </Card>
            <Card className="text-center border-0 shadow-sm hover:shadow-md transition-shadow">
              <CardContent className="p-8">
                <img
                  src="/happy-mother-with-family.png"
                  alt="Lisa Rodriguez, COO"
                  className="w-24 h-24 rounded-full mx-auto mb-6 object-cover"
                />
                <h3 className="text-xl font-bold text-gray-900 mb-2">
                  Lisa Rodriguez
                </h3>
                <p className="text-primary font-medium mb-4">
                  Chief Operating Officer
                </p>
                <p className="text-gray-600 text-sm text-pretty">
                  Operations expert focused on streamlining processes and
                  enhancing customer service delivery.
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
