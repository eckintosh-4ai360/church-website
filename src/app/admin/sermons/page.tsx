"use client";

import { useState } from "react";
import {
  Plus,
  Search,
  Edit2,
  Trash2,
  Play,
  Eye,
  Upload,
  BookOpen,
  Calendar,
  Clock,
  Download,
} from "lucide-react";
import { Card } from "@/components/ui/Card";
import { Badge } from "@/components/ui/Badge";
import { Button } from "@/components/ui/Button";
import { Input, Select, Textarea } from "@/components/ui/Input";
import { Modal } from "@/components/ui/Modal";
import { formatDate, formatDuration } from "@/lib/utils";

// Sample sermons data
const sampleSermons = [
  {
    id: "1",
    title: "Walking by Faith, Not by Sight",
    speaker: "Pastor John Smith",
    series: "Faith Journey",
    scripture: "2 Corinthians 5:7",
    date: new Date(Date.now() - 2 * 24 * 60 * 60 * 1000),
    duration: 2580,
    views: 245,
    isPublished: true,
    isFeatured: true,
  },
  {
    id: "2",
    title: "The Power of Prayer",
    speaker: "Preacher John Etsiwah",
    series: "Spiritual Disciplines",
    scripture: "James 5:16",
    date: new Date(Date.now() - 9 * 24 * 60 * 60 * 1000),
    duration: 2340,
    views: 189,
    isPublished: true,
    isFeatured: false,
  },
  {
    id: "3",
    title: "Living with Purpose",
    speaker: "Bro  John Etsiwah",
    series: "Life with Purpose",
    scripture: "Jeremiah 29:11",
    date: new Date(Date.now() - 16 * 24 * 60 * 60 * 1000),
    duration: 2820,
    views: 312,
    isPublished: true,
    isFeatured: true,
  },
  {
    id: "4",
    title: "Grace Upon Grace",
    speaker: "Pastor John Smith",
    series: "Amazing Grace",
    scripture: "John 1:16",
    date: new Date(Date.now() - 23 * 24 * 60 * 60 * 1000),
    duration: 2460,
    views: 278,
    isPublished: false,
    isFeatured: false,
  },
];

