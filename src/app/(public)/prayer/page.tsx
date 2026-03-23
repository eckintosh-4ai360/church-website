"use client";

import { useState } from "react";
import {
  Heart,
  Send,
  CheckCircle,
  Lock,
  Eye,
  EyeOff,
  Users,
} from "lucide-react";
import { Card, CardContent } from "@/components/ui/Card";
import { Badge } from "@/components/ui/Badge";
import { Button } from "@/components/ui/Button";
import { Input, Textarea, Select } from "@/components/ui/Input";

// Sample public prayer requests
const publicPrayers = [
  {
    id: "1",
    name: "Anonymous",
    subject: "Healing",
    request: "Please pray for my mother who is recovering from surgery. We trust God for complete healing.",
    createdAt: new Date(Date.now() - 2 * 24 * 60 * 60 * 1000),
  },
  {
    id: "2",
    name: "Michael T.",
    subject: "Job Search",
    request: "I've been searching for employment for 3 months. Pray that God opens the right door soon.",
    createdAt: new Date(Date.now() - 5 * 24 * 60 * 60 * 1000),
  },
  {
    id: "3",
    name: "Sarah M.",
    subject: "Family Salvation",
    request: "Please pray for my family members who don't know Christ. Pray they would come to faith.",
    createdAt: new Date(Date.now() - 7 * 24 * 60 * 60 * 1000),
  },
];

