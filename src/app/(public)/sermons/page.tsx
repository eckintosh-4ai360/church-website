"use client";

import { useState } from "react";
import Link from "next/link";
import {
  Play,
  Clock,
  Calendar,
  Search,
  Filter,
  Download,
  BookOpen,
  User,
} from "lucide-react";
import { Card, CardContent } from "@/components/ui/Card";
import { Badge } from "@/components/ui/Badge";
import { Button } from "@/components/ui/Button";
import { Input, Select } from "@/components/ui/Input";
import { formatDate, formatDuration } from "@/lib/utils";

// Sample sermons data
const sampleSermons = [
  {
    id: "1",
    title: "Walking by Faith, Not by Sight",
    speaker: "Pastor John Smith",
    description: "Discover how to trust God even when the path ahead seems unclear. A powerful message about faith in uncertain times.",
    date: new Date(Date.now() - 2 * 24 * 60 * 60 * 1000),
    series: "Faith Journey",
    scripture: "2 Corinthians 5:7",
    duration: 2580,
    views: 245,
    thumbnailUrl: "https://images.unsplash.com/photo-1504052434569-70ad5836ab65?w=800",
    isFeatured: true,
  },
  {
    id: "2",
    title: "The Power of Prayer",
    speaker: "Pastor John Smith",
    description: "Understanding the transformative power of consistent prayer life and how it changes everything.",
    date: new Date(Date.now() - 9 * 24 * 60 * 60 * 1000),
    series: "Spiritual Disciplines",
    scripture: "James 5:16",
    duration: 2340,
    views: 189,
    thumbnailUrl: "https://images.unsplash.com/photo-1445633629932-0029acc44e88?w=800",
    isFeatured: false,
  },
  {
    id: "3",
    title: "Living with Purpose",
    speaker: "Elder David Johnson",
    description: "Finding and fulfilling God's unique purpose for your life. Discover the plans He has for you.",
    date: new Date(Date.now() - 16 * 24 * 60 * 60 * 1000),
    series: "Life with Purpose",
    scripture: "Jeremiah 29:11",
    duration: 2820,
    views: 312,
    thumbnailUrl: "https://images.unsplash.com/photo-1490730141103-6cac27abb37f?w=800",
    isFeatured: true,
  },
  {
    id: "4",
    title: "Grace Upon Grace",
    speaker: "Pastor John Smith",
    description: "Exploring the depths of God's amazing grace and how it transforms our daily lives.",
    date: new Date(Date.now() - 23 * 24 * 60 * 60 * 1000),
    series: "Amazing Grace",
    scripture: "John 1:16",
    duration: 2460,
    views: 278,
    thumbnailUrl: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=800",
    isFeatured: false,
  },
  {
    id: "5",
    title: "The Good Shepherd",
    speaker: "Elder David Johnson",
    description: "Understanding Jesus as our Good Shepherd who guides, protects, and provides for us.",
    date: new Date(Date.now() - 30 * 24 * 60 * 60 * 1000),
    series: "Names of Jesus",
    scripture: "John 10:11",
    duration: 2700,
    views: 198,
    thumbnailUrl: "https://images.unsplash.com/photo-1493225457124-a3eb161ffa5f?w=800",
    isFeatured: false,
  },
  {
    id: "6",
    title: "Building on the Rock",
    speaker: "Pastor John Smith",
    description: "Jesus' teaching about building our lives on a solid foundation that will stand the test of time.",
    date: new Date(Date.now() - 37 * 24 * 60 * 60 * 1000),
    series: "Sermon on the Mount",
    scripture: "Matthew 7:24-27",
    duration: 2580,
    views: 234,
    thumbnailUrl: "https://images.unsplash.com/photo-1499346030926-9a72daac6c63?w=800",
    isFeatured: false,
  },
];

const speakers = ["All Speakers", "Pastor John Smith", "Elder David Johnson"];
const seriesList = [
  "All Series",
  "Faith Journey",
  "Spiritual Disciplines",
  "Life with Purpose",
  "Amazing Grace",
  "Names of Jesus",
  "Sermon on the Mount",
];

