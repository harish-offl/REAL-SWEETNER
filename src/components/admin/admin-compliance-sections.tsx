"use client";

import { useRef, useState } from "react";
import {
  AlertTriangle,
  BadgeCheck,
  CheckCircle2,
  FileText,
  Plus,
  Save,
  Trash2,
  Upload,
  X,
} from "lucide-react";
import {
  PRODUCT_COMPLIANCE_FIELDS,
  defaultLicence,
} from "@/lib/data/compliance";
import { products } from "@/lib/data/products";
import { missingComplianceFields, todayISO } from "@/lib/compliance";
import { formatDateTime } from "@/lib/format";
import type {
  AuditLogEntry,
  Certification,
  ClaimAudit,
  CustomerReview,
  Faq,
  FaqCategory,
  FssaiLicence,
  LicenceStatus,
  ProductCompliance,
} from "@/lib/types";

export type Feedback = { type: "ok" | "error"; message: string } | null;
export type UploadResult =
  | { ok: true; filename: string }
  | { ok: false; error: string };
export type UploadHandler = (file: File) => Promise<UploadResult>;

type SectionProps<T> = {
  value: T;
  onChange: (next: T) => void;
  onSave: (summary?: string) => void;
  saving: boolean;
  dirty: boolean;
  feedback: Feedback;
  upload: UploadHandler;
};

const inputClass =
  "w-full rounded-xl border border-line bg-cream px-3 py-2 text-sm text-ink outline-none transition placeholder:text-muted/60 focus:border-forest/40";
const labelClass =
  "mb-1 block text-[10px] font-bold uppercase tracking-[0.12em] text-muted";
const cardClass = "rounded-2xl border border-line bg-white p-4 sm:p-6";
const subCardClass = "rounded-xl border border-line bg-cream/60 p-4";

const STATUS_TONE: Record<string, string> = {
  PENDING: "bg-amber/15 text-amber",
  UNDER_REVIEW: "bg-sage text-forest",
  VERIFIED: "bg-forest/10 text-forest",
  APPROVED: "bg-forest/10 text-forest",
  REJECTED: "bg-red-100 text-red-700",
  UNVERIFIED: "bg-amber/15 text-amber",
  APPROVED_FOR_PUBLICATION: "bg-forest/10 text-forest",
};

function StatusBadge({ status }: { status: string }) {
  return (
    <span
      className={`inline-flex rounded-full px-2.5 py-0.5 text-[10px] font-bold uppercase tracking-[0.1em] ${
        STATUS_TONE[status] ?? "bg-sage text-forest"
      }`}
    >
      {status.replace(/_/g, " ")}
    </span>
  );
}

function makeLocalId(prefix: string): string {
  if (typeof crypto !== "undefined" && typeof crypto.randomUUID === "function") {
    return `${prefix}-${crypto.randomUUID()}`;
  }
  return `${prefix}-${Date.now()}-${Math.random().toString(16).slice(2)}`;
}

function Field({
  label,
  hint,
  children,
}: {
  label: string;
  hint?: string;
  children: React.ReactNode;
}) {
  return (
    <div>
      <span className={labelClass}>{label}</span>
      {children}
      {hint ? <p className="mt-1 text-[10px] leading-relaxed text-muted">{hint}</p> : null}
    </div>
  );
}

function SaveBar({
  onSave,
  saving,
  dirty,
  feedback,
  label = "Save changes",
}: {
  onSave: (summary?: string) => void;
  saving: boolean;
  dirty: boolean;
  feedback: Feedback;
  label?: string;
}) {
  return (
    <div className="mt-5 flex flex-wrap items-center gap-3 border-t border-line pt-4">
      <button
        type="button"
        onClick={() => onSave()}
        disabled={saving}
        className="inline-flex items-center gap-1.5 rounded-full bg-forest px-4 py-2.5 text-[10px] font-bold uppercase tracking-[0.12em] text-white transition hover:bg-forest-light disabled:opacity-60"
      >
        <Save className="size-3.5" aria-hidden="true" />
        {saving ? "Saving…" : label}
      </button>
      {dirty && !saving ? (
        <span className="text-[11px] font-semibold text-amber">Unsaved changes</span>
      ) : null}
      {feedback ? (
        <p
          role="status"
          className={`text-[11px] font-semibold ${
            feedback.type === "ok" ? "text-forest" : "text-red-700"
          }`}
        >
          {feedback.message}
        </p>
      ) : null}
    </div>
  );
}

