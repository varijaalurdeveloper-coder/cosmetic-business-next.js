"use client";

import { useState } from "react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Label } from "@/components/ui/label";
import { Mail, Phone, MapPin } from "lucide-react";
import { toast } from "sonner";

export default function ContactPageClient() {
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    phone: "",
    subject: "",
    message: "",
  });
  const [isSubmitting, setIsSubmitting] = useState(false);

  const handleChange = (
    e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>
  ) => {
    const { name, value } = e.target;
    setFormData(prev => ({
      ...prev,
      [name]: value,
    }));
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();

    if (!formData.name || !formData.email || !formData.message) {
      toast.error("Please fill in all required fields");
      return;
    }

    setIsSubmitting(true);

    try {
      const response = await fetch("/api/send-order", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          ...formData,
          type: "contact",
        }),
      });

      if (response.ok) {
        toast.success("Message sent successfully! We'll get back to you soon.");
        setFormData({
          name: "",
          email: "",
          phone: "",
          subject: "",
          message: "",
        });
      } else {
        toast.error("Failed to send message. Please try again.");
      }
    } catch (error) {
      console.error("Error sending message:", error);
      toast.error("An error occurred. Please try again later.");
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <div className="min-h-screen bg-[#F8F1E3]">
      <section className="border-b border-[#DDC59A] bg-gradient-to-r from-[#EDDAB4] to-[#F8F1E3] py-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h1 className="mb-4">Get In Touch</h1>
          <p className="mx-auto max-w-2xl text-lg text-[#625B48]">
            Have questions about our products? We&apos;d love to hear from you. Reach out and let&apos;s
            start a conversation.
          </p>
        </div>
      </section>

      <section className="py-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mb-16">
            <div className="text-center">
              <div className="mb-4 inline-flex h-16 w-16 items-center justify-center rounded-full bg-[#E8D6B2]">
                <Mail className="h-8 w-8 text-[#3C4F22]" />
              </div>
              <h3 className="mb-2">Email</h3>
              <p className="text-[#625B48]">
                <a href="mailto:info@rimacosmetics.com" className="transition-colors hover:text-[#A97630]">
                  info@rimacosmetics.com
                </a>
              </p>
            </div>
            <div className="text-center">
              <div className="mb-4 inline-flex h-16 w-16 items-center justify-center rounded-full bg-[#E8D6B2]">
                <Phone className="h-8 w-8 text-[#737220]" />
              </div>
              <h3 className="mb-2">Phone</h3>
              <p className="text-[#625B48]">
                <a href="tel:+919876543210" className="transition-colors hover:text-[#A97630]">
                  +91 98765 43210
                </a>
              </p>
            </div>
            <div className="text-center">
              <div className="mb-4 inline-flex h-16 w-16 items-center justify-center rounded-full bg-[#E8D6B2]">
                <MapPin className="h-8 w-8 text-[#C46323]" />
              </div>
              <h3 className="mb-2">Location</h3>
              <p className="text-[#625B48]">
                Chennai, Tamil Nadu<br />
                India
              </p>
            </div>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12">
            <div>
              <h2 className="mb-8">Send us a Message</h2>
              <form onSubmit={handleSubmit} className="space-y-6">
                <div>
                  <Label htmlFor="name" className="mb-2 text-[#3C4F22]">
                    Full Name <span className="text-[#C46323]">*</span>
                  </Label>
                  <Input
                    id="name"
                    name="name"
                    value={formData.name}
                    onChange={handleChange}
                    placeholder="Your full name"
                    required
                  />
                </div>
                <div>
                  <Label htmlFor="email" className="mb-2 text-[#3C4F22]">
                    Email Address <span className="text-[#C46323]">*</span>
                  </Label>
                  <Input
                    id="email"
                    name="email"
                    type="email"
                    value={formData.email}
                    onChange={handleChange}
                    placeholder="your@email.com"
                    required
                  />
                </div>
                <div>
                  <Label htmlFor="phone" className="mb-2 text-[#3C4F22]">
                    Phone Number
                  </Label>
                  <Input
                    id="phone"
                    name="phone"
                    value={formData.phone}
                    onChange={handleChange}
                    placeholder="Optional"
                  />
                </div>
                <div>
                  <Label htmlFor="subject" className="mb-2 text-[#3C4F22]">
                    Subject
                  </Label>
                  <Input
                    id="subject"
                    name="subject"
                    value={formData.subject}
                    onChange={handleChange}
                    placeholder="What is this about?"
                  />
                </div>
                <div>
                  <Label htmlFor="message" className="mb-2 text-[#3C4F22]">
                    Message <span className="text-[#C46323]">*</span>
                  </Label>
                  <Textarea
                    id="message"
                    name="message"
                    value={formData.message}
                    onChange={handleChange}
                    placeholder="Tell us more about your inquiry..."
                    rows={6}
                    required
                  />
                </div>
                <Button
                  type="submit"
                  disabled={isSubmitting}
                  className="w-full bg-[#3C4F22] text-[#F8F1E3] hover:bg-[#263819]"
                >
                  {isSubmitting ? "Sending..." : "Send Message"}
                </Button>
              </form>
            </div>

            <div className="rounded-xl border border-[#DDC59A] bg-[#FCF8EF] p-8 shadow-sm">
              <h3 className="mb-6">Why Contact Us?</h3>
              <ul className="space-y-4 text-[#625B48]">
                <li className="flex items-start">
                  <span className="mr-3 mt-1 text-[#737220]">✓</span>
                  <span>Product inquiries and recommendations</span>
                </li>
                <li className="flex items-start">
                  <span className="mr-3 mt-1 text-[#737220]">✓</span>
                  <span>Bulk orders and wholesale partnerships</span>
                </li>
                <li className="flex items-start">
                  <span className="mr-3 mt-1 text-[#737220]">✓</span>
                  <span>Customization and special requests</span>
                </li>
                <li className="flex items-start">
                  <span className="mr-3 mt-1 text-[#737220]">✓</span>
                  <span>Feedback and suggestions</span>
                </li>
                <li className="flex items-start">
                  <span className="mr-3 mt-1 text-[#737220]">✓</span>
                  <span>General questions about our brand</span>
                </li>
              </ul>

              <div className="mt-8 rounded-lg border border-[#DDC59A] bg-[#F1E6D0] p-4">
                <p className="text-sm text-[#4E4C3D]">
                  <strong>Response Time:</strong> We typically respond to all inquiries within 24-48 hours during business days.
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
