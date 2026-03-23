"use client";

import Link from "next/link";
import { Play, Clock, Calendar, ArrowRight, Download, BookOpen } from "lucide-react";
import { Card, CardContent } from "@/components/ui/Card";
import { Badge } from "@/components/ui/Badge";
import { Button } from "@/components/ui/Button";
import { formatDate, formatDuration } from "@/lib/utils";

// Sample sermons data - in production, this would come from the database
const sampleSermons = [
  {
    id: "1",
    title: "Walking by Faith, Not by Sight",
    speaker: "Pastor John Smith",
    description: "Discover how to trust God even when the path ahead seems unclear.",
    date: new Date(Date.now() - 2 * 24 * 60 * 60 * 1000),
    series: "Faith Journey",
    scripture: "2 Corinthians 5:7",
    duration: 2580,
    thumbnailUrl: "https://images.unsplash.com/photo-1504052434569-70ad5836ab65?w=800",
    videoUrl: "#",
  },
  {
    id: "2",
    title: "The Power of Prayer",
    speaker: "Pastor John Smith",
    description: "Understanding the transformative power of consistent prayer life.",
    date: new Date(Date.now() - 9 * 24 * 60 * 60 * 1000),
    series: "Spiritual Disciplines",
    scripture: "James 5:16",
    duration: 2340,
    thumbnailUrl: "https://images.unsplash.com/photo-1445633629932-0029acc44e88?w=800",
    videoUrl: "#",
  },
  {
    id: "3",
    title: "Living with Purpose",
    speaker: "Elder David Johnson",
    description: "Finding and fulfilling God's unique purpose for your life.",
    date: new Date(Date.now() - 16 * 24 * 60 * 60 * 1000),
    series: "Life with Purpose",
    scripture: "Jeremiah 29:11",
    duration: 2820,
    thumbnailUrl: "https://images.unsplash.com/photo-1490730141103-6cac27abb37f?w=800",
    videoUrl: "#",
  },
];

export function RecentSermons() {
  const featuredSermon = sampleSermons[0];
  const otherSermons = sampleSermons.slice(1);

  return (
    <section className="py-24 bg-navy-700 relative overflow-hidden">
      {/* Background Pattern */}
      <div className="absolute inset-0 bg-cross-pattern opacity-5" />

      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <div className="text-center mb-16">
          <Badge variant="gold" size="md" className="mb-4">
            Recent Messages
          </Badge>
          <h2 className="text-3xl md:text-4xl font-serif font-semibold text-white mb-2">
            Sermons & Teaching
          </h2>
          <p className="text-lg text-cream-300 font-light max-w-2xl mx-auto">
            Grow in your faith with our collection of biblical teaching and
            inspiring messages.
          </p>
        </div>

        {/* Featured Sermon */}
        <div className="mb-12">
          <Card variant="glass" padding="none" className="overflow-hidden">
            <div className="grid grid-cols-1 lg:grid-cols-2">
              {/* Video Thumbnail */}
              <div className="relative h-64 lg:h-auto min-h-[300px]">
                <div
                  className="absolute inset-0 bg-cover bg-center"
                  style={{ backgroundImage: `url(${featuredSermon.thumbnailUrl})` }}
                />
                <div className="absolute inset-0 bg-navy-900/50" />
                {/* Play Button */}
                <div className="absolute inset-0 flex items-center justify-center">
                  <button className="w-20 h-20 bg-gold-500 rounded-full flex items-center justify-center shadow-glow hover:bg-gold-400 transition-all duration-300 hover:scale-110">
                    <Play className="w-8 h-8 text-white ml-1" />
                  </button>
                </div>
                <Badge variant="burgundy" className="absolute top-4 left-4">
                  Featured
                </Badge>
              </div>

              {/* Sermon Info */}
              <div className="p-8 lg:p-10 bg-white">
                <Badge variant="outline" className="mb-4">
                  {featuredSermon.series}
                </Badge>
                <h3 className="font-serif text-2xl lg:text-3xl font-semibold text-navy-700 mb-3">
                  {featuredSermon.title}
                </h3>
                <p className="text-navy-400 mb-6">{featuredSermon.description}</p>

                <div className="flex flex-wrap items-center gap-4 mb-6 text-sm text-navy-500">
                  <span className="flex items-center gap-1">
                    <Calendar className="w-4 h-4 text-gold-500" />
                    {formatDate(featuredSermon.date)}
                  </span>
                  <span className="flex items-center gap-1">
                    <Clock className="w-4 h-4 text-gold-500" />
                    {formatDuration(featuredSermon.duration)}
                  </span>
                  <span className="flex items-center gap-1">
                    <BookOpen className="w-4 h-4 text-gold-500" />
                    {featuredSermon.scripture}
                  </span>
                </div>

                <p className="text-navy-600 font-medium mb-6">
                  {featuredSermon.speaker}
                </p>

                <div className="flex flex-wrap gap-3">
                  <Button variant="primary" leftIcon={<Play className="w-4 h-4" />}>
                    Watch Now
                  </Button>
                  <Button variant="ghost" leftIcon={<Download className="w-4 h-4" />}>
                    Download
                  </Button>
                </div>
              </div>
            </div>
          </Card>
        </div>

        {/* Other Sermons */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {otherSermons.map((sermon, index) => (
            <Card
              key={sermon.id}
              variant="glass"
              padding="none"
              className="overflow-hidden group animate-fade-in"
              style={{ animationDelay: `${index * 100}ms` }}
            >
              <div className="flex flex-col sm:flex-row">
                {/* Thumbnail */}
                <div className="relative w-full sm:w-40 h-40 sm:h-auto flex-shrink-0">
                  <div
                    className="absolute inset-0 bg-cover bg-center transition-transform duration-500 group-hover:scale-110"
                    style={{ backgroundImage: `url(${sermon.thumbnailUrl})` }}
                  />
                  <div className="absolute inset-0 bg-navy-900/40 group-hover:bg-navy-900/20 transition-colors" />
                  <div className="absolute inset-0 flex items-center justify-center">
                    <div className="w-12 h-12 bg-white/90 rounded-full flex items-center justify-center shadow-lg group-hover:scale-110 transition-transform">
                      <Play className="w-5 h-5 text-navy-700 ml-0.5" />
                    </div>
                  </div>
                </div>

                {/* Info */}
                <div className="p-5 flex-1 bg-white">
                  <Badge variant="outline" size="sm" className="mb-2">
                    {sermon.series}
                  </Badge>
                  <h4 className="font-serif text-lg font-semibold text-navy-700 mb-1 group-hover:text-burgundy-600 transition-colors">
                    {sermon.title}
                  </h4>
                  <p className="text-navy-500 text-sm mb-2">{sermon.speaker}</p>
                  <div className="flex items-center gap-3 text-xs text-navy-400">
                    <span>{formatDate(sermon.date)}</span>
                    <span>•</span>
                    <span>{formatDuration(sermon.duration)}</span>
                  </div>
                </div>
              </div>
            </Card>
          ))}
        </div>

        {/* View All Button */}
        <div className="text-center mt-12">
          <Link href="/sermons">
            <Button
              variant="outline"
              rightIcon={<ArrowRight className="w-5 h-5" />}
              className="border-cream-300 text-cream-100 hover:bg-cream-100 hover:text-navy-700"
            >
              Browse All Sermons
            </Button>
          </Link>
        </div>
      </div>
    </section>
  );
}