function DocumentUpload({
  value,
  onChange,
  upload,
}: {
  value: string | null;
  onChange: (filename: string | null) => void;
  upload: UploadHandler;
}) {
  const inputRef = useRef<HTMLInputElement>(null);
  const [busy, setBusy] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const handleFile = async (file: File | undefined) => {
    if (!file) return;
    setBusy(true);
    setError(null);
    const result = await upload(file);
    setBusy(false);
    if (result.ok) onChange(result.filename);
    else setError(result.error);
  };

  return (
    <div>
      <input
        ref={inputRef}
        type="file"
        accept=".pdf,.png,.jpg,.jpeg,.webp,application/pdf,image/png,image/jpeg,image/webp"
        className="hidden"
        onChange={(event) => {
          const file = event.target.files?.[0];
          event.target.value = "";
          void handleFile(file);
        }}
      />
      {value ? (
        <div className="flex flex-wrap items-center gap-2 rounded-xl border border-line bg-cream px-3 py-2">
          <FileText className="size-4 shrink-0 text-moss" aria-hidden="true" />
          <span className="min-w-0 flex-1 truncate text-xs font-semibold text-forest" title={value}>
            {value}
          </span>
          <a
            href={`/api/admin/uploads/${encodeURIComponent(value)}`}
            target="_blank"
            rel="noreferrer"
            className="text-[10px] font-bold uppercase tracking-[0.1em] text-forest underline underline-offset-4"
          >
            View
          </a>
          <button
            type="button"
            onClick={() => inputRef.current?.click()}
            disabled={busy}
            className="text-[10px] font-bold uppercase tracking-[0.1em] text-forest underline underline-offset-4 disabled:opacity-50"
          >
            {busy ? "Uploading…" : "Replace"}
          </button>
          <button
            type="button"
            onClick={() => {
              onChange(null);
              setError(null);
            }}
            aria-label="Remove document"
            className="grid size-6 place-items-center rounded-full text-muted transition hover:bg-white hover:text-red-700"
          >
            <X className="size-3.5" aria-hidden="true" />
          </button>
        </div>
      ) : (
        <button
          type="button"
          onClick={() => inputRef.current?.click()}
          disabled={busy}
          className="inline-flex items-center gap-2 rounded-xl border border-dashed border-sand bg-cream px-3 py-2.5 text-[11px] font-bold uppercase tracking-[0.1em] text-forest transition hover:border-forest/40 disabled:opacity-60"
        >
          <Upload className="size-3.5" aria-hidden="true" />
          {busy ? "Uploading…" : "Upload document"}
        </button>
      )}
      <p className="mt-1.5 text-[10px] text-muted">
        PDF, PNG, JPG or WebP · maximum 5 MB. Uploads are stored privately on the server.
      </p>
      {error ? <p className="mt-1.5 text-[11px] font-semibold text-red-700">{error}</p> : null}
    </div>
  );
}

function SectionHeader({
  title,
  description,
}: {
  title: string;
  description: string;
}) {
  return (
    <div>
      <h3 className="font-display text-lg font-semibold text-forest">{title}</h3>
      <p className="mt-1 max-w-3xl text-[11px] leading-relaxed text-muted">{description}</p>
    </div>
  );
}

