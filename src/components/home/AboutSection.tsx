"use client";

import Link from "next/link";
import { ArrowRight, Heart, BookOpen, Users, Church } from "lucide-react";
import { Button } from "@/components/ui/Button";
import { Badge } from "@/components/ui/Badge";

const values = [
  {
    icon: BookOpen,
    title: "Biblical Teaching",
    description: "Grounded in the truth of God's Word, teaching the whole counsel of Scripture.",
  },
  {
    icon: Heart,
    title: "Loving Community",
    description: "A caring family that supports one another through life's journey.",
  },
  {
    icon: Users,
    title: "Serving Others",
    description: "Reaching out to our community and world with the love of Christ.",
  },
  {
    icon: Church,
    title: "Authentic Worship",
    description: "Heartfelt praise and worship that glorifies God in spirit and truth.",
  },
];

export function AboutSection() {
  return (
    <section className="py-24 bg-white relative overflow-hidden">
      {/* Decorative Background */}
      <div className="absolute top-0 right-0 w-1/2 h-full bg-gradient-to-l from-cream-100 to-transparent" />

      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
          {/* Content */}
          <div>
            <Badge variant="gold" size="md" className="mb-4">
              About Our Church
            </Badge>
            <h2 className="text-3xl md:text-4xl font-serif font-semibold text-navy-700 mb-6">
              A Place Where{" "}
              <span className="text-burgundy-600">Faith Grows</span> and{" "}
              <span className="text-gold-600">Lives Transform</span>
            </h2>
            <p className="text-navy-500 text-lg leading-relaxed mb-6">
              For over 50 years, Church of Christ has been a beacon of hope in
              our community. We are a congregation committed to the simple,
              biblical pattern of worship and service as described in the New
              Testament.
            </p>
            <p className="text-navy-400 leading-relaxed mb-8">
              Our mission is to share the Gospel of Jesus Christ, make
              disciples, and serve others with love and compassion. We believe
              that everyone deserves to know the transforming power of God's
              grace, and we welcome you to experience it with us.
            </p>

            <div className="flex flex-wrap gap-4">
              <Link href="/about">
                <Button variant="primary" rightIcon={<ArrowRight className="w-4 h-4" />}>
                  Learn Our Story
                </Button>
              </Link>
              <Link href="/about#leadership">
                <Button variant="ghost">Meet Our Leaders</Button>
              </Link>
            </div>
          </div>

          {/* Image Grid */}
          <div className="relative">
            <div className="grid grid-cols-2 gap-4">
              <div className="space-y-4">
                <div className="h-48 rounded-2xl overflow-hidden shadow-card">
                  <div
                    className="w-full h-full bg-cover bg-center hover:scale-110 transition-transform duration-500"
                    style={{
                      backgroundImage:
                        "url('https://images.unsplash.com/photo-1601142634808-38923eb7c560?w=400')",
                    }}
                  />
                </div>
                <div className="h-64 rounded-2xl overflow-hidden shadow-card">
                  <div
                    className="w-full h-full bg-cover bg-center hover:scale-110 transition-transform duration-500"
                    style={{
                      backgroundImage:
                        "url('https://images.unsplash.com/photo-1544465544-1b71aee9dfa3?w=400')",
                    }}
                  />
                </div>
              </div>
              <div className="space-y-4 pt-8">
                <div className="h-64 rounded-2xl overflow-hidden shadow-card">
                  <div
                    className="w-full h-full bg-cover bg-center hover:scale-110 transition-transform duration-500"
                    style={{
                      backgroundImage:
                        "url('https://images.unsplash.com/photo-1499652848871-1527a310b13a?w=400')",
                    }}
                  />
                </div>
                <div className="h-48 rounded-2xl overflow-hidden shadow-card">
                  <div
                    className="w-full h-full bg-cover bg-center hover:scale-110 transition-transform duration-500"
                    style={{
                      backgroundImage:
                        "url('https://images.unsplash.com/photo-1485178575877-1a13bf489dfe?w=400')",
                    }}
                  />
                </div>
              </div>
            </div>

            {/* Stats Badge */}
            <div className="absolute -bottom-6 -left-6 bg-burgundy-600 text-white rounded-2xl p-6 shadow-xl">
              <p className="text-4xl font-serif font-bold">50+</p>
              <p className="text-cream-200 text-sm">Years of Ministry</p>
            </div>
          </div>
        </div>

        {/* Values Grid */}
        <div className="mt-24 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {values.map((value, index) => (
            <div
              key={value.title}
              className="bg-cream-50 rounded-xl p-6 hover:bg-cream-100 transition-colors duration-300 group animate-fade-in"
              style={{ animationDelay: `${index * 100}ms` }}
            >
              <div className="w-14 h-14 bg-gold-100 rounded-xl flex items-center justify-center mb-4 group-hover:bg-gold-200 transition-colors">
                <value.icon className="w-7 h-7 text-gold-600" />
              </div>
              <h3 className="font-serif text-lg font-semibold text-navy-700 mb-2">
                {value.title}
              </h3>
              <p className="text-navy-400 text-sm">{value.description}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}


