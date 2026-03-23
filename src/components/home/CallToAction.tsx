"use client";

import Link from "next/link";
import { Heart, ArrowRight } from "lucide-react";
import { Button } from "@/components/ui/Button";

export function CallToAction() {
  return (
    <section className="py-24 bg-gradient-to-br from-burgundy-600 via-burgundy-700 to-burgundy-800 relative overflow-hidden">
      {/* Background Pattern */}
      <div className="absolute inset-0 bg-cross-pattern opacity-10" />

      {/* Decorative Elements */}
      <div className="absolute top-0 left-0 w-96 h-96 bg-gold-500/10 rounded-full blur-3xl" />
      <div className="absolute bottom-0 right-0 w-96 h-96 bg-burgundy-500/20 rounded-full blur-3xl" />

      <div className="relative z-10 max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
        {/* Icon */}
        <div className="inline-flex items-center justify-center w-20 h-20 bg-white/10 backdrop-blur-sm rounded-full mb-8">
          <Heart className="w-10 h-10 text-gold-400" />
        </div>

        {/* Content */}
        <h2 className="text-3xl md:text-4xl lg:text-5xl font-serif font-bold text-white mb-6">
          We&apos;d Love to <span className="text-gold-400">Pray</span> for You
        </h2>
        <p className="text-lg md:text-xl text-cream-200 mb-10 max-w-2xl mx-auto leading-relaxed">
          Whatever you&apos;re facing, you don&apos;t have to face it alone. Our prayer
          team is ready to lift your needs before the throne of grace.
        </p>

        {/* CTA Buttons */}
        <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
          <Link href="/prayer">
            <Button
              variant="gold"
              size="lg"
              rightIcon={<ArrowRight className="w-5 h-5" />}
            >
              Submit a Prayer Request
            </Button>
          </Link>
          <Link href="/contact">
            <Button
              variant="outline"
              size="lg"
              className="border-white/30 text-white hover:bg-white/10 hover:text-white"
            >
              Contact Our Pastors
            </Button>
          </Link>
        </div>

        {/* Scripture */}
        <p className="mt-12 text-cream-300 text-sm italic">
          &ldquo;Cast all your anxiety on him because he cares for you.&rdquo;{" "}
          <span className="not-italic font-medium text-gold-400">— 1 Peter 5:7</span>
        </p>
      </div>
    </section>
  );
}


