"use client";

import Link from "next/link";
import { useParams } from "next/navigation";
import {
  Calendar,
  MapPin,
  Users,
  Share2,
  ArrowLeft,
  Clock,
  Loader2,
} from "lucide-react";
import { Button } from "@/components/ui/Button";
import { Badge } from "@/components/ui/Badge";
import { Modal } from "@/components/ui/Modal";
import { Input, Textarea, Select } from "@/components/ui/Input";
import { useState } from "react";
import { formatDate, formatTime, eventCategoryLabels } from "@/lib/utils";
import { trpc } from "@/lib/trpc";

type EventCategory = keyof typeof eventCategoryLabels;

export default function EventDetailPage() {
  const params = useParams();
  const eventId = params.id as string;
  
  const { data: event, isLoading, error } = trpc.events.getById.useQuery({ id: eventId });
  const utils = trpc.useUtils();
  
  const [isRsvpModalOpen, setIsRsvpModalOpen] = useState(false);
  const [rsvpForm, setRsvpForm] = useState({
    name: "",
    email: "",
    attending: "ATTENDING" as "ATTENDING" | "NOT_ATTENDING" | "MAYBE",
    guests: 0,
    notes: "",
  });

  const rsvpMutation = trpc.events.rsvp.useMutation({
    onSuccess: () => {
      utils.events.getById.invalidate({ id: eventId });
      setIsRsvpModalOpen(false);
      setRsvpForm({ name: "", email: "", attending: "ATTENDING", guests: 0, notes: "" });
      alert("RSVP submitted successfully!");
    },
    onError: (error) => {
      alert("Failed to submit RSVP: " + error.message);
    },
  });

  const handleRsvpSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    rsvpMutation.mutate({
      eventId,
      guestName: rsvpForm.name,
      guestEmail: rsvpForm.email,
      attending: rsvpForm.attending,
      guests: rsvpForm.guests,
      notes: rsvpForm.notes,
    });
  };

  if (isLoading) {
    return (
      <div className="min-h-[calc(100vh-200px)] flex flex-col items-center justify-center">
        <Loader2 className="w-12 h-12 text-burgundy-500 animate-spin mb-4" />
        <p className="text-navy-400">Loading event details...</p>
      </div>
    );
  }

  if (error || !event) {
    return (
      <div className="min-h-[calc(100vh-200px)] flex flex-col items-center justify-center text-center px-4">
        <Calendar className="w-16 h-16 text-navy-200 mb-4" />
        <h1 className="text-2xl font-serif font-semibold text-navy-700 mb-2">
          Event Not Found
        </h1>
        <p className="text-navy-400 mb-6">
          The event you're looking for doesn't exist or has been removed.
        </p>
        <Link href="/events">
          <Button variant="outline" leftIcon={<ArrowLeft className="w-4 h-4" />}>
            Back to Events
          </Button>
        </Link>
      </div>
    );
  }

  const startDate = new Date(event.startDate);
  const endDate = new Date(event.endDate);

  return (
    <section className="page-container py-12 md:py-16">
      {/* Back Button */}
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 mb-8">
        <Link
          href="/events"
          className="inline-flex items-center gap-2 text-navy-500 hover:text-burgundy-600 transition-colors"
        >
          <ArrowLeft className="w-4 h-4" />
          Back to Events
        </Link>
      </div>

      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Event Header */}
        <div className="mb-8">
          <Badge variant="gold" size="md" className="mb-4">
            {eventCategoryLabels[event.category as EventCategory]}
          </Badge>
          <h1 className="text-3xl md:text-4xl font-serif font-bold text-navy-700 mb-4">
            {event.title}
          </h1>
        </div>

        {/* Event Image */}
        <div className="relative h-64 md:h-96 rounded-2xl overflow-hidden mb-8">
          <div
            className="absolute inset-0 bg-cover bg-center"
            style={{
              backgroundImage: event.imageUrl
                ? `url(${event.imageUrl})`
                : "url(https://images.unsplash.com/photo-1507692049790-de58290a4334?w=1200)",
            }}
          />
          <div className="absolute inset-0 bg-gradient-to-t from-navy-900/60 to-transparent" />
        </div>

        {/* Event Details Grid */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mb-8">
          {/* Main Content */}
          <div className="md:col-span-2">
            <div className="bg-white rounded-2xl shadow-card p-8">
              <h2 className="text-xl font-serif font-semibold text-navy-700 mb-4">
                About This Event
              </h2>
              <p className="text-navy-500 leading-relaxed whitespace-pre-wrap">
                {event.description}
              </p>
            </div>
          </div>

          {/* Sidebar */}
          <div className="space-y-6">
            {/* Date & Time Card */}
            <div className="bg-white rounded-2xl shadow-card p-6">
              <div className="flex items-center gap-3 mb-4">
                <div className="w-12 h-12 bg-burgundy-100 rounded-xl flex items-center justify-center">
                  <Calendar className="w-6 h-6 text-burgundy-600" />
                </div>
                <div>
                  <p className="text-sm text-navy-400">Date</p>
                  <p className="font-semibold text-navy-700">
                    {formatDate(startDate)}
                  </p>
                </div>
              </div>
              <div className="flex items-center gap-3">
                <div className="w-12 h-12 bg-gold-100 rounded-xl flex items-center justify-center">
                  <Clock className="w-6 h-6 text-gold-600" />
                </div>
                <div>
                  <p className="text-sm text-navy-400">Time</p>
                  <p className="font-semibold text-navy-700">
                    {formatTime(startDate)} - {formatTime(endDate)}
                  </p>
                </div>
              </div>
            </div>

            {/* Location Card */}
            <div className="bg-white rounded-2xl shadow-card p-6">
              <div className="flex items-center gap-3">
                <div className="w-12 h-12 bg-sage-100 rounded-xl flex items-center justify-center">
                  <MapPin className="w-6 h-6 text-sage-600" />
                </div>
                <div>
                  <p className="text-sm text-navy-400">Location</p>
                  <p className="font-semibold text-navy-700">{event.location}</p>
                </div>
              </div>
            </div>

            {/* Attendees Card */}
            <div className="bg-white rounded-2xl shadow-card p-6">
              <div className="flex items-center gap-3">
                <div className="w-12 h-12 bg-cream-200 rounded-xl flex items-center justify-center">
                  <Users className="w-6 h-6 text-navy-600" />
                </div>
                <div>
                  <p className="text-sm text-navy-400">Attending</p>
                  <p className="font-semibold text-navy-700">
                    {event._count.rsvps} {event._count.rsvps === 1 ? "person" : "people"}
                  </p>
                </div>
              </div>
            </div>

            {/* RSVP Button */}
            <Button
              variant="primary"
              className="w-full"
              onClick={() => setIsRsvpModalOpen(true)}
            >
              RSVP Now
            </Button>

            {/* Share Button */}
            <Button
              variant="outline"
              className="w-full"
              leftIcon={<Share2 className="w-4 h-4" />}
              onClick={() => {
                if (navigator.share) {
                  navigator.share({
                    title: event.title,
                    text: event.description || "",
                    url: window.location.href,
                  });
                } else {
                  navigator.clipboard.writeText(window.location.href);
                  alert("Link copied to clipboard!");
                }
              }}
            >
              Share Event
            </Button>
          </div>
        </div>
      </div>

      {/* RSVP Modal */}
      <Modal
        isOpen={isRsvpModalOpen}
        onClose={() => setIsRsvpModalOpen(false)}
        title="RSVP for Event"
        size="md"
      >
        <form onSubmit={handleRsvpSubmit} className="space-y-4">
          <Input
            label="Your Name"
            placeholder="Enter your full name"
            required
            value={rsvpForm.name}
            onChange={(e) => setRsvpForm(prev => ({ ...prev, name: e.target.value }))}
          />
          <Input
            label="Email Address"
            type="email"
            placeholder="Enter your email"
            required
            value={rsvpForm.email}
            onChange={(e) => setRsvpForm(prev => ({ ...prev, email: e.target.value }))}
          />
          <Select
            label="Will you be attending?"
            value={rsvpForm.attending}
            onChange={(e) => setRsvpForm(prev => ({ ...prev, attending: e.target.value as typeof rsvpForm.attending }))}
            options={[
              { value: "ATTENDING", label: "Yes, I'll be there!" },
              { value: "MAYBE", label: "Maybe" },
              { value: "NOT_ATTENDING", label: "No, can't make it" },
            ]}
          />
          <Input
            label="Number of Additional Guests"
            type="number"
            min={0}
            max={10}
            value={rsvpForm.guests}
            onChange={(e) => setRsvpForm(prev => ({ ...prev, guests: parseInt(e.target.value) || 0 }))}
          />
          <Textarea
            label="Notes (optional)"
            placeholder="Any special requests or notes?"
            rows={3}
            value={rsvpForm.notes}
            onChange={(e) => setRsvpForm(prev => ({ ...prev, notes: e.target.value }))}
          />
          <div className="flex gap-3 pt-4">
            <Button type="submit" variant="primary" disabled={rsvpMutation.isPending}>
              {rsvpMutation.isPending ? (
                <>
                  <Loader2 className="w-4 h-4 animate-spin mr-2" />
                  Submitting...
                </>
              ) : (
                "Submit RSVP"
              )}
            </Button>
            <Button
              type="button"
              variant="ghost"
              onClick={() => setIsRsvpModalOpen(false)}
            >
              Cancel
            </Button>
          </div>
        </form>
      </Modal>
    </section>
  );
}


