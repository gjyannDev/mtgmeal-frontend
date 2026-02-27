import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog";
import { Separator } from "@/components/ui/separator";

interface PrivacyPolicyModalProps {
  open: boolean;
  onOpenChange: (open: boolean) => void;
}

export function PrivacyPolicyModal({
  open,
  onOpenChange,
}: PrivacyPolicyModalProps) {
  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent className="sm:max-w-2xl max-h-[90vh] flex flex-col">
        <DialogHeader>
          <DialogTitle className="text-base font-semibold">
            Privacy Policy & Terms of Service
          </DialogTitle>
          <p className="text-xs text-muted-foreground">
            Last updated: February 2026
          </p>
        </DialogHeader>

        <div className="overflow-y-auto max-h-[65vh] pr-2">
          <div className="space-y-5 text-sm text-foreground leading-relaxed">
            {/* Intro */}
            <p>
              MTGMeal ("Company," "We," "Us," or "Our") respects your privacy
              and is committed to protecting your personal data. This Privacy
              Policy explains how we collect, use, and disclose your information
              when you use our meal planning and delivery services. It also
              informs you about your privacy rights and how Philippine laws,
              particularly the{" "}
              <strong>Data Privacy Act of 2012 (RA 10173)</strong>, safeguard
              your data.
            </p>
            <p>
              By creating an account and using our services, you consent to the
              collection, processing, and use of your information in accordance
              with this Privacy Policy.
            </p>

            <Separator />

            {/* Interpretation and Definitions */}
            <section className="space-y-2">
              <h3 className="font-semibold text-sm">
                Interpretation and Definitions
              </h3>
              <h4 className="font-medium text-xs uppercase tracking-wide text-muted-foreground">
                Interpretation
              </h4>
              <p>
                Words with capitalized initial letters have specific meanings
                defined under the conditions below. These definitions apply
                whether terms appear in singular or plural.
              </p>

              <h4 className="font-medium text-xs uppercase tracking-wide text-muted-foreground mt-3">
                Definitions
              </h4>
              <ul className="space-y-1.5 list-none">
                {[
                  {
                    term: "Account",
                    def: "A unique profile created for you to access our meal planning and delivery services.",
                  },
                  {
                    term: "Company",
                    def: "MTGMeal, the online meal planning and food delivery platform operating in the Philippines.",
                  },
                  {
                    term: "Cookies",
                    def: "Small files stored on your device that help enhance your experience on our platform.",
                  },
                  {
                    term: "Country",
                    def: "Refers to the Philippines.",
                  },
                  {
                    term: "Device",
                    def: "Any device that can access our platform, such as a computer, tablet, or smartphone.",
                  },
                  {
                    term: "Personal Data",
                    def: "Any information that can identify an individual, including full name, home address, email, phone number, and GPS delivery coordinates.",
                  },
                  {
                    term: "Service",
                    def: "Refers to the MTGMeal platform, including meal plan subscriptions, order management, and delivery services.",
                  },
                  {
                    term: "Service Provider",
                    def: "Third-party companies or individuals that help facilitate our services, such as payment processors (PayMongo) and hosting providers.",
                  },
                  {
                    term: "Subscription",
                    def: "A recurring meal plan arrangement where customers receive daily meal deliveries for a defined period.",
                  },
                  {
                    term: "You",
                    def: "The individual creating an account and using our services.",
                  },
                ].map(({ term, def }) => (
                  <li key={term}>
                    <span className="font-medium">{term}:</span> {def}
                  </li>
                ))}
              </ul>
            </section>

            <Separator />

            {/* Data Collection */}
            <section className="space-y-2">
              <h3 className="font-semibold text-sm">
                Collection and Use of Personal Data
              </h3>
              <h4 className="font-medium text-xs uppercase tracking-wide text-muted-foreground">
                Types of Data Collected
              </h4>
              <ul className="list-disc list-inside space-y-1 text-sm">
                <li>Full Name</li>
                <li>Email Address</li>
                <li>Phone Number</li>
                <li>Delivery Address</li>
                <li>GPS Coordinates (for accurate delivery)</li>
                <li>Payment Information (processed securely via PayMongo)</li>
                <li>Meal Plan Preferences and Health Profile (optional)</li>
                <li>Order and Subscription History</li>
              </ul>
              <p className="text-muted-foreground text-xs mt-2">
                We only use cookies for account session management. We do not
                collect IP addresses, browser types, or other browsing-related
                data beyond what is necessary to provide our services.
              </p>
            </section>

            <Separator />

            {/* How We Use Data */}
            <section className="space-y-2">
              <h3 className="font-semibold text-sm">
                How We Use Your Personal Data
              </h3>
              <ul className="list-disc list-inside space-y-1 text-sm">
                <li>
                  To create and manage your account and meal plan subscriptions.
                </li>
                <li>To process payments and deliver orders to your address.</li>
                <li>
                  To generate AI-powered meal plan recommendations based on your
                  health profile.
                </li>
                <li>
                  To send delivery notifications, order status updates, and
                  reminders via email.
                </li>
                <li>
                  To assign riders and coordinate daily delivery logistics.
                </li>
                <li>
                  To process cancellation requests and issue pro-rated refunds.
                </li>
                <li>
                  To analyze service performance and improve our platform.
                </li>
                <li>To comply with legal obligations under Philippine law.</li>
              </ul>
            </section>

            <Separator />

            {/* Data Sharing */}
            <section className="space-y-2">
              <h3 className="font-semibold text-sm">
                Data Sharing and Disclosure
              </h3>
              <p>
                We do not sell, rent, or trade your personal information.
                However, we may share your data in these cases:
              </p>
              <ul className="list-disc list-inside space-y-1 text-sm">
                <li>
                  <span className="font-medium">With Service Providers</span>{" "}
                  for operational support, such as PayMongo for payment
                  processing.
                </li>
                <li>
                  <span className="font-medium">For Legal Compliance</span>, if
                  required by law enforcement or government agencies.
                </li>
                <li>
                  <span className="font-medium">In Business Transfers</span>,
                  such as mergers or acquisitions, where data may be
                  transferred.
                </li>
                <li>
                  <span className="font-medium">With Delivery Riders</span> —
                  limited to your name, address, and delivery notes required to
                  fulfill your order.
                </li>
              </ul>
            </section>

            <Separator />

            {/* Retention */}
            <section className="space-y-2">
              <h3 className="font-semibold text-sm">
                Retention of Your Personal Data
              </h3>
              <p>
                We retain your personal information for as long as necessary to
                fulfill our services, comply with legal obligations, and resolve
                disputes. Subscription and order history is retained for
                accounting and compliance purposes.
              </p>
            </section>

            <Separator />

            {/* Deletion */}
            <section className="space-y-2">
              <h3 className="font-semibold text-sm">Data Deletion Policy</h3>
              <p>
                Users cannot delete their data manually through the platform. If
                you wish to request data deletion, you must contact us through
                the details provided below. However, we may retain some data for
                compliance with legal and regulatory requirements.
              </p>
            </section>

            <Separator />

            {/* Security */}
            <section className="space-y-2">
              <h3 className="font-semibold text-sm">Data Security</h3>
              <p>
                We implement reasonable security measures to protect your
                personal data from unauthorized access, alteration, disclosure,
                or destruction. All payment transactions are securely processed
                through PayMongo. However, no method of transmission over the
                internet is 100% secure, and we cannot guarantee absolute
                security.
              </p>
            </section>

            <Separator />

            {/* Children */}
            <section className="space-y-2">
              <h3 className="font-semibold text-sm">Children's Privacy</h3>
              <p>
                Our services are not intended for individuals under 13 years
                old. If we discover that a child has provided us with personal
                data without parental consent, we will take steps to delete it.
              </p>
            </section>

            <Separator />

            {/* Changes */}
            <section className="space-y-2">
              <h3 className="font-semibold text-sm">
                Changes to This Privacy Policy
              </h3>
              <p>
                We may update this Privacy Policy from time to time. Any
                significant changes will be communicated through the platform or
                via email.
              </p>
            </section>

            <Separator />

            {/* Contact */}
            <section className="space-y-2">
              <h3 className="font-semibold text-sm">Contact Us</h3>
              <p>
                If you have any questions or requests regarding this Privacy
                Policy, you may contact us at:
              </p>
              <ul className="space-y-1 text-sm">
                <li>
                  📧 <span className="font-medium">Email:</span>{" "}
                  support@mtgmeal.com
                </li>
              </ul>
            </section>
          </div>
        </div>
      </DialogContent>
    </Dialog>
  );
}
