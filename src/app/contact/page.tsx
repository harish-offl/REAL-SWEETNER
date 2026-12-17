import type { Metadata } from "next";
import { Clock, Mail, MapPin, MessageCircle, Phone } from "lucide-react";
import { PageHero } from "@/components/layout/page-hero";
import { ContactForm } from "@/components/contact/contact-form";
import { Reveal } from "@/components/reveal";
import { Container } from "@/components/ui/ui";
import { siteConfig } from "@/lib/site";

export const metadata: Metadata = {
  title: "Contact Us",
  description:
    "Get in touch with Real Sweetener for product questions, order support, wholesale enquiries and more.",
  alternates: { canonical: "/contact" },
};

const channels = [
  {
    icon: Mail,
    label: "Email us",
    value: siteConfig.email,
    href: `mailto:${siteConfig.email}`,
    note: "We reply within one working day.",
  },
  {
    icon: Phone,
    label: "Call us",
    value: siteConfig.phone,
    href: `tel:${siteConfig.phone.replace(/\s/g, "")}`,
    note: "Mon–Sat, 10:00–18:00 IST.",
  },
  {
    icon: MessageCircle,
    label: "WhatsApp",
    value: "Chat with our team",
    href: `https://wa.me/${siteConfig.whatsapp}`,
    note: "Quick questions and order updates.",
  },
  {
    icon: MapPin,
    label: "Our office",
    value: `${siteConfig.address.line2}, ${siteConfig.address.country}`,
    href: undefined,
    note: siteConfig.address.line1,
  },
];

export default function ContactPage() {
  return (
    <>
      <PageHero
        eyebrow="We're here to help"
        title="Contact Real Sweetener"
        description="Questions about a product, an order or a partnership? Send us a note and the right person will get back to you."
        breadcrumbs={[{ label: "Contact" }]}
      />

      <section className="section-space-sm">
        <Container className="grid gap-8 lg:grid-cols-[0.85fr_1.15fr] lg:gap-12">
          <Reveal className="space-y-3">
            {channels.map((channel) => {
              const IconCmp = channel.icon;
              const content = (
                <div className="flex items-start gap-3 rounded-2xl border border-line bg-white p-4 transition hover:border-forest/20 sm:gap-3.5">
                  <span className="grid size-11 shrink-0 place-items-center rounded-xl bg-sage text-forest">
                    <IconCmp className="size-5" strokeWidth={1.7} aria-hidden="true" />
                  </span>
                  <div className="min-w-0">
                    <p className="text-xs font-bold uppercase tracking-[0.08em] text-muted">
                      {channel.label}
                    </p>
                    <p className="mt-0.5 break-words text-sm font-semibold text-forest">
                      {channel.value}
                    </p>
                    <p className="mt-1 text-xs leading-5 text-muted">{channel.note}</p>
                  </div>
                </div>
              );
              return channel.href ? (
                <a key={channel.label} href={channel.href} className="block">
                  {content}
                </a>
              ) : (
                <div key={channel.label}>{content}</div>
              );
            })}

            <div className="rounded-2xl bg-sage/60 p-4 sm:p-5">
              <p className="flex items-center gap-2 text-xs font-bold uppercase tracking-[0.08em] text-forest">
                <Clock className="size-4 shrink-0" aria-hidden="true" /> Support hours
              </p>
              <p className="mt-2 text-sm leading-6 text-ink/75">
                Monday to Saturday, 10:00–18:00 IST. Messages sent outside these hours
                are answered the next working day.
              </p>
            </div>

            <div className="rounded-2xl border border-dashed border-sand p-4 sm:p-5">
              <p className="text-xs font-bold uppercase tracking-[0.08em] text-muted">
                Wholesale &amp; partnerships
              </p>
              <p className="mt-2 text-sm leading-6 text-muted">
                Interested in stocking Real Sweetener or collaborating? Choose “Wholesale
                enquiry” in the form and share a few details about your business.
              </p>
            </div>
          </Reveal>

          <Reveal delay={0.1} className="rounded-2xl border border-line bg-cream p-5 sm:rounded-[2rem] sm:p-8">
            <h2 className="font-display text-xl font-semibold text-forest sm:text-2xl">
              Send us a message
            </h2>
            <p className="mt-1.5 text-sm text-muted">
              Fill in the form and we&apos;ll get back to you shortly.
            </p>
            <div className="mt-5 sm:mt-6">
              <ContactForm />
            </div>
          </Reveal>
        </Container>
      </section>
    </>
  );
}
