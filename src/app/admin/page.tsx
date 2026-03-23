"use client";

import {
  Calendar,
  BookOpen,
  Heart,
  Mail,
  Users,
  TrendingUp,
  Clock,
  Eye,
} from "lucide-react";
import { Card, CardHeader, CardTitle, CardContent } from "@/components/ui/Card";
import { Badge } from "@/components/ui/Badge";

const stats = [
  {
    label: "Total Events",
    value: "24",
    change: "+3 this month",
    icon: Calendar,
    color: "gold",
  },
  {
    label: "Sermons",
    value: "156",
    change: "+12 this month",
    icon: BookOpen,
    color: "burgundy",
  },
  {
    label: "Prayer Requests",
    value: "89",
    change: "+15 this week",
    icon: Heart,
    color: "sage",
  },
  {
    label: "Contact Messages",
    value: "12",
    change: "5 unread",
    icon: Mail,
    color: "navy",
  },
];

const recentActivity = [
  {
    type: "prayer",
    title: "New prayer request submitted",
    description: "Healing & Health category",
    time: "2 minutes ago",
  },
  {
    type: "event",
    title: "New RSVP for Sunday Worship",
    description: "John D. + 2 guests",
    time: "15 minutes ago",
  },
  {
    type: "sermon",
    title: "Sermon viewed 50 times",
    description: "Walking by Faith",
    time: "1 hour ago",
  },
  {
    type: "contact",
    title: "New contact message",
    description: "Planning a Visit",
    time: "2 hours ago",
  },
  {
    type: "event",
    title: "Event created",
    description: "Men's Fellowship Breakfast",
    time: "3 hours ago",
  },
];

const upcomingEvents = [
  {
    title: "Sunday Morning Worship",
    date: "This Sunday, 9:00 AM",
    attendees: 45,
  },
  {
    title: "Women's Bible Study",
    date: "Wednesday, 10:00 AM",
    attendees: 18,
  },
  {
    title: "Youth Night",
    date: "Friday, 6:00 PM",
    attendees: 32,
  },
];

export default function AdminDashboard() {
  const getActivityIcon = (type: string) => {
    switch (type) {
      case "prayer":
        return Heart;
      case "event":
        return Calendar;
      case "sermon":
        return BookOpen;
      case "contact":
        return Mail;
      default:
        return Clock;
    }
  };

  const getActivityColor = (type: string) => {
    switch (type) {
      case "prayer":
        return "text-sage-600 bg-sage-100";
      case "event":
        return "text-gold-600 bg-gold-100";
      case "sermon":
        return "text-burgundy-600 bg-burgundy-100";
      case "contact":
        return "text-navy-600 bg-navy-100";
      default:
        return "text-navy-600 bg-navy-100";
    }
  };

  return (
    <div className="space-y-8">
      {/* Header */}
      <div>
        <h1 className="text-2xl font-serif font-semibold text-navy-700">
          Dashboard
        </h1>
        <p className="text-navy-400">
          Welcome back! Here&apos;s what&apos;s happening at Church of Christ.
        </p>
      </div>

      {/* Stats Grid */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
        {stats.map((stat) => (
          <Card key={stat.label} variant="elevated" className="p-6">
            <div className="flex items-start justify-between">
              <div>
                <p className="text-navy-400 text-sm mb-1">{stat.label}</p>
                <p className="text-3xl font-serif font-bold text-navy-700">
                  {stat.value}
                </p>
                <p className="text-sm text-sage-600 mt-1 flex items-center gap-1">
                  <TrendingUp className="w-3 h-3" />
                  {stat.change}
                </p>
              </div>
              <div
                className={`w-12 h-12 rounded-xl flex items-center justify-center bg-${stat.color}-100`}
              >
                <stat.icon className={`w-6 h-6 text-${stat.color}-600`} />
              </div>
            </div>
          </Card>
        ))}
      </div>

      {/* Main Content */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Recent Activity */}
        <Card variant="elevated" className="lg:col-span-2 p-6">
          <CardHeader className="px-0 pt-0">
            <CardTitle>Recent Activity</CardTitle>
          </CardHeader>
          <CardContent className="px-0 pb-0">
            <div className="space-y-4">
              {recentActivity.map((activity, index) => {
                const Icon = getActivityIcon(activity.type);
                return (
                  <div
                    key={index}
                    className="flex items-start gap-4 p-4 rounded-lg hover:bg-cream-50 transition-colors"
                  >
                    <div
                      className={`w-10 h-10 rounded-lg flex items-center justify-center ${getActivityColor(
                        activity.type
                      )}`}
                    >
                      <Icon className="w-5 h-5" />
                    </div>
                    <div className="flex-1 min-w-0">
                      <p className="font-medium text-navy-700">{activity.title}</p>
                      <p className="text-sm text-navy-400">{activity.description}</p>
                    </div>
                    <span className="text-xs text-navy-300 whitespace-nowrap">
                      {activity.time}
                    </span>
                  </div>
                );
              })}
            </div>
          </CardContent>
        </Card>

        {/* Upcoming Events */}
        <Card variant="elevated" className="p-6">
          <CardHeader className="px-0 pt-0">
            <CardTitle>Upcoming Events</CardTitle>
          </CardHeader>
          <CardContent className="px-0 pb-0">
            <div className="space-y-4">
              {upcomingEvents.map((event, index) => (
                <div
                  key={index}
                  className="p-4 rounded-lg border border-cream-200 hover:border-gold-400 transition-colors"
                >
                  <h4 className="font-medium text-navy-700 mb-1">{event.title}</h4>
                  <p className="text-sm text-navy-400 mb-2">{event.date}</p>
                  <div className="flex items-center gap-1 text-sm text-sage-600">
                    <Users className="w-4 h-4" />
                    <span>{event.attendees} attending</span>
                  </div>
                </div>
              ))}
            </div>
          </CardContent>
        </Card>
      </div>

      {/* Quick Stats */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        <Card variant="bordered" className="p-6">
          <div className="flex items-center gap-4">
            <div className="w-12 h-12 bg-burgundy-100 rounded-xl flex items-center justify-center">
              <Eye className="w-6 h-6 text-burgundy-600" />
            </div>
            <div>
              <p className="text-2xl font-serif font-bold text-navy-700">2,847</p>
              <p className="text-sm text-navy-400">Total Sermon Views</p>
            </div>
          </div>
        </Card>
        <Card variant="bordered" className="p-6">
          <div className="flex items-center gap-4">
            <div className="w-12 h-12 bg-gold-100 rounded-xl flex items-center justify-center">
              <Users className="w-6 h-6 text-gold-600" />
            </div>
            <div>
              <p className="text-2xl font-serif font-bold text-navy-700">342</p>
              <p className="text-sm text-navy-400">Event RSVPs This Month</p>
            </div>
          </div>
        </Card>
        <Card variant="bordered" className="p-6">
          <div className="flex items-center gap-4">
            <div className="w-12 h-12 bg-sage-100 rounded-xl flex items-center justify-center">
              <Heart className="w-6 h-6 text-sage-600" />
            </div>
            <div>
              <p className="text-2xl font-serif font-bold text-navy-700">127</p>
              <p className="text-sm text-navy-400">Prayers This Month</p>
            </div>
          </div>
        </Card>
      </div>
    </div>
  );
}


