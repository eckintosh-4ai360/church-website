"use client";

import { useState } from "react";
import {
  MapPin,
  Phone,
  Mail,
  Clock,
  Send,
  CheckCircle,
  Church,
} from "lucide-react";
import { Card, CardContent } from "@/components/ui/Card";
import { Badge } from "@/components/ui/Badge";
import { Button } from "@/components/ui/Button";
import { Input, Textarea, Select } from "@/components/ui/Input";

export default function ContactPage() {
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [isSubmitted, setIsSubmitted] = useState(false);
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    phone: "",
    subject: "",
    message: "",
  });

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsSubmitting(true);
    
    // Simulate API call
    await new Promise((resolve) => setTimeout(resolve, 1500));
    
    setIsSubmitting(false);
    setIsSubmitted(true);
    setFormData({ name: "", email: "", phone: "", subject: "", message: "" });
  };

  const handleChange = (
    e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>
  ) => {
    setFormData((prev) => ({ ...prev, [e.target.name]: e.target.value }));
  };

  return (
    <div className="page-container">
      {/* Hero Section */}
      <section className="relative pt-32 pb-20 bg-church-gradient">
        <div className="absolute inset-0 bg-cross-pattern opacity-10" />
        <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <Badge variant="gold" size="md" className="mb-4">
            Get in Touch
          </Badge>
          <h1 className="text-4xl md:text-5xl font-serif font-bold text-white mb-4">
            Contact Us
          </h1>
          <p className="text-lg text-cream-200 max-w-2xl mx-auto">
            We&apos;d love to hear from you. Whether you have questions, need prayer,
            or want to learn more about our church, we&apos;re here to help.
          </p>
        </div>
      </section>

      {/* Contact Content */}
      <section className="py-20 bg-cream-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
            {/* Contact Info */}
            <div className="space-y-6">
              <Card variant="elevated" className="p-6">
                <div className="flex items-start gap-4">
                  <div className="w-12 h-12 bg-gold-100 rounded-xl flex items-center justify-center flex-shrink-0">
                    <MapPin className="w-6 h-6 text-gold-600" />
                  </div>
                  <div>
                    <h3 className="font-serif text-lg font-semibold text-navy-700 mb-1">
                      Our Location
                    </h3>
                    <p className="text-navy-500 text-sm">
                      123 Faith Avenue
                      <br />
                      Springfield, IL 62701
                    </p>
                    <a
                      href="https://maps.google.com"
                      target="_blank"
                      rel="noopener noreferrer"
                      className="text-burgundy-600 text-sm font-medium hover:underline mt-2 inline-block"
                    >
                      Get Directions →
                    </a>
                  </div>
                </div>
              </Card>

              <Card variant="elevated" className="p-6">
                <div className="flex items-start gap-4">
                  <div className="w-12 h-12 bg-gold-100 rounded-xl flex items-center justify-center flex-shrink-0">
                    <Phone className="w-6 h-6 text-gold-600" />
                  </div>
                  <div>
                    <h3 className="font-serif text-lg font-semibold text-navy-700 mb-1">
                      Phone
                    </h3>
                    <p className="text-navy-500 text-sm mb-1">
                      Office: (123) 456-7890
                    </p>
                    <p className="text-navy-400 text-sm">
                      Prayer Line: (123) 456-7891
                    </p>
                  </div>
                </div>
              </Card>

              <Card variant="elevated" className="p-6">
                <div className="flex items-start gap-4">
                  <div className="w-12 h-12 bg-gold-100 rounded-xl flex items-center justify-center flex-shrink-0">
                    <Mail className="w-6 h-6 text-gold-600" />
                  </div>
                  <div>
                    <h3 className="font-serif text-lg font-semibold text-navy-700 mb-1">
                      Email
                    </h3>
                    <p className="text-navy-500 text-sm mb-1">
                      General: info@churchofchrist.org
                    </p>
                    <p className="text-navy-400 text-sm">
                      Pastor: pastor@churchofchrist.org
                    </p>
                  </div>
                </div>
              </Card>

              <Card variant="elevated" className="p-6">
                <div className="flex items-start gap-4">
                  <div className="w-12 h-12 bg-gold-100 rounded-xl flex items-center justify-center flex-shrink-0">
                    <Clock className="w-6 h-6 text-gold-600" />
                  </div>
                  <div>
                    <h3 className="font-serif text-lg font-semibold text-navy-700 mb-2">
                      Office Hours
                    </h3>
                    <div className="space-y-1 text-sm">
                      <p className="text-navy-500">
                        <span className="text-navy-700 font-medium">Mon-Fri:</span>{" "}
                        9:00 AM - 5:00 PM
                      </p>
                      <p className="text-navy-500">
                        <span className="text-navy-700 font-medium">Saturday:</span>{" "}
                        Closed
                      </p>
                      <p className="text-navy-500">
                        <span className="text-navy-700 font-medium">Sunday:</span>{" "}
                        8:00 AM - 1:00 PM
                      </p>
                    </div>
                  </div>
                </div>
              </Card>
            </div>

            {/* Contact Form */}
            <div className="lg:col-span-2">
              <Card variant="elevated" className="p-8">
                {isSubmitted ? (
                  <div className="text-center py-12">
                    <div className="w-20 h-20 bg-sage-100 rounded-full flex items-center justify-center mx-auto mb-6">
                      <CheckCircle className="w-10 h-10 text-sage-600" />
                    </div>
                    <h3 className="text-2xl font-serif font-semibold text-navy-700 mb-2">
                      Message Sent!
                    </h3>
                    <p className="text-navy-500 mb-6">
                      Thank you for reaching out. We&apos;ll get back to you as soon as
                      possible.
                    </p>
                    <Button
                      variant="outline"
                      onClick={() => setIsSubmitted(false)}
                    >
                      Send Another Message
                    </Button>
                  </div>
                ) : (
                  <>
                    <div className="mb-8">
                      <h2 className="text-2xl font-serif font-semibold text-navy-700 mb-2">
                        Send Us a Message
                      </h2>
                      <p className="text-navy-400">
                        Fill out the form below and we&apos;ll respond within 24-48
                        hours.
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
                        />
                        <Input
                          label="Email Address"
                          name="email"
                          type="email"
                          value={formData.email}
                          onChange={handleChange}
                          placeholder="john@example.com"
                          required
                        />
                      </div>
                      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                        <Input
                          label="Phone Number"
                          name="phone"
                          type="tel"
                          value={formData.phone}
                          onChange={handleChange}
                          placeholder="(123) 456-7890"
                        />
                        <Select
                          label="Subject"
                          name="subject"
                          value={formData.subject}
                          onChange={handleChange}
                          options={[
                            { value: "", label: "Select a topic..." },
                            { value: "general", label: "General Inquiry" },
                            { value: "visit", label: "Planning a Visit" },
                            { value: "prayer", label: "Prayer Request" },
                            { value: "membership", label: "Membership" },
                            { value: "volunteer", label: "Volunteering" },
                            { value: "other", label: "Other" },
                          ]}
                          required
                        />
                      </div>
                      <Textarea
                        label="Your Message"
                        name="message"
                        value={formData.message}
                        onChange={handleChange}
                        placeholder="How can we help you?"
                        rows={6}
                        required
                      />
                      <Button
                        type="submit"
                        variant="primary"
                        size="lg"
                        isLoading={isSubmitting}
                        rightIcon={<Send className="w-4 h-4" />}
                        className="w-full md:w-auto"
                      >
                        Send Message
                      </Button>
                    </form>
                  </>
                )}
              </Card>
            </div>
          </div>
        </div>
      </section>

      {/* Map Section */}
      <section className="h-96 bg-navy-200 relative">
        <div className="absolute inset-0 flex items-center justify-center bg-navy-100">
          <div className="text-center">
            <Church className="w-16 h-16 text-navy-300 mx-auto mb-4" />
            <p className="text-navy-500">
              Interactive map would be displayed here
            </p>
            <p className="text-navy-400 text-sm">
              123 Faith Avenue, Springfield, IL 62701
            </p>
          </div>
        </div>
      </section>
    </div>
  );
}


