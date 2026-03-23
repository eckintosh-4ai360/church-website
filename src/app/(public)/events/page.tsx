"use client";

import { useState } from "react";
import Link from "next/link";
import {
  Calendar,
  MapPin,
  Clock,
  Filter,
  Search,
  ChevronRight,
  Users,
  Loader2,
} from "lucide-react";
import { Card, CardContent } from "@/components/ui/Card";
import { Badge } from "@/components/ui/Badge";
import { Button } from "@/components/ui/Button";
import { Input } from "@/components/ui/Input";
import { formatDate, formatTime, eventCategoryLabels } from "@/lib/utils";
import { trpc } from "@/lib/trpc";

type EventCategory = keyof typeof eventCategoryLabels;

const categories = [
  { value: "", label: "All Events" },
  { value: "WORSHIP", label: "Worship Services" },
  { value: "BIBLE_STUDY", label: "Bible Study" },
  { value: "FELLOWSHIP", label: "Fellowship" },
  { value: "OUTREACH", label: "Outreach" },
  { value: "YOUTH", label: "Youth Ministry" },
  { value: "WOMENS_MINISTRY", label: "Women's Ministry" },
  { value: "MENS_MINISTRY", label: "Men's Ministry" },
  { value: "SPECIAL_EVENT", label: "Special Events" },
];

export default function EventsPage() {
  const [searchQuery, setSearchQuery] = useState("");
  const [selectedCategory, setSelectedCategory] = useState("");

  const { data: events, isLoading } = trpc.events.getAll.useQuery({
    category: selectedCategory || undefined,
    upcoming: true,
  });

  // Filter events based on search query (client-side filtering for immediate feedback)
  const filteredEvents = events?.filter((event) => {
    const matchesSearch =
      event.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
      (event.description?.toLowerCase().includes(searchQuery.toLowerCase()) ?? false);
    return matchesSearch;
  }) ?? [];

  return (
    <div className="page-container">
      {/* Hero Section */}
      <section className="relative pt-32 pb-20 bg-church-gradient">
        <div className="absolute inset-0 bg-cross-pattern opacity-10" />
        <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <Badge variant="gold" size="md" className="mb-4">
            Join Us
          </Badge>
          <h1 className="text-4xl md:text-5xl font-serif font-bold text-white mb-4">
            Upcoming Events
          </h1>
          <p className="text-lg text-cream-200 max-w-2xl mx-auto">
            Discover opportunities to worship, learn, serve, and connect with
            our church family.
          </p>
        </div>
      </section>

      {/* Filters */}
      <section className="py-8 bg-white border-b border-cream-200 sticky top-16 z-40">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col md:flex-row gap-4 items-center justify-between">
            <div className="flex-1 max-w-md w-full">
              <Input
                placeholder="Search events..."
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                leftIcon={<Search className="w-4 h-4" />}
              />
            </div>
            <div className="flex items-center gap-2 overflow-x-auto pb-2 md:pb-0 w-full md:w-auto">
              <Filter className="w-4 h-4 text-navy-400 flex-shrink-0" />
              {categories.map((cat) => (
                <button
                  key={cat.value}
                  onClick={() => setSelectedCategory(cat.value)}
                  className={`px-4 py-2 rounded-full text-sm font-medium whitespace-nowrap transition-all ${
                    selectedCategory === cat.value
                      ? "bg-burgundy-500 text-white"
                      : "bg-cream-100 text-navy-600 hover:bg-cream-200"
                  }`}
                >
                  {cat.label}
                </button>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Events Grid */}
      <section className="py-16 bg-cream-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          {isLoading ? (
            <div className="flex flex-col items-center justify-center py-16">
              <Loader2 className="w-12 h-12 text-burgundy-500 animate-spin mb-4" />
              <p className="text-navy-400">Loading events...</p>
            </div>
          ) : filteredEvents.length === 0 ? (
            <div className="text-center py-16">
              <Calendar className="w-16 h-16 text-navy-200 mx-auto mb-4" />
              <h3 className="text-xl font-serif font-semibold text-navy-700 mb-2">
                No Events Found
              </h3>
              <p className="text-navy-400">
                {events?.length === 0
                  ? "No upcoming events at the moment. Check back soon!"
                  : "Try adjusting your search or filter criteria."}
              </p>
            </div>
          ) : (
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
              {filteredEvents.map((event, index) => (
                <Card
                  key={event.id}
                  variant="elevated"
                  padding="none"
                  className="overflow-hidden group animate-fade-in"
                  style={{ animationDelay: `${index * 50}ms` }}
                >
                  {/* Event Image */}
                  <div className="relative h-48 overflow-hidden">
                    <div
                      className="absolute inset-0 bg-cover bg-center transition-transform duration-500 group-hover:scale-110"
                      style={{
                        backgroundImage: event.imageUrl
                          ? `url(${event.imageUrl})`
                          : "url(https://images.unsplash.com/photo-1507692049790-de58290a4334?w=800)",
                      }}
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-navy-900/80 to-transparent" />
                    <Badge variant="gold" className="absolute top-4 left-4">
                      {eventCategoryLabels[event.category as EventCategory]}
                    </Badge>
                    {/* Date Badge */}
                    <div className="absolute bottom-4 left-4 bg-white rounded-lg p-3 shadow-lg">
                      <p className="text-xs text-burgundy-600 font-semibold uppercase">
                        {new Date(event.startDate).toLocaleDateString("en-US", {
                          month: "short",
                        })}
                      </p>
                      <p className="text-2xl font-bold text-navy-700">
                        {new Date(event.startDate).getDate()}
                      </p>
                    </div>
                  </div>

                  {/* Event Details */}
                  <CardContent className="p-6">
                    <h3 className="font-serif text-xl font-semibold text-navy-700 mb-2 group-hover:text-burgundy-600 transition-colors">
                      {event.title}
                    </h3>
                    <p className="text-navy-400 text-sm mb-4 line-clamp-2">
                      {event.description}
                    </p>

                    <div className="space-y-2 mb-4">
                      <div className="flex items-center gap-2 text-navy-500 text-sm">
                        <Clock className="w-4 h-4 text-gold-500" />
                        {formatTime(new Date(event.startDate))}
                      </div>
                      <div className="flex items-center gap-2 text-navy-500 text-sm">
                        <MapPin className="w-4 h-4 text-gold-500" />
                        {event.location}
                      </div>
                      <div className="flex items-center gap-2 text-navy-500 text-sm">
                        <Users className="w-4 h-4 text-gold-500" />
                        {event._count.rsvps} attending
                      </div>
                    </div>

                    <Link href={`/events/${event.id}`}>
                      <Button
                        variant="outline"
                        className="w-full"
                        rightIcon={<ChevronRight className="w-4 h-4" />}
                      >
                        View Details & RSVP
                      </Button>
                    </Link>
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
