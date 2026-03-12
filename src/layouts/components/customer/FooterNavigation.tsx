import Logo from "@/assets/images/mtgmeal-logo-white.svg";
import { Button } from "@/components/ui/button";
import { Facebook, Instagram, Twitter, Youtube } from "lucide-react";
import { Link } from "react-router-dom";

export default function FooterNavigation() {
  return (
    <footer className="bg-foreground py-12">
      <div className="main-container">
        {/* Logo */}
        <div className="mb-10">
          <Link to="/" className="flex items-center gap-3">
            <img src={Logo} alt="MTG Meal Logo" className="w-104 lg:w-188" />
          </Link>
        </div>

        {/* Grid */}
        <div className="grid grid-cols-1 gap-10 sm:grid-cols-2 lg:grid-cols-4 mb-12">
          {/* Customer Support */}
          <div className="flex flex-col gap-3">
            <h2 className="text-sm font-semibold font-display text-white">
              Customer Support
            </h2>
            <ul className="space-y-2 text-xs text-white/85">
              {[
                "FAQs",
                "Delivery Area Coverage",
                "Payment Options",
                "Refund & Cancellation Policy",
                "Terms & Conditions",
                "Privacy Policy",
              ].map((item) => (
                <li key={item}>
                  <Link to="" className="hover:text-white transition-colors">
                    {item}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Product */}
          <div className="flex flex-col gap-3">
            <h2 className="text-sm font-semibold font-display text-white">
              Product
            </h2>
            <ul className="space-y-2 text-xs text-white/85">
              {[
                "Home",
                "Life Style Plan",
                "High Protein Plan",
                "Order Now",
                "How It Works",
              ].map((item) => (
                <li key={item}>
                  <Link to="" className="hover:text-white transition-colors">
                    {item}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Contact */}
          <div className="flex flex-col gap-3">
            <h2 className="text-sm font-semibold font-display text-white">
              Contact
            </h2>
            <ul className="space-y-2 text-xs text-white/85">
              <li>
                <p>341 Dansalan St. Mandaluyong, Metro Manila</p>
              </li>
              <li>
                <p>(+63) 0963 762 8199</p>
              </li>
            </ul>
          </div>

          {/* Feedback + Social */}
          <div className="text-white flex flex-col gap-8">
            <div className="space-y-4">
              <div className="space-y-1">
                <h2 className="text-sm font-semibold font-display">
                  Share your thoughts with us.
                </h2>
                <p className="text-xs text-white/85">
                  Your opinion helps us make our meals even better.
                </p>
              </div>
              <Button asChild variant="default" size="sm">
                <Link to="/contact" className="text-xs">
                  Give Feedback
                </Link>
              </Button>
            </div>

            <div>
              <h3 className="text-sm font-semibold mb-3">Contact Us</h3>
              <div className="flex items-center gap-4 text-white/85">
                <Link to="https://facebook.com" target="_blank">
                  <Facebook className="size-5 hover:text-[#ED4231] transition-colors" />
                </Link>
                <Link to="https://twitter.com" target="_blank">
                  <Twitter className="size-5 hover:text-[#ED4231] transition-colors" />
                </Link>
                <Link to="https://instagram.com" target="_blank">
                  <Instagram className="size-5 hover:text-[#ED4231] transition-colors" />
                </Link>
                <Link to="https://youtube.com" target="_blank">
                  <Youtube className="size-5 hover:text-[#ED4231] transition-colors" />
                </Link>
              </div>
            </div>
          </div>
        </div>

        {/* Bottom bar */}
        <div className="border-t border-white/20 pt-6 text-xs text-white/70 text-left">
          ©2025 <span className="font-semibold text-white">MTGMeal</span> — All
          rights reserved.
        </div>
      </div>
    </footer>
  );
}
