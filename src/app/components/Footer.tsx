'use client';

import React, { useState } from 'react';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { VERIFIED_TERRITORIES } from '@/src/lib/fixtures';
import { BrandLogo } from './BrandLogo';
import { palette } from '@/src/config/palette';

export function Footer() {
  const pathname = usePathname();
  const [email, setEmail] = useState('');
  const [query, setQuery] = useState('');
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [submitted, setSubmitted] = useState(false);

  if (pathname !== '/') {
    return null;
  }

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!email.trim() || !query.trim()) return;

    setIsSubmitting(true);
    try {
      await fetch('/api/v1/feedback', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          type: 'query_or_feedback',
          email: email.trim(),
          message: query.trim(),
        }),
      });
    } catch {
      // Ignore network failures for mock feedback
    } finally {
      setIsSubmitting(false);
      setSubmitted(true);
      setEmail('');
      setQuery('');
      setTimeout(() => setSubmitted(false), 4000);
    }
  };

  const quickLinks = [
    { label: 'All Verified Destinations', href: '/destinations' },
    { label: 'Bookings & Experiences', href: '/bookings' },
    { label: 'Smart Itinerary AI', href: '/itinerary' },
    { label: 'Interactive 3D Map', href: '/map' },
    { label: '2026 Cultural Festivals', href: '/festivals' },
    { label: 'Safety & Emergency Hub', href: '/safety' },
  ];

  return (
    <footer
      className="footer relative overflow-hidden"
      role="contentinfo"
      style={{
        background: 'var(--color-board-dark)',
        color: 'var(--color-on-board-dark-muted)',
        padding: 'clamp(48px, 6vw, 72px) 0 32px',
        marginTop: 'auto',
      }}
    >
      <div className="container relative z-10" style={{ maxWidth: 'var(--container-max-width)', margin: '0 auto', padding: '0 24px' }}>
        
        {/* ============================================================
            1. SIMPLE PRE-FOOTER: ASK QUERIES OR GIVE FEEDBACK
            ============================================================ */}
        <div
          style={{
            background: 'var(--color-bg-surface)',
            border: '1px solid var(--color-border-subtle)',
            borderRadius: 'var(--radius-xl, 24px)',
            padding: 'clamp(24px, 4vw, 36px)',
            marginBottom: 'clamp(40px, 5vw, 56px)',
            boxShadow: 'var(--shadow-card)',
            display: 'flex',
            flexWrap: 'wrap',
            alignItems: 'center',
            justifyContent: 'space-between',
            gap: '24px',
          }}
        >
          <div style={{ flex: '1 1 340px' }}>
            <div
              style={{
                fontSize: 'var(--text-xs)',
                fontWeight: 600,
                color: 'var(--color-text-secondary)',
                marginBottom: '8px',
              }}
            >
              Support & Feedback
            </div>
            <h3
              style={{
                fontFamily: 'var(--font-family-display)',
                fontStretch: 'var(--display-stretch)',
                fontSize: 'var(--text-xl)',
                fontWeight: 700,
                color: 'var(--color-text-primary)',
                lineHeight: 1.25,
                margin: '0 0 6px',
              }}
            >
              Ask Queries or Give Feedback
            </h3>
            <p style={{ margin: 0, fontSize: 'var(--text-sm)', color: 'var(--color-text-muted)', lineHeight: 1.5 }}>
              Have questions about your journey or want to share suggestions with our team?
            </p>
          </div>

          <form
            onSubmit={handleSubmit}
            style={{
              flex: '1 1 360px',
              maxWidth: '480px',
              display: 'flex',
              flexDirection: 'column',
              gap: '12px',
              width: '100%',
            }}
          >
            <div style={{ width: '100%' }}>
              <input
                type="email"
                required
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder="Your email address"
                aria-label="Email address"
                style={{
                  width: '100%',
                  padding: '12px 18px',
                  borderRadius: 'var(--radius-pill, 9999px)',
                  border: '1px solid var(--color-border-medium)',
                  background: 'var(--color-bg-canvas)',
                  color: 'var(--color-text-primary)',
                  fontSize: 'var(--text-sm)',
                  outline: 'none',
                  transition: 'border-color 0.2s ease, box-shadow 0.2s ease',
                }}
                onFocus={(e) => {
                  e.currentTarget.style.borderColor = 'var(--color-accent)';
                  e.currentTarget.style.boxShadow = '0 0 0 3px var(--color-accent-light)';
                }}
                onBlur={(e) => {
                  e.currentTarget.style.borderColor = 'var(--color-border-medium)';
                  e.currentTarget.style.boxShadow = 'none';
                }}
              />
            </div>
            <div style={{ width: '100%' }}>
              <textarea
                rows={3}
                required
                value={query}
                onChange={(e) => setQuery(e.target.value)}
                placeholder="Type your query or feedback here..."
                aria-label="Your query or feedback"
                style={{
                  width: '100%',
                  padding: '12px 18px',
                  borderRadius: 'var(--radius-lg, 14px)',
                  border: '1px solid var(--color-border-medium)',
                  background: 'var(--color-bg-canvas)',
                  color: 'var(--color-text-primary)',
                  fontSize: 'var(--text-sm)',
                  outline: 'none',
                  resize: 'vertical',
                  fontFamily: 'inherit',
                  transition: 'border-color 0.2s ease, box-shadow 0.2s ease',
                }}
                onFocus={(e) => {
                  e.currentTarget.style.borderColor = 'var(--color-accent)';
                  e.currentTarget.style.boxShadow = '0 0 0 3px var(--color-accent-light)';
                }}
                onBlur={(e) => {
                  e.currentTarget.style.borderColor = 'var(--color-border-medium)';
                  e.currentTarget.style.boxShadow = 'none';
                }}
              />
            </div>
            <div>
              <button
                type="submit"
                disabled={isSubmitting}
                style={{
                  background: 'var(--color-highlight)',
                  color: 'var(--color-on-highlight)',
                  border: 'none',
                  borderRadius: 'var(--radius-pill, 9999px)',
                  padding: '12px 28px',
                  fontSize: 'var(--text-sm)',
                  fontWeight: 600,
                  cursor: isSubmitting ? 'not-allowed' : 'pointer',
                  transition: 'all 0.2s ease',
                  whiteSpace: 'nowrap',
                }}
                onMouseEnter={(e) => (e.currentTarget.style.opacity = '0.9')}
                onMouseLeave={(e) => (e.currentTarget.style.opacity = '1')}
              >
                {submitted ? 'Submitted ✓' : isSubmitting ? 'Sending...' : 'Submit'}
              </button>
            </div>
          </form>
        </div>

        {/* ============================================================
            2. MAIN 4-COLUMN FOOTER GRID
            ============================================================ */}
        <div
          style={{
            display: 'grid',
            gridTemplateColumns: 'repeat(auto-fit, minmax(240px, 1fr))',
            gap: 'clamp(32px, 4vw, 48px)',
            marginBottom: 'clamp(40px, 5vw, 56px)',
          }}
        >
          {/* Column 1: Brand & Mission */}
          <div style={{ display: 'flex', flexDirection: 'column', gap: '16px' }}>
            <BrandLogo size="md" isDark />
            <p
              style={{
                fontSize: 'var(--text-sm)',
                color: 'var(--color-on-board-dark-muted)',
                lineHeight: 1.65,
                margin: 0,
              }}
            >
              Preserving cultural legacies and securing journeys across India&apos;s 8 Union Territories with verified government intelligence, geospatial navigation, and 24/7 AI-backed safety.
            </p>

            {/* Badges */}
            <div style={{ display: 'flex', gap: '8px', flexWrap: 'wrap' }}>
              <span
                style={{
                  fontSize: 'var(--text-xs)',
                  fontWeight: 600,
                  background: 'var(--color-board-dark-raised)',
                  color: 'var(--color-on-board-dark)',
                  border: '1px solid color-mix(in srgb, var(--color-on-board-dark) 20%, transparent)',
                  padding: '4px 10px',
                  borderRadius: 'var(--radius-pill, 9999px)',
                }}
              >
                8 Union Territories
              </span>
              <span
                style={{
                  fontSize: 'var(--text-xs)',
                  fontWeight: 600,
                  background: 'var(--color-success-bg)',
                  color: 'var(--color-success-text)',
                  border: '1px solid var(--color-success)',
                  padding: '4px 10px',
                  borderRadius: 'var(--radius-pill, 9999px)',
                }}
              >
                Verified Safety Grid
              </span>
            </div>
          </div>

          {/* Column 2: 8 Union Territories */}
          <div>
            <h4
              style={{
                fontSize: 'var(--text-base)',
                fontWeight: 600,
                marginBottom: '16px',
                color: 'var(--color-on-image-accent)',
              }}
            >
              8 Union Territories
            </h4>
            <div style={{ display: 'grid', gridTemplateColumns: '1fr', gap: '8px' }}>
              {VERIFIED_TERRITORIES.map((ut) => (
                <Link
                  key={ut.id}
                  href={`/destinations?ut=${ut.slug}`}
                  style={{
                    fontSize: 'var(--text-sm)',
                    color: 'var(--color-on-board-dark-muted)',
                    textDecoration: 'none',
                    display: 'block',
                    transition: 'all 0.15s ease',
                    padding: '2px 0',
                  }}
                  onMouseEnter={(e) => {
                    e.currentTarget.style.color = 'var(--color-on-image-accent)';
                    e.currentTarget.style.transform = 'translateX(4px)';
                  }}
                  onMouseLeave={(e) => {
                    e.currentTarget.style.color = 'var(--color-on-board-dark-muted)';
                    e.currentTarget.style.transform = 'translateX(0)';
                  }}
                >
                  {ut.name}
                </Link>
              ))}
            </div>
          </div>

          {/* Column 3: Quick Navigation & Services */}
          <div>
            <h4
              style={{
                fontSize: 'var(--text-base)',
                fontWeight: 600,
                marginBottom: '16px',
                color: 'var(--color-on-image-accent)',
              }}
            >
              Platform & Tools
            </h4>
            <ul style={{ listStyle: 'none', padding: 0, margin: 0, display: 'flex', flexDirection: 'column', gap: '8px' }}>
              {quickLinks.map((link, idx) => (
                <li key={idx}>
                  <Link
                    href={link.href}
                    style={{
                      fontSize: 'var(--text-sm)',
                      color: 'var(--color-on-board-dark-muted)',
                      textDecoration: 'none',
                      display: 'block',
                      transition: 'all 0.15s ease',
                      padding: '2px 0',
                    }}
                    onMouseEnter={(e) => {
                      e.currentTarget.style.color = 'var(--color-on-image-accent)';
                      e.currentTarget.style.transform = 'translateX(4px)';
                    }}
                    onMouseLeave={(e) => {
                      e.currentTarget.style.color = 'var(--color-on-board-dark-muted)';
                      e.currentTarget.style.transform = 'translateX(0)';
                    }}
                  >
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Column 4: Emergency Helplines & Direct Calling */}
          <div>
            <h4
              style={{
                fontSize: 'var(--text-base)',
                fontWeight: 600,
                marginBottom: '16px',
                color: 'var(--color-on-image-accent)',
              }}
            >
              Emergency Helplines
            </h4>

            <div style={{ display: 'flex', flexDirection: 'column', gap: '12px' }}>
              {/* National Emergency 112 */}
              <a
                href="tel:112"
                style={{
                  background: palette.emergency,
                  padding: '12px 16px',
                  borderRadius: 'var(--radius-lg, 14px)',
                  border: '1px solid transparent',
                  textDecoration: 'none',
                  display: 'flex',
                  justifyContent: 'space-between',
                  alignItems: 'center',
                  boxShadow: 'var(--shadow-subtle)',
                  transition: 'all 0.2s ease',
                }}
                onMouseEnter={(e) => {
                  e.currentTarget.style.borderColor = 'var(--color-on-board-dark)';
                  e.currentTarget.style.boxShadow = 'var(--shadow-card)';
                  e.currentTarget.style.transform = 'translateY(-2px)';
                }}
                onMouseLeave={(e) => {
                  e.currentTarget.style.borderColor = 'transparent';
                  e.currentTarget.style.boxShadow = 'var(--shadow-subtle)';
                  e.currentTarget.style.transform = 'translateY(0)';
                }}
              >
                <div>
                  <div style={{ fontSize: 'var(--text-xs)', fontWeight: 700, color: 'var(--color-on-board-dark)' }}>
                    National Emergency (All UTs)
                  </div>
                  <div style={{ fontSize: 'var(--text-xl)', fontWeight: 700, fontVariantNumeric: 'tabular-nums', color: 'var(--color-on-board-dark)', lineHeight: 1.1, marginTop: '2px' }}>
                    112
                  </div>
                </div>
                <div
                  style={{
                    width: '36px',
                    height: '36px',
                    borderRadius: '50%',
                    background: 'color-mix(in srgb, var(--color-on-board-dark) 18%, transparent)',
                    color: 'var(--color-on-board-dark)',
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'center',
                  }}
                >
                  <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round">
                    <path d="M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07 19.5 19.5 0 0 1-6-6 19.79 19.79 0 0 1-3.07-8.67A2 2 0 0 1 4.11 2h3a2 2 0 0 1 2 1.72 12.84 12.84 0 0 0 .7 2.81 2 2 0 0 1-.45 2.11L8.09 9.91a16 16 0 0 0 6 6l1.27-1.27a2 2 0 0 1 2.11-.45 12.84 12.84 0 0 0 2.81.7A2 2 0 0 1 22 16.92z"></path>
                  </svg>
                </div>
              </a>

              {/* Tourist Helpline 1363 */}
              <a
                href="tel:1363"
                style={{
                  background: 'var(--color-board-dark-raised)',
                  padding: '12px 16px',
                  borderRadius: 'var(--radius-lg, 14px)',
                  border: '1px solid transparent',
                  textDecoration: 'none',
                  display: 'flex',
                  justifyContent: 'space-between',
                  alignItems: 'center',
                  boxShadow: 'var(--shadow-subtle)',
                  transition: 'all 0.2s ease',
                }}
                onMouseEnter={(e) => {
                  e.currentTarget.style.borderColor = 'var(--color-on-image-accent)';
                  e.currentTarget.style.boxShadow = 'var(--shadow-card)';
                  e.currentTarget.style.transform = 'translateY(-2px)';
                }}
                onMouseLeave={(e) => {
                  e.currentTarget.style.borderColor = 'transparent';
                  e.currentTarget.style.boxShadow = 'var(--shadow-subtle)';
                  e.currentTarget.style.transform = 'translateY(0)';
                }}
              >
                <div>
                  <div style={{ fontSize: 'var(--text-xs)', fontWeight: 700, color: 'var(--color-on-board-dark-muted)' }}>
                    24x7 Tourist Helpline
                  </div>
                  <div style={{ fontSize: 'var(--text-xl)', fontWeight: 700, fontVariantNumeric: 'tabular-nums', color: 'var(--color-on-board-dark)', lineHeight: 1.1, marginTop: '2px' }}>
                    1363
                  </div>
                </div>
                <div
                  style={{
                    width: '36px',
                    height: '36px',
                    borderRadius: '50%',
                    background: 'color-mix(in srgb, var(--color-on-board-dark) 10%, transparent)',
                    color: 'var(--color-on-image-accent)',
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'center',
                  }}
                >
                  <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round">
                    <path d="M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07 19.5 19.5 0 0 1-6-6 19.79 19.79 0 0 1-3.07-8.67A2 2 0 0 1 4.11 2h3a2 2 0 0 1 2 1.72 12.84 12.84 0 0 0 .7 2.81 2 2 0 0 1-.45 2.11L8.09 9.91a16 16 0 0 0 6 6l1.27-1.27a2 2 0 0 1 2.11-.45 12.84 12.84 0 0 0 2.81.7A2 2 0 0 1 22 16.92z"></path>
                  </svg>
                </div>
              </a>

              {/* Women Helpline 1091 */}
              <a
                href="tel:1091"
                style={{
                  background: 'var(--color-board-dark-raised)',
                  padding: '12px 16px',
                  borderRadius: 'var(--radius-lg, 14px)',
                  border: '1px solid transparent',
                  textDecoration: 'none',
                  display: 'flex',
                  justifyContent: 'space-between',
                  alignItems: 'center',
                  boxShadow: 'var(--shadow-subtle)',
                  transition: 'all 0.2s ease',
                }}
                onMouseEnter={(e) => {
                  e.currentTarget.style.borderColor = 'var(--color-on-image-accent)';
                  e.currentTarget.style.boxShadow = 'var(--shadow-card)';
                  e.currentTarget.style.transform = 'translateY(-2px)';
                }}
                onMouseLeave={(e) => {
                  e.currentTarget.style.borderColor = 'transparent';
                  e.currentTarget.style.boxShadow = 'var(--shadow-subtle)';
                  e.currentTarget.style.transform = 'translateY(0)';
                }}
              >
                <div>
                  <div style={{ fontSize: 'var(--text-xs)', fontWeight: 700, color: 'var(--color-on-board-dark-muted)' }}>
                    Women Helpline
                  </div>
                  <div style={{ fontSize: 'var(--text-xl)', fontWeight: 700, fontVariantNumeric: 'tabular-nums', color: 'var(--color-on-board-dark)', lineHeight: 1.1, marginTop: '2px' }}>
                    1091
                  </div>
                </div>
                <div style={{ width: '36px', height: '36px', borderRadius: '50%', background: 'color-mix(in srgb, var(--color-on-board-dark) 10%, transparent)', color: 'var(--color-on-image-accent)', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
                  <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round">
                    <path d="M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07 19.5 19.5 0 0 1-6-6 19.79 19.79 0 0 1-3.07-8.67A2 2 0 0 1 4.11 2h3a2 2 0 0 1 2 1.72 12.84 12.84 0 0 0 .7 2.81 2 2 0 0 1-.45 2.11L8.09 9.91a16 16 0 0 0 6 6l1.27-1.27a2 2 0 0 1 2.11-.45 12.84 12.84 0 0 0 2.81.7A2 2 0 0 1 22 16.92z"></path>
                  </svg>
                </div>
              </a>

              {/* Childline 1098 */}
              <a
                href="tel:1098"
                style={{
                  background: 'var(--color-board-dark-raised)',
                  padding: '12px 16px',
                  borderRadius: 'var(--radius-lg, 14px)',
                  border: '1px solid transparent',
                  textDecoration: 'none',
                  display: 'flex',
                  justifyContent: 'space-between',
                  alignItems: 'center',
                  boxShadow: 'var(--shadow-subtle)',
                  transition: 'all 0.2s ease',
                }}
                onMouseEnter={(e) => {
                  e.currentTarget.style.borderColor = 'var(--color-on-image-accent)';
                  e.currentTarget.style.boxShadow = 'var(--shadow-card)';
                  e.currentTarget.style.transform = 'translateY(-2px)';
                }}
                onMouseLeave={(e) => {
                  e.currentTarget.style.borderColor = 'transparent';
                  e.currentTarget.style.boxShadow = 'var(--shadow-subtle)';
                  e.currentTarget.style.transform = 'translateY(0)';
                }}
              >
                <div>
                  <div style={{ fontSize: 'var(--text-xs)', fontWeight: 700, color: 'var(--color-on-board-dark-muted)' }}>
                    Childline
                  </div>
                  <div style={{ fontSize: 'var(--text-xl)', fontWeight: 700, fontVariantNumeric: 'tabular-nums', color: 'var(--color-on-board-dark)', lineHeight: 1.1, marginTop: '2px' }}>
                    1098
                  </div>
                </div>
                <div style={{ width: '36px', height: '36px', borderRadius: '50%', background: 'color-mix(in srgb, var(--color-on-board-dark) 10%, transparent)', color: 'var(--color-on-image-accent)', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
                  <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round">
                    <path d="M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07 19.5 19.5 0 0 1-6-6 19.79 19.79 0 0 1-3.07-8.67A2 2 0 0 1 4.11 2h3a2 2 0 0 1 2 1.72 12.84 12.84 0 0 0 .7 2.81 2 2 0 0 1-.45 2.11L8.09 9.91a16 16 0 0 0 6 6l1.27-1.27a2 2 0 0 1 2.11-.45 12.84 12.84 0 0 0 2.81.7A2 2 0 0 1 22 16.92z"></path>
                  </svg>
                </div>
              </a>

              {/* System Relay Indicator */}
              <div
                style={{
                  display: 'flex',
                  alignItems: 'center',
                  gap: '6px',
                  fontSize: 'var(--text-xs)',
                  color: 'var(--color-on-board-dark-muted)',
                  marginTop: '4px',
                }}
              >
                <span
                  style={{
                    width: '8px',
                    height: '8px',
                    borderRadius: '50%',
                    background: 'color-mix(in srgb, var(--color-success) 60%, var(--color-on-board-dark))',
                    display: 'inline-block',
                  }}
                />
                <span>Safety Network Online (Response &lt; 3s)</span>
              </div>
            </div>
          </div>
        </div>

        {/* ============================================================
            3. COPYRIGHT, TRUST SIGNALS & LEGAL LINKS
            ============================================================ */}
        <div
          style={{
            borderTop: '1px solid color-mix(in srgb, var(--color-on-board-dark) 20%, transparent)',
            paddingTop: '24px',
            display: 'flex',
            justifyContent: 'space-between',
            alignItems: 'center',
            flexWrap: 'wrap',
            gap: '16px',
            fontSize: 'var(--text-xs)',
            color: 'var(--color-on-board-dark-muted)',
          }}
        >
          <div>
            © 2026 <strong>Dishaara</strong>. Built for Bharat Safe Yatra Initiative.
          </div>

          <div style={{ display: 'flex', gap: '20px', flexWrap: 'wrap' }}>
            <Link
              href="/privacy"
              style={{ textDecoration: 'none', color: 'var(--color-on-board-dark-muted)', transition: 'color 0.15s ease' }}
              onMouseEnter={(e) => (e.currentTarget.style.color = 'var(--color-on-image-accent)')}
              onMouseLeave={(e) => (e.currentTarget.style.color = 'var(--color-on-board-dark-muted)')}
            >
              Privacy Policy
            </Link>
            <Link
              href="/privacy"
              style={{ textDecoration: 'none', color: 'var(--color-on-board-dark-muted)', transition: 'color 0.15s ease' }}
              onMouseEnter={(e) => (e.currentTarget.style.color = 'var(--color-on-image-accent)')}
              onMouseLeave={(e) => (e.currentTarget.style.color = 'var(--color-on-board-dark-muted)')}
            >
              Terms of Service
            </Link>
            <Link
              href="/safety"
              style={{ textDecoration: 'none', color: 'var(--color-on-board-dark-muted)', transition: 'color 0.15s ease' }}
              onMouseEnter={(e) => (e.currentTarget.style.color = 'var(--color-on-image-accent)')}
              onMouseLeave={(e) => (e.currentTarget.style.color = 'var(--color-on-board-dark-muted)')}
            >
              Safety Protocols
            </Link>
          </div>
        </div>
      </div>
    </footer>
  );
}