export function LicenceSection({
  value,
  onChange,
  onSave,
  saving,
  dirty,
  feedback,
  upload,
}: SectionProps<FssaiLicence>) {
  const patch = (next: Partial<FssaiLicence>) => onChange({ ...value, ...next });
  const verified = value.status === "VERIFIED";

  return (
    <div className={cardClass}>
      <SectionHeader
        title="FSSAI Licence Management"
        description="Enter the actual FSSAI licence details from the issued certificate. Only a VERIFIED, unexpired licence with an uploaded document is displayed publicly. Never invent or guess a licence number."
      />
      <div className="mt-4 rounded-xl border border-dashed border-sand bg-cream p-3 text-[11px] leading-relaxed text-muted">
        To mark the licence <strong className="text-forest">VERIFIED</strong> you need: the 14-digit
        FSSAI licence number, licence holder, licence category, validity end date that has not
        passed, and the uploaded licence document.
      </div>
      <div className="mt-4 grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
        <Field label="Licence number">
          <input
            type="text"
            inputMode="numeric"
            value={value.licenceNumber ?? ""}
            onChange={(event) => patch({ licenceNumber: event.target.value || null })}
            placeholder="14-digit FSSAI licence number"
            className={inputClass}
          />
        </Field>
        <Field label="Licence holder">
          <input
            type="text"
            value={value.licenceHolder ?? ""}
            onChange={(event) => patch({ licenceHolder: event.target.value || null })}
            placeholder="Name as printed on the licence"
            className={inputClass}
          />
        </Field>
        <Field label="Licence category">
          <input
            type="text"
            value={value.licenceCategory ?? ""}
            onChange={(event) => patch({ licenceCategory: event.target.value || null })}
            placeholder="As printed on the licence"
            className={inputClass}
          />
        </Field>
        <Field label="Validity from">
          <input
            type="date"
            value={value.validityFrom ?? ""}
            onChange={(event) => patch({ validityFrom: event.target.value || null })}
            className={inputClass}
          />
        </Field>
        <Field label="Validity to">
          <input
            type="date"
            value={value.validityTo ?? ""}
            onChange={(event) => patch({ validityTo: event.target.value || null })}
            className={inputClass}
          />
        </Field>
        <Field label="Verification status">
          <select
            value={value.status}
            onChange={(event) => patch({ status: event.target.value as LicenceStatus })}
            className={inputClass}
          >
            <option value="PENDING">Pending</option>
            <option value="UNDER_REVIEW">Under Review</option>
            <option value="VERIFIED">Verified</option>
          </select>
        </Field>
      </div>
      <div className="mt-4 grid gap-3 sm:grid-cols-[1fr_auto] sm:items-end">
        <Field label="Licence document">
          <DocumentUpload
            value={value.documentUrl}
            onChange={(filename) =>
              patch({
                documentUrl: filename,
                uploadedAt: filename ? new Date().toISOString() : null,
              })
            }
            upload={upload}
          />
        </Field>
        <div className="pb-6">
          <StatusBadge status={value.status} />
        </div>
      </div>
      {verified ? (
        <p className="mt-3 flex items-start gap-2 rounded-xl bg-sage/60 px-3 py-2 text-[11px] leading-relaxed text-forest">
          <CheckCircle2 className="mt-0.5 size-4 shrink-0" aria-hidden="true" />
          Verified — this licence will display publicly only while it remains unexpired.
        </p>
      ) : (
        <p className="mt-3 flex items-start gap-2 rounded-xl border border-dashed border-sand px-3 py-2 text-[11px] leading-relaxed text-muted">
          <AlertTriangle className="mt-0.5 size-4 shrink-0 text-amber" aria-hidden="true" />
          Pending / under review — not shown publicly. The storefront says no licence is published
          until verification is complete.
        </p>
      )}
      {value.updatedAt ? (
        <p className="mt-2 text-[10px] text-muted">Last saved: {formatDateTime(value.updatedAt)}</p>
      ) : null}
      <SaveBar
        onSave={onSave}
        saving={saving}
        dirty={dirty}
        feedback={feedback}
        label="Save licence"
      />
    </div>
  );
}

