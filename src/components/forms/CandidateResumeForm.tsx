"use client";

import { useState } from "react";
import { CheckCircle2, Info } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";

interface CandidateFormState {
  fullName: string;
  email: string;
  phone: string;
  currentLocation: string;
  preferredLocation: string;
  experienceYears: string;
  currentDesignation: string;
  skills: string;
  resumeFileName: string;
  coverNote: string;
  consent: boolean;
}

export function CandidateResumeForm() {
  const [form, setForm] = useState<CandidateFormState>({
    fullName: "",
    email: "",
    phone: "",
    currentLocation: "",
    preferredLocation: "",
    experienceYears: "",
    currentDesignation: "",
    skills: "",
    resumeFileName: "",
    coverNote: "",
    consent: false,
  });

  const [errors, setErrors] = useState<
    Partial<Record<keyof CandidateFormState, string>>
  >({});
  const [submitted, setSubmitted] = useState(false);

  function validate(): boolean {
    const next: Partial<Record<keyof CandidateFormState, string>> = {};
    if (!form.fullName.trim()) next.fullName = "Full name is required.";
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(form.email.trim())) {
      next.email = "Please enter a valid email address.";
    }
    if (!/^[0-9+\-\s()]{8,18}$/.test(form.phone.trim())) {
      next.phone = "Please enter a valid phone number.";
    }
    if (!form.currentLocation.trim()) {
      next.currentLocation = "Current location is required.";
    }
    if (!form.experienceYears.trim()) {
      next.experienceYears = "Total experience is required.";
    }
    if (!form.resumeFileName) {
      next.resumeFileName = "Please attach your resume (PDF or DOCX).";
    }
    if (!form.consent) {
      next.consent =
        "Please accept the Candidate Privacy Policy consent to proceed.";
    }
    setErrors(next);
    return Object.keys(next).length === 0;
  }

  function handleFileChange(e: React.ChangeEvent<HTMLInputElement>) {
    const file = e.target.files?.[0];
    if (!file) {
      setForm({ ...form, resumeFileName: "" });
      return;
    }
    const validExt = /\.(pdf|docx)$/i.test(file.name);
    if (!validExt) {
      setErrors({
        ...errors,
        resumeFileName: "Only PDF or DOCX files are supported.",
      });
      setForm({ ...form, resumeFileName: "" });
      return;
    }
    setErrors({ ...errors, resumeFileName: undefined });
    setForm({ ...form, resumeFileName: file.name });
  }

  function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    if (!validate()) return;
    // Phase 1 simulation only — do NOT store candidate PII in localStorage/sessionStorage.
    setSubmitted(true);
  }

  if (submitted) {
    return (
      <div
        role="status"
        className="rounded-lg border border-border bg-surface p-6 sm:p-8"
      >
        <div className="flex items-start gap-3">
          <CheckCircle2 className="mt-0.5 h-6 w-6 shrink-0 text-[var(--color-success)]" />
          <div>
            <h2 className="text-xl font-bold text-foreground">
              Candidate Profile Preview Validated
            </h2>
            <p className="mt-2 text-sm text-[var(--color-text-secondary)]">
              Selected file: <strong className="text-foreground">{form.resumeFileName}</strong>
            </p>
            <div className="mt-4 flex items-start gap-2 rounded-md border border-border bg-background p-3 text-xs text-[var(--color-text-secondary)]">
              <Info className="mt-0.5 h-4 w-4 shrink-0 text-primary" />
              <span>
                <strong>Development Simulation Only:</strong> No candidate
                information or resume file has been uploaded, stored in browser
                storage, or transmitted.
              </span>
            </div>
            <Button
              type="button"
              variant="outline"
              className="mt-6"
              onClick={() => setSubmitted(false)}
            >
              Reset Form
            </Button>
          </div>
        </div>
      </div>
    );
  }

  return (
    <form onSubmit={handleSubmit} noValidate className="space-y-6">
      <div className="grid gap-5 sm:grid-cols-2">
        <div className="space-y-2">
          <Label htmlFor="fullName">
            Full Name <span className="text-[var(--color-error)]">*</span>
          </Label>
          <Input
            id="fullName"
            value={form.fullName}
            onChange={(e) => setForm({ ...form, fullName: e.target.value })}
            aria-invalid={Boolean(errors.fullName)}
          />
          {errors.fullName && (
            <p role="alert" className="text-xs text-[var(--color-error)]">
              {errors.fullName}
            </p>
          )}
        </div>

        <div className="space-y-2">
          <Label htmlFor="candEmail">
            Email Address <span className="text-[var(--color-error)]">*</span>
          </Label>
          <Input
            id="candEmail"
            type="email"
            value={form.email}
            onChange={(e) => setForm({ ...form, email: e.target.value })}
            aria-invalid={Boolean(errors.email)}
          />
          {errors.email && (
            <p role="alert" className="text-xs text-[var(--color-error)]">
              {errors.email}
            </p>
          )}
        </div>

        <div className="space-y-2">
          <Label htmlFor="candPhone">
            Phone Number <span className="text-[var(--color-error)]">*</span>
          </Label>
          <Input
            id="candPhone"
            type="tel"
            value={form.phone}
            onChange={(e) => setForm({ ...form, phone: e.target.value })}
            aria-invalid={Boolean(errors.phone)}
          />
          {errors.phone && (
            <p role="alert" className="text-xs text-[var(--color-error)]">
              {errors.phone}
            </p>
          )}
        </div>

        <div className="space-y-2">
          <Label htmlFor="currentLocation">
            Current Location <span className="text-[var(--color-error)]">*</span>
          </Label>
          <Input
            id="currentLocation"
            value={form.currentLocation}
            onChange={(e) =>
              setForm({ ...form, currentLocation: e.target.value })
            }
            aria-invalid={Boolean(errors.currentLocation)}
            placeholder="e.g. Bengaluru"
          />
          {errors.currentLocation && (
            <p role="alert" className="text-xs text-[var(--color-error)]">
              {errors.currentLocation}
            </p>
          )}
        </div>

        <div className="space-y-2">
          <Label htmlFor="preferredLocation">Preferred Location(s)</Label>
          <Input
            id="preferredLocation"
            value={form.preferredLocation}
            onChange={(e) =>
              setForm({ ...form, preferredLocation: e.target.value })
            }
            placeholder="e.g. Bengaluru, Pune, Hyderabad"
          />
        </div>

        <div className="space-y-2">
          <Label htmlFor="experienceYears">
            Total Experience <span className="text-[var(--color-error)]">*</span>
          </Label>
          <Input
            id="experienceYears"
            value={form.experienceYears}
            onChange={(e) =>
              setForm({ ...form, experienceYears: e.target.value })
            }
            aria-invalid={Boolean(errors.experienceYears)}
            placeholder="e.g. 5 years"
          />
          {errors.experienceYears && (
            <p role="alert" className="text-xs text-[var(--color-error)]">
              {errors.experienceYears}
            </p>
          )}
        </div>

        <div className="space-y-2">
          <Label htmlFor="currentDesignation">Current / Last Designation</Label>
          <Input
            id="currentDesignation"
            value={form.currentDesignation}
            onChange={(e) =>
              setForm({ ...form, currentDesignation: e.target.value })
            }
          />
        </div>

        <div className="space-y-2">
          <Label htmlFor="skills">Core Skills</Label>
          <Input
            id="skills"
            value={form.skills}
            onChange={(e) => setForm({ ...form, skills: e.target.value })}
            placeholder="e.g. Quality Assurance, Six Sigma, Plant Operations"
          />
        </div>
      </div>

      <div className="space-y-2">
        <Label htmlFor="resumeUpload">
          Resume (PDF or DOCX){" "}
          <span className="text-[var(--color-error)]">*</span>
        </Label>
        <Input
          id="resumeUpload"
          type="file"
          accept=".pdf,.docx,application/pdf,application/vnd.openxmlformats-officedocument.wordprocessingml.document"
          onChange={handleFileChange}
          aria-invalid={Boolean(errors.resumeFileName)}
          className="cursor-pointer file:mr-4 file:rounded file:border-0 file:bg-surface-elevated file:px-3 file:py-1 file:text-xs file:font-medium file:text-foreground"
        />
        {errors.resumeFileName && (
          <p role="alert" className="text-xs text-[var(--color-error)]">
            {errors.resumeFileName}
          </p>
        )}
      </div>

      <div className="space-y-2">
        <Label htmlFor="coverNote">Brief Profile Note (Optional)</Label>
        <Textarea
          id="coverNote"
          value={form.coverNote}
          onChange={(e) => setForm({ ...form, coverNote: e.target.value })}
          placeholder="Optional note regarding target roles, notice period, or industry preference."
        />
      </div>

      <div className="space-y-2">
        <label className="flex items-start gap-2.5 text-sm text-[var(--color-text-secondary)]">
          <input
            type="checkbox"
            checked={form.consent}
            onChange={(e) => setForm({ ...form, consent: e.target.checked })}
            className="mt-1 h-4 w-4 rounded border-border accent-[var(--color-accent)]"
          />
          <span>
            I consent to Strategic Locus reviewing my profile for relevant
            recruitment opportunities in accordance with the Candidate Privacy
            Policy. <span className="text-[var(--color-error)]">*</span>
          </span>
        </label>
        {errors.consent && (
          <p role="alert" className="text-xs text-[var(--color-error)]">
            {errors.consent}
          </p>
        )}
      </div>

      <Button type="submit" variant="accent" size="lg">
        Submit Resume (Preview)
      </Button>
    </form>
  );
}
