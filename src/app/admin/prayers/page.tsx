"use client";

import { useState } from "react";
import {
  Search,
  Eye,
  CheckCircle,
  Archive,
  Heart,
  Clock,
  User,
  Filter,
} from "lucide-react";
import { Card } from "@/components/ui/Card";
import { Badge } from "@/components/ui/Badge";
import { Button } from "@/components/ui/Button";
import { Input, Select } from "@/components/ui/Input";
import { Modal } from "@/components/ui/Modal";
import { formatDate } from "@/lib/utils";

// Sample prayer requests
const samplePrayers = [
  {
    id: "1",
    name: "Sarah Johnson",
    email: "sarah@example.com",
    subject: "Healing",
    request: "Please pray for my mother who is recovering from surgery. We trust God for complete healing and a speedy recovery.",
    status: "PENDING",
    isAnonymous: false,
    isPrivate: false,
    createdAt: new Date(Date.now() - 2 * 60 * 60 * 1000),
  },
  {
    id: "2",
    name: "Anonymous",
    email: null,
    subject: "Family",
    request: "Pray for reconciliation in my family. There has been a lot of conflict and I pray for peace and understanding.",
    status: "APPROVED",
    isAnonymous: true,
    isPrivate: false,
    createdAt: new Date(Date.now() - 1 * 24 * 60 * 60 * 1000),
  },
  {
    id: "3",
    name: "Michael Thompson",
    email: "michael@example.com",
    subject: "Financial",
    request: "I've been out of work for 3 months. Please pray that God opens doors for employment soon.",
    status: "PRAYED",
    isAnonymous: false,
    isPrivate: true,
    createdAt: new Date(Date.now() - 3 * 24 * 60 * 60 * 1000),
  },
  {
    id: "4",
    name: "Emily Davis",
    email: "emily@example.com",
    subject: "Guidance",
    request: "I'm facing a major life decision and need wisdom and clarity. Pray that God guides my steps.",
    status: "PENDING",
    isAnonymous: false,
    isPrivate: false,
    createdAt: new Date(Date.now() - 5 * 60 * 60 * 1000),
  },
];

const statusColors = {
  PENDING: "gold",
  APPROVED: "sage",
  PRAYED: "burgundy",
  ARCHIVED: "navy",
} as const;

const statusLabels = {
  PENDING: "Pending Review",
  APPROVED: "Approved",
  PRAYED: "Prayed For",
  ARCHIVED: "Archived",
};