export function CertificationsSection({
  value,
  onChange,
  onSave,
  saving,
  dirty,
  feedback,
  upload,
}: SectionProps<Certification[]>) {
  const patchCert = (id: string, patch: Partial<Certification>) =>
    onChange(value.map((cert) => (cert.id === id ? { ...cert, ...patch } : cert)));
  const addCert = () =>
    onChange([
      ...value,
      {
        id: makeLocalId("cert"),
        title: "",
        authority: null,
        product: null,
        issueDate: null,
        expiryDate: null,
        status: "PENDING",
        documentUrl: null,
        uploadedAt: null,
      },
    ]);

  return (
    <div className={cardClass}>
      <div className="flex flex-wrap items-start justify-between gap-3">
        <SectionHeader
          title="Certification Management"
          description="Add certification or licence documents from issuing authorities. Only VERIFIED certifications with an authority, an unexpired expiry date and an uploaded document are displayed publicly. Expired or unverified documents are hidden."
        />
        <button
          type="button"
          onClick={addCert}
          className="inline-flex shrink-0 items-center gap-1.5 rounded-full border border-line px-3.5 py-2 text-[10px] font-bold uppercase tracking-[0.12em] text-forest transition hover:border-forest/40"
        >
          <Plus className="size-3.5" aria-hidden="true" /> Add certification
        </button>
      </div>

      <div className="mt-4 space-y-4">
        {value.length === 0 ? (
          <p className="rounded-xl border border-dashed border-sand bg-cream p-4 text-[11px] text-muted">
            No certifications added yet. Only add certifications the brand actually holds.
          </p>
        ) : null}
        {value.map((cert) => (
          <div key={cert.id} className={subCardClass}>
            <div className="mb-3 flex flex-wrap items-center justify-between gap-2">
              <StatusBadge status={cert.status} />
              <button
                type="button"
                onClick={() => onChange(value.filter((item) => item.id !== cert.id))}
                className="inline-flex items-center gap-1.5 text-[10px] font-bold uppercase tracking-[0.1em] text-red-700 transition hover:opacity-70"
              >
                <Trash2 className="size-3.5" aria-hidden="true" /> Remove
              </button>
            </div>
            <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
              <Field label="Certification title">
                <input
                  type="text"
                  value={cert.title}
                  onChange={(event) => patchCert(cert.id, { title: event.target.value })}
                  placeholder="As printed on the certificate"
                  className={inputClass}
                />
              </Field>
              <Field label="Issuing authority">
                <input
                  type="text"
                  value={cert.authority ?? ""}
                  onChange={(event) =>
                    patchCert(cert.id, { authority: event.target.value || null })
                  }
                  placeholder="Issued by"
                  className={inputClass}
                />
              </Field>
              <Field label="Product / scope">
                <input
                  type="text"
                  value={cert.product ?? ""}
                  onChange={(event) =>
                    patchCert(cert.id, { product: event.target.value || null })
                  }
                  placeholder="Product or all products"
                  className={inputClass}
                />
              </Field>
              <Field label="Issue date">
                <input
                  type="date"
                  value={cert.issueDate ?? ""}
                  onChange={(event) =>
                    patchCert(cert.id, { issueDate: event.target.value || null })
                  }
                  className={inputClass}
                />
              </Field>
              <Field label="Expiry date">
                <input
                  type="date"
                  value={cert.expiryDate ?? ""}
                  onChange={(event) =>
                    patchCert(cert.id, { expiryDate: event.target.value || null })
                  }
                  className={inputClass}
                />
              </Field>
              <Field label="Verification status">
                <select
                  value={cert.status}
                  onChange={(event) =>
                    patchCert(cert.id, { status: event.target.value as LicenceStatus })
                  }
                  className={inputClass}
                >
                  <option value="PENDING">Pending</option>
                  <option value="UNDER_REVIEW">Under Review</option>
                  <option value="VERIFIED">Verified</option>
                </select>
              </Field>
            </div>
            <div className="mt-3">
              <Field label="Certificate document">
                <DocumentUpload
                  value={cert.documentUrl}
                  onChange={(filename) =>
                    patchCert(cert.id, {
                      documentUrl: filename,
                      uploadedAt: filename ? new Date().toISOString() : null,
                    })
                  }
                  upload={upload}
                />
              </Field>
            </div>
          </div>
        ))}
      </div>
      <SaveBar
        onSave={onSave}
        saving={saving}
        dirty={dirty}
        feedback={feedback}
        label="Save certifications"
      />
    </div>
  );
}