export default function PrayerPage() {
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [isSubmitted, setIsSubmitted] = useState(false);
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    phone: "",
    subject: "",
    request: "",
    isAnonymous: false,
    isPrivate: false,
  });

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsSubmitting(true);
    
    // Simulate API call
    await new Promise((resolve) => setTimeout(resolve, 1500));
    
    setIsSubmitting(false);
    setIsSubmitted(true);
    setFormData({
      name: "",
      email: "",
      phone: "",
      subject: "",
      request: "",
      isAnonymous: false,
      isPrivate: false,
    });
  };

  const handleChange = (
    e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>
  ) => {
    const { name, value, type } = e.target;
    setFormData((prev) => ({
      ...prev,
      [name]: type === "checkbox" ? (e.target as HTMLInputElement).checked : value,
    }));
  };

  return (
    <div className="page-container">
      {/* Hero Section */}
      <section className="relative pt-32 pb-20 bg-gradient-to-br from-burgundy-600 via-burgundy-700 to-burgundy-800">
        <div className="absolute inset-0 bg-cross-pattern opacity-10" />
        <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <div className="inline-flex items-center justify-center w-20 h-20 bg-white/10 backdrop-blur-sm rounded-full mb-6">
            <Heart className="w-10 h-10 text-gold-400" />
          </div>
          <h1 className="text-4xl md:text-5xl font-serif font-bold text-white mb-4">
            Prayer Request
          </h1>
          <p className="text-lg text-cream-200 max-w-2xl mx-auto">
            &ldquo;Cast all your anxiety on him because he cares for you.&rdquo; — 1 Peter 5:7
          </p>
        </div>
      </section>

      {/* Prayer Content */}
      <section className="py-20 bg-cream-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
            {/* Prayer Form */}
            <div className="lg:col-span-2">
              <Card variant="elevated" className="p-8">
                {isSubmitted ? (
                  <div className="text-center py-12">
                    <div className="w-20 h-20 bg-sage-100 rounded-full flex items-center justify-center mx-auto mb-6">
                      <CheckCircle className="w-10 h-10 text-sage-600" />
                    </div>
                    <h3 className="text-2xl font-serif font-semibold text-navy-700 mb-2">
                      Prayer Request Received
                    </h3>
                    <p className="text-navy-500 mb-6 max-w-md mx-auto">
                      Thank you for sharing your prayer request with us. Our prayer
                      team will be lifting you up before the Lord.
                    </p>
                    <p className="text-navy-400 text-sm italic mb-6">
                      &ldquo;The prayer of a righteous person is powerful and effective.&rdquo;
                      — James 5:16
                    </p>
                    <Button
                      variant="outline"
                      onClick={() => setIsSubmitted(false)}
                    >
                      Submit Another Request
                    </Button>
                  </div>
                ) : (
                  <>
                    <div className="mb-8">
                      <h2 className="text-2xl font-serif font-semibold text-navy-700 mb-2">
                        Share Your Prayer Request
                      </h2>
                      <p className="text-navy-400">
                        Whatever you&apos;re facing, you don&apos;t have to face it alone. Our
                        dedicated prayer team will lift your request before the throne
                        of grace.
                      </p>
                    </div>
                    <form onSubmit={handleSubmit} className="space-y-6">
                      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                        <Input
                          label="Your Name"
                          name="name"
                          value={formData.name}
                          onChange={handleChange}
                          placeholder="John Doe"
                          required
                          disabled={formData.isAnonymous}
                        />
                        <Input
                          label="Email Address (Optional)"
                          name="email"
                          type="email"
                          value={formData.email}
                          onChange={handleChange}
                          placeholder="john@example.com"
                        />
                      </div>
                      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                        <Input
                          label="Phone Number (Optional)"
                          name="phone"
                          type="tel"
                          value={formData.phone}
                          onChange={handleChange}
                          placeholder="(123) 456-7890"
                        />
                        <Select
                          label="Prayer Category"
                          name="subject"
                          value={formData.subject}
                          onChange={handleChange}
                          options={[
                            { value: "", label: "Select a category..." },
                            { value: "healing", label: "Healing & Health" },
                            { value: "family", label: "Family & Relationships" },
                            { value: "financial", label: "Financial Needs" },
                            { value: "guidance", label: "Guidance & Direction" },
                            { value: "salvation", label: "Salvation of Loved Ones" },
                            { value: "thanksgiving", label: "Thanksgiving & Praise" },
                            { value: "other", label: "Other" },
                          ]}
                          required
                        />
                      </div>
                      <Textarea
                        label="Your Prayer Request"
                        name="request"
                        value={formData.request}
                        onChange={handleChange}
                        placeholder="Please share your prayer request here. You can be as detailed or brief as you'd like..."
                        rows={6}
                        required
                      />

                      {/* Privacy Options */}
                      <div className="bg-cream-100 rounded-xl p-6 space-y-4">
                        <h4 className="font-medium text-navy-700 mb-3">
                          Privacy Options
                        </h4>
                        <label className="flex items-start gap-3 cursor-pointer">
                          <input
                            type="checkbox"
                            name="isAnonymous"
                            checked={formData.isAnonymous}
                            onChange={handleChange}
                            className="mt-1 w-5 h-5 rounded border-cream-400 text-burgundy-600 focus:ring-burgundy-500"
                          />
                          <div>
                            <span className="flex items-center gap-2 font-medium text-navy-700">
                              <EyeOff className="w-4 h-4" />
                              Submit Anonymously
                            </span>
                            <p className="text-sm text-navy-400">
                              Your name will not be shared with the prayer team
                            </p>
                          </div>
                        </label>
                        <label className="flex items-start gap-3 cursor-pointer">
                          <input
                            type="checkbox"
                            name="isPrivate"
                            checked={formData.isPrivate}
                            onChange={handleChange}
                            className="mt-1 w-5 h-5 rounded border-cream-400 text-burgundy-600 focus:ring-burgundy-500"
                          />
                          <div>
                            <span className="flex items-center gap-2 font-medium text-navy-700">
                              <Lock className="w-4 h-4" />
                              Keep Private
                            </span>
                            <p className="text-sm text-navy-400">
                              Only our prayer team will see this request (won&apos;t appear
                              on prayer wall)
                            </p>
                          </div>
                        </label>
                      </div>

                      <Button
                        type="submit"
                        variant="primary"
                        size="lg"
                        isLoading={isSubmitting}
                        rightIcon={<Send className="w-4 h-4" />}
                        className="w-full md:w-auto"
                      >
                        Submit Prayer Request
                      </Button>
                    </form>
                  </>
                )}
              </Card>
            </div>

            {/* Prayer Wall */}
            <div>
              <div className="mb-6">
                <div className="flex items-center gap-2 mb-2">
                  <Users className="w-5 h-5 text-burgundy-600" />
                  <h3 className="font-serif text-xl font-semibold text-navy-700">
                    Prayer Wall
                  </h3>
                </div>
                <p className="text-navy-400 text-sm">
                  Join us in praying for these requests from our community
                </p>
              </div>

              <div className="space-y-4">
                {publicPrayers.map((prayer, index) => (
                  <Card
                    key={prayer.id}
                    variant="bordered"
                    className="p-5 hover:border-gold-400 transition-colors animate-fade-in"
                    style={{ animationDelay: `${index * 100}ms` }}
                  >
                    <div className="flex items-center gap-2 mb-2">
                      <Badge variant="gold" size="sm">
                        {prayer.subject}
                      </Badge>
                    </div>
                    <p className="text-navy-600 text-sm mb-3 leading-relaxed">
                      {prayer.request}
                    </p>
                    <div className="flex items-center justify-between">
                      <span className="text-navy-400 text-xs">
                        {prayer.name}
                      </span>
                      <span className="text-navy-300 text-xs">
                        {prayer.createdAt.toLocaleDateString()}
                      </span>
                    </div>
                  </Card>
                ))}
              </div>

              {/* Scripture Card */}
              <Card className="mt-6 p-6 bg-burgundy-600 text-white">
                <p className="text-cream-100 italic mb-3">
                  &ldquo;Therefore confess your sins to each other and pray for each
                  other so that you may be healed. The prayer of a righteous
                  person is powerful and effective.&rdquo;
                </p>
                <p className="text-gold-400 text-sm font-medium">— James 5:16</p>
              </Card>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}


