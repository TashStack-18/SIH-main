"use client";

import React, { useState, useEffect } from "react";
import { BookingHorizon } from "@/src/app/components/doodles/BookingDoodles";
import { useSearchParams } from "next/navigation";
import { VERIFIED_DESTINATIONS } from "@/src/lib/fixtures";
import { VERIFIED_BOOKING_REGISTRY, UT_ESSENTIALS, BookingServiceCategory, getTourHQUrl } from "@/src/lib/bookingProviders";

import Image from "next/image";
import { ArrowRight } from "lucide-react";
import "@/src/css/bookings.css";

const BOOKING_INTENTS = [
  {
    id: "FLIGHTS",
    label: "Flights",
    description: "Get there",
    image: "/images/bookings/flights.jpg",
    alt: "Aircraft wing above snow-covered Himalayan peaks",
  },
  {
    id: "STAYS",
    label: "Stays",
    description: "Hotels & homes",
    image: "/images/bookings/stays.jpg",
    alt: "Carved wooden houseboat reflected in Dal Lake",
  },
  {
    id: "TRAINS",
    label: "Trains",
    description: "Rail journeys",
    image: "/images/bookings/trains.jpg",
    alt: "Red train arriving through deep snow in Kashmir",
  },
  {
    id: "LOCAL_TRANSPORT",
    label: "Local transport",
    description: "Cabs & transfers",
    image: "/images/bookings/local-transport.jpg",
    alt: "Auto-rickshaw and cycle rickshaw passing a green Delhi bus",
  },
  {
    id: "GUIDES_EXPERIENCES",
    label: "Guides & experiences",
    description: "Local operators",
    image: "/images/bookings/guides.jpg",
    alt: "Trekker walking up a valley in Ladakh",
  },
  {
    id: "TEMPLE_DARSHAN",
    label: "Temple / Darshan",
    description: "Official pilgrimage bookings",
    image: "/images/bookings/temple.jpg",
    alt: "Painted figures on the temple tower of Manakula Vinayagar",
  },
] as const;