export function ReviewsSection({
  value,
  onChange,
  onSave,
  saving,
  dirty,
  feedback,
}: SectionProps<CustomerReview[]>) {
  const patchReview = (id: string, patch: Partial<CustomerReview>) =>
    onChange(value.map((review) => (review.id === id ? { ...review, ...patch } : review)));
  const addReview = () =>
    onChange([
      ...value,
      {
        id: makeLocalId("review"),
        customerName: "",
        productPurchased: "",
        description: "",
        rating: 5,
        reviewDate: todayISO(),
        verifiedPurchase: false,
        status: "PENDING",
      },
    ]);

  return (
    <div className={cardClass}>
      <div className="flex flex-wrap items-start justify-between gap-3">
        <SectionHeader
          title="Customer Reviews Management"
          description="Reviews submitted through the website appear here as PENDING. Record only genuine reviews submitted by real customers, with their permission. Nothing is auto-published: only APPROVED reviews appear publicly. Never create, rewrite or invent reviews."
        />
        <button
          type="button"
          onClick={addReview}
          className="inline-flex shrink-0 items-center gap-1.5 rounded-full border border-line px-3.5 py-2 text-[10px] font-bold uppercase tracking-[0.12em] text-forest transition hover:border-forest/40"
        >
          <Plus className="size-3.5" aria-hidden="true" /> Add review
        </button>
      </div>

      <div className="mt-4 space-y-4">
        {value.length === 0 ? (
          <p className="rounded-xl border border-dashed border-sand bg-cream p-4 text-[11px] text-muted">
            No customer reviews recorded yet. The storefront shows an honest brand-information
            section until genuine reviews are approved.
          </p>
        ) : null}
        {value.map((review) => (
          <div key={review.id} className={subCardClass}>
            <div className="mb-3 flex flex-wrap items-center justify-between gap-2">
              <StatusBadge status={review.status} />
              <button
                type="button"
                onClick={() => onChange(value.filter((item) => item.id !== review.id))}
                className="inline-flex items-center gap-1.5 text-[10px] font-bold uppercase tracking-[0.1em] text-red-700 transition hover:opacity-70"
              >
                <Trash2 className="size-3.5" aria-hidden="true" /> Remove
              </button>
            </div>
            <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-4">
              <Field label="Customer display name">
                <input
                  type="text"
                  value={review.customerName}
                  onChange={(event) =>
                    patchReview(review.id, { customerName: event.target.value })
                  }
                  placeholder="Name as permitted by customer"
                  className={inputClass}
                />
              </Field>
              <Field label="Product purchased">
                <input
                  type="text"
                  list="admin-review-products"
                  value={review.productPurchased}
                  onChange={(event) =>
                    patchReview(review.id, { productPurchased: event.target.value })
                  }
                  placeholder="e.g. Real Sweetener Drops"
                  className={inputClass}
                />
              </Field>
              <Field label="Rating (1–5)">
                <select
                  value={review.rating}
                  onChange={(event) =>
                    patchReview(review.id, { rating: Number(event.target.value) })
                  }
                  className={inputClass}
                >
                  {[5, 4, 3, 2, 1].map((rating) => (
                    <option key={rating} value={rating}>
                      {rating} star{rating === 1 ? "" : "s"}
                    </option>
                  ))}
                </select>
              </Field>
              <Field label="Review date">
                <input
                  type="date"
                  value={review.reviewDate}
                  onChange={(event) =>
                    patchReview(review.id, { reviewDate: event.target.value })
                  }
                  className={inputClass}
                />
              </Field>
            </div>
            <div className="mt-3">
              <Field label="Review text">
                <textarea
                  rows={3}
                  value={review.description}
                  onChange={(event) =>
                    patchReview(review.id, { description: event.target.value })
                  }
                  placeholder="The customer's own review text..."
                  className={inputClass}
                />
              </Field>
            </div>
            <div className="mt-3 grid gap-3 sm:grid-cols-2">
              <Field label="Review status">
                <select
                  value={review.status}
                  onChange={(event) =>
                    patchReview(review.id, {
                      status: event.target.value as CustomerReview["status"],
                    })
                  }
                  className={inputClass}
                >
                  <option value="PENDING">Pending</option>
                  <option value="APPROVED">Approved</option>
                  <option value="REJECTED">Rejected</option>
                </select>
              </Field>
              <label className="flex items-center gap-2.5 self-end pb-2 text-sm text-ink/80">
                <input
                  type="checkbox"
                  checked={review.verifiedPurchase}
                  onChange={(event) =>
                    patchReview(review.id, { verifiedPurchase: event.target.checked })
                  }
                  className="size-4 accent-forest"
                />
                Verified purchase (only tick if confirmed)
              </label>
            </div>
          </div>
        ))}
      </div>
      <datalist id="admin-review-products">
        {products.map((product) => (
          <option key={product.id} value={product.name} />
        ))}
      </datalist>
      <SaveBar
        onSave={onSave}
        saving={saving}
        dirty={dirty}
        feedback={feedback}
        label="Save reviews"
      />
    </div>
  );
}

const FAQ_CATEGORIES: FaqCategory[] = ["Products", "Usage", "Orders", "Shipping", "Support"];

