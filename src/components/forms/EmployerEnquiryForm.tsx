"use client";

import { useState } from "react";
import { useSearchParams } from "next/navigation";
import { CheckCircle2, Info } from "lucide-react";
import { SERVICES_DATA } from "@/data/services";
import { INDUSTRIES_DATA } from "@/data/industries";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";

interface EmployerFormState {
  companyName: string;
  contactPerson: string;
  designation: string;
  businessEmail: string;
  phone: string;
  industry: string;
  serviceRequired: string;
  jobTitle: string;
  vacancies: string;
  locations: string;
  timeline: string;
  description: string;
  consent: boolean;
}

interface EmployerEnquiryFormProps {
  defaultService?: string;
  defaultIndustry?: string;
}

export function EmployerEnquiryForm({
  defaultService = "",
  defaultIndustry = "",
}: EmployerEnquiryFormProps) {
  const searchParams = useSearchParams();
  const [form, setForm] = useState<EmployerFormState>(() => ({
    companyName: "",
    contactPerson: "",
    designation: "",
    businessEmail: "",
    phone: "",
    industry: searchParams.get("industry") ?? defaultIndustry,
    serviceRequired: searchParams.get("service") ?? defaultService,
    jobTitle: "",
    vacancies: "",
    locations: "",
    timeline: "",
    description: "",
    consent: false,
  }));

  const [errors, setErrors] = useState<Partial<Record<keyof EmployerFormState, string>>>({});
  const [submittedRef, setSubmittedRef] = useState<string | null>(null);

  const isBulkOrContract =
    form.serviceRequired === "bulk-hiring" ||
    form.serviceRequired === "contract-manpower";

  function validate(): boolean {
    const nextErrors: Partial<Record<keyof EmployerFormState, string>> = {};

    if (!form.companyName.trim()) {
      nextErrors.companyName = "Company name is required.";
    }
    if (!form.contactPerson.trim()) {
      nextErrors.contactPerson = "Contact person name is required.";
    }
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(form.businessEmail.trim())) {
      nextErrors.businessEmail = "Please enter a valid business email address.";
    }
    if (!/^[0-9+\-\s()]{8,18}$/.test(form.phone.trim())) {
      nextErrors.phone = "Please enter a valid contact phone number.";
    }
    if (!form.industry) {
      nextErrors.industry = "Please select an industry.";
    }
    if (!form.serviceRequired) {
      nextErrors.serviceRequired = "Please select a recruitment service.";
    }
    if (isBulkOrContract && !form.vacancies.trim()) {
      nextErrors.vacancies =
        "Please specify approximate number of vacancies for volume/contract hiring.";
    }
    if (!form.description.trim() || form.description.trim().length < 20) {
      nextErrors.description =
        "Please describe your hiring requirement (at least 20 characters).";
    }
    if (!form.consent) {
      nextErrors.consent =
        "Please confirm consent so Strategic Locus can review your enquiry.";
    }

    setErrors(nextErrors);
    return Object.keys(nextErrors).length === 0;
  }

  function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    if (!validate()) return;

    // Frontend-only simulation (Phase 1). No backend API or storage is called.
    const simulatedId = `SL-SIM-${Math.floor(100000 + Math.random() * 900000)}`;
    setSubmittedRef(simulatedId);
  }

  if (submittedRef) {
    return (
      <div
        role="status"
        className="rounded-lg border border-border bg-surface p-6 sm:p-8"
      >
        <div className="flex items-start gap-3">
          <CheckCircle2 className="mt-0.5 h-6 w-6 shrink-0 text-[var(--color-success)]" />
          <div>
            <h2 className="text-xl font-bold text-foreground">
              Enquiry Preview Validated
            </h2>
            <p className="mt-2 text-sm leading-relaxed text-[var(--color-text-secondary)]">
              Reference Preview: <strong className="text-foreground">{submittedRef}</strong>
            </p>
            <div className="mt-4 flex items-start gap-2 rounded-md border border-border bg-background p-3 text-xs text-[var(--color-text-secondary)]">
              <Info className="mt-0.5 h-4 w-4 shrink-0 text-primary" />
              <span>
                <strong>Development Simulation Only:</strong> This Phase 1
                static frontend validates the form experience locally. No data
                has been saved, stored, or emailed.
              </span>
            </div>
            <Button
              type="button"
              variant="outline"
              className="mt-6"
              onClick={() => setSubmittedRef(null)}
            >
              Submit Another Preview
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
          <Label htmlFor="companyName">
            Company Name <span className="text-[var(--color-error)]">*</span>
          </Label>
          <Input
            id="companyName"
            value={form.companyName}
            onChange={(e) => setForm({ ...form, companyName: e.target.value })}
            aria-invalid={Boolean(errors.companyName)}
            aria-describedby={errors.companyName ? "companyName-error" : undefined}
            placeholder="e.g. Acme Manufacturing Pvt. Ltd."
          />
          {errors.companyName && (
            <p id="companyName-error" role="alert" className="text-xs text-[var(--color-error)]">
              {errors.companyName}
            </p>
          )}
        </div>

        <div className="space-y-2">
          <Label htmlFor="contactPerson">
            Contact Person <span className="text-[var(--color-error)]">*</span>
          </Label>
          <Input
            id="contactPerson"
            value={form.contactPerson}
            onChange={(e) => setForm({ ...form, contactPerson: e.target.value })}
            aria-invalid={Boolean(errors.contactPerson)}
            aria-describedby={errors.contactPerson ? "contactPerson-error" : undefined}
            placeholder="Your full name"
          />
          {errors.contactPerson && (
            <p id="contactPerson-error" role="alert" className="text-xs text-[var(--color-error)]">
              {errors.contactPerson}
            </p>
          )}
        </div>

        <div className="space-y-2">
          <Label htmlFor="designation">Designation</Label>
          <Input
            id="designation"
            value={form.designation}
            onChange={(e) => setForm({ ...form, designation: e.target.value })}
            placeholder="e.g. HR Manager / Plant Head"
          />
        </div>

        <div className="space-y-2">
          <Label htmlFor="businessEmail">
            Business Email <span className="text-[var(--color-error)]">*</span>
          </Label>
          <Input
            id="businessEmail"
            type="email"
            value={form.businessEmail}
            onChange={(e) => setForm({ ...form, businessEmail: e.target.value })}
            aria-invalid={Boolean(errors.businessEmail)}
            aria-describedby={errors.businessEmail ? "businessEmail-error" : undefined}
            placeholder="name@company.com"
          />
          {errors.businessEmail && (
            <p id="businessEmail-error" role="alert" className="text-xs text-[var(--color-error)]">
              {errors.businessEmail}
            </p>
          )}
        </div>

        <div className="space-y-2">
          <Label htmlFor="phone">
            Phone Number <span className="text-[var(--color-error)]">*</span>
          </Label>
          <Input
            id="phone"
            type="tel"
            value={form.phone}
            onChange={(e) => setForm({ ...form, phone: e.target.value })}
            aria-invalid={Boolean(errors.phone)}
            aria-describedby={errors.phone ? "phone-error" : undefined}
            placeholder="+91 98XXXXXXXX"
          />
          {errors.phone && (
            <p id="phone-error" role="alert" className="text-xs text-[var(--color-error)]">
              {errors.phone}
            </p>
          )}
        </div>

        <div className="space-y-2">
          <Label htmlFor="industry">
            Industry <span className="text-[var(--color-error)]">*</span>
          </Label>
          <select
            id="industry"
            value={form.industry}
            onChange={(e) => setForm({ ...form, industry: e.target.value })}
            aria-invalid={Boolean(errors.industry)}
            aria-describedby={errors.industry ? "industry-error" : undefined}
            className="flex h-10 w-full rounded-md border border-border bg-background px-3 py-2 text-sm text-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent"
          >
            <option value="">Select industry</option>
            {INDUSTRIES_DATA.map((ind) => (
              <option key={ind.slug} value={ind.slug}>
                {ind.name}
              </option>
            ))}
          </select>
          {errors.industry && (
            <p id="industry-error" role="alert" className="text-xs text-[var(--color-error)]">
              {errors.industry}
            </p>
          )}
        </div>

        <div className="space-y-2">
          <Label htmlFor="serviceRequired">
            Service Required <span className="text-[var(--color-error)]">*</span>
          </Label>
          <select
            id="serviceRequired"
            value={form.serviceRequired}
            onChange={(e) =>
              setForm({ ...form, serviceRequired: e.target.value })
            }
            aria-invalid={Boolean(errors.serviceRequired)}
            aria-describedby={
              errors.serviceRequired ? "serviceRequired-error" : undefined
            }
            className="flex h-10 w-full rounded-md border border-border bg-background px-3 py-2 text-sm text-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent"
          >
            <option value="">Select service</option>
            {SERVICES_DATA.map((srv) => (
              <option key={srv.slug} value={srv.slug}>
                {srv.name}
              </option>
            ))}
          </select>
          {errors.serviceRequired && (
            <p
              id="serviceRequired-error"
              role="alert"
              className="text-xs text-[var(--color-error)]"
            >
              {errors.serviceRequired}
            </p>
          )}
        </div>

        <div className="space-y-2">
          <Label htmlFor="jobTitle">Role / Job Title(s)</Label>
          <Input
            id="jobTitle"
            value={form.jobTitle}
            onChange={(e) => setForm({ ...form, jobTitle: e.target.value })}
            placeholder="e.g. Plant Maintenance Engineer"
          />
        </div>

        <div className="space-y-2">
          <Label htmlFor="vacancies">
            Number of Vacancies{" "}
            {isBulkOrContract && (
              <span className="text-[var(--color-error)]">*</span>
            )}
          </Label>
          <Input
            id="vacancies"
            value={form.vacancies}
            onChange={(e) => setForm({ ...form, vacancies: e.target.value })}
            aria-invalid={Boolean(errors.vacancies)}
            placeholder="e.g. 5"
          />
          {errors.vacancies && (
            <p role="alert" className="text-xs text-[var(--color-error)]">
              {errors.vacancies}
            </p>
          )}
        </div>

        <div className="space-y-2">
          <Label htmlFor="locations">Hiring Location(s)</Label>
          <Input
            id="locations"
            value={form.locations}
            onChange={(e) => setForm({ ...form, locations: e.target.value })}
            placeholder="e.g. Pune, Chennai, Gurugram"
          />
        </div>
      </div>

      <div className="space-y-2">
        <Label htmlFor="description">
          Hiring Requirement Description{" "}
          <span className="text-[var(--color-error)]">*</span>
        </Label>
        <Textarea
          id="description"
          value={form.description}
          onChange={(e) => setForm({ ...form, description: e.target.value })}
          aria-invalid={Boolean(errors.description)}
          aria-describedby={errors.description ? "description-error" : undefined}
          placeholder="Share key skills, experience range, target joining timeline, and any specific requirements."
        />
        {errors.description && (
          <p id="description-error" role="alert" className="text-xs text-[var(--color-error)]">
            {errors.description}
          </p>
        )}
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
            I confirm that the above business enquiry details are accurate and
            consent to Strategic Locus reviewing this request.{" "}
            <span className="text-[var(--color-error)]">*</span>
          </span>
        </label>
        {errors.consent && (
          <p role="alert" className="text-xs text-[var(--color-error)]">
            {errors.consent}
          </p>
        )}
      </div>

      <Button type="submit" variant="accent" size="lg">
        Submit Hiring Enquiry (Preview)
      </Button>
    </form>
  );
}
