import { WaveUpDivider } from "@/lib/svg/layer";
import { Phone, Shield } from "lucide-react";
import React from "react";

export const Footer = () => {
  return (
    <>
      {/* Footer */}
      <WaveUpDivider
        colorClasses={["text-white", "text-white", "text-foreground"]}
      />
      <footer className="bg-foreground text-primary-foreground py-12">
        <div className="container mx-auto px-4">
          <div className="grid md:grid-cols-4 gap-8">
            <div>
              <div className="flex items-center gap-2 mb-4">
                <div className="h-8 w-8 bg-secondary rounded-lg flex items-center justify-center">
                  <Shield className="h-5 w-5 text-secondary-foreground" />
                </div>
                <span className="text-xl font-bold">SecureLife</span>
              </div>
              <p className="text-primary-foreground/80 mb-4">
                Comprehensive insurance coverage for peace of mind. Protecting
                families and businesses since 1973.
              </p>
              <div className="flex items-center gap-2 text-sm">
                <Phone className="h-4 w-4" />
                <span>(555) 123-4567</span>
              </div>
            </div>
            <div>
              <h4 className="font-semibold mb-4">Insurance Types</h4>
              <div className="space-y-2 text-sm text-primary-foreground/80">
                <div>Auto Insurance</div>
                <div>Home Insurance</div>
                <div>Health Insurance</div>
                <div>Business Insurance</div>
                <div>Life Insurance</div>
              </div>
            </div>
            <div>
              <h4 className="font-semibold mb-4">Company</h4>
              <div className="space-y-2 text-sm text-primary-foreground/80">
                <div>About Us</div>
                <div>Careers</div>
                <div>Press</div>
                <div>Investor Relations</div>
                <div>Contact</div>
              </div>
            </div>
            <div>
              <h4 className="font-semibold mb-4">Support</h4>
              <div className="space-y-2 text-sm text-primary-foreground/80">
                <div>Claims Center</div>
                <div>Customer Service</div>
                <div>Find an Agent</div>
                <div>Policy Management</div>
                <div>FAQ</div>
              </div>
            </div>
          </div>
          <div className="border-t border-primary-foreground/20 mt-8 pt-8 text-center text-sm text-primary-foreground/60">
            © 2025 SecureLife Insurance. All rights reserved. | Privacy Policy |
            Terms of Service
          </div>
        </div>
      </footer>
    </>
  );
};
