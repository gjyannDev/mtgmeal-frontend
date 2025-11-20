import { Button } from "@/components/ui/button";
import { Facebook, Instagram, Twitter, Youtube } from "lucide-react";
import { Link } from "react-router-dom";
import Logo from "../assets/images/mtgmeal-logo-white.svg";

export default function FooterNavigation() {
  return (
    <footer className="main-container bg-foreground py-24">
      <div className="space-y-16 mb-48">
        <div className="space-y-4">
          <Link to="/" className="flex items-center gap-3">
            <img src={Logo} alt="MTG Meal Logo" className="w-112" />
          </Link>
        </div>
        <div className="grid gap-32 md:grid-cols-4">
          <div className="flex flex-col gap-2">
            <h2 className="text-md font-display text-white">
              Customer Support
            </h2>
            <ul className="space-y-2 text-xs text-white/85">
              <li>
                <Link to="" className="">
                  FAQs
                </Link>
              </li>
              <li>
                <Link to="" className="">
                  Delivery Area Coverage
                </Link>
              </li>
              <li>
                <Link to="" className="">
                  Payment Options
                </Link>
              </li>
              <li>
                <Link to="" className="">
                  Refund & Cancellation Policy
                </Link>
              </li>
              <li>
                <Link to="" className="">
                  Terms & Conditions
                </Link>
              </li>
              <li>
                <Link to="" className="">
                  Privacy Policy
                </Link>
              </li>
            </ul>
          </div>

          <div className="flex flex-col gap-2">
            <h2 className="text-md font-display text-white">Product</h2>
            <ul className="space-y-2 text-xs text-white/85">
              <li>
                <Link to="" className="">
                  Home
                </Link>
              </li>
              <li>
                <Link to="" className="">
                  Life Style Plan
                </Link>
              </li>
              <li>
                <Link to="" className="">
                  High Protein Plan
                </Link>
              </li>
              <li>
                <Link to="" className="">
                  Order Now
                </Link>
              </li>
              <li>
                <Link to="" className="">
                  How It Works
                </Link>
              </li>
            </ul>
          </div>

          <div className="flex flex-col gap-2">
            <h2 className="text-md font-display text-white">Contact</h2>
            <ul className="space-y-2 text-xs text-white/85">
              <li>
                <p>341 Dansalan St. Mandaluyong, Metro Manila</p>
              </li>
              <li>
                <p>(+63) 0963 762 8199</p>
              </li>
            </ul>
          </div>

          <div className="text-white flex flex-col gap-24">
            <div className="space-y-16">
              <div className="space-y-1">
                <h2 className="text-md font-display">
                  Share your thoughts with us.
                </h2>
                <p className="text-xs text-white/85">
                  Your opinion helps us make our meals even better.
                </p>
              </div>
              <Button asChild variant="default" size="sm">
                <Link to="/feedback" className="text-xs">
                  Give Feedback
                </Link>
              </Button>
            </div>

            <div>
              <h3 className="text-lg font-semibold mb-3">Contact Us</h3>
              <div className="flex items-center gap-16 text-white/85">
                <Link to="https://facebook.com" target="_blank">
                  <Facebook className="size-5 hover:text-[#ED4231]" />
                </Link>
                <Link to="https://twitter.com" target="_blank">
                  <Twitter className="size-5 hover:text-[#ED4231]" />
                </Link>
                <Link to="https://instagram.com" target="_blank">
                  <Instagram className="size-5 hover:text-[#ED4231]" />
                </Link>
                <Link to="https://youtube.com" target="_blank">
                  <Youtube className="size-5 hover:text-[#ED4231]" />
                </Link>
              </div>
            </div>
          </div>
        </div>
      </div>
      <div className="mt-12 border-t border-white/55 pt-6 text-sm text-white/85 text-left">
        ©2025 <span className="font-semibold text-white">MTGMeal</span> — All
        rights reserved.
      </div>
    </footer>
  );
}
