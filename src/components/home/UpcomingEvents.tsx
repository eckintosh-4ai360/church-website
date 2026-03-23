"use client";

import Link from "next/link";
import { Calendar, MapPin, Clock, ArrowRight, Loader2 } from "lucide-react";
import { Card, CardContent } from "@/components/ui/Card";
import { Badge } from "@/components/ui/Badge";
import { Button } from "@/components/ui/Button";
import { formatTime, eventCategoryLabels } from "@/lib/utils";
import { trpc } from "@/lib/trpc";

type EventCategory = keyof typeof eventCategoryLabels;

export function UpcomingEvents() {
  const { data: events, isLoading } = trpc.events.getAll.useQuery({
    upcoming: true,
    limit: 3,
  });

  return (
    <section className="py-24 bg-gradient-to-b from-cream-50 to-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <div className="text-center mb-16">
          <Badge variant="gold" size="md" className="mb-4">
            Upcoming Events
          </Badge>
          <h2 className="section-heading gold-accent inline-block">
            Join Our Gatherings
          </h2>
          <p className="section-subheading mt-6 max-w-2xl mx-auto">
            Experience fellowship, worship, and spiritual growth with our church
            community. Everyone is welcome!
          </p>
        </div>

        {/* Events Grid */}
        {isLoading ? (
          <div className="flex flex-col items-center justify-center py-16">
            <Loader2 className="w-12 h-12 text-burgundy-500 animate-spin mb-4" />
            <p className="text-navy-400">Loading events...</p>
          </div>
        ) : events?.length === 0 ? (
          <div className="text-center py-16">
            <Calendar className="w-16 h-16 text-navy-200 mx-auto mb-4" />
            <h3 className="text-xl font-serif font-semibold text-navy-700 mb-2">
              No Upcoming Events
            </h3>
            <p className="text-navy-400 mb-6">
              Check back soon for new events!
            </p>
          </div>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {events?.map((event, index) => (
              <Card
                key={event.id}
                variant="elevated"
                padding="none"
                className="overflow-hidden group animate-fade-in"
                style={{ animationDelay: `${index * 100}ms` }}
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
                  </div>

                  <Link
                    href={`/events/${event.id}`}
                    className="inline-flex items-center gap-2 text-burgundy-600 font-medium text-sm hover:text-burgundy-700 transition-colors"
                  >
                    Learn More
                    <ArrowRight className="w-4 h-4 transition-transform group-hover:translate-x-1" />
                  </Link>
                </CardContent>
              </Card>
            ))}
          </div>
        )}

        {/* View All Button */}
        <div className="text-center mt-12">
          <Link href="/events">
            <Button variant="outline" rightIcon={<ArrowRight className="w-5 h-5" />}>
              View All Events
            </Button>
          </Link>
        </div>
      </div>
    </section>
  );
}