export function BookingsContent() {
  const searchParams = useSearchParams();

  const [activeIntent, setActiveIntent] = useState<BookingServiceCategory | null>(null);

  const activeCard = BOOKING_INTENTS.find((i) => i.id === activeIntent);

  const openIntent = (id: BookingServiceCategory | null) => {
    setActiveIntent(id);
    window.scrollTo(0, 0);
  };

  // Context State
  const [hasImportedItinerary, setHasImportedItinerary] = useState(false);
  const [destination, setDestination] = useState<string>("");
  const [origin, setOrigin] = useState<string>("");
  const [startDate, setStartDate] = useState<string>("");
  const [endDate, setEndDate] = useState<string>("");
  const [travellers, setTravellers] = useState<string>("2");

  const [minDateStr, setMinDateStr] = useState<string>("");

  useEffect(() => {
    // Generate current local date for validation
    const today = new Date();
    const tzOffset = today.getTimezoneOffset() * 60000;
    const localISOTime = (new Date(Date.now() - tzOffset)).toISOString().split('T')[0];
    setMinDateStr(localISOTime);
  }, []);

  const handleImportItinerary = () => {
    const dest = searchParams.get("destination");
    const start = searchParams.get("startDate");
    const end = searchParams.get("endDate");
    const pax = searchParams.get("travellers");

    if (dest) {
      const matchedDest = VERIFIED_DESTINATIONS.find(d =>
        d.id.toLowerCase() === dest.toLowerCase() ||
        d.name.toLowerCase() === dest.toLowerCase() ||
        d.territoryId.toLowerCase() === dest.toLowerCase()
      );
      setDestination(matchedDest ? matchedDest.name : dest);
    }

    // Strict date validation on import
    let dateError = false;
    if (start) {
      if (start < minDateStr) {
        dateError = true;
      } else {
        setStartDate(start);
      }
    }
    if (end) {
      if (end < minDateStr || (start && end <= start)) {
        dateError = true;
      } else {
        setEndDate(end);
      }
    }

    if (pax) setTravellers(pax);
    setHasImportedItinerary(true);

    if (dateError) {
      alert("That trip date has passed. Choose new dates to continue.");
    }
  };

  const hasItineraryParams = searchParams.has("destination") || searchParams.has("startDate");

  const buildHandoffUrl = () => {
    if (activeIntent === "FLIGHTS") {
      const provider = VERIFIED_BOOKING_REGISTRY.find(p => p.id === 'flights-skyscanner-india');
      if (origin && destination && startDate) {
        const outDate = startDate.replace(/-/g, '');
        const inDate = endDate ? endDate.replace(/-/g, '') : '';
        return `https://www.skyscanner.co.in/transport/flights/${encodeURIComponent(origin)}/${encodeURIComponent(destination)}/${outDate}/${inDate}/?adultsv2=${travellers}&cabinclass=economy`;
      }
      return provider?.url || "#";
    }

    if (activeIntent === "STAYS") {
      const provider = VERIFIED_BOOKING_REGISTRY.find(p => p.id === 'stays-airbnb');
      if (destination && startDate && endDate) {
        return `https://www.airbnb.co.in/s/${encodeURIComponent(destination)}/homes?checkin=${startDate}&checkout=${endDate}&adults=${travellers}`;
      }
      return provider?.url || "#";
    }

    if (activeIntent === "TRAINS") {
      return VERIFIED_BOOKING_REGISTRY.find(p => p.id === 'trains-irctc')?.url || "#";
    }

    if (activeIntent === "LOCAL_TRANSPORT") {
      const provider = VERIFIED_BOOKING_REGISTRY.find(p => p.id === 'transport-uber');
      if (destination) {
        return `https://m.uber.com/ul/?action=setPickup&pickup=my_location&dropoff=${encodeURIComponent(destination)}`;
      }
      return provider?.url || "#";
    }

    if (activeIntent === "TEMPLE_DARSHAN") {
      const specificProvider = VERIFIED_BOOKING_REGISTRY.find(p => p.service === 'TEMPLE_DARSHAN' && (p.destination === destination || destination.includes(p.destination)));
      return specificProvider?.url || "https://tourism.gov.in/";
    }

    if (activeIntent === "GUIDES_EXPERIENCES") {
      if (!destination) return "#";
      const tourHqUrl = getTourHQUrl(destination);
      if (tourHqUrl) return tourHqUrl;
      const specificProvider = VERIFIED_BOOKING_REGISTRY.find(p => p.service === 'GUIDES_EXPERIENCES' && (p.destination === destination || destination.includes(p.destination)));
      if (specificProvider) return specificProvider.url;
      return VERIFIED_BOOKING_REGISTRY.find(p => p.id === 'guides-desh')?.url || "https://tourism.gov.in/";
    }

    return "#";
  };

  const getProviderName = () => {
    if (activeIntent === "FLIGHTS") return "Skyscanner";
    if (activeIntent === "STAYS") return "Airbnb";
    if (activeIntent === "TRAINS") return "IRCTC";
    if (activeIntent === "LOCAL_TRANSPORT") return "Uber";

    if (activeIntent === "TEMPLE_DARSHAN") {
      const p = VERIFIED_BOOKING_REGISTRY.find(p => p.service === 'TEMPLE_DARSHAN' && (p.destination === destination || destination.includes(p.destination)));
      return p ? p.provider : "Official Portal";
    }

    if (activeIntent === "GUIDES_EXPERIENCES") {
      const tourHqUrl = getTourHQUrl(destination);
      if (tourHqUrl) return "TourHQ";
      const p = VERIFIED_BOOKING_REGISTRY.find(p => p.service === 'GUIDES_EXPERIENCES' && (p.destination === destination || destination.includes(p.destination)));
      return p ? p.provider : "Official Tourism Portal";
    }

    return "Provider";
  };

  const activeEssentials = UT_ESSENTIALS.find(u => u.destinationId === destination || destination.includes(u.destinationId));

  return (
    <main className="container booking-page" role="main">
      {!activeCard ? (
        <section>
          <div className="booking-intro">
            <p>Book with Dishaara</p>
            <h1>Where do you want Dishaara to help?</h1>
          </div>
          <BookingHorizon />

          <div className="ticket-grid">
            {BOOKING_INTENTS.map((intent) => (
              <button key={intent.id} type="button" onClick={() => openIntent(intent.id)} className="ticket">
                <span className="ticket-photo">
                  <Image src={intent.image} alt={intent.alt} fill sizes="(max-width: 560px) 100vw, (max-width: 960px) 50vw, 420px" />
                </span>
                <span className="ticket-stub">
                  <span className="ticket-label">{intent.label}</span>
                  <span className="ticket-note">{intent.description}</span>
                  <ArrowRight size={20} strokeWidth={2} aria-hidden="true" />
                </span>
              </button>
            ))}
          </div>

          {!hasImportedItinerary && hasItineraryParams && (
            <button type="button" onClick={handleImportItinerary} className="btn btn-outline booking-import">
              Use my Dishaara itinerary
            </button>
          )}
        </section>
      ) : (
        <section className="booking-form-wrap" style={{ marginInline: "auto" }}>

          <button type="button" onClick={() => openIntent(null)} className="btn btn-outline">
            ← Back to options
          </button>

          <div className="booking-form-ticket">
            <div className="ticket-photo">
              <Image src={activeCard.image} alt={activeCard.alt} fill sizes="900px" />
            </div>
            <div className="booking-form-body">
            <h2 className="font-serif" style={{ fontSize: "var(--text-2xl)", marginBottom: "8px", color: "var(--color-text-primary)" }}>
              {activeCard.label}
            </h2>
            <p style={{ color: "var(--color-text-secondary)", marginBottom: "32px", fontSize: "var(--text-base)" }}>
              {activeIntent === "GUIDES_EXPERIENCES"
                ? "Find local guides and experiences for your destination."
                : "Provide the details below to construct your verified handoff."}
            </p>

            <form style={{ display: "flex", flexDirection: "column", gap: "20px" }}>

              {/* Conditional Inputs based on Intent */}

              {(activeIntent === "FLIGHTS" || activeIntent === "TRAINS" || activeIntent === "LOCAL_TRANSPORT") && (
                <div>
                  <label style={{ display: "block", fontSize: "var(--text-sm)", fontWeight: 600, marginBottom: "8px" }}>From</label>
                  <input
                    type="text"
                    value={origin}
                    onChange={(e) => setOrigin(e.target.value)}
                    placeholder="City or Airport"
                    style={{ width: "100%", padding: "14px", borderRadius: "10px", border: "1px solid var(--color-border-medium)", fontSize: "var(--text-base)", background: "var(--color-bg-surface)", color: "var(--color-text-primary)" }}
                  />
                </div>
              )}

              {activeIntent !== "LOCAL_TRANSPORT" && (
                <div>
                  <label style={{ display: "block", fontSize: "var(--text-sm)", fontWeight: 600, marginBottom: "8px" }}>
                    {activeIntent === "TEMPLE_DARSHAN" ? "Temple / Shrine Location" : "Destination"}
                  </label>
                  <input
                    type="text"
                    value={destination}
                    onChange={(e) => setDestination(e.target.value)}
                    placeholder="City, State, or Region"
                    style={{ width: "100%", padding: "14px", borderRadius: "10px", border: "1px solid var(--color-border-medium)", fontSize: "var(--text-base)", background: "var(--color-bg-surface)", color: "var(--color-text-primary)" }}
                  />
                </div>
              )}

              {activeIntent === "LOCAL_TRANSPORT" && (
                <div>
                  <label style={{ display: "block", fontSize: "var(--text-sm)", fontWeight: 600, marginBottom: "8px" }}>Drop-off</label>
                  <input
                    type="text"
                    value={destination}
                    onChange={(e) => setDestination(e.target.value)}
                    placeholder="Destination"
                    style={{ width: "100%", padding: "14px", borderRadius: "10px", border: "1px solid var(--color-border-medium)", fontSize: "var(--text-base)", background: "var(--color-bg-surface)", color: "var(--color-text-primary)" }}
                  />
                </div>
              )}

              {(activeIntent === "FLIGHTS" || activeIntent === "STAYS" || activeIntent === "TRAINS") && (
                <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: "16px" }}>
                  <div>
                    <label style={{ display: "block", fontSize: "var(--text-sm)", fontWeight: 600, marginBottom: "8px" }}>
                      {activeIntent === "STAYS" ? "Check-in" : "Departure"}
                    </label>
                    <input
                      type="date"
                      min={minDateStr}
                      value={startDate}
                      onChange={(e) => setStartDate(e.target.value)}
                      style={{ width: "100%", padding: "14px", borderRadius: "10px", border: "1px solid var(--color-border-medium)", fontSize: "var(--text-base)", background: "var(--color-bg-surface)", color: "var(--color-text-primary)" }}
                    />
                  </div>
                  {(activeIntent === "FLIGHTS" || activeIntent === "STAYS") && (
                    <div>
                      <label style={{ display: "block", fontSize: "var(--text-sm)", fontWeight: 600, marginBottom: "8px" }}>
                        {activeIntent === "STAYS" ? "Check-out" : "Return (Optional)"}
                      </label>
                      <input
                        type="date"
                        min={startDate || minDateStr}
                        value={endDate}
                        onChange={(e) => setEndDate(e.target.value)}
                        style={{ width: "100%", padding: "14px", borderRadius: "10px", border: "1px solid var(--color-border-medium)", fontSize: "var(--text-base)", background: "var(--color-bg-surface)", color: "var(--color-text-primary)" }}
                      />
                    </div>
                  )}
                </div>
              )}

              {(activeIntent === "FLIGHTS" || activeIntent === "STAYS" || activeIntent === "TRAINS") && (
                <div>
                  <label style={{ display: "block", fontSize: "var(--text-sm)", fontWeight: 600, marginBottom: "8px" }}>Travellers / Guests</label>
                  <select
                    value={travellers}
                    onChange={(e) => setTravellers(e.target.value)}
                    style={{ width: "100%", padding: "14px", borderRadius: "10px", border: "1px solid var(--color-border-medium)", fontSize: "var(--text-base)", background: "var(--color-bg-surface)", color: "var(--color-text-primary)" }}
                  >
                    {[1, 2, 3, 4, 5, 6].map(n => <option key={n} value={n}>{n}</option>)}
                  </select>
                </div>
              )}

              <div style={{ marginTop: "16px", paddingTop: "24px", borderTop: "1px solid var(--color-border-subtle)" }}>
                {activeIntent === "GUIDES_EXPERIENCES" && destination && !getTourHQUrl(destination) && (
                  <p style={{ textAlign: "center", fontSize: "var(--text-sm)", color: "var(--color-text-secondary)", marginBottom: "16px", padding: "12px", background: "var(--color-bg-canvas)", borderRadius: "8px", border: "1px dashed var(--color-border-subtle)" }}>
                    TourHQ guides aren't mapped for this destination yet.
                  </p>
                )}
                <a
                  href={buildHandoffUrl()}
                  target={buildHandoffUrl() === "#" ? undefined : "_blank"}
                  rel={buildHandoffUrl() === "#" ? undefined : "noopener noreferrer"}
                  onClick={(e) => { if (buildHandoffUrl() === "#") e.preventDefault(); }}
                  style={{
                    display: "block",
                    width: "100%",
                    textAlign: "center",
                    background: (activeIntent === "GUIDES_EXPERIENCES" && destination && !getTourHQUrl(destination))
                      ? "var(--color-bg-surface-elevated)"
                      : "var(--color-highlight)",
                    color: (activeIntent === "GUIDES_EXPERIENCES" && destination && !getTourHQUrl(destination))
                      ? "var(--color-text-primary)"
                      : "var(--color-on-highlight)",
                    border: (activeIntent === "GUIDES_EXPERIENCES" && destination && !getTourHQUrl(destination))
                      ? "1px solid var(--color-border-subtle)"
                      : "none",
                    padding: "16px",
                    borderRadius: "12px",
                    fontSize: "var(--text-base)",
                    fontWeight: 700,
                    textDecoration: "none",
                    boxShadow: (activeIntent === "GUIDES_EXPERIENCES" && destination && !getTourHQUrl(destination))
                      ? "none"
                      : "var(--shadow-card)",
                    opacity: buildHandoffUrl() === "#" ? 0.6 : 1,
                    cursor: buildHandoffUrl() === "#" ? "not-allowed" : "pointer"
                  }}
                >
                  {activeIntent === "GUIDES_EXPERIENCES" && !destination
                    ? "Enter destination to continue"
                    : `Continue to ${getProviderName()} ↗`}
                </a>
                <p style={{ textAlign: "center", fontSize: "var(--text-xs)", color: "var(--color-text-muted)", marginTop: "12px" }}>
                  Booking is completed securely on the official provider's website.
                </p>
              </div>

            </form>
            </div>
          </div>

          {/* Destination Specific Recommendations */}
          {activeEssentials && (
            <div style={{
              marginTop: "32px",
              padding: "24px",
              background: "var(--color-bg-surface-elevated)",
              borderRadius: "16px",
              border: "1px solid var(--color-border-subtle)"
            }}>
              <h4 style={{ fontSize: "var(--text-xs)", fontWeight: 600, color: "var(--color-text-secondary)", marginBottom: "8px" }}>
                {activeEssentials.title}
              </h4>
              <p style={{ fontSize: "var(--text-sm)", color: "var(--color-text-primary)", marginBottom: "16px" }}>
                {activeEssentials.description}
              </p>
              <a
                href={activeEssentials.url}
                target="_blank"
                rel="noopener noreferrer"
                style={{
                  display: "inline-block",
                  padding: "10px 20px",
                  border: "1px solid var(--color-accent)",
                  color: "var(--color-accent)",
                  borderRadius: "8px",
                  fontSize: "var(--text-sm)",
                  fontWeight: 600,
                  textDecoration: "none"
                }}
              >
                Visit {activeEssentials.provider} ↗
              </a>
            </div>
          )}

        </section>
      )}
    </main>
  );
}

export default function BookingsPage() {
  return (
    <React.Suspense fallback={<div className="container py-20 text-center" style={{ minHeight: "100vh" }}>Loading booking details...</div>}>
      <BookingsContent />
    </React.Suspense>
  );
}