export default function AdminSermonsPage() {
  const [searchQuery, setSearchQuery] = useState("");
  const [isCreateModalOpen, setIsCreateModalOpen] = useState(false);
  const [editingSermon, setEditingSermon] = useState<typeof sampleSermons[0] | null>(null);

  const filteredSermons = sampleSermons.filter(
    (sermon) =>
      sermon.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
      sermon.speaker.toLowerCase().includes(searchQuery.toLowerCase())
  );

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
        <div>
          <h1 className="text-2xl font-serif font-semibold text-navy-700">
            Sermon Management
          </h1>
          <p className="text-navy-400">Upload, edit, and manage sermon content</p>
        </div>
        <Button
          variant="primary"
          leftIcon={<Plus className="w-4 h-4" />}
          onClick={() => setIsCreateModalOpen(true)}
        >
          Add Sermon
        </Button>
      </div>

      {/* Stats */}
      <div className="grid grid-cols-1 sm:grid-cols-4 gap-4">
        <Card variant="bordered" className="p-4">
          <p className="text-sm text-navy-400">Total Sermons</p>
          <p className="text-2xl font-serif font-bold text-navy-700">156</p>
        </Card>
        <Card variant="bordered" className="p-4">
          <p className="text-sm text-navy-400">Total Views</p>
          <p className="text-2xl font-serif font-bold text-navy-700">2,847</p>
        </Card>
        <Card variant="bordered" className="p-4">
          <p className="text-sm text-navy-400">Downloads</p>
          <p className="text-2xl font-serif font-bold text-navy-700">423</p>
        </Card>
        <Card variant="bordered" className="p-4">
          <p className="text-sm text-navy-400">Avg. Duration</p>
          <p className="text-2xl font-serif font-bold text-navy-700">42 min</p>
        </Card>
      </div>

      {/* Filters */}
      <Card variant="bordered" className="p-4">
        <div className="flex flex-col sm:flex-row gap-4">
          <div className="flex-1">
            <Input
              placeholder="Search sermons..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              leftIcon={<Search className="w-4 h-4" />}
            />
          </div>
          <Select
            options={[
              { value: "", label: "All Speakers" },
              { value: "Pastor John Smith", label: "Pastor John Smith" },
              { value: "Elder David Johnson", label: "Elder David Johnson" },
            ]}
            className="w-full sm:w-48"
          />
          <Select
            options={[
              { value: "", label: "All Series" },
              { value: "Faith Journey", label: "Faith Journey" },
              { value: "Spiritual Disciplines", label: "Spiritual Disciplines" },
              { value: "Life with Purpose", label: "Life with Purpose" },
            ]}
            className="w-full sm:w-48"
          />
        </div>
      </Card>

      {/* Sermons Table */}
      <Card variant="elevated" padding="none">
        <div className="overflow-x-auto">
          <table className="w-full">
            <thead className="bg-cream-100 border-b border-cream-200">
              <tr>
                <th className="px-6 py-4 text-left text-sm font-semibold text-navy-700">
                  Sermon
                </th>
                <th className="px-6 py-4 text-left text-sm font-semibold text-navy-700">
                  Speaker
                </th>
                <th className="px-6 py-4 text-left text-sm font-semibold text-navy-700">
                  Date
                </th>
                <th className="px-6 py-4 text-left text-sm font-semibold text-navy-700">
                  Stats
                </th>
                <th className="px-6 py-4 text-left text-sm font-semibold text-navy-700">
                  Status
                </th>
                <th className="px-6 py-4 text-right text-sm font-semibold text-navy-700">
                  Actions
                </th>
              </tr>
            </thead>
            <tbody className="divide-y divide-cream-200">
              {filteredSermons.map((sermon) => (
                <tr key={sermon.id} className="hover:bg-cream-50 transition-colors">
                  <td className="px-6 py-4">
                    <div>
                      <div className="flex items-center gap-2">
                        <p className="font-medium text-navy-700">{sermon.title}</p>
                        {sermon.isFeatured && (
                          <Badge variant="gold" size="sm">
                            Featured
                          </Badge>
                        )}
                      </div>
                      <p className="text-sm text-navy-400">{sermon.series}</p>
                      <div className="flex items-center gap-1 text-xs text-navy-400 mt-1">
                        <BookOpen className="w-3 h-3" />
                        {sermon.scripture}
                      </div>
                    </div>
                  </td>
                  <td className="px-6 py-4 text-navy-600 text-sm">
                    {sermon.speaker}
                  </td>
                  <td className="px-6 py-4">
                    <div className="flex items-center gap-2 text-navy-600 text-sm">
                      <Calendar className="w-4 h-4 text-gold-500" />
                      {formatDate(sermon.date)}
                    </div>
                    <div className="flex items-center gap-1 text-xs text-navy-400 mt-1">
                      <Clock className="w-3 h-3" />
                      {formatDuration(sermon.duration)}
                    </div>
                  </td>
                  <td className="px-6 py-4">
                    <div className="flex items-center gap-3 text-sm">
                      <span className="flex items-center gap-1 text-navy-500">
                        <Eye className="w-4 h-4" />
                        {sermon.views}
                      </span>
                      <span className="flex items-center gap-1 text-navy-500">
                        <Download className="w-4 h-4" />
                        {Math.floor(sermon.views * 0.15)}
                      </span>
                    </div>
                  </td>
                  <td className="px-6 py-4">
                    <Badge variant={sermon.isPublished ? "sage" : "outline"}>
                      {sermon.isPublished ? "Published" : "Draft"}
                    </Badge>
                  </td>
                  <td className="px-6 py-4">
                    <div className="flex items-center justify-end gap-2">
                      <button className="p-2 text-navy-400 hover:text-burgundy-600 hover:bg-burgundy-50 rounded-lg transition-colors">
                        <Play className="w-4 h-4" />
                      </button>
                      <button
                        onClick={() => setEditingSermon(sermon)}
                        className="p-2 text-navy-400 hover:text-burgundy-600 hover:bg-burgundy-50 rounded-lg transition-colors"
                      >
                        <Edit2 className="w-4 h-4" />
                      </button>
                      <button className="p-2 text-navy-400 hover:text-red-600 hover:bg-red-50 rounded-lg transition-colors">
                        <Trash2 className="w-4 h-4" />
                      </button>
                    </div>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </Card>

      {/* Create/Edit Modal */}
      <Modal
        isOpen={isCreateModalOpen || !!editingSermon}
        onClose={() => {
          setIsCreateModalOpen(false);
          setEditingSermon(null);
        }}
        title={editingSermon ? "Edit Sermon" : "Add New Sermon"}
        size="xl"
      >
        <form className="space-y-6">
          <Input label="Sermon Title" placeholder="Enter sermon title" required />
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <Select
              label="Speaker"
              options={[
                { value: "", label: "Select speaker..." },
                { value: "Pastor John Smith", label: "Pastor John Smith" },
                { value: "Elder David Johnson", label: "Elder David Johnson" },
              ]}
              required
            />
            <Input label="Date" type="date" required />
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <Input label="Series" placeholder="e.g., Faith Journey" />
            <Input label="Scripture Reference" placeholder="e.g., John 3:16" />
          </div>
          <Textarea
            label="Description"
            placeholder="Brief description of the sermon..."
            rows={3}
          />

          {/* File Uploads */}
          <div className="space-y-4">
            <h4 className="font-medium text-navy-700">Media Files</h4>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div className="border-2 border-dashed border-cream-300 rounded-xl p-6 text-center hover:border-gold-400 transition-colors cursor-pointer">
                <Upload className="w-8 h-8 text-navy-300 mx-auto mb-2" />
                <p className="text-sm text-navy-600 font-medium">Video File</p>
                <p className="text-xs text-navy-400">MP4, MOV up to 2GB</p>
              </div>
              <div className="border-2 border-dashed border-cream-300 rounded-xl p-6 text-center hover:border-gold-400 transition-colors cursor-pointer">
                <Upload className="w-8 h-8 text-navy-300 mx-auto mb-2" />
                <p className="text-sm text-navy-600 font-medium">Audio File</p>
                <p className="text-xs text-navy-400">MP3, WAV up to 100MB</p>
              </div>
            </div>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div className="border-2 border-dashed border-cream-300 rounded-xl p-6 text-center hover:border-gold-400 transition-colors cursor-pointer">
                <Upload className="w-8 h-8 text-navy-300 mx-auto mb-2" />
                <p className="text-sm text-navy-600 font-medium">PDF Notes</p>
                <p className="text-xs text-navy-400">PDF up to 10MB</p>
              </div>
              <div className="border-2 border-dashed border-cream-300 rounded-xl p-6 text-center hover:border-gold-400 transition-colors cursor-pointer">
                <Upload className="w-8 h-8 text-navy-300 mx-auto mb-2" />
                <p className="text-sm text-navy-600 font-medium">Thumbnail</p>
                <p className="text-xs text-navy-400">JPG, PNG up to 5MB</p>
              </div>
            </div>
          </div>

          {/* Options */}
          <div className="flex flex-wrap gap-6">
            <label className="flex items-center gap-2 cursor-pointer">
              <input
                type="checkbox"
                className="w-5 h-5 rounded border-cream-400 text-burgundy-600"
              />
              <span className="text-navy-700">Publish immediately</span>
            </label>
            <label className="flex items-center gap-2 cursor-pointer">
              <input
                type="checkbox"
                className="w-5 h-5 rounded border-cream-400 text-burgundy-600"
              />
              <span className="text-navy-700">Feature this sermon</span>
            </label>
          </div>

          <div className="flex gap-3 pt-4 border-t border-cream-200">
            <Button type="submit" variant="primary">
              {editingSermon ? "Save Changes" : "Add Sermon"}
            </Button>
            <Button
              type="button"
              variant="ghost"
              onClick={() => {
                setIsCreateModalOpen(false);
                setEditingSermon(null);
              }}
            >
              Cancel
            </Button>
          </div>
        </form>
      </Modal>
    </div>
  );
}


