'use client';

/**
 * 🇮🇳 BHARAT SAFE YATRA — GEOSPATIAL MAP & NAVIGATION EXPLORER
 * Unified Mapbox GL Engine with Real-Time Routing, 3D Daylight Terrain,
 * 8 Union Territories Filtering, Live Meteorological Telemetry & Station-Board Theme
 */

import React, { useState, useEffect, useMemo } from 'react';
import { CompassDoodle } from '@/src/app/components/doodles/PageDoodles';
import Link from 'next/link';
import { BharatMap, BharatMapStop } from './BharatMap';
import { VERIFIED_DESTINATIONS, VERIFIED_EMERGENCY_FACILITIES } from '@/src/lib/fixtures';
import type { RouteCalculationResult } from '@/src/lib/providers/types';

interface UTData {
  id: string;
  name: string;
  shortName: string;
  coordinates: { lat: number; lng: number; zoom: number };
}

const UT_LIST: UTData[] = [
  { id: 'ALL', name: 'All 8 UTs', shortName: 'IN All UTs', coordinates: { lat: 22.5937, lng: 78.9629, zoom: 5 } },
  { id: 'LADAKH', name: 'Ladakh', shortName: 'Ladakh', coordinates: { lat: 34.1526, lng: 77.5771, zoom: 8 } },
  { id: 'JAMMU_KASHMIR', name: 'Jammu & Kashmir', shortName: 'J&K', coordinates: { lat: 34.0837, lng: 74.7973, zoom: 9 } },
  { id: 'DELHI', name: 'Delhi NCR', shortName: 'Delhi', coordinates: { lat: 28.6139, lng: 77.2090, zoom: 11 } },
  { id: 'CHANDIGARH', name: 'Chandigarh', shortName: 'Chandigarh', coordinates: { lat: 30.7333, lng: 76.7794, zoom: 12 } },
  { id: 'PUDUCHERRY', name: 'Puducherry', shortName: 'Puducherry', coordinates: { lat: 11.9416, lng: 79.8083, zoom: 12 } },
  { id: 'ANDAMAN_NICOBAR', name: 'Andaman & Nicobar', shortName: 'Andaman', coordinates: { lat: 11.6234, lng: 92.7265, zoom: 9 } },
  { id: 'LAKSHADWEEP', name: 'Lakshadweep', shortName: 'Lakshadweep', coordinates: { lat: 10.5667, lng: 72.6417, zoom: 10 } },
  { id: 'DADRA_NAGAR_HAVELI_DAMAN_DIU', name: 'DNH & Daman & Diu', shortName: 'Daman & Diu', coordinates: { lat: 20.3974, lng: 72.8328, zoom: 10 } },
];