export function FaqsSection({
  value,
  onChange,
  onSave,
  saving,
  dirty,
  feedback,
}: SectionProps<Faq[]>) {
  const patchFaq = (id: string, patch: Partial<Faq>) =>
    onChange(value.map((faq) => (faq.id === id ? { ...faq, ...patch } : faq)));
  const addFaq = () =>
    onChange([
      ...value,
      {
        id: makeLocalId("faq"),
        question: "",
        answer: null,
        category: "Products",
        status: "PENDING",
      },
    ]);

  return (
    <div className={cardClass}>
      <div className="flex flex-wrap items-start justify-between gap-3">
        <SectionHeader
          title="FAQ Management"
          description="Only APPROVED FAQs with a verified answer are displayed publicly and included in FAQ structured data. Leave answers blank and pending until the information has been verified — do not invent answers."
        />
        <button
          type="button"
          onClick={addFaq}
          className="inline-flex shrink-0 items-center gap-1.5 rounded-full border border-line px-3.5 py-2 text-[10px] font-bold uppercase tracking-[0.12em] text-forest transition hover:border-forest/40"
        >
          <Plus className="size-3.5" aria-hidden="true" /> Add FAQ
        </button>
      </div>

      <div className="mt-4 space-y-4">
        {value.map((faq) => (
          <div key={faq.id} className={subCardClass}>
            <div className="mb-3 flex flex-wrap items-center justify-between gap-2">
              <StatusBadge status={faq.status} />
              <button
                type="button"
                onClick={() => onChange(value.filter((item) => item.id !== faq.id))}
                className="inline-flex items-center gap-1.5 text-[10px] font-bold uppercase tracking-[0.1em] text-red-700 transition hover:opacity-70"
              >
                <Trash2 className="size-3.5" aria-hidden="true" /> Remove
              </button>
            </div>
            <div className="grid gap-3 sm:grid-cols-[1.4fr_0.6fr_0.6fr]">
              <Field label="Question">
                <input
                  type="text"
                  value={faq.question}
                  onChange={(event) => patchFaq(faq.id, { question: event.target.value })}
                  className={inputClass}
                />
              </Field>
              <Field label="Category">
                <select
                  value={faq.category}
                  onChange={(event) =>
                    patchFaq(faq.id, { category: event.target.value as FaqCategory })
                  }
                  className={inputClass}
                >
                  {FAQ_CATEGORIES.map((category) => (
                    <option key={category} value={category}>
                      {category}
                    </option>
                  ))}
                </select>
              </Field>
              <Field label="Status">
                <select
                  value={faq.status}
                  onChange={(event) =>
                    patchFaq(faq.id, { status: event.target.value as Faq["status"] })
                  }
                  className={inputClass}
                >
                  <option value="PENDING">Pending</option>
                  <option value="APPROVED">Approved</option>
                  <option value="REJECTED">Rejected</option>
                </select>
              </Field>
            </div>
            <div className="mt-3">
              <Field
                label="Published answer"
                hint="Required before an FAQ can be set to Approved. Enter only verified information."
              >
                <textarea
                  rows={2}
                  value={faq.answer ?? ""}
                  onChange={(event) =>
                    patchFaq(faq.id, { answer: event.target.value || null })
                  }
                  placeholder="Enter the verified answer..."
                  className={inputClass}
                />
              </Field>
            </div>
          </div>
        ))}
      </div>
      <SaveBar
        onSave={onSave}
        saving={saving}
        dirty={dirty}
        feedback={feedback}
        label="Save FAQs"
      />
    </div>
  );
}

export function ClaimsSection({
  value,
  onChange,
  onSave,
  saving,
  dirty,
  feedback,
}: SectionProps<ClaimAudit[]>) {
  const patchClaim = (id: string, patch: Partial<ClaimAudit>) =>
    onChange(value.map((claim) => (claim.id === id ? { ...claim, ...patch } : claim)));
  const addClaim = () =>
    onChange([
      ...value,
      {
        id: makeLocalId("claim"),
        claim: "",
        location: "",
        supportingDocument: null,
        status: "UNVERIFIED",
        responsibleReviewer: null,
        approvalDate: null,
      },
    ]);

  return (
    <div className={cardClass}>
      <div className="flex flex-wrap items-start justify-between gap-3">
        <SectionHeader
          title="Marketing Claims Review"
          description="Register and review every marketing, health or nutrition claim. Nothing unverified should appear on the storefront. Approval requires a supporting document, a responsible reviewer and an approval date. This register does not automatically edit storefront copy."
        />
        <button
          type="button"
          onClick={addClaim}
          className="inline-flex shrink-0 items-center gap-1.5 rounded-full border border-line px-3.5 py-2 text-[10px] font-bold uppercase tracking-[0.12em] text-forest transition hover:border-forest/40"
        >
          <Plus className="size-3.5" aria-hidden="true" /> Add claim
        </button>
      </div>

      <div className="mt-4 space-y-4">
        {value.map((claim) => (
          <div key={claim.id} className={subCardClass}>
            <div className="mb-3 flex flex-wrap items-center justify-between gap-2">
              <StatusBadge status={claim.status} />
              <button
                type="button"
                onClick={() => onChange(value.filter((item) => item.id !== claim.id))}
                className="inline-flex items-center gap-1.5 text-[10px] font-bold uppercase tracking-[0.1em] text-red-700 transition hover:opacity-70"
              >
                <Trash2 className="size-3.5" aria-hidden="true" /> Remove
              </button>
            </div>
            <div className="grid gap-3 lg:grid-cols-2">
              <Field label="Claim">
                <input
                  type="text"
                  value={claim.claim}
                  onChange={(event) => patchClaim(claim.id, { claim: event.target.value })}
                  className={inputClass}
                />
              </Field>
              <Field label="Where it appears / appeared">
                <input
                  type="text"
                  value={claim.location}
                  onChange={(event) => patchClaim(claim.id, { location: event.target.value })}
                  className={inputClass}
                />
              </Field>
              <Field label="Supporting document reference">
                <input
                  type="text"
                  value={claim.supportingDocument ?? ""}
                  onChange={(event) =>
                    patchClaim(claim.id, { supportingDocument: event.target.value || null })
                  }
                  placeholder="e.g. FSSAI order reference, lab report number, uploaded filename"
                  className={inputClass}
                />
              </Field>
              <div className="grid gap-3 sm:grid-cols-3">
                <Field label="Status">
                  <select
                    value={claim.status}
                    onChange={(event) =>
                      patchClaim(claim.id, { status: event.target.value as ClaimAudit["status"] })
                    }
                    className={inputClass}
                  >
                    <option value="UNVERIFIED">Unverified</option>
                    <option value="UNDER_REVIEW">Under Review</option>
                    <option value="APPROVED_FOR_PUBLICATION">Approved for Publication</option>
                    <option value="REJECTED">Rejected</option>
                  </select>
                </Field>
                <Field label="Responsible reviewer">
                  <input
                    type="text"
                    value={claim.responsibleReviewer ?? ""}
                    onChange={(event) =>
                      patchClaim(claim.id, { responsibleReviewer: event.target.value || null })
                    }
                    className={inputClass}
                  />
                </Field>
                <Field label="Approval date">
                  <input
                    type="date"
                    value={claim.approvalDate ?? ""}
                    onChange={(event) =>
                      patchClaim(claim.id, { approvalDate: event.target.value || null })
                    }
                    className={inputClass}
                  />
                </Field>
              </div>
            </div>
          </div>
        ))}
      </div>
      <SaveBar
        onSave={onSave}
        saving={saving}
        dirty={dirty}
        feedback={feedback}
        label="Save claims"
      />
    </div>
  );
}

