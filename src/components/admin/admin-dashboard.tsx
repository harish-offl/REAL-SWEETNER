"use client";

import Link from "next/link";
import { useEffect, useMemo, useState } from "react";
import {
  AlertTriangle,
  ArrowUpRight,
  BadgeCheck,
  ClipboardList,
  Download,
  Eye,
  EyeOff,
  FileText,
  HelpCircle,
  History,
  LayoutDashboard,
  Lock,
  LogOut,
  MessageSquare,
  Package,
  Settings,
  ShoppingCart,
  Tag,
  Users,
} from "lucide-react";
import { useStore } from "@/components/providers/store";
import {
  AuditLogSection,
  CertificationsSection,
  ClaimsSection,
  FaqsSection,
  LicenceSection,
  ProductComplianceSection,
  ReviewsSection,
  type Feedback,
  type UploadHandler,
  type UploadResult,
} from "@/components/admin/admin-compliance-sections";
import { products } from "@/lib/data/products";
import { coupons } from "@/lib/data/content";
import { formatDate, formatINR } from "@/lib/format";
import { siteConfig } from "@/config/site";
import { getSupabaseBrowser } from "@/lib/supabase-browser";
import type {
  AuditLogEntry,
  Certification,
  ClaimAudit,
  ComplianceData,
  ComplianceSection,
  CustomerReview,
  DemoOrder,
  Faq,
  FssaiLicence,
  NotificationSettings,
  OrderStatus,
  ProductCompliance,
} from "@/lib/types";

const LOW_STOCK = 25;

const statuses: OrderStatus[] = [
  "pending",
  "confirmed",
  "packed",
  "shipped",
  "delivered",
  "cancelled",
];

const tabs = [
  { id: "overview", label: "Overview", icon: LayoutDashboard },
  { id: "orders", label: "Orders", icon: ShoppingCart },
  { id: "products", label: "Products", icon: Package },
  { id: "product-info", label: "Product Information", icon: ClipboardList },
  { id: "customers", label: "Customers", icon: Users },
  { id: "coupons", label: "Coupons", icon: Tag },
  { id: "fssai", label: "FSSAI Licence", icon: FileText },
  { id: "certifications", label: "Certifications", icon: BadgeCheck },
  { id: "reviews", label: "Customer Reviews", icon: MessageSquare },
  { id: "faqs", label: "FAQs", icon: HelpCircle },
  { id: "claims", label: "Claims Review", icon: AlertTriangle },
  { id: "audit", label: "Audit Log", icon: History },
  { id: "settings", label: "Settings", icon: Settings },
] as const;

type TabId = (typeof tabs)[number]["id"];

const TAB_SECTION: Partial<Record<TabId, ComplianceSection>> = {
  "product-info": "products",
  fssai: "licence",
  certifications: "certifications",
  reviews: "reviews",
  faqs: "faqs",
  claims: "claims",
};

type Drafts = {
  licence: FssaiLicence;
  certifications: Certification[];
  reviews: CustomerReview[];
  faqs: Faq[];
  claims: ClaimAudit[];
  products: ProductCompliance[];
  notificationSettings: NotificationSettings;
};

type Phase = "checking" | "login" | "ready" | "unconfigured";

function draftsFromData(data: ComplianceData): Drafts {
  return {
    licence: data.licence,
    certifications: data.certifications,
    reviews: data.reviews,
    faqs: data.faqs,
    claims: data.claims,
    products: data.productCompliance,
    notificationSettings: data.notificationSettings,
  };
}

function downloadOrders(orders: DemoOrder[]) {
  const header = ["Order ID", "Date", "Customer", "Email", "Items", "Total", "Status", "Demo"];
  const rows = orders.map((order) => [
    order.id,
    formatDate(order.createdAt),
    order.customer.name,
    order.customer.email,
    String(order.lines.length),
    String(order.total),
    order.status,
    order.demo ? "yes" : "no",
  ]);
  const csv = [header, ...rows]
    .map((row) => row.map((cell) => `"${String(cell).replace(/"/g, '""')}"`).join(","))
    .join("\n");
  const blob = new Blob([csv], { type: "text/csv;charset=utf-8;" });
  const url = URL.createObjectURL(blob);
  const anchor = document.createElement("a");
  anchor.href = url;
  anchor.download = `real-sweetener-orders-${Date.now()}.csv`;
  anchor.click();
  URL.revokeObjectURL(url);
}