export default function GoogleMapView() {
  const [selectedUT, setSelectedUT] = useState<string>('DELHI');
  const [activeCategory, setActiveCategory] = useState<'ALL' | 'ATTRACTIONS' | 'EMERGENCY'>('ALL');
  const [selectedPlaceId, setSelectedPlaceId] = useState<string | null>(
    () => VERIFIED_DESTINATIONS.find((d) => d.territoryId === 'DELHI')?.id ?? null
  );
  const [liveWeather, setLiveWeather] = useState<{
    tempC: number;
    conditionText: string;
    humidityPercent: number;
    windSpeedKmh: number;
    airQualityBand: string;
  } | null>(null);
  const [isWeatherLoading, setIsWeatherLoading] = useState(false);

  // Filter destinations based on selected UT
  const filteredDestinations = useMemo(() => {
    return VERIFIED_DESTINATIONS.filter((d) => {
      if (selectedUT !== 'ALL' && d.territoryId !== selectedUT) return false;
      return true;
    });
  }, [selectedUT]);

  // Filter emergency facilities
  const filteredEmergency = useMemo(() => {
    return VERIFIED_EMERGENCY_FACILITIES.filter((e) => {
      if (selectedUT !== 'ALL' && e.territoryId !== selectedUT) return false;
      return true;
    });
  }, [selectedUT]);

  // Convert to BharatMapStop format
  const mapStops: BharatMapStop[] = useMemo(() => {
    const stops: BharatMapStop[] = [];

    if (activeCategory === 'ALL' || activeCategory === 'ATTRACTIONS') {
      filteredDestinations.forEach((d, idx) => {
        stops.push({
          id: d.id,
          name: d.name,
          lat: d.coordinates.lat,
          lng: d.coordinates.lng,
          dayNumber: 1,
          sequenceNumber: idx + 1,
          type: d.type,
          isActive: d.id === selectedPlaceId,
          notes: d.tagline || d.shortDescription,
        });
      });
    }

    if (activeCategory === 'ALL' || activeCategory === 'EMERGENCY') {
      filteredEmergency.forEach((e, idx) => {
        stops.push({
          id: e.id,
          name: `🏥 ${e.name}`,
          lat: e.coordinates.lat,
          lng: e.coordinates.lng,
          dayNumber: 1,
          sequenceNumber: stops.length + idx + 1,
          type: 'HOSPITAL',
          isActive: e.id === selectedPlaceId,
          notes: `${e.address} • Call: ${e.phone}`,
        });
      });
    }

    return stops;
  }, [filteredDestinations, filteredEmergency, activeCategory, selectedPlaceId]);

  // Find currently selected place
  const selectedPlace = useMemo(() => {
    const d = filteredDestinations.find((item) => item.id === selectedPlaceId);
    if (d) return { ...d, isEmergency: false };
    const e = filteredEmergency.find((item) => item.id === selectedPlaceId);
    if (e) return { ...e, isEmergency: true };
    return filteredDestinations[0] ? { ...filteredDestinations[0], isEmergency: false } : null;
  }, [filteredDestinations, filteredEmergency, selectedPlaceId]);

  // Dynamic route calculation result for selected UT circuit
  const [routeResult, setRouteResult] = useState<RouteCalculationResult | null>(null);
  const [isRouteLoading, setIsRouteLoading] = useState(false);

  useEffect(() => {
    if (filteredDestinations.length < 2) {
      setRouteResult(null);
      return;
    }

    let isMounted = true;
    setIsRouteLoading(true);

    const waypoints = filteredDestinations.slice(0, 6).map((d) => ({
      lat: d.coordinates.lat,
      lng: d.coordinates.lng,
      name: d.name,
    }));

    fetch('/api/v1/maps/route', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ waypoints, mode: 'driving' }),
    })
      .then((res) => res.json())
      .then((json) => {
        if (isMounted && json.success && json.data) {
          setRouteResult(json.data);
        }
      })
      .catch((err) => {
        console.warn('[GoogleMapView] Route calculation error:', err);
      })
      .finally(() => {
        if (isMounted) setIsRouteLoading(false);
      });

    return () => {
      isMounted = false;
    };
  }, [filteredDestinations]);

  // Fetch live weather when selected place changes
  useEffect(() => {
    if (!selectedPlace || !selectedPlace.coordinates) {
      setLiveWeather(null);
      return;
    }

    let isMounted = true;
    setIsWeatherLoading(true);

    fetch(`/api/v1/weather?lat=${selectedPlace.coordinates.lat}&lng=${selectedPlace.coordinates.lng}`)
      .then((res) => res.json())
      .then((json) => {
        if (isMounted && json.success && json.data) {
          const d = json.data;
          setLiveWeather({
            tempC: d.current.tempC,
            conditionText: d.current.conditionText,
            humidityPercent: d.current.humidityPercent,
            windSpeedKmh: d.current.windSpeedKmh,
            airQualityBand: d.current.airQualityBand || 'GOOD',
          });
        }
      })
      .catch((err) => console.warn('Weather fetch error:', err))
      .finally(() => {
        if (isMounted) setIsWeatherLoading(false);
      });

    return () => {
      isMounted = false;
    };
  }, [selectedPlace?.coordinates?.lat, selectedPlace?.coordinates?.lng]);

  // Handle UT switch
  const handleSelectUT = (utId: string) => {
    setSelectedUT(utId);
    const dests = utId === 'ALL' ? VERIFIED_DESTINATIONS : VERIFIED_DESTINATIONS.filter((d) => d.territoryId === utId);
    if (dests.length > 0) {
      setSelectedPlaceId(dests[0].id);
    } else {
      const em = VERIFIED_EMERGENCY_FACILITIES.filter((e) => utId === 'ALL' || e.territoryId === utId);
      if (em.length > 0) setSelectedPlaceId(em[0].id);
    }
  };

  return (
    <div style={{ minHeight: '100vh', background: 'var(--color-bg-canvas)', color: 'var(--color-text-primary)', paddingBottom: '70px', transition: 'background-color 0.25s ease, color 0.25s ease' }}>
      {/* Top Heritage Header */}
      <div
        style={{
          background: 'var(--color-bg-surface-elevated)',
          borderBottom: '1px solid var(--color-border-subtle)',
          padding: '28px 20px 20px',
        }}
      >
        <div style={{ maxWidth: '1380px', margin: '0 auto' }}>
          <div className="doodle-header" style={{ marginBottom: '14px' }}>
            <div>
              <h1 style={{ margin: '6px 0 2px', color: 'var(--color-text-primary)' }}>
                Interactive Union Territory Map Explorer
              </h1>
              <p style={{ fontSize: 'var(--text-sm)', color: 'var(--color-text-secondary)', margin: 0 }}>
                Explore India’s 8 Union Territories with verified locations, 3D terrain, hospitals, and route planning.
              </p>
              {/* Quick Action */}
              <div style={{ display: 'flex', gap: '10px', marginTop: '16px' }}>
                <Link
                  href="/itinerary"
                  style={{
                    background: 'var(--color-primary)',
                    color: 'var(--color-on-primary)',
                    padding: '10px 20px',
                    borderRadius: '10px',
                    fontWeight: 600,
                    fontSize: 'var(--text-sm)',
                    textDecoration: 'none',
                    display: 'flex',
                    alignItems: 'center',
                    gap: '6px',
                  }}
                >
                  <span>🗺️</span> Open Itinerary Studio
                </Link>
              </div>
            </div>
            <CompassDoodle />
          </div>

          {/* UT Pill Ribbon */}
          <div
            style={{
              display: 'flex',
              flexWrap: 'wrap',
              justifyContent: 'center',
              gap: '8px',
              paddingTop: '18px',
              paddingBottom: '4px',
            }}
          >
            {UT_LIST.map((ut) => {
              const isSelected = selectedUT === ut.id;
              return (
                <button
                  key={ut.id}
                  onClick={() => handleSelectUT(ut.id)}
                  style={{
                    whiteSpace: 'nowrap',
                    padding: '8px 18px',
                    borderRadius: '30px',
                    border: `1.5px solid ${isSelected ? 'var(--color-highlight)' : 'var(--color-border-medium)'}`,
                    background: isSelected ? 'var(--color-highlight)' : 'var(--color-bg-surface)',
                    color: isSelected ? 'var(--color-on-highlight)' : 'var(--color-text-primary)',
                    fontSize: 'var(--text-xs)',
                    fontWeight: isSelected ? 700 : 600,
                    cursor: 'pointer',
                    transition: 'all 0.2s ease',
                    boxShadow: 'var(--shadow-subtle)',
                  }}
                >
                  {ut.shortName}
                </button>
              );
            })}
          </div>
        </div>
      </div>

      {/* Main Map & Intelligence Section */}
      <div style={{ maxWidth: '1380px', margin: '24px auto 0', padding: '0 20px' }}>

        {/* Filter Chips Bar */}
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '14px', flexWrap: 'wrap', gap: '10px' }}>
          <div style={{ display: 'flex', flexWrap: 'wrap', gap: '8px' }}>
            <button
              onClick={() => setActiveCategory('ALL')}
              style={{
                padding: '6px 16px',
                borderRadius: '20px',
                border: `1.5px solid ${activeCategory === 'ALL' ? 'var(--color-highlight)' : 'var(--color-border-medium)'}`,
                fontSize: 'var(--text-xs)',
                fontWeight: 600,
                cursor: 'pointer',
                background: activeCategory === 'ALL' ? 'var(--color-highlight)' : 'var(--color-bg-surface)',
                color: activeCategory === 'ALL' ? 'var(--color-on-highlight)' : 'var(--color-text-primary)',
              }}
            >
              • All Pins ({mapStops.length})
            </button>
            <button
              onClick={() => setActiveCategory('ATTRACTIONS')}
              style={{
                padding: '6px 16px',
                borderRadius: '20px',
                border: `1.5px solid ${activeCategory === 'ATTRACTIONS' ? 'var(--color-highlight)' : 'var(--color-border-medium)'}`,
                fontSize: 'var(--text-xs)',
                fontWeight: 600,
                cursor: 'pointer',
                background: activeCategory === 'ATTRACTIONS' ? 'var(--color-highlight)' : 'var(--color-bg-surface)',
                color: activeCategory === 'ATTRACTIONS' ? 'var(--color-on-highlight)' : 'var(--color-text-primary)',
              }}
            >
              ⛰️ Attractions ({filteredDestinations.length})
            </button>
            <button
              onClick={() => setActiveCategory('EMERGENCY')}
              style={{
                padding: '6px 16px',
                borderRadius: '20px',
                border: `1.5px solid ${activeCategory === 'EMERGENCY' ? 'var(--color-emergency)' : 'var(--color-border-medium)'}`,
                fontSize: 'var(--text-xs)',
                fontWeight: 600,
                cursor: 'pointer',
                background: activeCategory === 'EMERGENCY' ? 'var(--color-emergency)' : 'var(--color-bg-surface)',
                color: activeCategory === 'EMERGENCY' ? 'var(--color-on-emergency)' : 'var(--color-text-primary)',
              }}
            >
              🏥 24x7 Hospitals ({filteredEmergency.length})
            </button>
          </div>

          <div style={{ fontSize: 'var(--text-xs)', color: 'var(--color-text-secondary)' }}>
            Showing <strong>{mapStops.length}</strong> verified locations across{' '}
            <span style={{ color: 'var(--color-text-primary)', fontWeight: 700 }}>
              {UT_LIST.find((u) => u.id === selectedUT)?.name || 'India'}
            </span>
          </div>
        </div>

        {/* Unified BharatMap Engine */}
        <BharatMap
          stops={mapStops}
          routeResult={routeResult}
          activeStopId={selectedPlaceId}
          onSelectStop={(id) => setSelectedPlaceId(id)}
          height="580px"
          showControls={true}
        />

        {/* Selected Place Live Intelligence & Route Summary */}
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(360px, 1fr))', gap: '24px', marginTop: '24px' }}>

          {/* Active Place Detail Card */}
          {selectedPlace && (
            <div
              style={{
                background: 'var(--color-bg-surface)',
                border: '1px solid var(--color-border-subtle)',
                borderRadius: '16px',
                padding: '24px',
                boxShadow: 'var(--shadow-card)',
              }}
            >
              <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', gap: '12px' }}>
                <div>
                  <div style={{ display: 'flex', alignItems: 'center', gap: '8px', flexWrap: 'wrap' }}>
                    <span className="badge badge-primary" style={{ background: 'var(--color-bg-surface-elevated)', color: 'var(--color-text-secondary)' }}>
                      {selectedPlace.type || 'DESTINATION'}
                    </span>
                    <span style={{ fontSize: 'var(--text-xs)', color: 'var(--color-text-secondary)', fontWeight: 600 }}>
                      {selectedPlace.territoryName || selectedUT}
                    </span>
                  </div>
                  <h3 style={{ fontSize: 'var(--text-lg)', fontWeight: 700, color: 'var(--color-text-primary)', margin: '6px 0 4px' }}>
                    {selectedPlace.name}
                  </h3>
                  <div style={{ fontSize: 'var(--text-sm)', color: 'var(--color-text-secondary)', fontWeight: 600 }}>
                    {'tagline' in selectedPlace && selectedPlace.tagline ? selectedPlace.tagline : 'address' in selectedPlace ? selectedPlace.address : 'Verified Tourism Asset'}
                  </div>
                </div>

                {/* Real-time Weather Telemetry Pill */}
                {liveWeather && (
                  <div
                    style={{
                      background: 'var(--color-bg-surface-elevated)',
                      border: '1px solid var(--color-border-subtle)',
                      borderRadius: '12px',
                      padding: '8px 14px',
                      textAlign: 'right',
                      minWidth: '130px',
                    }}
                  >
                    <div style={{ fontSize: 'var(--text-lg)', fontWeight: 700, fontVariantNumeric: 'tabular-nums', color: 'var(--color-text-primary)' }}>
                      {liveWeather.tempC}°C
                    </div>
                    <div style={{ fontSize: 'var(--text-xs)', color: 'var(--color-text-secondary)', fontWeight: 600 }}>
                      {liveWeather.conditionText}
                    </div>
                    <div style={{ fontSize: 'var(--text-xs)', color: 'var(--color-text-secondary)', fontWeight: 600, marginTop: '2px' }}>
                      AQI: {liveWeather.airQualityBand}
                    </div>
                  </div>
                )}
              </div>

              <p style={{ fontSize: 'var(--text-sm)', color: 'var(--color-text-secondary)', lineHeight: '1.6', margin: '14px 0 16px' }}>
                {'shortDescription' in selectedPlace && selectedPlace.shortDescription
                  ? selectedPlace.shortDescription
                  : 'services' in selectedPlace
                    ? `24x7 Emergency Medical Facility providing: ${selectedPlace.services?.join(', ')}`
                    : 'Verified destination coordinate fixture.'}
              </p>

              {/* Action Buttons */}
              <div style={{ display: 'flex', gap: '10px', flexWrap: 'wrap', paddingTop: '12px', borderTop: '1px solid var(--color-border-subtle)' }}>
                {'slug' in selectedPlace && selectedPlace.slug && (
                  <>
                    <Link
                      href={`/itinerary?destination=${selectedPlace.slug}&territory=${selectedPlace.territoryId}`}
                      style={{
                        background: 'var(--color-highlight)',
                        color: 'var(--color-on-highlight)',
                        padding: '9px 18px',
                        borderRadius: '8px',
                        fontSize: 'var(--text-sm)',
                        fontWeight: 600,
                        textDecoration: 'none',
                      }}
                    >
                      Plan Trip Around {selectedPlace.name.replace(/\s*\(.*\)/, '')}
                    </Link>
                    <Link
                      href={`/destinations/${selectedPlace.slug}`}
                      style={{
                        background: 'var(--color-bg-surface)',
                        color: 'var(--color-accent)',
                        padding: '9px 18px',
                        borderRadius: '8px',
                        fontSize: 'var(--text-sm)',
                        fontWeight: 600,
                        textDecoration: 'none',
                        border: '1px solid var(--color-border-medium)',
                      }}
                    >
                      Explore Destination ↗
                    </Link>
                  </>
                )}
                {'phone' in selectedPlace && selectedPlace.phone && (
                  <a
                    href={`tel:${selectedPlace.phone}`}
                    style={{
                      background: 'var(--color-emergency)',
                      color: 'var(--color-on-emergency)',
                      padding: '9px 18px',
                      borderRadius: '8px',
                      fontSize: 'var(--text-sm)',
                      fontWeight: 600,
                      textDecoration: 'none',
                    }}
                  >
                    📞 Call Hospital: {selectedPlace.phone}
                  </a>
                )}
              </div>
            </div>
          )}

          {/* Territory Route Navigation Circuit Card */}
          <div
            style={{
              background: 'var(--color-bg-surface)',
              border: '1px solid var(--color-border-subtle)',
              borderRadius: '16px',
              padding: '24px',
              boxShadow: 'var(--shadow-card)',
              display: 'flex',
              flexDirection: 'column',
              justifyContent: 'space-between',
            }}
          >
            <div>
              <div style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
                <span style={{ fontSize: 'var(--text-xs)', fontWeight: 600, color: 'var(--color-text-secondary)' }}>
                  ⚡ LIVE ROUTE CIRCUIT • MAPBOX NAVIGATION
                </span>
              </div>
              <h4 style={{ fontSize: 'var(--text-lg)', fontWeight: 700, color: 'var(--color-text-primary)', margin: '6px 0 4px' }}>
                {UT_LIST.find((u) => u.id === selectedUT)?.name} Verified Heritage & Scenic Circuit
              </h4>
              <p style={{ fontSize: 'var(--text-sm)', color: 'var(--color-text-secondary)', margin: 0 }}>
                {filteredDestinations.length > 1
                  ? filteredDestinations.map((d) => d.name).slice(0, 4).join(' → ') + ' Circuit'
                  : 'Multi-destination route circuit across verified coordinates.'}
              </p>

              {routeResult && (
                <div style={{ display: 'flex', gap: '16px', marginTop: '18px' }}>
                  <div style={{ background: 'var(--color-bg-surface-elevated)', padding: '10px 16px', borderRadius: '10px', border: '1px solid var(--color-border-subtle)' }}>
                    <div style={{ fontSize: 'var(--text-xs)', color: 'var(--color-text-muted)' }}>Total Route Distance</div>
                    <div style={{ fontSize: 'var(--text-lg)', fontWeight: 700, fontVariantNumeric: 'tabular-nums', color: 'var(--color-accent)' }}>
                      ~{routeResult.totalDistanceKm} km
                    </div>
                  </div>
                  <div style={{ background: 'var(--color-bg-surface-elevated)', padding: '10px 16px', borderRadius: '10px', border: '1px solid var(--color-border-subtle)' }}>
                    <div style={{ fontSize: 'var(--text-xs)', color: 'var(--color-text-muted)' }}>Est. Transit Drive Time</div>
                    <div style={{ fontSize: 'var(--text-lg)', fontWeight: 700, fontVariantNumeric: 'tabular-nums', color: 'var(--color-text-primary)' }}>
                      {Math.floor(routeResult.totalDurationMinutes / 60)}h {routeResult.totalDurationMinutes % 60}m
                    </div>
                  </div>
                </div>
              )}
            </div>

            {/* Emergency Protocols Footer */}
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginTop: '22px', paddingTop: '14px', borderTop: '1px solid var(--color-border-subtle)' }}>
              <div style={{ fontSize: 'var(--text-xs)', color: 'var(--color-text-secondary)' }}>
                Emergency: <strong style={{ color: 'var(--color-emergency)' }}>ERSS 112</strong> • Tourist Help: <strong style={{ color: 'var(--color-accent)' }}>1363</strong>
              </div>
              <Link
                href="/safety"
                style={{ fontSize: 'var(--text-xs)', color: 'var(--color-accent)', fontWeight: 600, textDecoration: 'none' }}
              >
                View UT Safety Protocols ↗
              </Link>
            </div>
          </div>

        </div>

      </div>
    </div>
  );
}
