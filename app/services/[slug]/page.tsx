import type { Metadata } from 'next';
import Link from 'next/link';
import { notFound } from 'next/navigation';
import { ArrowLeft, ArrowUpRight, Check, Mail, MapPin, Phone } from 'lucide-react';
import { BabaLogoMark } from '@/components/BabaLogo';
import { ServiceStructuredData } from '@/components/StructuredData';
import { SITE_CONFIG } from '@/lib/constants';
import { SERVICE_AREAS, SERVICE_PAGES, SITE_URL, getServicePage } from '@/lib/seo';

export function generateStaticParams() {
  return SERVICE_PAGES.map((page) => ({ slug: page.slug }));
}

export function generateMetadata({
  params,
}: {
  params: { slug: string };
}): Metadata {
  const service = getServicePage(params.slug);
  if (!service) return {};

  const canonicalUrl = `${SITE_URL}/services/${service.slug}`;

  return {
    title: service.metaTitle,
    description: service.metaDescription,
    alternates: {
      canonical: `/services/${service.slug}`,
    },
    openGraph: {
      type: 'website',
      url: canonicalUrl,
      siteName: SITE_CONFIG.name,
      title: `${service.metaTitle} | ${SITE_CONFIG.name}`,
      description: service.metaDescription,
      images: [
        {
          url: service.image,
          width: 1400,
          height: 781,
          alt: service.imageAlt,
        },
      ],
    },
    twitter: {
      card: 'summary_large_image',
      title: `${service.metaTitle} | ${SITE_CONFIG.name}`,
      description: service.metaDescription,
      images: [service.image],
    },
  };
}

export default function ServiceDetailPage({
  params,
}: {
  params: { slug: string };
}) {
  const service = getServicePage(params.slug);
  if (!service) notFound();

  const otherServices = SERVICE_PAGES.filter((page) => page.slug !== service.slug);

  return (
    <div className="service-page">
      <ServiceStructuredData
        slug={service.slug}
        name={service.h1}
        description={service.metaDescription}
        image={service.image}
        faqs={service.faqs}
      />

      <header className="service-page-header">
        <div className="container service-page-nav">
          <Link href="/" className="logo" aria-label="BABA Builders home">
            <span className="logo-mark">
              <BabaLogoMark className="logo-mark-svg" />
            </span>
            <span className="logo-text">
              <strong>{SITE_CONFIG.shortName}</strong>
              <small>{SITE_CONFIG.subheading}</small>
            </span>
          </Link>

          <Link href="/#contact" className="btn btn-gold">
            Get Consultation <ArrowUpRight size={15} />
          </Link>
        </div>
      </header>

      <main>
        <section className="service-hero">
          <div className="container service-hero-grid">
            <div>
              <Link href="/" className="service-back-link">
                <ArrowLeft size={14} /> Back to home
              </Link>
              <span className="font-eyebrow service-eyebrow">{service.eyebrow}</span>
              <h1>{service.h1}</h1>
              <p className="service-lead">{service.lead}</p>
              <div className="service-hero-actions">
                <Link href="/#contact" className="btn btn-gold">
                  Start Your Project <ArrowUpRight size={15} />
                </Link>
                <a href={`tel:${SITE_CONFIG.contact.phoneTel}`} className="btn btn-outline">
                  <Phone size={15} /> {SITE_CONFIG.contact.phone}
                </a>
              </div>
            </div>

            <div className="service-hero-media">
              <img src={service.image} alt={service.imageAlt} />
            </div>
          </div>
        </section>

        <section className="service-body section-pad">
          <div className="container service-body-grid">
            <div className="service-overview">
              <h2>Overview</h2>
              {service.overview.map((paragraph, idx) => (
                <p key={idx}>{paragraph}</p>
              ))}

              <h3>What Is Included</h3>
              <ul className="service-checklist">
                {service.deliverables.map((item, idx) => (
                  <li key={idx}>
                    <Check size={16} aria-hidden="true" />
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </div>

            <aside className="service-sidebar">
              <div className="service-card-box">
                <span className="font-eyebrow">Direct Office Contact</span>
                <h3>Visit or Call Our Engineers</h3>
                <p className="service-sidebar-item">
                  <MapPin size={16} aria-hidden="true" />
                  <a
                    href={SITE_CONFIG.location.mapUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                  >
                    {SITE_CONFIG.location.fullAddress}
                  </a>
                </p>
                <p className="service-sidebar-item">
                  <Phone size={16} aria-hidden="true" />
                  <span>
                    <a href={`tel:${SITE_CONFIG.contact.phoneTel}`}>
                      {SITE_CONFIG.contact.phone}
                    </a>
                    <br />
                    <a href={`tel:${SITE_CONFIG.contact.secondaryPhoneTel}`}>
                      {SITE_CONFIG.contact.secondaryPhone}
                    </a>
                  </span>
                </p>
                <p className="service-sidebar-item">
                  <Mail size={16} aria-hidden="true" />
                  <a href={`mailto:${SITE_CONFIG.contact.email}`}>
                    {SITE_CONFIG.contact.email}
                  </a>
                </p>
                <p className="service-sidebar-hours">{SITE_CONFIG.contact.hours}</p>
              </div>

              <div className="service-card-box">
                <span className="font-eyebrow">Areas We Serve</span>
                <div className="service-area-tags">
                  {SERVICE_AREAS.map((area) => (
                    <span key={area}>{area}</span>
                  ))}
                </div>
              </div>
            </aside>
          </div>
        </section>

        <section className="service-process section-pad">
          <div className="container">
            <span className="font-eyebrow">How It Works</span>
            <h2>Step-by-step process</h2>
            <div className="service-steps-grid">
              {service.steps.map((step) => (
                <article key={step.number} className="service-step-card">
                  <span className="service-step-num">{step.number}</span>
                  <h3>{step.title}</h3>
                  <p>{step.detail}</p>
                </article>
              ))}
            </div>
          </div>
        </section>

        <section className="faq-section section-pad">
          <div className="container faq-grid">
            <div className="faq-header">
              <span className="font-eyebrow faq-eyebrow">
                <span className="faq-eyebrow-line" />
                FAQs
              </span>
              <h2>
                Questions about
                <br />
                <em>{service.shortLabel}</em>
              </h2>
            </div>
            <div className="faq-list">
              {service.faqs.map((item, idx) => (
                <details key={idx} className="faq-item" open={idx === 0}>
                  <summary className="faq-question">
                    <span>{item.question}</span>
                    <span className="faq-plus" aria-hidden="true">
                      +
                    </span>
                  </summary>
                  <p className="faq-answer">{item.answer}</p>
                </details>
              ))}
            </div>
          </div>
        </section>

        <section className="service-related section-pad">
          <div className="container">
            <span className="font-eyebrow">Explore More Services</span>
            <div className="service-related-grid">
              {otherServices.map((other) => (
                <Link
                  key={other.slug}
                  href={`/services/${other.slug}`}
                  className="service-related-card"
                >
                  <div>
                    <span className="service-related-label">{other.eyebrow}</span>
                    <h3>{other.h1}</h3>
                  </div>
                  <ArrowUpRight size={20} aria-hidden="true" />
                </Link>
              ))}
            </div>
          </div>
        </section>
      </main>
    </div>
  );
}
