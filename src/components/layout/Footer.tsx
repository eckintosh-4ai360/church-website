"use client";

import Link from "next/link";
import {
  Church,
  MapPin,
  Phone,
  Mail,
  Clock,
  Facebook,
  Youtube,
  Instagram,
  Heart,
} from "lucide-react";

export function Footer() {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="bg-gradient-to-b from-navy-700 to-navy-900 text-white">
      {/* Main Footer */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12">
          {/* About */}
          <div className="space-y-4">
            <div className="flex items-center gap-3">
              <div className="w-12 h-12 rounded-xl bg-gradient-to-br from-gold-400 to-gold-600 flex items-center justify-center">
                <Church className="w-7 h-7 text-white" />
              </div>
              <div>
                <h3 className="font-display text-lg font-semibold text-white">
                  Church of Christ
                </h3>
                <p className="text-xs text-cream-300 tracking-widest uppercase">
                  Walking in Faith
                </p>
              </div>
            </div>
            <p className="text-cream-300 text-sm leading-relaxed">
              A loving community of believers committed to following Christ,
              serving others, and spreading the Gospel to all nations.
            </p>
            <div className="flex gap-3">
              <a
                href="#"
                className="w-10 h-10 rounded-full bg-white/10 flex items-center justify-center hover:bg-gold-500 transition-colors"
              >
                <Facebook className="w-5 h-5" />
              </a>
              <a
                href="#"
                className="w-10 h-10 rounded-full bg-white/10 flex items-center justify-center hover:bg-gold-500 transition-colors"
              >
                <Youtube className="w-5 h-5" />
              </a>
              <a
                href="#"
                className="w-10 h-10 rounded-full bg-white/10 flex items-center justify-center hover:bg-gold-500 transition-colors"
              >
                <Instagram className="w-5 h-5" />
              </a>
            </div>
          </div>

          {/* Quick Links */}
          <div>
            <h4 className="font-serif text-lg font-semibold text-white mb-4">
              Quick Links
            </h4>
            <ul className="space-y-3">
              {[
                { href: "/about", label: "About Us" },
                { href: "/sermons", label: "Sermons" },
                { href: "/events", label: "Events" },
                { href: "/prayer", label: "Prayer Request" },
                { href: "/contact", label: "Contact" },
                { href: "/give", label: "Give Online" },
              ].map((link) => (
                <li key={link.href}>
                  <Link
                    href={link.href}
                    className="text-cream-300 hover:text-gold-400 transition-colors text-sm"
                  >
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Service Times */}
          <div>
            <h4 className="font-serif text-lg font-semibold text-white mb-4">
              Service Times
            </h4>
            <ul className="space-y-4">
              <li className="flex items-start gap-3">
                <Clock className="w-5 h-5 text-gold-400 mt-0.5" />
                <div>
                  <p className="text-white font-medium">Sunday Worship</p>
                  <p className="text-cream-300 text-sm">9:00 AM & 11:00 AM</p>
                </div>
              </li>
              <li className="flex items-start gap-3">
                <Clock className="w-5 h-5 text-gold-400 mt-0.5" />
                <div>
                  <p className="text-white font-medium">Bible Study</p>
                  <p className="text-cream-300 text-sm">Wednesday 7:00 PM</p>
                </div>
              </li>
              <li className="flex items-start gap-3">
                <Clock className="w-5 h-5 text-gold-400 mt-0.5" />
                <div>
                  <p className="text-white font-medium">Youth Service</p>
                  <p className="text-cream-300 text-sm">Friday 6:00 PM</p>
                </div>
              </li>
            </ul>
          </div>

          {/* Contact Info */}
          <div>
            <h4 className="font-serif text-lg font-semibold text-white mb-4">
              Contact Us
            </h4>
            <ul className="space-y-4">
              <li className="flex items-start gap-3">
                <MapPin className="w-5 h-5 text-gold-400 mt-0.5" />
                <div>
                  <p className="text-cream-300 text-sm">
                    123 Faith Avenue
                    <br />
                    Springfield, IL 62701
                  </p>
                </div>
              </li>
              <li className="flex items-center gap-3">
                <Phone className="w-5 h-5 text-gold-400" />
                <a
                  href="tel:+1234567890"
                  className="text-cream-300 text-sm hover:text-gold-400 transition-colors"
                >
                  (123) 456-7890
                </a>
              </li>
              <li className="flex items-center gap-3">
                <Mail className="w-5 h-5 text-gold-400" />
                <a
                  href="mailto:info@churchofchrist.org"
                  className="text-cream-300 text-sm hover:text-gold-400 transition-colors"
                >
                  info@churchofchrist.org
                </a>
              </li>
            </ul>
          </div>
        </div>
      </div>

      {/* Bottom Bar */}
      <div className="border-t border-white/10">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-6">
          <div className="flex flex-col md:flex-row items-center justify-between gap-4">
            <p className="text-cream-400 text-sm text-center md:text-left">
              © {currentYear} Church of Christ. All rights reserved.
            </p>
            <p className="text-cream-400 text-sm flex items-center gap-1">
              Design by Eckintosh for the glory of God
            </p>
          </div>
        </div>
      </div>
    </footer>
  );
}