export default function SermonsPage() {
  const [searchQuery, setSearchQuery] = useState("");
  const [selectedSpeaker, setSelectedSpeaker] = useState("");
  const [selectedSeries, setSelectedSeries] = useState("");

  const filteredSermons = sampleSermons.filter((sermon) => {
    const matchesSearch =
      sermon.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
      sermon.description.toLowerCase().includes(searchQuery.toLowerCase()) ||
      sermon.scripture.toLowerCase().includes(searchQuery.toLowerCase());
    const matchesSpeaker =
      !selectedSpeaker || sermon.speaker === selectedSpeaker;
    const matchesSeries = !selectedSeries || sermon.series === selectedSeries;
    return matchesSearch && matchesSpeaker && matchesSeries;
  });

  const featuredSermon = sampleSermons.find((s) => s.isFeatured);

  return (
    <div className="page-container">
      {/* Hero Section */}
      <section className="relative pt-32 pb-20 bg-church-gradient">
        <div className="absolute inset-0 bg-cross-pattern opacity-10" />
        <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <Badge variant="gold" size="md" className="mb-4">
            Sermon Library
          </Badge>
          <h1 className="text-4xl md:text-5xl font-serif font-bold text-white mb-4">
            Messages & Teaching
          </h1>
          <p className="text-lg text-cream-200 max-w-2xl mx-auto">
            Grow in your faith with our collection of biblical teaching and
            inspiring messages.
          </p>
        </div>
      </section>

      {/* Featured Sermon */}
      {featuredSermon && (
        <section className="py-12 bg-white">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <Card variant="elevated" padding="none" className="overflow-hidden">
              <div className="grid grid-cols-1 lg:grid-cols-2">
                <div className="relative h-64 lg:h-auto min-h-[300px]">
                  <div
                    className="absolute inset-0 bg-cover bg-center"
                    style={{
                      backgroundImage: `url(${featuredSermon.thumbnailUrl})`,
                    }}
                  />
                  <div className="absolute inset-0 bg-navy-900/50" />
                  <div className="absolute inset-0 flex items-center justify-center">
                    <button className="w-20 h-20 bg-gold-500 rounded-full flex items-center justify-center shadow-glow hover:bg-gold-400 transition-all duration-300 hover:scale-110">
                      <Play className="w-8 h-8 text-white ml-1" />
                    </button>
                  </div>
                  <Badge variant="burgundy" className="absolute top-4 left-4">
                    Latest Sermon
                  </Badge>
                </div>
                <div className="p-8 lg:p-10">
                  <Badge variant="outline" className="mb-4">
                    {featuredSermon.series}
                  </Badge>
                  <h2 className="font-serif text-2xl lg:text-3xl font-semibold text-navy-700 mb-3">
                    {featuredSermon.title}
                  </h2>
                  <p className="text-navy-400 mb-6">{featuredSermon.description}</p>
                  <div className="flex flex-wrap items-center gap-4 mb-6 text-sm text-navy-500">
                    <span className="flex items-center gap-1">
                      <User className="w-4 h-4 text-gold-500" />
                      {featuredSermon.speaker}
                    </span>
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
        </section>
      )}

      {/* Search and Filters */}
      <section className="py-8 bg-cream-50 border-b border-cream-200">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col md:flex-row gap-4">
            <div className="flex-1">
              <Input
                placeholder="Search sermons, topics, or scripture..."
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                leftIcon={<Search className="w-4 h-4" />}
              />
            </div>
            <div className="flex gap-4">
              <Select
                options={speakers.map((s) => ({
                  value: s === "All Speakers" ? "" : s,
                  label: s,
                }))}
                value={selectedSpeaker}
                onChange={(e) => setSelectedSpeaker(e.target.value)}
                className="min-w-[180px]"
              />
              <Select
                options={seriesList.map((s) => ({
                  value: s === "All Series" ? "" : s,
                  label: s,
                }))}
                value={selectedSeries}
                onChange={(e) => setSelectedSeries(e.target.value)}
                className="min-w-[180px]"
              />
            </div>
          </div>
        </div>
      </section>

      {/* Sermons Grid */}
      <section className="py-16 bg-cream-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          {filteredSermons.length === 0 ? (
            <div className="text-center py-16">
              <BookOpen className="w-16 h-16 text-navy-200 mx-auto mb-4" />
              <h3 className="text-xl font-serif font-semibold text-navy-700 mb-2">
                No Sermons Found
              </h3>
              <p className="text-navy-400">
                Try adjusting your search or filter criteria.
              </p>
            </div>
          ) : (
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
              {filteredSermons.map((sermon, index) => (
                <Card
                  key={sermon.id}
                  variant="elevated"
                  padding="none"
                  className="overflow-hidden group animate-fade-in"
                  style={{ animationDelay: `${index * 50}ms` }}
                >
                  {/* Thumbnail */}
                  <div className="relative h-48 overflow-hidden">
                    <div
                      className="absolute inset-0 bg-cover bg-center transition-transform duration-500 group-hover:scale-110"
                      style={{ backgroundImage: `url(${sermon.thumbnailUrl})` }}
                    />
                    <div className="absolute inset-0 bg-navy-900/40 group-hover:bg-navy-900/20 transition-colors" />
                    <div className="absolute inset-0 flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity">
                      <div className="w-16 h-16 bg-gold-500 rounded-full flex items-center justify-center shadow-glow">
                        <Play className="w-7 h-7 text-white ml-1" />
                      </div>
                    </div>
                    <div className="absolute bottom-4 right-4 bg-black/60 backdrop-blur-sm text-white px-2 py-1 rounded text-sm">
                      {formatDuration(sermon.duration)}
                    </div>
                  </div>

                  {/* Content */}
                  <CardContent className="p-6">
                    <Badge variant="outline" size="sm" className="mb-3">
                      {sermon.series}
                    </Badge>
                    <h3 className="font-serif text-lg font-semibold text-navy-700 mb-2 group-hover:text-burgundy-600 transition-colors line-clamp-2">
                      {sermon.title}
                    </h3>
                    <p className="text-navy-400 text-sm mb-4 line-clamp-2">
                      {sermon.description}
                    </p>

                    <div className="flex items-center justify-between text-sm text-navy-500">
                      <span>{sermon.speaker}</span>
                      <span>{formatDate(sermon.date)}</span>
                    </div>

                    <div className="flex items-center gap-2 mt-4 pt-4 border-t border-cream-200">
                      <BookOpen className="w-4 h-4 text-gold-500" />
                      <span className="text-sm text-navy-500">
                        {sermon.scripture}
                      </span>
                    </div>
                  </CardContent>
                </Card>
              ))}
            </div>
          )}
        </div>
      </section>
    </div>
  );
}


