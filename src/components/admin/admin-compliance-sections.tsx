"use client";

import { useMemo, useRef, useState } from "react";
import {
  AlertTriangle,
  BadgeCheck,
  CheckCircle2,
  ChevronLeft,
  ChevronRight,
  FileText,
  Loader2,
  Plus,
  RefreshCw,
  Save,
  Search,
  Trash2,
  Upload,
  X,
  XCircle,
} from "lucide-react";
import {
  PRODUCT_COMPLIANCE_FIELDS,
  defaultLicence,
} from "@/lib/data/compliance";
import { products } from "@/lib/data/products";
import {
  citiesForState,
  REVIEW_REGIONS,
  REVIEW_STATES,
  regionForState,
  statesForRegion,
  type ReviewRegion,
  type ReviewState,
} from "@/lib/data/regions";
import {
  DEFAULT_REVIEW_LANGUAGE,
  REVIEW_LANGUAGES,
  type ReviewLanguage,
} from "@/lib/data/languages";
import { missingComplianceFields, todayISO } from "@/lib/compliance";
import { formatDateTime } from "@/lib/format";
import { computeReviewStats, REVIEW_STAR_FILTERS } from "@/lib/reviews";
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

const REVIEW_PAGE_SIZE = 6;

type OrderCheckState = {
  status: "loading" | "ok" | "none" | "error";
  message: string;
};