export function ProductComplianceSection({
  value,
  onChange,
  onSave,
  saving,
  dirty,
  feedback,
}: SectionProps<ProductCompliance[]>) {
  const [selectedId, setSelectedId] = useState(products[0]?.id ?? "");
  const selectedProduct = products.find((product) => product.id === selectedId) ?? products[0];
  const record =
    value.find((item) => item.productId === selectedProduct?.id) ??
    ({
      productId: selectedProduct?.id ?? "",
      ingredientStatement: null,
      ingredientQuantities: null,
      ingredientFunction: null,
      allergenInfo: null,
      additivesPreservatives: null,
      servingSize: null,
      storageInstructions: null,
      manufacturerDetails: null,
      nutritionalInfo: null,
      verificationStatus: "PENDING",
      updatedAt: null,
    } satisfies ProductCompliance);

  const missing = missingComplianceFields(record);

  const patchRecord = (patch: Partial<ProductCompliance>) => {
    const exists = value.some((item) => item.productId === record.productId);
    const next = exists
      ? value.map((item) =>
          item.productId === record.productId ? { ...item, ...patch } : item,
        )
      : [...value, { ...record, ...patch }];
    onChange(next);
  };

  return (
    <div className={cardClass}>
      <SectionHeader
        title="Product Information, Ingredients & Nutrition"
        description="Maintain the verified ingredient statement, composition, allergens, additives, serving size, storage, manufacturer details and nutritional information for each product. Enter details exactly as they appear on the approved product label — never guess or invent values."
      />

      <div className="no-scrollbar mt-4 flex gap-2 overflow-x-auto pb-1">
        {products.map((product) => {
          const status =
            value.find((item) => item.productId === product.id)?.verificationStatus ?? "PENDING";
          return (
            <button
              key={product.id}
              type="button"
              onClick={() => setSelectedId(product.id)}
              className={`flex shrink-0 items-center gap-2 rounded-full border px-3.5 py-2 text-[11px] font-semibold transition ${
                selectedProduct?.id === product.id
                  ? "border-forest bg-forest text-white"
                  : "border-line bg-white text-forest hover:border-forest/30"
              }`}
            >
              {product.shortName}
              <span
                className={`rounded-full px-1.5 py-0.5 text-[8px] font-bold uppercase tracking-[0.08em] ${
                  status === "VERIFIED"
                    ? "bg-sage text-forest"
                    : "bg-amber/15 text-amber"
                }`}
              >
                {status.replace("_", " ")}
              </span>
            </button>
          );
        })}
      </div>

      {selectedProduct ? (
        <div className="mt-4">
          <div className="flex flex-wrap items-center justify-between gap-2">
            <div>
              <p className="text-sm font-semibold text-forest">{selectedProduct.name}</p>
              <p className="text-[10px] text-muted">
                {selectedProduct.category} · {selectedProduct.weight} · {selectedProduct.id}
              </p>
            </div>
            <StatusBadge status={record.verificationStatus} />
          </div>

          {missing.length > 0 || record.verificationStatus !== "VERIFIED" ? (
            <div className="mt-3 rounded-xl border border-dashed border-amber bg-amber/10 p-3">
              <p className="text-[11px] font-bold uppercase tracking-[0.12em] text-amber">
                Complete verified ingredient information required.
              </p>
              {missing.length > 0 ? (
                <p className="mt-1 text-[11px] leading-relaxed text-muted">
                  Missing required fields: {missing.join(", ")}. This product&apos;s information is
                  not published publicly until every required field is complete and the status is
                  set to VERIFIED.
                </p>
              ) : (
                <p className="mt-1 text-[11px] leading-relaxed text-muted">
                  All required fields are complete. Set the verification status to VERIFIED only
                  after checking every value against the approved pack label.
                </p>
              )}
            </div>
          ) : (
            <p className="mt-3 flex items-start gap-2 rounded-xl bg-sage/60 px-3 py-2 text-[11px] leading-relaxed text-forest">
              <CheckCircle2 className="mt-0.5 size-4 shrink-0" aria-hidden="true" />
              Verified — complete product information is displayed publicly on the product page
              and Quality &amp; Transparency page.
            </p>
          )}

          <div className="mt-4 grid gap-3 sm:grid-cols-2">
            {PRODUCT_COMPLIANCE_FIELDS.map((field) => (
              <div
                key={field.key}
                className={field.multiline ? "sm:col-span-2" : undefined}
              >
                <Field
                  label={field.label}
                  hint={
                    field.requiredForVerification
                      ? "Required for verification — copy exactly from the approved pack label."
                      : "Optional — include when printed on the pack label."
                  }
                >
                  {field.multiline ? (
                    <textarea
                      rows={field.key === "nutritionalInfo" ? 4 : 2}
                      value={record[field.key] ?? ""}
                      onChange={(event) =>
                        patchRecord({ [field.key]: event.target.value || null })
                      }
                      placeholder="Pending verification"
                      className={inputClass}
                    />
                  ) : (
                    <input
                      type="text"
                      value={record[field.key] ?? ""}
                      onChange={(event) =>
                        patchRecord({ [field.key]: event.target.value || null })
                      }
                      placeholder="Pending verification"
                      className={inputClass}
                    />
                  )}
                </Field>
              </div>
            ))}
            <Field label="Verification status">
              <select
                value={record.verificationStatus}
                onChange={(event) =>
                  patchRecord({
                    verificationStatus: event.target.value as ProductCompliance["verificationStatus"],
                  })
                }
                className={inputClass}
              >
                <option value="PENDING">Pending</option>
                <option value="UNDER_REVIEW">Under Review</option>
                <option value="VERIFIED">Verified</option>
              </select>
            </Field>
          </div>
          {record.updatedAt ? (
            <p className="mt-2 text-[10px] text-muted">
              Last saved: {formatDateTime(record.updatedAt)}
            </p>
          ) : null}
        </div>
      ) : null}

      <SaveBar
        onSave={onSave}
        saving={saving}
        dirty={dirty}
        feedback={feedback}
        label="Save product information"
      />
    </div>
  );
}

