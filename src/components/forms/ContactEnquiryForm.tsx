"use client";

import { useState } from "react";
import { CheckCircle2, Info } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";

export function ContactEnquiryForm() {
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [subject, setSubject] = useState("");
  const [message, setMessage] = useState("");
  const [errors, setErrors] = useState<Record<string, string>>({});
  const [submitted, setSubmitted] = useState(false);

  function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    const next: Record<string, string> = {};
    if (!name.trim()) next.name = "Name is required.";
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email.trim())) {
      next.email = "Valid email address is required.";
    }
    if (!message.trim() || message.trim().length < 10) {
      next.message = "Please enter a message (at least 10 characters).";
    }
    setErrors(next);
    if (Object.keys(next).length === 0) {
      setSubmitted(true);
    }
  }

  if (submitted) {
    return (
      <div
        role="status"
        className="rounded-lg border border-border bg-surface p-6"
      >
        <div className="flex items-start gap-3">
          <CheckCircle2 className="mt-0.5 h-5 w-5 shrink-0 text-[var(--color-success)]" />
          <div>
            <h3 className="text-lg font-semibold text-foreground">
              Contact Form Preview Validated
            </h3>
            <p className="mt-2 flex items-start gap-2 text-xs text-[var(--color-text-secondary)]">
              <Info className="mt-0.5 h-4 w-4 shrink-0 text-primary" />
              <span>
                <strong>Development Simulation Only:</strong> No message was
                stored or sent in this static frontend phase.
              </span>
            </p>
            <Button
              type="button"
              variant="outline"
              size="sm"
              className="mt-4"
              onClick={() => setSubmitted(false)}
            >
              Reset
            </Button>
          </div>
        </div>
      </div>
    );
  }

  return (
    <form onSubmit={handleSubmit} noValidate className="space-y-5">
      <div className="grid gap-5 sm:grid-cols-2">
        <div className="space-y-2">
          <Label htmlFor="contactName">
            Name <span className="text-[var(--color-error)]">*</span>
          </Label>
          <Input
            id="contactName"
            value={name}
            onChange={(e) => setName(e.target.value)}
            aria-invalid={Boolean(errors.name)}
          />
          {errors.name && (
            <p role="alert" className="text-xs text-[var(--color-error)]">
              {errors.name}
            </p>
          )}
        </div>
        <div className="space-y-2">
          <Label htmlFor="contactEmail">
            Email <span className="text-[var(--color-error)]">*</span>
          </Label>
          <Input
            id="contactEmail"
            type="email"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            aria-invalid={Boolean(errors.email)}
          />
          {errors.email && (
            <p role="alert" className="text-xs text-[var(--color-error)]">
              {errors.email}
            </p>
          )}
        </div>
      </div>

      <div className="space-y-2">
        <Label htmlFor="contactSubject">Subject</Label>
        <Input
          id="contactSubject"
          value={subject}
          onChange={(e) => setSubject(e.target.value)}
          placeholder="General enquiry / Partnership / Support"
        />
      </div>

      <div className="space-y-2">
        <Label htmlFor="contactMessage">
          Message <span className="text-[var(--color-error)]">*</span>
        </Label>
        <Textarea
          id="contactMessage"
          value={message}
          onChange={(e) => setMessage(e.target.value)}
          aria-invalid={Boolean(errors.message)}
        />
        {errors.message && (
          <p role="alert" className="text-xs text-[var(--color-error)]">
            {errors.message}
          </p>
        )}
      </div>

      <Button type="submit" variant="accent">
        Send Message (Preview)
      </Button>
    </form>
  );
}