function DistributionBlock({
  title,
  items,
  total,
}: {
  title: string;
  items: { label: string; count: number; note?: string }[];
  total: number;
}) {
  return (
    <div className="rounded-xl border border-line bg-cream/60 p-3">
      <p className="text-[9px] font-bold uppercase tracking-[0.12em] text-muted">{title}</p>
      <ul className="mt-2 grid gap-2">
        {items.length === 0 ? (
          <li className="text-[11px] text-muted">No published reviews yet.</li>
        ) : (
          items.map((item) => {
            const percent = total > 0 ? Math.round((item.count / total) * 100) : 0;
            return (
              <li key={item.label} className="grid gap-1">
                <div className="flex items-center justify-between gap-2 text-[11px]">
                  <span className="min-w-0 truncate font-semibold text-forest">
                    {item.label}
                  </span>
                  <span className="shrink-0 text-muted">
                    {item.count}
                    {item.note ? ` · ${item.note}` : ""}
                  </span>
                </div>
                <span className="h-1.5 overflow-hidden rounded-full bg-sand/50">
                  <span
                    className="block h-full rounded-full bg-champagne"
                    style={{ width: `${Math.max(percent, item.count > 0 ? 4 : 0)}%` }}
                    aria-hidden="true"
                  />
                </span>
              </li>
            );
          })
        )}
      </ul>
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
  const [search, setSearch] = useState("");
  const [productFilter, setProductFilter] = useState("all");
  const [languageFilter, setLanguageFilter] = useState<"all" | ReviewLanguage>("all");
  const [regionFilter, setRegionFilter] = useState<"all" | ReviewRegion>("all");
  const [stateFilter, setStateFilter] = useState("all");
  const [cityFilter, setCityFilter] = useState("all");
  const [ratingFilter, setRatingFilter] = useState<"all" | number>("all");
  const [statusFilter, setStatusFilter] = useState<"all" | CustomerReview["status"]>("all");
  const [page, setPage] = useState(1);
  const [orderChecks, setOrderChecks] = useState<Record<string, OrderCheckState>>({});

  const stats = useMemo(() => {
    const summary = computeReviewStats(value);
    return {
      total: value.length,
      published: summary.total,
      pending: value.filter((review) => review.status === "PENDING").length,
      approved: value.filter((review) => review.status === "APPROVED").length,
      rejected: value.filter((review) => review.status === "REJECTED").length,
      deleted: value.filter((review) => review.status === "DELETED").length,
      average: summary.average,
      fiveStar: summary.distribution[5],
      verified: summary.verifiedCount,
      summary,
    };
  }, [value]);

  const stateOptions = useMemo(() => statesForRegion(regionFilter), [regionFilter]);

  const cityOptions = useMemo(() => {
    const allowedStates = stateFilter !== "all" ? [stateFilter] : statesForRegion(regionFilter);
    const list = new Set<string>();
    for (const state of allowedStates) {
      for (const city of citiesForState(state)) list.add(city);
    }
    for (const review of value) {
      if (!review.customerCity) continue;
      if (stateFilter !== "all" && review.customerState !== stateFilter) continue;
      if (regionFilter !== "all" && regionForState(review.customerState) !== regionFilter) {
        continue;
      }
      list.add(review.customerCity);
    }
    return [...list].sort((a, b) => a.localeCompare(b));
  }, [regionFilter, stateFilter, value]);

  const filtered = useMemo(() => {
    const query = search.trim().toLowerCase();
    return value.filter((review) => {
      if (statusFilter !== "all" && review.status !== statusFilter) return false;
      if (productFilter !== "all" && review.productPurchased !== productFilter) {
        return false;
      }
      if (languageFilter !== "all" && review.language !== languageFilter) {
        return false;
      }
      if (ratingFilter !== "all" && Math.round(review.rating) !== ratingFilter) {
        return false;
      }
      if (regionFilter !== "all" && regionForState(review.customerState) !== regionFilter) {
        return false;
      }
      if (stateFilter !== "all" && review.customerState !== stateFilter) return false;
      if (cityFilter !== "all" && review.customerCity !== cityFilter) return false;
      if (query) {
        const haystack = `${review.customerName} ${review.customerEmail ?? ""} ${
          review.customerCity
        } ${review.customerState} ${review.reviewTitle ?? ""} ${
          review.description
        } ${review.productPurchased} ${review.language}`.toLowerCase();
        if (!haystack.includes(query)) return false;
      }
      return true;
    });
  }, [
    value,
    search,
    productFilter,
    languageFilter,
    ratingFilter,
    statusFilter,
    regionFilter,
    stateFilter,
    cityFilter,
  ]);

  const totalPages = Math.max(1, Math.ceil(filtered.length / REVIEW_PAGE_SIZE));
  const safePage = Math.min(page, totalPages);
  const visible = filtered.slice(
    (safePage - 1) * REVIEW_PAGE_SIZE,
    safePage * REVIEW_PAGE_SIZE,
  );

  const hasFilters =
    Boolean(search.trim()) ||
    productFilter !== "all" ||
    languageFilter !== "all" ||
    regionFilter !== "all" ||
    stateFilter !== "all" ||
    cityFilter !== "all" ||
    ratingFilter !== "all" ||
    statusFilter !== "all";

  function clearFilters() {
    setSearch("");
    setProductFilter("all");
    setLanguageFilter("all");
    setRegionFilter("all");
    setStateFilter("all");
    setCityFilter("all");
    setRatingFilter("all");
    setStatusFilter("all");
    setPage(1);
  }

  const patchReview = (id: string, patch: Partial<CustomerReview>) =>
    onChange(value.map((review) => (review.id === id ? { ...review, ...patch } : review)));

  async function broadcastReviewApproval(review: CustomerReview) {
    if (review.status !== "APPROVED") return;
    try {
      const response = await fetch("/api/notifications/review-approved", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          id: review.id,
          customerName: review.customerName,
          productName: review.productPurchased,
          rating: review.rating,
          reviewExcerpt: review.description,
          isVerifiedPurchase: review.verifiedPurchase,
          createdAt: review.reviewDate,
        }),
      });
      if (!response.ok) {
        console.error("[reviews] Failed to broadcast review approval notification.");
      }
    } catch (error) {
      console.error("[reviews] Error broadcasting review approval notification:", error);
    }
  }

  async function verifyPurchaseFromOrders(review: CustomerReview) {
    const email = (review.customerEmail ?? "").trim();
    const product = review.productPurchased.trim();
    if (!email) {
      setOrderChecks((prev) => ({
        ...prev,
        [review.id]: {
          status: "error",
          message: "Add a customer email before checking order records.",
        },
      }));
      return;
    }
    if (!product) {
      setOrderChecks((prev) => ({
        ...prev,
        [review.id]: {
          status: "error",
          message: "Select a product before checking order records.",
        },
      }));
      return;
    }

    setOrderChecks((prev) => ({
      ...prev,
      [review.id]: { status: "loading", message: "Checking order records..." },
    }));

    try {
      const response = await fetch("/api/admin/reviews/verify-purchase", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ email, productPurchased: product }),
      });
      const result = (await response.json().catch(() => ({}))) as {
        matched?: boolean;
        orderNumber?: string;
        message?: string;
      };
      if (!response.ok) {
        throw new Error(result.message ?? "Unable to check order records.");
      }
      if (result.matched) {
        patchReview(review.id, { verifiedPurchase: true });
        setOrderChecks((prev) => ({
          ...prev,
          [review.id]: {
            status: "ok",
            message: result.orderNumber
              ? `Matched to order ${result.orderNumber}. Save reviews to keep verification.`
              : "Matched to an order record. Save reviews to keep verification.",
          },
        }));
      } else {
        patchReview(review.id, { verifiedPurchase: false });
        setOrderChecks((prev) => ({
          ...prev,
          [review.id]: {
            status: "none",
            message: result.message ?? "No matching order record found.",
          },
        }));
      }
    } catch (error) {
      setOrderChecks((prev) => ({
        ...prev,
        [review.id]: {
          status: "error",
          message: error instanceof Error ? error.message : "Unable to check order records.",
        },
      }));
    }
  }

  const addReview = () => {
    onChange([
      ...value,
      {
        id: makeLocalId("review"),
        customerName: "",
        customerCity: "",
        customerState: "",
        language: DEFAULT_REVIEW_LANGUAGE,
        productPurchased: "",
        description: "",
        rating: 5,
        reviewDate: todayISO(),
        verifiedPurchase: false,
        status: "PENDING",
        reviewTitle: "",
        customerEmail: "",
        productId: null,
        imageUrl: null,
      },
    ]);
    setStatusFilter("all");
    setPage(1);
  };

  const statTiles = [
    { label: "Total", value: String(stats.total), note: "All submissions" },
    { label: "Published", value: String(stats.published), note: "Visible publicly" },
    { label: "Pending", value: String(stats.pending), note: "Awaiting moderation" },
    { label: "Approved", value: String(stats.approved), note: "Moderator approved" },
    { label: "Rejected", value: String(stats.rejected), note: "Not published" },
    { label: "Deleted", value: String(stats.deleted), note: "Soft-deleted, kept for audit" },
    { label: "Average", value: stats.average.toFixed(1), note: "Published reviews" },
    { label: "5-star", value: String(stats.fiveStar), note: "Published 5-star reviews" },
    { label: "Verified", value: String(stats.verified), note: "Matched to order records" },
  ];

  return (
    <div className={cardClass}>
      <div className="flex flex-wrap items-start justify-between gap-3">
        <SectionHeader
          title="Customer Reviews Management"
          description="Reviews submitted through the website appear here as PENDING. Only genuine reviews from real customers with permission should be recorded. Approve only after moderation; verify purchases against actual order records. Supported languages: Tamil, Thanglish, English, Kannada, Malayalam and Telugu."
        />
        <button
          type="button"
          onClick={addReview}
          className="inline-flex shrink-0 items-center gap-1.5 rounded-full border border-line px-3.5 py-2 text-[10px] font-bold uppercase tracking-[0.12em] text-forest transition hover:border-forest/40"
        >
          <Plus className="size-3.5" aria-hidden="true" /> Add review
        </button>
      </div>

      <div className="mt-4 grid gap-2 sm:grid-cols-2 lg:grid-cols-4">
        {statTiles.map((tile) => (
          <div key={tile.label} className="rounded-xl border border-line bg-cream/60 p-3">
            <p className="text-[9px] font-bold uppercase tracking-[0.12em] text-muted">
              {tile.label}
            </p>
            <p className="mt-1 font-display text-xl font-semibold text-forest">
              {tile.value}
            </p>
            <p className="text-[9px] text-muted">{tile.note}</p>
          </div>
        ))}
      </div>

      <div className="mt-3 grid gap-3 lg:grid-cols-3">
        <DistributionBlock
          title="Regional distribution · published"
          total={stats.summary.total}
          items={REVIEW_REGIONS.map((region) => ({
            label: region,
            count: stats.summary.regionCounts[region],
          }))}
        />
        <DistributionBlock
          title="Language distribution · published"
          total={stats.summary.total}
          items={REVIEW_LANGUAGES.map((language) => ({
            label: language,
            count: stats.summary.languageCounts[language] ?? 0,
          }))}
        />
        <DistributionBlock
          title="Product-wise review count · published"
          total={stats.summary.total}
          items={stats.summary.productCounts.map((item) => ({
            label: item.product,
            count: item.count,
            note: `${item.average.toFixed(1)}★`,
          }))}
        />
      </div>

      <div className="mt-4 rounded-xl border border-line bg-cream/60 p-3">
        <div className="grid gap-2 sm:grid-cols-2 lg:grid-cols-4">
          <div className="relative">
            <span className="sr-only">Search customer name, email or city</span>
            <Search
              className="pointer-events-none absolute left-3 top-1/2 size-4 -translate-y-1/2 text-muted"
              aria-hidden="true"
            />
            <input
              type="search"
              value={search}
              onChange={(event) => {
                setSearch(event.target.value);
                setPage(1);
              }}
              placeholder="Search name, email or city"
              className={`${inputClass} pl-9`}
            />
          </div>
          <select
            aria-label="Filter by product"
            value={productFilter}
            onChange={(event) => {
              setProductFilter(event.target.value);
              setPage(1);
            }}
            className={inputClass}
          >
            <option value="all">All products</option>
            {products.map((product) => (
              <option key={product.id} value={product.name}>
                {product.name}
              </option>
            ))}
          </select>
          <select
            aria-label="Filter by language"
            value={languageFilter}
            onChange={(event) => {
              setLanguageFilter(event.target.value as "all" | ReviewLanguage);
              setPage(1);
            }}
            className={inputClass}
          >
            <option value="all">All languages</option>
            {REVIEW_LANGUAGES.map((language) => (
              <option key={language} value={language}>
                {language}
              </option>
            ))}
          </select>
          <select
            aria-label="Filter by region"
            value={regionFilter}
            onChange={(event) => {
              const next = event.target.value as "all" | ReviewRegion;
              setRegionFilter(next);
              if (stateFilter !== "all" && !statesForRegion(next).includes(stateFilter)) {
                setStateFilter("all");
              }
              setCityFilter("all");
              setPage(1);
            }}
            className={inputClass}
          >
            <option value="all">All regions</option>
            {REVIEW_REGIONS.map((region) => (
              <option key={region} value={region}>
                {region}
              </option>
            ))}
          </select>
          <select
            aria-label="Filter by state"
            value={stateFilter}
            onChange={(event) => {
              setStateFilter(event.target.value);
              setCityFilter("all");
              setPage(1);
            }}
            className={inputClass}
          >
            <option value="all">All states</option>
            {stateOptions.map((state) => (
              <option key={state} value={state}>
                {state}
              </option>
            ))}
          </select>
          <select
            aria-label="Filter by city"
            value={cityFilter}
            onChange={(event) => {
              setCityFilter(event.target.value);
              setPage(1);
            }}
            className={inputClass}
          >
            <option value="all">All cities</option>
            {cityOptions.map((city) => (
              <option key={city} value={city}>
                {city}
              </option>
            ))}
          </select>
          <select
            aria-label="Filter by rating"
            value={ratingFilter}
            onChange={(event) => {
              const next = event.target.value;
              setRatingFilter(next === "all" ? "all" : Number(next));
              setPage(1);
            }}
            className={inputClass}
          >
            <option value="all">All ratings</option>
            {REVIEW_STAR_FILTERS.map((star) => (
              <option key={star} value={star}>
                {star} star{star === 1 ? "" : "s"}
              </option>
            ))}
          </select>
          <select
            aria-label="Filter by status"
            value={statusFilter}
            onChange={(event) => {
              setStatusFilter(event.target.value as "all" | CustomerReview["status"]);
              setPage(1);
            }}
            className={inputClass}
          >
            <option value="all">All statuses</option>
            <option value="PENDING">Pending</option>
            <option value="APPROVED">Approved</option>
            <option value="REJECTED">Rejected</option>
            <option value="DELETED">Deleted</option>
          </select>
          <div className="flex items-center">
            {hasFilters ? (
              <button
                type="button"
                onClick={clearFilters}
                className="inline-flex min-h-10 w-full items-center justify-center rounded-xl border border-line bg-white px-3 py-2 text-[10px] font-bold uppercase tracking-[0.12em] text-forest transition hover:border-forest/40"
              >
                Clear filters
              </button>
            ) : null}
          </div>
        </div>
        <p className="mt-2 text-[10px] text-muted">
          {filtered.length} matching review{filtered.length === 1 ? "" : "s"} · page{" "}
          {safePage} of {totalPages}
        </p>
      </div>

      <div className="mt-4 space-y-4">
        {visible.length === 0 ? (
          <p className="rounded-xl border border-dashed border-sand bg-cream p-4 text-[11px] text-muted">
            {value.length === 0
              ? "No customer reviews recorded yet. Genuine reviews submitted through the website will appear here as pending."
              : "No reviews match the current filters."}
          </p>
        ) : null}
        {visible.map((review) => {
          const cityChoices = citiesForState(review.customerState);
          if (review.customerCity && !cityChoices.includes(review.customerCity)) {
            cityChoices.push(review.customerCity);
          }
          const stateChoices = REVIEW_STATES as string[];
          const allStates =
            review.customerState && !stateChoices.includes(review.customerState)
              ? [review.customerState, ...stateChoices]
              : stateChoices;

          return (
            <div key={review.id} className={subCardClass}>
              <div className="mb-3 flex flex-wrap items-center justify-between gap-2">
                <div className="flex flex-wrap items-center gap-2">
                  <StatusBadge status={review.status} />
                  {review.verifiedPurchase ? (
                    <span className="inline-flex rounded-full bg-sage px-2.5 py-0.5 text-[10px] font-bold uppercase tracking-[0.1em] text-forest">
                      Verified
                    </span>
                  ) : null}
                </div>
                <div className="flex flex-wrap items-center gap-3">
                  <button
                    type="button"
                    onClick={() => {
                      patchReview(review.id, { status: "APPROVED", approvedAt: new Date().toISOString() });
                      broadcastReviewApproval({ ...review, status: "APPROVED", approvedAt: new Date().toISOString() });
                    }}
                    className="inline-flex items-center gap-1.5 text-[10px] font-bold uppercase tracking-[0.1em] text-forest transition hover:opacity-70"
                  >
                    <CheckCircle2 className="size-3.5" aria-hidden="true" /> Approve
                  </button>
                  <button
                    type="button"
                    onClick={() => patchReview(review.id, { status: "REJECTED" })}
                    className="inline-flex items-center gap-1.5 text-[10px] font-bold uppercase tracking-[0.1em] text-amber transition hover:opacity-70"
                  >
                    <XCircle className="size-3.5" aria-hidden="true" /> Reject
                  </button>
                  <button
                    type="button"
                    onClick={() => patchReview(review.id, { status: "DELETED" })}
                    className="inline-flex items-center gap-1.5 text-[10px] font-bold uppercase tracking-[0.1em] text-red-700 transition hover:opacity-70"
                  >
                    <Trash2 className="size-3.5" aria-hidden="true" /> Delete
                  </button>
                </div>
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
                <Field label="Customer email (private)">
                  <input
                    type="email"
                    value={review.customerEmail ?? ""}
                    onChange={(event) =>
                      patchReview(review.id, {
                        customerEmail: event.target.value,
                        verifiedPurchase: false,
                      })
                    }
                    placeholder="Never shown publicly"
                    className={inputClass}
                  />
                </Field>
                <Field label="Product purchased">
                  <select
                    value={review.productPurchased}
                    onChange={(event) => {
                      const name = event.target.value;
                      const match = products.find((product) => product.name === name);
                      patchReview(review.id, {
                        productPurchased: name,
                        productId: match?.id ?? null,
                        verifiedPurchase: false,
                      });
                    }}
                    className={inputClass}
                  >
                    <option value="">Select a product</option>
                    {products.map((product) => (
                      <option key={product.id} value={product.name}>
                        {product.name}
                      </option>
                    ))}
                  </select>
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
              </div>

              <div className="mt-3 grid gap-3 sm:grid-cols-2 lg:grid-cols-4">
                <Field label="State">
                  <select
                    value={review.customerState}
                    onChange={(event) =>
                      patchReview(review.id, {
                        customerState: event.target.value as ReviewState | "",
                        customerCity: "",
                      })
                    }
                    className={inputClass}
                  >
                    <option value="">Select state</option>
                    {allStates.map((state) => (
                      <option key={state} value={state}>
                        {state}
                      </option>
                    ))}
                  </select>
                </Field>
                <Field label="City">
                  <select
                    value={review.customerCity}
                    disabled={!review.customerState}
                    onChange={(event) =>
                      patchReview(review.id, { customerCity: event.target.value })
                    }
                    className={inputClass}
                  >
                    <option value="">
                      {review.customerState ? "Select city" : "Select state first"}
                    </option>
                    {cityChoices.map((city) => (
                      <option key={city} value={city}>
                        {city}
                      </option>
                    ))}
                  </select>
                </Field>
                <Field label="Review language">
                  <select
                    value={review.language}
                    onChange={(event) =>
                      patchReview(review.id, {
                        language: event.target.value as ReviewLanguage,
                      })
                    }
                    className={inputClass}
                  >
                    {REVIEW_LANGUAGES.map((language) => (
                      <option key={language} value={language}>
                        {language}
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
                <Field label="Review title">
                  <input
                    type="text"
                    value={review.reviewTitle ?? ""}
                    onChange={(event) =>
                      patchReview(review.id, { reviewTitle: event.target.value })
                    }
                    placeholder="Short summary"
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

              <div className="mt-3 grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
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
                <Field label="Image URL" hint="Only published reviews expose their image.">
                  <input
                    type="text"
                    value={review.imageUrl ?? ""}
                    onChange={(event) =>
                      patchReview(review.id, { imageUrl: event.target.value || null })
                    }
                    placeholder="/api/reviews/image/review-..."
                    className={inputClass}
                  />
                </Field>
                <div className="grid gap-2 self-end pb-1">
                  <div className="flex flex-wrap items-center gap-2">
                    {review.verifiedPurchase ? (
                      <span className="inline-flex items-center gap-1 rounded-full bg-sage px-2.5 py-1 text-[10px] font-bold uppercase tracking-[0.08em] text-forest">
                        <BadgeCheck className="size-3" aria-hidden="true" />
                        Verified purchase
                      </span>
                    ) : (
                      <span className="inline-flex items-center rounded-full border border-line px-2.5 py-1 text-[10px] font-bold uppercase tracking-[0.08em] text-muted">
                        Not verified
                      </span>
                    )}
                    <button
                      type="button"
                      onClick={() => verifyPurchaseFromOrders(review)}
                      disabled={orderChecks[review.id]?.status === "loading"}
                      className="inline-flex min-h-9 items-center gap-1.5 rounded-full border border-line bg-white px-3 py-1.5 text-[10px] font-bold uppercase tracking-[0.08em] text-forest transition hover:border-forest/40 disabled:opacity-60"
                    >
                      {orderChecks[review.id]?.status === "loading" ? (
                        <Loader2 className="size-3 animate-spin" aria-hidden="true" />
                      ) : (
                        <RefreshCw className="size-3" aria-hidden="true" />
                      )}
                      Verify against orders
                    </button>
                  </div>
                  {orderChecks[review.id] ? (
                    <p
                      className={`text-[10px] leading-4 ${
                        orderChecks[review.id].status === "ok"
                          ? "text-forest"
                          : orderChecks[review.id].status === "error"
                            ? "text-red-700"
                            : "text-muted"
                      }`}
                    >
                      {orderChecks[review.id].message}
                    </p>
                  ) : (
                    <p className="text-[10px] leading-4 text-muted">
                      Checks actual order records for this email and product.
                    </p>
                  )}
                </div>
              </div>
            </div>
          );
        })}
      </div>

      {totalPages > 1 ? (
        <div className="mt-4 flex flex-wrap items-center justify-center gap-2">
          <button
            type="button"
            onClick={() => setPage(Math.max(1, safePage - 1))}
            disabled={safePage === 1}
            aria-label="Previous review page"
            className="inline-flex size-9 items-center justify-center rounded-full border border-line bg-white text-forest transition hover:border-forest/40 disabled:opacity-40"
          >
            <ChevronLeft className="size-4" aria-hidden="true" />
          </button>
          <span className="text-[11px] text-muted">
            Page {safePage} of {totalPages}
          </span>
          <button
            type="button"
            onClick={() => setPage(Math.min(totalPages, safePage + 1))}
            disabled={safePage === totalPages}
            aria-label="Next review page"
            className="inline-flex size-9 items-center justify-center rounded-full border border-line bg-white text-forest transition hover:border-forest/40 disabled:opacity-40"
          >
            <ChevronRight className="size-4" aria-hidden="true" />
          </button>
        </div>
      ) : null}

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
