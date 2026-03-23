"use client";

import { useState, useRef } from "react";
import {
  Plus,
  Search,
  Edit2,
  Trash2,
  Calendar,
  MapPin,
  Users,
  Eye,
  Upload,
  X,
  ImageIcon,
  Loader2,
} from "lucide-react";
import { Card } from "@/components/ui/Card";
import { Badge } from "@/components/ui/Badge";
import { Button } from "@/components/ui/Button";
import { Input, Select, Textarea } from "@/components/ui/Input";
import { Modal } from "@/components/ui/Modal";
import { formatDate, formatTime, eventCategoryLabels } from "@/lib/utils";
import { trpc } from "@/lib/trpc";

type EventCategory = keyof typeof eventCategoryLabels;

interface EventFormData {
  title: string;
  description: string;
  location: string;
  startDate: string;
  endDate: string;
  category: EventCategory;
  imageUrl: string;
  isPublished: boolean;
}

const defaultFormData: EventFormData = {
  title: "",
  description: "",
  location: "",
  startDate: "",
  endDate: "",
  category: "WORSHIP",
  imageUrl: "",
  isPublished: true,
};

export default function AdminEventsPage() {
  const [searchQuery, setSearchQuery] = useState("");
  const [categoryFilter, setCategoryFilter] = useState("");
  const [statusFilter, setStatusFilter] = useState<"all" | "published" | "draft">("all");
  const [isCreateModalOpen, setIsCreateModalOpen] = useState(false);
  const [editingEventId, setEditingEventId] = useState<string | null>(null);
  const [formData, setFormData] = useState<EventFormData>(defaultFormData);
  const [selectedImage, setSelectedImage] = useState<File | null>(null);
  const [imagePreview, setImagePreview] = useState<string | null>(null);
  const fileInputRef = useRef<HTMLInputElement>(null);

  // tRPC queries and mutations
  const utils = trpc.useUtils();
  
  const { data: events, isLoading } = trpc.events.getAllAdmin.useQuery({
    category: categoryFilter || undefined,
    status: statusFilter,
    search: searchQuery || undefined,
  });

  const createEvent = trpc.events.create.useMutation({
    onSuccess: () => {
      utils.events.getAllAdmin.invalidate();
      utils.events.getAll.invalidate();
      handleCloseModal();
    },
  });

  const updateEvent = trpc.events.update.useMutation({
    onSuccess: () => {
      utils.events.getAllAdmin.invalidate();
      utils.events.getAll.invalidate();
      handleCloseModal();
    },
  });

  const deleteEvent = trpc.events.delete.useMutation({
    onSuccess: () => {
      utils.events.getAllAdmin.invalidate();
      utils.events.getAll.invalidate();
    },
  });

  const handleFileInputClick = () => {
    if (fileInputRef.current) {
      fileInputRef.current.click();
    }
  };

  const handleImageSelect = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file) {
      setSelectedImage(file);
      const reader = new FileReader();
      reader.onloadend = () => {
        setImagePreview(reader.result as string);
        // Store the base64 as imageUrl for now (in production, you'd upload to a storage service)
        setFormData(prev => ({ ...prev, imageUrl: reader.result as string }));
      };
      reader.readAsDataURL(file);
    }
  };

  const handleRemoveImage = () => {
    setSelectedImage(null);
    setImagePreview(null);
    setFormData(prev => ({ ...prev, imageUrl: "" }));
    if (fileInputRef.current) {
      fileInputRef.current.value = "";
    }
  };

  const handleCloseModal = () => {
    setIsCreateModalOpen(false);
    setEditingEventId(null);
    setFormData(defaultFormData);
    setSelectedImage(null);
    setImagePreview(null);
  };

  const handleEditEvent = (event: NonNullable<typeof events>[0]) => {
    setEditingEventId(event.id);
    setFormData({
      title: event.title,
      description: event.description || "",
      location: event.location,
      startDate: new Date(event.startDate).toISOString().slice(0, 16),
      endDate: new Date(event.endDate).toISOString().slice(0, 16),
      category: event.category as EventCategory,
      imageUrl: event.imageUrl || "",
      isPublished: event.isPublished,
    });
    if (event.imageUrl) {
      setImagePreview(event.imageUrl);
    }
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    
    const eventData = {
      title: formData.title,
      description: formData.description,
      location: formData.location,
      startDate: new Date(formData.startDate).toISOString(),
      endDate: new Date(formData.endDate).toISOString(),
      category: formData.category,
      imageUrl: formData.imageUrl || undefined,
      isPublished: formData.isPublished,
    };

    if (editingEventId) {
      updateEvent.mutate({ id: editingEventId, data: eventData });
    } else {
      createEvent.mutate(eventData);
    }
  };

  const handleDeleteEvent = (id: string) => {
    if (confirm("Are you sure you want to delete this event?")) {
      deleteEvent.mutate({ id });
    }
  };

  const isSubmitting = createEvent.isPending || updateEvent.isPending;

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
        <div>
          <h1 className="text-2xl font-serif font-semibold text-navy-700">
            Event Management
          </h1>
          <p className="text-navy-400">Create, edit, and manage church events</p>
        </div>
        <Button
          variant="primary"
          leftIcon={<Plus className="w-4 h-4" />}
          onClick={() => setIsCreateModalOpen(true)}
        >
          Create Event
        </Button>
      </div>

      {/* Filters */}
      <Card variant="bordered" className="p-4">
        <div className="flex flex-col sm:flex-row gap-4">
          <div className="flex-1">
            <Input
              placeholder="Search events..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              leftIcon={<Search className="w-4 h-4" />}
            />
          </div>
          <Select
            value={categoryFilter}
            onChange={(e) => setCategoryFilter(e.target.value)}
            options={[
              { value: "", label: "All Categories" },
              ...Object.entries(eventCategoryLabels).map(([value, label]) => ({
                value,
                label,
              })),
            ]}
            className="w-full sm:w-48"
          />
          <Select
            value={statusFilter}
            onChange={(e) => setStatusFilter(e.target.value as "all" | "published" | "draft")}
            options={[
              { value: "all", label: "All Status" },
              { value: "published", label: "Published" },
              { value: "draft", label: "Draft" },
            ]}
            className="w-full sm:w-40"
          />
        </div>
      </Card>

      {/* Events Table */}
      <Card variant="elevated" padding="none">
        <div className="overflow-x-auto">
          <table className="w-full">
            <thead className="bg-cream-100 border-b border-cream-200">
              <tr>
                <th className="px-6 py-4 text-left text-sm font-semibold text-navy-700">
                  Event
                </th>
                <th className="px-6 py-4 text-left text-sm font-semibold text-navy-700">
                  Date & Time
                </th>
                <th className="px-6 py-4 text-left text-sm font-semibold text-navy-700">
                  Location
                </th>
                <th className="px-6 py-4 text-left text-sm font-semibold text-navy-700">
                  RSVPs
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
              {isLoading ? (
                <tr>
                  <td colSpan={6} className="px-6 py-12 text-center">
                    <Loader2 className="w-8 h-8 animate-spin text-burgundy-500 mx-auto" />
                    <p className="text-navy-400 mt-2">Loading events...</p>
                  </td>
                </tr>
              ) : events?.length === 0 ? (
                <tr>
                  <td colSpan={6} className="px-6 py-12 text-center">
                    <Calendar className="w-12 h-12 text-navy-200 mx-auto mb-2" />
                    <p className="text-navy-400">No events found</p>
                    <Button
                      variant="outline"
                      size="sm"
                      className="mt-4"
                      onClick={() => setIsCreateModalOpen(true)}
                    >
                      Create your first event
                    </Button>
                  </td>
                </tr>
              ) : (
                events?.map((event) => (
                  <tr key={event.id} className="hover:bg-cream-50 transition-colors">
                    <td className="px-6 py-4">
                      <div>
                        <p className="font-medium text-navy-700">{event.title}</p>
                        <p className="text-sm text-navy-400 line-clamp-1">
                          {event.description}
                        </p>
                        <Badge variant="outline" size="sm" className="mt-1">
                          {eventCategoryLabels[event.category as EventCategory]}
                        </Badge>
                      </div>
                    </td>
                    <td className="px-6 py-4">
                      <div className="flex items-center gap-2 text-navy-600">
                        <Calendar className="w-4 h-4 text-gold-500" />
                        <div>
                          <p className="text-sm">{formatDate(new Date(event.startDate))}</p>
                          <p className="text-xs text-navy-400">
                            {formatTime(new Date(event.startDate))}
                          </p>
                        </div>
                      </div>
                    </td>
                    <td className="px-6 py-4">
                      <div className="flex items-center gap-2 text-navy-600 text-sm">
                        <MapPin className="w-4 h-4 text-gold-500" />
                        {event.location}
                      </div>
                    </td>
                    <td className="px-6 py-4">
                      <div className="flex items-center gap-2 text-navy-600 text-sm">
                        <Users className="w-4 h-4 text-gold-500" />
                        {event._count.rsvps}
                      </div>
                    </td>
                    <td className="px-6 py-4">
                      <Badge variant={event.isPublished ? "sage" : "outline"}>
                        {event.isPublished ? "Published" : "Draft"}
                      </Badge>
                    </td>
                    <td className="px-6 py-4">
                      <div className="flex items-center justify-end gap-2">
                        <button className="p-2 text-navy-400 hover:text-navy-600 hover:bg-cream-100 rounded-lg transition-colors">
                          <Eye className="w-4 h-4" />
                        </button>
                        <button
                          onClick={() => handleEditEvent(event)}
                          className="p-2 text-navy-400 hover:text-burgundy-600 hover:bg-burgundy-50 rounded-lg transition-colors"
                        >
                          <Edit2 className="w-4 h-4" />
                        </button>
                        <button
                          onClick={() => handleDeleteEvent(event.id)}
                          disabled={deleteEvent.isPending}
                          className="p-2 text-navy-400 hover:text-red-600 hover:bg-red-50 rounded-lg transition-colors disabled:opacity-50"
                        >
                          <Trash2 className="w-4 h-4" />
                        </button>
                      </div>
                    </td>
                  </tr>
                ))
              )}
            </tbody>
          </table>
        </div>
      </Card>

      {/* Create/Edit Modal */}
      <Modal
        isOpen={isCreateModalOpen || !!editingEventId}
        onClose={handleCloseModal}
        title={editingEventId ? "Edit Event" : "Create New Event"}
        size="lg"
      >
        <form onSubmit={handleSubmit} className="space-y-6">
          <Input
            label="Event Title"
            placeholder="Enter event title"
            required
            value={formData.title}
            onChange={(e) => setFormData(prev => ({ ...prev, title: e.target.value }))}
          />
          
          <Textarea
            label="Description"
            placeholder="Enter event description"
            required
            rows={3}
            value={formData.description}
            onChange={(e) => setFormData(prev => ({ ...prev, description: e.target.value }))}
          />
          
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <Input
              label="Start Date"
              type="datetime-local"
              required
              value={formData.startDate}
              onChange={(e) => setFormData(prev => ({ ...prev, startDate: e.target.value }))}
            />
            <Input
              label="End Date"
              type="datetime-local"
              required
              value={formData.endDate}
              onChange={(e) => setFormData(prev => ({ ...prev, endDate: e.target.value }))}
            />
          </div>
          
          <Input
            label="Location"
            placeholder="Enter location"
            required
            value={formData.location}
            onChange={(e) => setFormData(prev => ({ ...prev, location: e.target.value }))}
          />
          
          <Select
            label="Category"
            value={formData.category}
            onChange={(e) => setFormData(prev => ({ ...prev, category: e.target.value as EventCategory }))}
            options={Object.entries(eventCategoryLabels).map(([value, label]) => ({
              value,
              label,
            }))}
            required
          />
          
          {/* Image Upload */}
          <div>
            <label className="block text-sm font-medium text-navy-600 mb-2">
              Event Image
            </label>
            <input
              type="file"
              ref={fileInputRef}
              onChange={handleImageSelect}
              accept="image/png,image/jpeg,image/gif,image/webp"
              className="sr-only"
              id="event-image-upload"
            />
            
            {imagePreview ? (
              <div className="relative rounded-xl overflow-hidden border-2 border-cream-300">
                <div className="relative h-48 w-full">
                  <img
                    src={imagePreview}
                    alt="Event preview"
                    className="w-full h-full object-cover"
                  />
                </div>
                <div className="absolute top-2 right-2 flex gap-2">
                  <button
                    type="button"
                    onClick={handleFileInputClick}
                    className="p-2 bg-white/90 rounded-lg shadow-md hover:bg-white transition-colors"
                    title="Change image"
                  >
                    <Upload className="w-4 h-4 text-navy-600" />
                  </button>
                  <button
                    type="button"
                    onClick={handleRemoveImage}
                    className="p-2 bg-white/90 rounded-lg shadow-md hover:bg-red-50 transition-colors"
                    title="Remove image"
                  >
                    <X className="w-4 h-4 text-red-600" />
                  </button>
                </div>
                {selectedImage && (
                  <div className="p-3 bg-cream-50 border-t border-cream-200">
                    <p className="text-sm text-navy-600 truncate">
                      {selectedImage.name}
                    </p>
                    <p className="text-xs text-navy-400">
                      {(selectedImage.size / 1024 / 1024).toFixed(2)} MB
                    </p>
                  </div>
                )}
              </div>
            ) : (
              <button
                type="button"
                onClick={handleFileInputClick}
                className="w-full border-2 border-dashed border-cream-300 rounded-xl p-8 text-center cursor-pointer hover:border-gold-400 hover:bg-cream-50 transition-all duration-200"
              >
                <div className="w-16 h-16 bg-cream-100 rounded-full flex items-center justify-center mx-auto mb-4">
                  <ImageIcon className="w-8 h-8 text-navy-400" />
                </div>
                <p className="text-navy-700 font-medium mb-1">
                  Click to upload an image
                </p>
                <p className="text-navy-400 text-sm">
                  PNG, JPG, GIF up to 10MB
                </p>
              </button>
            )}
          </div>

          <div className="flex items-center gap-4">
            <label className="flex items-center gap-2 cursor-pointer">
              <input
                type="checkbox"
                className="w-5 h-5 rounded border-cream-400 text-burgundy-600"
                checked={formData.isPublished}
                onChange={(e) => setFormData(prev => ({ ...prev, isPublished: e.target.checked }))}
              />
              <span className="text-navy-700">Publish immediately</span>
            </label>
          </div>
          
          <div className="flex gap-3 pt-4 border-t border-cream-200">
            <Button type="submit" variant="primary" disabled={isSubmitting}>
              {isSubmitting ? (
                <>
                  <Loader2 className="w-4 h-4 animate-spin mr-2" />
                  {editingEventId ? "Saving..." : "Creating..."}
                </>
              ) : (
                editingEventId ? "Save Changes" : "Create Event"
              )}
            </Button>
            <Button
              type="button"
              variant="ghost"
              onClick={handleCloseModal}
              disabled={isSubmitting}
            >
              Cancel
            </Button>
          </div>
        </form>
      </Modal>
    </div>
  );
}