export function AuditLogSection({ entries }: { entries: AuditLogEntry[] }) {
  const ordered = [...entries].reverse();
  return (
    <div className={cardClass}>
      <SectionHeader
        title="Compliance Audit Log"
        description="A record of compliance changes saved through the admin dashboard. Entries are stored server-side alongside the compliance data."
      />
      {ordered.length === 0 ? (
        <p className="mt-4 rounded-xl border border-dashed border-sand bg-cream p-4 text-[11px] text-muted">
          No changes recorded yet.
        </p>
      ) : (
        <div className="mt-4 overflow-x-auto">
          <table className="w-full min-w-[620px] text-left text-sm">
            <thead>
              <tr className="border-b border-line text-[10px] uppercase tracking-[0.12em] text-muted">
                <th className="p-3">When</th>
                <th className="p-3">Section</th>
                <th className="p-3">Summary</th>
                <th className="p-3">Actor</th>
              </tr>
            </thead>
            <tbody>
              {ordered.slice(0, 100).map((entry) => (
                <tr key={entry.id} className="border-b border-line/60 last:border-0">
                  <td className="whitespace-nowrap p-3 text-[11px] text-muted">
                    {formatDateTime(entry.timestamp)}
                  </td>
                  <td className="p-3">
                    <span className="rounded-full bg-sage px-2.5 py-0.5 text-[10px] font-bold uppercase tracking-[0.08em] text-forest">
                      {entry.section}
                    </span>
                  </td>
                  <td className="p-3 text-xs text-ink/80">{entry.summary}</td>
                  <td className="p-3 text-[11px] text-muted">{entry.actor}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}
    </div>
  );
}

export const EMPTY_LICENCE: FssaiLicence = { ...defaultLicence };

export const complianceIcons = { BadgeCheck, FileText };
