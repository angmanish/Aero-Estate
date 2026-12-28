"use client";

import { Mail, Phone } from "lucide-react";

export function Footer() {
  return (
    <footer id="contact" className="mx-auto max-w-[1380px] px-3 sm:px-6">
      <div className="rounded-t-[28px] bg-[#0c0c0c] px-8 pt-14 pb-10 text-white sm:rounded-t-[36px] sm:px-14 sm:pt-16">
        <div className="grid grid-cols-1 gap-10 sm:grid-cols-2 lg:grid-cols-4">
          {/* Column 1 */}
          <div>
            <h3 className="text-sm font-bold text-white">Quick Links</h3>
            <ul className="mt-5 space-y-3 text-xs text-white/60">
              <li>
                <a href="#" className="transition-colors hover:text-white">
                  Home
                </a>
              </li>
              <li>
                <a href="#about" className="transition-colors hover:text-white">
                  About Us
                </a>
              </li>
              <li>
                <a href="#about" className="transition-colors hover:text-white">
                  Our Team
                </a>
              </li>
              <li>
                <a
                  href="#contact"
                  className="transition-colors hover:text-white"
                >
                  Contact Us
                </a>
              </li>
            </ul>
          </div>

          {/* Column 2 */}
          <div>
            <h3 className="text-sm font-bold text-white">Properties</h3>
            <ul className="mt-5 space-y-3 text-xs text-white/60">
              <li>
                <a href="#about" className="transition-colors hover:text-white">
                  How We Work
                </a>
              </li>
              <li>
                <a
                  href="#featured-homes"
                  className="transition-colors hover:text-white"
                >
                  Explore
                </a>
              </li>
              <li>
                <a href="#" className="transition-colors hover:text-white">
                  Terms &amp; Agreement
                </a>
              </li>
              <li>
                <a href="#" className="transition-colors hover:text-white">
                  Privacy Policy
                </a>
              </li>
            </ul>
          </div>

          {/* Column 3 */}
          <div>
            <h3 className="text-sm font-bold text-white">Resources</h3>
            <ul className="mt-5 space-y-3 text-xs text-white/60">
              <li>
                <a
                  href="#featured-homes"
                  className="transition-colors hover:text-white"
                >
                  Milestones &amp; Updates
                </a>
              </li>
              <li>
                <a
                  href="#contact"
                  className="transition-colors hover:text-white"
                >
                  Support
                </a>
              </li>
            </ul>
          </div>

          {/* Column 4: Contact Us */}
          <div>
            <h3 className="text-sm font-bold text-white">Contact us</h3>
            <div className="mt-5 space-y-4">
              <a
                href="mailto:support@agentsestate.com"
                className="flex items-center gap-3.5 group"
              >
                <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-[#12eb5b] text-[#0b0b0b] transition-transform group-hover:scale-105">
                  <Mail className="h-4 w-4" />
                </span>
                <div>
                  <span className="block text-[11px] font-medium text-white/50">
                    Email
                  </span>
                  <span className="text-xs font-semibold text-white group-hover:text-[#12eb5b] transition-colors">
                    support@agentsestate.com
                  </span>
                </div>
              </a>

              <a
                href="tel:+13105550199"
                className="flex items-center gap-3.5 group"
              >
                <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-[#12eb5b] text-[#0b0b0b] transition-transform group-hover:scale-105">
                  <Phone className="h-4 w-4" />
                </span>
                <div>
                  <span className="block text-[11px] font-medium text-white/50">
                    Phone
                  </span>
                  <span className="text-xs font-semibold text-white group-hover:text-[#12eb5b] transition-colors">
                    +1 (310) 555-0199
                  </span>
                </div>
              </a>
            </div>
          </div>
        </div>

        {/* Bottom Divider & Copyright */}
        <div className="mt-14 border-t border-white/10 pt-7 text-center text-[11px] text-white/45">
          Copyright &copy; 2026 Agents. All rights reserved.
        </div>
      </div>
    </footer>
  );
}