export default function AdminPrayersPage() {
  const [searchQuery, setSearchQuery] = useState("");
  const [statusFilter, setStatusFilter] = useState("");
  const [selectedPrayer, setSelectedPrayer] = useState<typeof samplePrayers[0] | null>(null);

  const filteredPrayers = samplePrayers.filter((prayer) => {
    const matchesSearch =
      prayer.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
      prayer.request.toLowerCase().includes(searchQuery.toLowerCase());
    const matchesStatus = !statusFilter || prayer.status === statusFilter;
    return matchesSearch && matchesStatus;
  });

  const pendingCount = samplePrayers.filter((p) => p.status === "PENDING").length;

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
        <div>
          <h1 className="text-2xl font-serif font-semibold text-navy-700">
            Prayer Requests
          </h1>
          <p className="text-navy-400">
            Review and manage prayer requests from your congregation
          </p>
        </div>
        {pendingCount > 0 && (
          <Badge variant="gold" size="md">
            {pendingCount} pending review
          </Badge>
        )}
      </div>

      {/* Filters */}
      <Card variant="bordered" className="p-4">
        <div className="flex flex-col sm:flex-row gap-4">
          <div className="flex-1">
            <Input
              placeholder="Search requests..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              leftIcon={<Search className="w-4 h-4" />}
            />
          </div>
          <Select
            options={[
              { value: "", label: "All Status" },
              { value: "PENDING", label: "Pending Review" },
              { value: "APPROVED", label: "Approved" },
              { value: "PRAYED", label: "Prayed For" },
              { value: "ARCHIVED", label: "Archived" },
            ]}
            value={statusFilter}
            onChange={(e) => setStatusFilter(e.target.value)}
            className="w-full sm:w-48"
          />
        </div>
      </Card>

      {/* Prayer Requests Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        {filteredPrayers.map((prayer) => (
          <Card
            key={prayer.id}
            variant="elevated"
            className="p-6 hover:shadow-card transition-shadow cursor-pointer"
            onClick={() => setSelectedPrayer(prayer)}
          >
            <div className="flex items-start justify-between mb-4">
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 bg-cream-200 rounded-full flex items-center justify-center">
                  {prayer.isAnonymous ? (
                    <User className="w-5 h-5 text-navy-400" />
                  ) : (
                    <span className="text-navy-600 font-semibold">
                      {prayer.name.charAt(0)}
                    </span>
                  )}
                </div>
                <div>
                  <p className="font-medium text-navy-700">{prayer.name}</p>
                  <div className="flex items-center gap-2 text-xs text-navy-400">
                    <Clock className="w-3 h-3" />
                    {formatDate(prayer.createdAt)}
                  </div>
                </div>
              </div>
              <Badge variant={statusColors[prayer.status as keyof typeof statusColors]}>
                {statusLabels[prayer.status as keyof typeof statusLabels]}
              </Badge>
            </div>

            <div className="mb-4">
              <Badge variant="outline" size="sm" className="mb-2">
                {prayer.subject}
              </Badge>
              <p className="text-navy-600 text-sm line-clamp-3">{prayer.request}</p>
            </div>

            <div className="flex items-center gap-2">
              {prayer.isPrivate && (
                <Badge variant="burgundy" size="sm">
                  Private
                </Badge>
              )}
              {prayer.isAnonymous && (
                <Badge variant="navy" size="sm">
                  Anonymous
                </Badge>
              )}
            </div>
          </Card>
        ))}
      </div>

      {/* Prayer Detail Modal */}
      <Modal
        isOpen={!!selectedPrayer}
        onClose={() => setSelectedPrayer(null)}
        title="Prayer Request Details"
        size="lg"
      >
        {selectedPrayer && (
          <div className="space-y-6">
            {/* Header */}
            <div className="flex items-start justify-between">
              <div className="flex items-center gap-4">
                <div className="w-14 h-14 bg-cream-200 rounded-full flex items-center justify-center">
                  {selectedPrayer.isAnonymous ? (
                    <User className="w-7 h-7 text-navy-400" />
                  ) : (
                    <span className="text-xl text-navy-600 font-semibold">
                      {selectedPrayer.name.charAt(0)}
                    </span>
                  )}
                </div>
                <div>
                  <p className="text-lg font-medium text-navy-700">
                    {selectedPrayer.name}
                  </p>
                  {selectedPrayer.email && (
                    <p className="text-sm text-navy-400">{selectedPrayer.email}</p>
                  )}
                  <p className="text-xs text-navy-400 mt-1">
                    Submitted {formatDate(selectedPrayer.createdAt)}
                  </p>
                </div>
              </div>
              <Badge
                variant={statusColors[selectedPrayer.status as keyof typeof statusColors]}
                size="md"
              >
                {statusLabels[selectedPrayer.status as keyof typeof statusLabels]}
              </Badge>
            </div>

            {/* Request */}
            <div className="bg-cream-50 rounded-xl p-6">
              <Badge variant="gold" size="sm" className="mb-3">
                {selectedPrayer.subject}
              </Badge>
              <p className="text-navy-700 leading-relaxed">{selectedPrayer.request}</p>
            </div>

            {/* Flags */}
            <div className="flex gap-4">
              {selectedPrayer.isPrivate && (
                <div className="flex items-center gap-2 text-burgundy-600">
                  <Eye className="w-4 h-4" />
                  <span className="text-sm">Private Request</span>
                </div>
              )}
              {selectedPrayer.isAnonymous && (
                <div className="flex items-center gap-2 text-navy-500">
                  <User className="w-4 h-4" />
                  <span className="text-sm">Anonymous Submission</span>
                </div>
              )}
            </div>

            {/* Actions */}
            <div className="flex flex-wrap gap-3 pt-4 border-t border-cream-200">
              <Button
                variant="primary"
                leftIcon={<CheckCircle className="w-4 h-4" />}
              >
                Approve
              </Button>
              <Button variant="gold" leftIcon={<Heart className="w-4 h-4" />}>
                Mark as Prayed
              </Button>
              <Button variant="ghost" leftIcon={<Archive className="w-4 h-4" />}>
                Archive
              </Button>
            </div>
          </div>
        )}
      </Modal>
    </div>
  );
}


