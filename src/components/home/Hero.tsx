"use client";

import Link from "next/link";
import { ArrowRight, Play, Calendar, Heart, BookOpen, Group, GroupIcon } from "lucide-react";
import { Button } from "@/components/ui/Button";

export function Hero() {
  return (
    <section className="relative min-h-screen flex items-center justify-center overflow-hidden">
      {/* Background Image */}
      <div
        className="absolute inset-0 bg-cover bg-center bg-no-repeat"
        style={{
          backgroundImage:
            "url('https://images.unsplash.com/photo-1438232992991-995b7058bbb3?q=80&w=2073&auto=format&fit=crop')",
        }}
      />

      {/* Overlay */}
      <div className="absolute inset-0 overlay-gradient" />

      {/* Decorative Elements */}
      <div className="absolute inset-0 bg-cross-pattern opacity-30" />

      {/* Animated Light Rays */}
      <div className="absolute inset-0 overflow-hidden">
        <div className="absolute -top-1/2 left-1/2 -translate-x-1/2 w-[200%] h-[200%] animate-float opacity-20">
          <div className="absolute inset-0 bg-gradient-radial from-gold-400/30 via-transparent to-transparent" />
        </div>
      </div>

      {/* Content */}
      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-32 text-center">
        <div className="space-y-8">
          {/* Tagline */}
          <div className="inline-flex items-center gap-2 px-4 py-2 bg-white/10 backdrop-blur-sm rounded-full border border-white/20 animate-fade-in">
            <span className="w-2 h-2 bg-gold-400 rounded-full animate-pulse" />
            <span className="text-cream-100 text-sm font-medium tracking-wide">
              Welcome to Our Church Family
            </span>
          </div>

          {/* Main Heading */}
          <h1 className="animate-fade-in animate-delay-100">
            <span className="block text-cream-100 text-lg md:text-xl font-light tracking-widest uppercase mb-4">
              Church of Christ
            </span>
            <span className="block font-serif text-5xl md:text-7xl lg:text-8xl font-bold text-white leading-tight">
              Walking in
              <span className="text-gradient block mt-2">Faith Together</span>
            </span>
          </h1>

          {/* Subtitle */}
          <p className="max-w-2xl mx-auto text-cream-200 text-lg md:text-xl font-light leading-relaxed animate-fade-in animate-delay-200">
            A loving community of believers committed to following Christ,
            serving others, and spreading the Gospel to all nations.
          </p>

          {/* CTA Buttons */}
          <div className="flex flex-col sm:flex-row items-center justify-center gap-4 animate-fade-in animate-delay-300">
            <Link href="/events">
              <Button
                variant="gold"
                size="lg"
                rightIcon={<ArrowRight className="w-5 h-5" />}
              >
                Join Us This Sunday
              </Button>
            </Link>
            <Link href="/sermons">
              <Button
                variant="outline"
                size="lg"
                leftIcon={<Play className="w-5 h-5" />}
                className="border-white/30 text-white hover:bg-white/10 hover:text-white"
              >
                Watch Latest Sermon
              </Button>
            </Link>
          </div>

          {/* Quick Info Cards */}
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 max-w-2xl mx-auto mt-12 animate-fade-in animate-delay-400">
            <div className="bg-white/10 backdrop-blur-sm rounded-xl p-6 border border-white/10 hover:bg-white/15 transition-all duration-300">
              <Calendar className="w-8 h-8 text-gold-400 mb-3" />
              <h3 className="text-white font-semibold mb-1">Sunday Worship</h3>
              <p className="text-cream-300 text-sm">9:00 AM & 12:00 PM</p>
            </div>
            <div className="bg-white/10 backdrop-blur-sm rounded-xl p-6 border border-white/10 hover:bg-white/15 transition-all duration-300">
              <GroupIcon className="w-8 h-8 text-gold-400 mb-3" />
              <h3 className="text-white font-semibold mb-1">Men's Training</h3>
              <p className="text-cream-300 text-sm">Tuesday 6:30 PM</p>
            </div>
            <div className="bg-white/10 backdrop-blur-sm rounded-xl p-6 border border-white/10 hover:bg-white/15 transition-all duration-300">
              <BookOpen className="w-8 h-8 text-gold-400 mb-3" />
              <h3 className="text-white font-semibold mb-1">Bible Studies</h3>
              <p className="text-cream-300 text-sm">Wednesday 6:30 PM</p>
            </div>
            <div className="bg-white/10 backdrop-blur-sm rounded-xl p-6 border border-white/10 hover:bg-white/15 transition-all duration-300">
              <Heart className="w-8 h-8 text-gold-400 mb-3" />
              <h3 className="text-white font-semibold mb-1">Song & Prayers</h3>
              <p className="text-cream-300 text-sm">Saturday 6:30 PM</p>
            </div>
          </div>
        </div>
      </div>

      {/* Scroll Indicator */}
      <div className="absolute bottom-8 left-1/2 -translate-x-1/2 animate-bounce">
        <div className="w-8 h-12 rounded-full border-2 border-white/30 flex items-start justify-center p-2">
          <div className="w-1.5 h-3 bg-gold-400 rounded-full animate-pulse" />
        </div>
      </div>
    </section>
  );
}


