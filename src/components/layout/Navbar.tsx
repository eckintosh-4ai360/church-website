"use client";

import { useState, useEffect } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { cn } from "@/lib/utils";
import {
  Menu,
  X,
  ChevronDown,
  Church,
  Calendar,
  BookOpen,
  Heart,
  Users,
  Phone,
} from "lucide-react";

const navLinks = [
  { href: "/", label: "Home", icon: Church },
  { href: "/events", label: "Events", icon: Calendar },
  { href: "/sermons", label: "Sermons", icon: BookOpen },
  { href: "/prayer", label: "Prayer", icon: Heart },
  { href: "/about", label: "About", icon: Users },
  { href: "/contact", label: "Contact", icon: Phone },
];

export function Navbar() {
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const pathname = usePathname();

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 20);
    };
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  return (
    <header
      className={cn(
        "fixed top-0 left-0 right-0 z-50 transition-all duration-500",
        isScrolled
          ? "bg-white/95 backdrop-blur-lg shadow-elegant py-2"
          : "bg-transparent py-4"
      )}
    >
      <nav className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between">
          {/* Logo */}
          <Link
            href="/"
            className="flex items-center gap-3 group"
          >
            <div
              className={cn(
                "w-12 h-12 rounded-xl flex items-center justify-center transition-all duration-300",
                "bg-gradient-to-br from-gold-400 to-gold-600 group-hover:shadow-glow"
              )}
            >
              <Church className="w-7 h-7 text-white" />
            </div>
            <div className="hidden sm:block">
              <h1
                className={cn(
                  "font-display text-xl font-semibold tracking-wide transition-colors duration-300",
                  isScrolled ? "text-navy-700" : "text-white"
                )}
              >
                Church of Christ
              </h1>
              <h2
                className={cn(
                  "text-lg font-bold tracking-widest uppercase transition-colors duration-300",
                  isScrolled ? "text-navy-500" : "text-cream-200"
                )}
              >
                Mumford
              </h2>
            </div>
          </Link>

          {/* Desktop Navigation */}
          <div className="hidden lg:flex items-center gap-1">
            {navLinks.map((link) => (
              <Link
                key={link.href}
                href={link.href}
                className={cn(
                  "px-4 py-2 rounded-lg text-sm font-medium transition-all duration-300",
                  pathname === link.href
                    ? isScrolled
                      ? "bg-gold-100 text-gold-700"
                      : "bg-white/20 text-white"
                    : isScrolled
                    ? "text-navy-600 hover:bg-cream-100 hover:text-navy-800"
                    : "text-cream-100 hover:bg-white/10 hover:text-white"
                )}
              >
                {link.label}
              </Link>
            ))}
          </div>

          {/* CTA Button */}
          <div className="hidden lg:block">
            <Link
              href="/prayer"
              className={cn(
                "inline-flex items-center gap-2 px-5 py-2.5 rounded-lg font-medium transition-all duration-300",
                isScrolled
                  ? "bg-burgundy-500 text-white hover:bg-burgundy-600 shadow-sm hover:shadow-md"
                  : "bg-white text-navy-700 hover:bg-cream-100"
              )}
            >
              <Heart className="w-4 h-4" />
              Prayer Request
            </Link>
          </div>

          {/* Mobile Menu Button */}
          <button
            onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
            className={cn(
              "lg:hidden p-2 rounded-lg transition-colors",
              isScrolled
                ? "text-navy-600 hover:bg-cream-100"
                : "text-white hover:bg-white/10"
            )}
          >
            {isMobileMenuOpen ? (
              <X className="w-6 h-6" />
            ) : (
              <Menu className="w-6 h-6" />
            )}
          </button>
        </div>

        {/* Mobile Menu */}
        <div
          className={cn(
            "lg:hidden overflow-hidden transition-all duration-300",
            isMobileMenuOpen ? "max-h-96 mt-4" : "max-h-0"
          )}
        >
          <div className="bg-white rounded-xl shadow-card p-4 space-y-1">
            {navLinks.map((link) => {
              const Icon = link.icon;
              return (
                <Link
                  key={link.href}
                  href={link.href}
                  onClick={() => setIsMobileMenuOpen(false)}
                  className={cn(
                    "flex items-center gap-3 px-4 py-3 rounded-lg transition-all duration-200",
                    pathname === link.href
                      ? "bg-gold-100 text-gold-700"
                      : "text-navy-600 hover:bg-cream-100"
                  )}
                >
                  <Icon className="w-5 h-5" />
                  {link.label}
                </Link>
              );
            })}
            <div className="pt-2 mt-2 border-t border-cream-200">
              <Link
                href="/prayer"
                onClick={() => setIsMobileMenuOpen(false)}
                className="flex items-center justify-center gap-2 w-full px-4 py-3 bg-burgundy-500 text-white rounded-lg font-medium hover:bg-burgundy-600 transition-colors"
              >
                <Heart className="w-4 h-4" />
                Submit Prayer Request
              </Link>
            </div>
          </div>
        </div>
      </nav>
      
    </header>
  );
}