export function AdminDashboard() {
  const { orders, updateOrderStatus, hydrated } = useStore();
  const [phase, setPhase] = useState<Phase>("checking");
  const [username, setUsername] = useState("");
  const [passcode, setPasscode] = useState("");
  const [showPassword, setShowPassword] = useState(false);
  const [authError, setAuthError] = useState("");
  const [authBusy, setAuthBusy] = useState(false);
  const [tab, setTab] = useState<TabId>("overview");

  const [serverData, setServerData] = useState<ComplianceData | null>(null);
  const [drafts, setDrafts] = useState<Drafts | null>(null);
  const [dirty, setDirty] = useState<Set<ComplianceSection>>(new Set());
  const [loadingData, setLoadingData] = useState(false);
  const [saving, setSaving] = useState<ComplianceSection | null>(null);
  const [feedback, setFeedback] = useState<
    ({ section: ComplianceSection } & Exclude<Feedback, null>) | null
  >(null);

  const loadCompliance = async (): Promise<boolean> => {
    setLoadingData(true);
    try {
      const response = await fetch("/api/admin/compliance", { cache: "no-store" });
      const json = (await response.json().catch(() => ({}))) as {
        data?: ComplianceData;
        message?: string;
      };
      if (response.status === 401) {
        setPhase("login");
        setAuthError("Your admin session has expired. Please sign in again.");
        return false;
      }
      if (!response.ok || !json.data) {
        setPhase("login");
        setAuthError(json.message ?? "Unable to load compliance data.");
        return false;
      }
      setServerData(json.data);
      setDrafts(draftsFromData(json.data));
      setDirty(new Set());
      setFeedback(null);
      setPhase("ready");
      return true;
    } catch {
      setAuthError("Unable to reach the server. Please try again.");
      return false;
    } finally {
      setLoadingData(false);
    }
  };

  useEffect(() => {
    let cancelled = false;
    const check = async () => {
      try {
        const response = await fetch("/api/admin/session", { cache: "no-store" });
        const json = (await response.json()) as {
          configured?: boolean;
          authenticated?: boolean;
        };
        if (cancelled) return;
        if (!json.configured) {
          setPhase("unconfigured");
          return;
        }
        if (json.authenticated) {
          await loadCompliance();
        } else {
          setPhase("login");
        }
      } catch {
        if (!cancelled) {
          setPhase("login");
          setAuthError("Unable to reach the server. Please try again.");
        }
      }
    };
    void check();
    return () => {
      cancelled = true;
    };
  }, []);

  useEffect(() => {
    if (dirty.size === 0) return;
    const handler = (event: BeforeUnloadEvent) => {
      event.preventDefault();
    };
    window.addEventListener("beforeunload", handler);
    return () => window.removeEventListener("beforeunload", handler);
  }, [dirty]);

  const customers = useMemo(() => {
    const map = new Map<string, { name: string; email: string; orders: number; total: number }>();
    for (const order of orders) {
      const key = order.customer.email.toLowerCase();
      const existing = map.get(key);
      if (existing) {
        existing.orders += 1;
        existing.total += order.total;
      } else {
        map.set(key, {
          name: order.customer.name,
          email: order.customer.email,
          orders: 1,
          total: order.total,
        });
      }
    }
    return [...map.values()];
  }, [orders]);

  const revenue = orders.reduce((sum, order) => sum + order.total, 0);
  const lowStock = products.filter((product) => product.stock < LOW_STOCK);

  const submitLogin = async (event: React.FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    if (authBusy) return;
    setAuthBusy(true);
    setAuthError("");
    try {
      const response = await fetch("/api/admin/login", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ username: username.trim(), password: passcode }),
      });
      const json = (await response.json().catch(() => ({}))) as {
        message?: string;
        session?: { accessToken: string; refreshToken: string };
      };
      if (!response.ok) {
        setAuthError(json.message ?? "Unable to sign in.");
        return;
      }
      const supabase = getSupabaseBrowser();
      if (!json.session) {
        await fetch("/api/admin/logout", { method: "POST" });
        setAuthError("Unable to start a Supabase browser session.");
        return;
      }
      if (supabase) {
        const { error: sessionError } = await supabase.auth.setSession({
          access_token: json.session.accessToken,
          refresh_token: json.session.refreshToken,
        });
        if (sessionError) {
          await fetch("/api/admin/logout", { method: "POST" });
          setAuthError("Unable to start a Supabase browser session. Please try again.");
          return;
        }
      }
      setUsername("");
      setPasscode("");
      setShowPassword(false);
      await loadCompliance();
    } catch {
      setAuthError("Unable to reach the server. Please try again.");
    } finally {
      setAuthBusy(false);
    }
  };

  const lock = async () => {
    const supabase = getSupabaseBrowser();
    if (supabase) {
      try {
        await supabase.auth.signOut({ scope: "local" });
      } catch {
        // Ignore browser session cleanup failures; local state is cleared below.
      }
    }
    try {
      await fetch("/api/admin/logout", { method: "POST" });
    } catch {
      // Ignore network failures while locking; the client state is cleared below.
    }
    setPhase("login");
    setServerData(null);
    setDrafts(null);
    setDirty(new Set());
    setFeedback(null);
    setUsername("");
    setPasscode("");
    setShowPassword(false);
    setAuthError("");
    setTab("overview");
  };

  const patchDraft = (section: ComplianceSection, value: unknown) => {
    setDrafts((prev) => (prev ? ({ ...prev, [section]: value } as Drafts) : prev));
    setDirty((prev) => {
      const next = new Set(prev);
      next.add(section);
      return next;
    });
    setFeedback(null);
  };

  const saveSection = async (section: ComplianceSection, summary?: string) => {
    if (!drafts) return;
    setSaving(section);
    setFeedback(null);
    try {
      const response = await fetch("/api/admin/compliance", {
        method: "PUT",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ section, value: drafts[section], summary }),
      });
      const json = (await response.json().catch(() => ({}))) as {
        data?: ComplianceData;
        message?: string;
      };
      if (response.status === 401) {
        setPhase("login");
        setAuthError("Your admin session has expired. Please sign in again.");
        return;
      }
      if (!response.ok || !json.data) {
        setFeedback({
          section,
          type: "error",
          message: json.message ?? "Unable to save changes. Please check the entries and try again.",
        });
        return;
      }
      const saved = json.data;
      if (section === "reviews") {
        const previouslyApproved = new Set(
          (serverData?.reviews ?? [])
            .filter((review) => review.status === "APPROVED")
            .map((review) => review.id),
        );
        const newlyApproved = drafts.reviews.filter(
          (review) => review.status === "APPROVED" && !previouslyApproved.has(review.id),
        );
        for (const review of newlyApproved) {
          try {
            const notificationResponse = await fetch("/api/notifications/review-approved", {
              method: "POST",
              headers: { "Content-Type": "application/json" },
              body: JSON.stringify({ id: review.id }),
            });
            if (!notificationResponse.ok) {
              console.error(
                `[admin/reviews] Saved approval for ${review.id}, but its notification was not sent.`,
              );
            }
          } catch (error) {
            console.error(
              `[admin/reviews] Saved approval for ${review.id}, but its notification request failed.`,
              error,
            );
          }
        }
      }
      setServerData(saved);
      const savedValue = draftsFromData(saved)[section];
      setDrafts((prev) =>
        prev ? ({ ...prev, [section]: savedValue } as Drafts) : draftsFromData(saved),
      );
      setDirty((prev) => {
        const next = new Set(prev);
        next.delete(section);
        return next;
      });
      setFeedback({
        section,
        type: "ok",
        message: "Saved. Verified information is now live on the storefront.",
      });
    } catch {
      setFeedback({
        section,
        type: "error",
        message: "Unable to reach the server. Your changes were not saved.",
      });
    } finally {
      setSaving(null);
    }
  };

  const upload: UploadHandler = async (file: File): Promise<UploadResult> => {
    try {
      const form = new FormData();
      form.append("file", file);
      const response = await fetch("/api/admin/uploads", { method: "POST", body: form });
      const json = (await response.json().catch(() => ({}))) as {
        upload?: { filename?: string };
        message?: string;
      };
      if (response.status === 401) {
        setPhase("login");
        setAuthError("Your admin session has expired. Please sign in again.");
        return { ok: false, error: "Session expired. Please sign in again." };
      }
      if (!response.ok || !json.upload?.filename) {
        return { ok: false, error: json.message ?? "Upload failed. Please try again." };
      }
      return { ok: true, filename: json.upload.filename };
    } catch {
      return { ok: false, error: "Unable to reach the server. Upload failed." };
    }
  };

  if (phase === "checking") {
    return (
      <div className="mx-auto w-full max-w-md rounded-[2rem] border border-line bg-white p-7 text-center shadow-card">
        <span className="mx-auto grid size-14 place-items-center rounded-full bg-sage text-forest">
          <Lock className="size-6" aria-hidden="true" />
        </span>
        <p className="mt-4 text-sm text-muted">Checking admin session…</p>
      </div>
    );
  }

  if (phase === "unconfigured") {
    return (
      <div className="mx-auto w-full max-w-lg rounded-[2rem] border border-line bg-white p-7 shadow-card">
        <span className="mx-auto grid size-14 place-items-center rounded-full bg-amber/15 text-amber">
          <AlertTriangle className="size-6" aria-hidden="true" />
        </span>
        <h2 className="mt-4 text-center font-display text-2xl font-semibold text-forest">
          Admin access is not configured
        </h2>
        <p className="mt-2 text-center text-sm leading-6 text-muted">
          For security, the admin dashboard requires server-side credentials. Set the
          following environment variables on the server and restart the app:
        </p>
        <ul className="mt-4 grid gap-2 rounded-xl border border-dashed border-sand bg-cream p-4 text-sm text-ink/80">
          <li>
            <code className="font-semibold text-forest">SUPABASE_URL</code> and{" "}
            <code className="font-semibold text-forest">NEXT_PUBLIC_SUPABASE_ANON_KEY</code> —
            Supabase project credentials for admin sign-in.
          </li>
          <li>
            <code className="font-semibold text-forest">SUPABASE_SERVICE_ROLE_KEY</code> — used
            by the server to verify admin access against <code>admin_users</code>.
          </li>
          <li>
            <code className="font-semibold text-forest">ADMIN_SESSION_SECRET</code> — a random
            string of at least 16 characters used to sign session cookies.
          </li>
        </ul>
        <p className="mt-3 text-center text-[11px] leading-relaxed text-muted">
          Admin sign-in uses Supabase Auth and requires the account to be listed in{" "}
          <code className="text-forest">public.admin_users</code>.
        </p>
        <div className="mt-5 text-center">
          <Link
            href="/"
            className="inline-flex items-center gap-1.5 text-[11px] font-bold uppercase tracking-[0.12em] text-forest underline underline-offset-4"
          >
            Back to store <ArrowUpRight className="size-3.5" aria-hidden="true" />
          </Link>
        </div>
      </div>
    );
  }

  if (phase === "login") {
    return (
      <div className="mx-auto w-full max-w-md rounded-[2rem] border border-line bg-white p-7 shadow-card">
        <span className="mx-auto grid size-14 place-items-center rounded-full bg-forest text-lime">
          <Lock className="size-6" aria-hidden="true" />
        </span>
        <h2 className="mt-4 text-center font-display text-2xl font-semibold text-forest">
          Admin sign in
        </h2>
        <p className="mt-1.5 text-center text-sm text-muted">
          Sign in with your Supabase admin email and password.
        </p>
        <form onSubmit={submitLogin} className="mt-5 grid gap-2.5">
          <label htmlFor="admin-username" className="sr-only">
            Admin email
          </label>
          <input
            id="admin-username"
            type="email"
            autoComplete="username"
            autoCapitalize="none"
            spellCheck={false}
            value={username}
            onChange={(event) => {
              setUsername(event.target.value);
              setAuthError("");
            }}
            placeholder="Admin email"
            className="w-full rounded-xl border border-line bg-cream px-4 py-3 text-sm outline-none focus:border-forest/40"
          />
          <label htmlFor="admin-passcode" className="sr-only">
            Admin password
          </label>
          <div className="relative">
            <input
              id="admin-passcode"
              type={showPassword ? "text" : "password"}
              autoComplete="current-password"
              value={passcode}
              onChange={(event) => {
                setPasscode(event.target.value);
                setAuthError("");
              }}
              placeholder="Admin password"
              className="w-full rounded-xl border border-line bg-cream py-3 pl-4 pr-12 text-sm outline-none focus:border-forest/40"
            />
            <button
              type="button"
              onClick={() => setShowPassword((visible) => !visible)}
              aria-label={showPassword ? "Hide password" : "Show password"}
              aria-pressed={showPassword}
              className="absolute right-2 top-1/2 grid size-9 -translate-y-1/2 place-items-center rounded-lg text-muted transition hover:bg-sage/60 hover:text-forest"
            >
              {showPassword ? (
                <EyeOff className="size-4" aria-hidden="true" />
              ) : (
                <Eye className="size-4" aria-hidden="true" />
              )}
            </button>
          </div>
          <button
            type="submit"
            disabled={authBusy || loadingData || !username.trim() || !passcode}
            className="rounded-full bg-forest px-6 py-3.5 text-[11px] font-bold uppercase tracking-[0.14em] text-white transition hover:bg-forest-dark disabled:opacity-60"
          >
            {authBusy || loadingData ? "Signing in…" : "Sign in"}
          </button>
        </form>
        {authError ? (
          <p role="alert" className="mt-2 text-center text-xs text-red-700">
            {authError}
          </p>
        ) : null}
        <p className="mt-4 rounded-xl border border-dashed border-sand bg-cream px-3 py-2 text-center text-[11px] leading-relaxed text-muted">
          Credentials are verified on the server. No username or password is displayed or
          stored in the browser.
        </p>
      </div>
    );
  }

  const stats = [
    { label: "Demo revenue", value: formatINR(revenue), note: `${orders.length} orders` },
    { label: "Orders", value: String(orders.length), note: "stored in this browser" },
    { label: "Products", value: String(products.length), note: `${lowStock.length} low stock` },
    { label: "Customers", value: String(customers.length), note: "from demo orders" },
  ];

  const licenceStatus = drafts?.licence.status ?? "PENDING";
  const verifiedCerts =
    drafts?.certifications.filter((cert) => cert.status === "VERIFIED").length ?? 0;
  const approvedReviews =
    drafts?.reviews.filter((review) => review.status === "APPROVED").length ?? 0;
  const publishedFaqs =
    drafts?.faqs.filter((faq) => faq.status === "APPROVED" && faq.answer).length ?? 0;
  const openClaims =
    drafts?.claims.filter(
      (claim) => claim.status === "UNVERIFIED" || claim.status === "UNDER_REVIEW",
    ).length ?? 0;
  const pendingProducts =
    drafts?.products.filter((item) => item.verificationStatus !== "VERIFIED").length ?? 0;

  const complianceStats = [
    {
      label: "FSSAI licence",
      value: licenceStatus.replace(/_/g, " "),
      note: licenceStatus === "VERIFIED" ? "Eligible for public display" : "Not shown publicly",
    },
    {
      label: "Verified certifications",
      value: String(verifiedCerts),
      note: `${drafts?.certifications.length ?? 0} total in dashboard`,
    },
    {
      label: "Published reviews",
      value: String(approvedReviews),
      note: `${drafts?.reviews.length ?? 0} total, approved only`,
    },
    {
      label: "Published FAQs",
      value: String(publishedFaqs),
      note: `${drafts?.faqs.length ?? 0} total, approved with answers`,
    },
    {
      label: "Claims needing review",
      value: String(openClaims),
      note: "Unverified or under review",
    },
    {
      label: "Products pending verification",
      value: String(pendingProducts),
      note: `${drafts?.products.length ?? 0} products tracked`,
    },
  ];

  const pendingTasks: { label: string; tabId: TabId }[] = [];
  if (licenceStatus !== "VERIFIED") {
    pendingTasks.push({ label: "FSSAI licence is not yet verified", tabId: "fssai" });
  }
  if (pendingProducts > 0) {
    pendingTasks.push({
      label: `${pendingProducts} product(s) need verified product information`,
      tabId: "product-info",
    });
  }
  if (drafts) {
    const pendingFaqCount = drafts.faqs.filter((faq) => faq.status !== "APPROVED").length;
    if (pendingFaqCount > 0) {
      pendingTasks.push({
        label: `${pendingFaqCount} FAQ(s) pending verification`,
        tabId: "faqs",
      });
    }
    const pendingReviewCount = drafts.reviews.filter((review) => review.status === "PENDING").length;
    if (pendingReviewCount > 0) {
      pendingTasks.push({
        label: `${pendingReviewCount} customer review(s) awaiting moderation`,
        tabId: "reviews",
      });
    }
    const pendingCertCount = drafts.certifications.filter(
      (cert) => cert.status !== "VERIFIED",
    ).length;
    if (pendingCertCount > 0) {
      pendingTasks.push({
        label: `${pendingCertCount} certification(s) not verified`,
        tabId: "certifications",
      });
    }
  }
  if (openClaims > 0) {
    pendingTasks.push({ label: `${openClaims} marketing claim(s) awaiting review`, tabId: "claims" });
  }

  const auditLog: AuditLogEntry[] = serverData?.auditLog ?? [];

  const sectionFeedback = (section: ComplianceSection): Feedback =>
    feedback && feedback.section === section
      ? { type: feedback.type, message: feedback.message }
      : null;

  const commonProps = (section: ComplianceSection) => ({
    onSave: (summary?: string) => {
      void saveSection(section, summary);
    },
    saving: saving === section,
    dirty: dirty.has(section),
    feedback: sectionFeedback(section),
    upload,
  });

  return (
    <div>
      <div className="flex flex-wrap items-center justify-between gap-3 rounded-2xl border border-dashed border-sand bg-cream px-4 py-3">
        <p className="flex items-center gap-2 text-[11px] leading-relaxed text-muted">
          <AlertTriangle className="size-4 shrink-0 text-amber" aria-hidden="true" />
          Internal admin — compliance data is saved server-side. Enter only verified, real
          information. Session expires after 8 hours.
          {dirty.size > 0 ? (
            <span className="font-bold text-amber">· {dirty.size} unsaved section(s)</span>
          ) : null}
        </p>
        <button
          type="button"
          onClick={() => void lock()}
          className="inline-flex items-center gap-1.5 text-[10px] font-bold uppercase tracking-[0.12em] text-forest"
        >
          <LogOut className="size-3.5" aria-hidden="true" /> Sign out
        </button>
      </div>

      {loadingData && !drafts ? (
        <div className="mt-5 rounded-2xl border border-line bg-white p-6 text-sm text-muted">
          Loading compliance data…
        </div>
      ) : null}

      <div className="mt-5 grid gap-6 lg:grid-cols-[220px_1fr]">
        <aside>
          <nav aria-label="Admin sections" className="no-scrollbar flex gap-1 overflow-x-auto lg:grid lg:gap-1">
            {tabs.map(({ id, label, icon: IconCmp }) => {
              const section = TAB_SECTION[id];
              const isDirty = section ? dirty.has(section) : false;
              return (
                <button
                  key={id}
                  type="button"
                  onClick={() => setTab(id)}
                  className={`flex shrink-0 items-center gap-2.5 rounded-xl px-3.5 py-2.5 text-left text-sm font-semibold transition ${
                    tab === id ? "bg-forest text-white" : "text-ink/70 hover:bg-forest/5"
                  }`}
                >
                  <IconCmp
                    className={`size-4 ${tab === id ? "text-lime" : "text-moss"}`}
                    aria-hidden="true"
                  />
                  <span className="flex-1">{label}</span>
                  {isDirty ? (
                    <span
                      aria-label="Unsaved changes"
                      className={`size-1.5 rounded-full ${tab === id ? "bg-lime" : "bg-amber"}`}
                    />
                  ) : null}
                </button>
              );
            })}
          </nav>
        </aside>

        <div className="min-w-0">
          {tab === "overview" ? (
            <div>
              <div className="grid gap-3 sm:grid-cols-2 xl:grid-cols-4">
                {stats.map((stat) => (
                  <div key={stat.label} className="rounded-2xl border border-line bg-white p-4">
                    <p className="text-[10px] font-bold uppercase tracking-[0.14em] text-muted">
                      {stat.label}
                    </p>
                    <p className="mt-1 font-display text-2xl font-semibold text-forest">
                      {stat.value}
                    </p>
                    <p className="text-[10px] text-muted">{stat.note}</p>
                  </div>
                ))}
              </div>

              <h3 className="mt-6 font-display text-lg font-semibold text-forest">
                Compliance overview
              </h3>
              <div className="mt-3 grid gap-3 sm:grid-cols-2 xl:grid-cols-3">
                {complianceStats.map((stat) => (
                  <div key={stat.label} className="rounded-2xl border border-line bg-white p-4">
                    <p className="text-[10px] font-bold uppercase tracking-[0.14em] text-muted">
                      {stat.label}
                    </p>
                    <p className="mt-1 text-sm font-bold text-forest">{stat.value}</p>
                    <p className="text-[10px] text-muted">{stat.note}</p>
                  </div>
                ))}
              </div>

              <div className="mt-5 grid gap-4 lg:grid-cols-2">
                <div className="rounded-2xl border border-line bg-white p-4">
                  <h3 className="font-display text-lg font-semibold text-forest">
                    Pending verification tasks
                  </h3>
                  {pendingTasks.length === 0 ? (
                    <p className="mt-2 text-xs text-muted">
                      No pending compliance tasks in this dashboard.
                    </p>
                  ) : (
                    <ul className="mt-3 grid gap-2">
                      {pendingTasks.map((task) => (
                        <li key={task.label}>
                          <button
                            type="button"
                            onClick={() => setTab(task.tabId)}
                            className="flex w-full items-center justify-between gap-3 rounded-xl bg-cream px-3 py-2.5 text-left text-xs font-semibold text-forest transition hover:bg-sage/60"
                          >
                            {task.label}
                            <ArrowUpRight className="size-3.5 shrink-0" aria-hidden="true" />
                          </button>
                        </li>
                      ))}
                    </ul>
                  )}
                </div>

                <div className="rounded-2xl border border-line bg-white p-4">
                  <h3 className="font-display text-lg font-semibold text-forest">Recent orders</h3>
                  {orders.length === 0 ? (
                    <p className="mt-2 text-xs text-muted">No demo orders yet.</p>
                  ) : (
                    <ul className="mt-3 divide-y divide-line">
                      {orders.slice(0, 5).map((order) => (
                        <li key={order.id} className="flex items-center justify-between py-2.5">
                          <div>
                            <p className="text-xs font-semibold text-forest">{order.id}</p>
                            <p className="text-[10px] text-muted">
                              {order.customer.name} · {formatDate(order.createdAt)}
                            </p>
                          </div>
                          <span className="text-xs font-semibold text-forest">
                            {formatINR(order.total)}
                          </span>
                        </li>
                      ))}
                    </ul>
                  )}
                </div>
              </div>

              <div className="mt-5 rounded-2xl border border-line bg-white p-4">
                <h3 className="font-display text-lg font-semibold text-forest">Low stock</h3>
                {lowStock.length === 0 ? (
                  <p className="mt-2 text-xs text-muted">
                    All products are above the threshold.
                  </p>
                ) : (
                  <ul className="mt-3 grid gap-2 sm:grid-cols-2">
                    {lowStock.map((product) => (
                      <li
                        key={product.id}
                        className="flex items-center justify-between rounded-xl bg-cream px-3 py-2"
                      >
                        <span className="text-xs font-semibold text-forest">
                          {product.shortName}
                        </span>
                        <span className="inline-flex items-center gap-1 rounded-full bg-amber/15 px-2 py-0.5 text-[10px] font-bold text-amber">
                          {product.stock} left
                        </span>
                      </li>
                    ))}
                  </ul>
                )}
              </div>
            </div>
          ) : null}

          {tab === "orders" ? (
            <div className="rounded-2xl border border-line bg-white">
              <div className="flex flex-wrap items-center justify-between gap-2 border-b border-line p-4">
                <h3 className="font-display text-lg font-semibold text-forest">
                  Orders ({orders.length})
                </h3>
                <button
                  type="button"
                  onClick={() => downloadOrders(orders)}
                  disabled={orders.length === 0}
                  className="inline-flex items-center gap-1.5 rounded-full border border-line px-3 py-2 text-[10px] font-bold uppercase tracking-[0.12em] text-forest disabled:opacity-50"
                >
                  <Download className="size-3.5" aria-hidden="true" /> Export CSV
                </button>
              </div>
              {!hydrated ? (
                <div className="h-24 animate-pulse bg-sand/30" />
              ) : orders.length === 0 ? (
                <p className="p-6 text-sm text-muted">
                  No orders yet. Place a demo order from the checkout to see it here.
                </p>
              ) : (
                <div className="overflow-x-auto">
                  <table className="w-full min-w-[720px] text-left text-sm">
                    <thead>
                      <tr className="border-b border-line text-[10px] uppercase tracking-[0.12em] text-muted">
                        <th className="p-3">Order</th>
                        <th className="p-3">Customer</th>
                        <th className="p-3">Total</th>
                        <th className="p-3">Status</th>
                        <th className="p-3">View</th>
                      </tr>
                    </thead>
                    <tbody>
                      {orders.map((order) => (
                        <tr key={order.id} className="border-b border-line/60 last:border-0">
                          <td className="p-3">
                            <p className="font-semibold text-forest">{order.id}</p>
                            <p className="text-[10px] text-muted">
                              {formatDate(order.createdAt)}
                            </p>
                          </td>
                          <td className="p-3">
                            <p className="text-forest">{order.customer.name}</p>
                            <p className="text-[10px] text-muted">{order.customer.email}</p>
                          </td>
                          <td className="p-3 font-semibold text-forest">
                            {formatINR(order.total)}
                          </td>
                          <td className="p-3">
                            <select
                              value={order.status}
                              onChange={(event) =>
                                updateOrderStatus(order.id, event.target.value as OrderStatus)
                              }
                              aria-label={`Status for ${order.id}`}
                              className="rounded-lg border border-line bg-cream px-2 py-1.5 text-xs capitalize outline-none focus:border-forest/40"
                            >
                              {statuses.map((status) => (
                                <option key={status} value={status}>
                                  {status}
                                </option>
                              ))}
                            </select>
                          </td>
                          <td className="p-3">
                            <Link
                              href={`/order/${order.id}`}
                              className="inline-flex items-center gap-1 text-[10px] font-bold uppercase tracking-[0.1em] text-forest"
                            >
                              Open <ArrowUpRight className="size-3" aria-hidden="true" />
                            </Link>
                          </td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              )}
            </div>
          ) : null}

          {tab === "products" ? (
            <div className="rounded-2xl border border-line bg-white">
              <div className="border-b border-line p-4">
                <h3 className="font-display text-lg font-semibold text-forest">
                  Products ({products.length})
                </h3>
                <p className="mt-1 text-[11px] text-muted">
                  Catalogue price and stock snapshot. Catalogue prices and stock live in{" "}
                  <code className="text-forest">src/lib/data/products.ts</code>. Use the Product
                  Information tab to manage verified ingredients, nutrition and manufacturer
                  details.
                </p>
              </div>
              <div className="overflow-x-auto">
                <table className="w-full min-w-[680px] text-left text-sm">
                  <thead>
                    <tr className="border-b border-line text-[10px] uppercase tracking-[0.12em] text-muted">
                      <th className="p-3">Product</th>
                      <th className="p-3">Category</th>
                      <th className="p-3">Price</th>
                      <th className="p-3">Stock</th>
                      <th className="p-3">Status</th>
                      <th className="p-3">Info</th>
                    </tr>
                  </thead>
                  <tbody>
                    {products.map((product) => {
                      const compliance = drafts?.products.find(
                        (item) => item.productId === product.id,
                      );
                      return (
                        <tr key={product.id} className="border-b border-line/60 last:border-0">
                          <td className="p-3 font-semibold text-forest">{product.shortName}</td>
                          <td className="p-3 text-muted">{product.category}</td>
                          <td className="p-3 text-forest">{formatINR(product.price)}</td>
                          <td className="p-3">
                            <span
                              className={`inline-flex rounded-full px-2 py-0.5 text-[10px] font-bold ${
                                product.stock < LOW_STOCK
                                  ? "bg-amber/15 text-amber"
                                  : "bg-sage text-forest"
                              }`}
                            >
                              {product.stock}
                            </span>
                          </td>
                          <td className="p-3">
                            {product.inStock ? (
                              <span className="text-[10px] font-bold uppercase tracking-[0.1em] text-moss">
                                Active
                              </span>
                            ) : (
                              <span className="text-[10px] font-bold uppercase tracking-[0.1em] text-red-600">
                                Out of stock
                              </span>
                            )}
                          </td>
                          <td className="p-3">
                            <span
                              className={`inline-flex rounded-full px-2 py-0.5 text-[10px] font-bold uppercase tracking-[0.08em] ${
                                compliance?.verificationStatus === "VERIFIED"
                                  ? "bg-sage text-forest"
                                  : "bg-amber/15 text-amber"
                              }`}
                            >
                              {(compliance?.verificationStatus ?? "PENDING").replace("_", " ")}
                            </span>
                          </td>
                        </tr>
                      );
                    })}
                  </tbody>
                </table>
              </div>
            </div>
          ) : null}

          {tab === "customers" ? (
            <div className="rounded-2xl border border-line bg-white">
              <div className="border-b border-line p-4">
                <h3 className="font-display text-lg font-semibold text-forest">
                  Customers ({customers.length})
                </h3>
                <p className="mt-1 text-[11px] text-muted">
                  Derived from demo orders stored in this browser.
                </p>
              </div>
              {customers.length === 0 ? (
                <p className="p-6 text-sm text-muted">No customers yet.</p>
              ) : (
                <ul className="divide-y divide-line">
                  {customers.map((customer) => (
                    <li
                      key={customer.email}
                      className="flex flex-wrap items-center justify-between gap-2 p-4"
                    >
                      <div>
                        <p className="text-sm font-semibold text-forest">{customer.name}</p>
                        <p className="text-[11px] text-muted">{customer.email}</p>
                      </div>
                      <div className="text-right">
                        <p className="text-sm font-semibold text-forest">
                          {formatINR(customer.total)}
                        </p>
                        <p className="text-[10px] text-muted">{customer.orders} order(s)</p>
                      </div>
                    </li>
                  ))}
                </ul>
              )}
            </div>
          ) : null}

          {tab === "coupons" ? (
            <div className="rounded-2xl border border-line bg-white p-4">
              <h3 className="font-display text-lg font-semibold text-forest">
                Coupons ({coupons.length})
              </h3>
              <p className="mt-1 text-[11px] text-muted">
                These coupons are live in the demo store. Edit them in{" "}
                <code className="text-forest">src/lib/data/content.ts</code>.
              </p>
              <ul className="mt-3 grid gap-2">
                {coupons.map((coupon) => (
                  <li
                    key={coupon.code}
                    className="flex flex-wrap items-center justify-between gap-2 rounded-xl bg-cream px-4 py-3"
                  >
                    <div>
                      <p className="text-sm font-bold tracking-wide text-forest">
                        {coupon.code}
                      </p>
                      <p className="text-[11px] text-muted">{coupon.description}</p>
                    </div>
                    <span className="rounded-full bg-sage px-2.5 py-1 text-[9px] font-bold uppercase tracking-[0.12em] text-forest">
                      {coupon.active ? "Active" : "Inactive"}
                    </span>
                  </li>
                ))}
              </ul>
            </div>
          ) : null}

          {tab === "product-info" && drafts ? (
            <ProductComplianceSection
              value={drafts.products}
              onChange={(next) => patchDraft("products", next)}
              {...commonProps("products")}
            />
          ) : null}

          {tab === "fssai" && drafts ? (
            <LicenceSection
              value={drafts.licence}
              onChange={(next) => patchDraft("licence", next)}
              {...commonProps("licence")}
            />
          ) : null}

          {tab === "certifications" && drafts ? (
            <CertificationsSection
              value={drafts.certifications}
              onChange={(next) => patchDraft("certifications", next)}
              {...commonProps("certifications")}
            />
          ) : null}

          {tab === "reviews" && drafts ? (
            <ReviewsSection
              value={drafts.reviews}
              onChange={(next) => patchDraft("reviews", next)}
              {...commonProps("reviews")}
            />
          ) : null}

          {tab === "faqs" && drafts ? (
            <FaqsSection
              value={drafts.faqs}
              onChange={(next) => patchDraft("faqs", next)}
              {...commonProps("faqs")}
            />
          ) : null}

          {tab === "claims" && drafts ? (
            <ClaimsSection
              value={drafts.claims}
              onChange={(next) => patchDraft("claims", next)}
              {...commonProps("claims")}
            />
          ) : null}

          {tab === "audit" ? <AuditLogSection entries={auditLog} /> : null}

          {tab === "settings" ? (
            <div className="rounded-2xl border border-line bg-white p-4">
              <h3 className="font-display text-lg font-semibold text-forest">Store settings</h3>
              <dl className="mt-3 grid gap-2 text-sm">
                {[
                  ["Brand", siteConfig.name],
                  ["Support email", siteConfig.supportEmail],
                  ["Phone", siteConfig.phone],
                  ["Website", siteConfig.url],
                  ["Free shipping threshold", formatINR(siteConfig.shipping.freeThreshold)],
                  ["Flat shipping rate", formatINR(siteConfig.shipping.flatRate)],
                  ["Currency", "INR"],
                  ["Compliance data storage", "Server-side JSON store + private uploads"],
                  ["Admin authentication", "Server-verified password + signed httpOnly cookie"],
                ].map(([label, value]) => (
                  <div
                    key={label}
                    className="flex flex-wrap items-center justify-between gap-2 border-b border-line pb-2"
                  >
                    <dt className="text-muted">{label}</dt>
                    <dd className="font-semibold text-forest">{value}</dd>
                  </div>
                ))}
              </dl>
              <p className="mt-3 text-[11px] leading-relaxed text-muted">
                Edit brand, contact and shipping values in{" "}
                <code className="text-forest">src/lib/site.ts</code>. Admin credentials are
                configured only through server environment variables (
                <code className="text-forest">SUPABASE_URL</code>,{" "}
                <code className="text-forest">SUPABASE_SERVICE_ROLE_KEY</code> and{" "}
                <code className="text-forest">ADMIN_SESSION_SECRET</code>), with admin access
                determined by <code className="text-forest">public.admin_users</code>, and are
                never shown here. Compliance data is stored at{" "}
                <code className="text-forest">data/compliance.json</code> (or{" "}
                <code className="text-forest">COMPLIANCE_DATA_DIR</code> when set).
              </p>
            </div>
          ) : null}

          {!drafts && tab !== "overview" && tab !== "orders" && tab !== "products" && tab !== "customers" && tab !== "coupons" && tab !== "audit" && tab !== "settings" ? (
            <div className="rounded-2xl border border-line bg-white p-6 text-sm text-muted">
              {loadingData ? "Loading compliance data…" : "Compliance data is not available."}
            </div>
          ) : null}
        </div>
      </div>
    </div>
  );
}
