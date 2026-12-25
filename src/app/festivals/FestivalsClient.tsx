"use client";

import { useState } from "react";
import { formatLabel } from "@/src/lib/utils";
import Link from "next/link";
import BorderGlow from "../components/BorderGlow";
import { palette } from "@/src/config/palette";

export default function FestivalsClient({ festivals }: { festivals: any[] }) {
  const [selectedUT, setSelectedUT] = useState<string>("All Union Territories");

  const utOptions = [
    "All Union Territories",
    "Andaman & Nicobar Islands",
    "Chandigarh",
    "Dadra & Nagar Haveli and Daman & Diu",
    "Delhi",
    "Jammu & Kashmir",
    "Ladakh",
    "Lakshadweep",
    "Puducherry"
  ];

  const filteredFestivals = selectedUT === "All Union Territories" 
    ? festivals 
    : festivals.filter(f => f.territoryName === selectedUT || f.ut === selectedUT);

  return (
    <>
      {/* UT Filter Bar */}
      <div style={{ display: "flex", justifyContent: "center", marginBottom: "var(--space-2xl)", marginTop: "var(--space-xl)" }}>
        <select 
          value={selectedUT} 
          onChange={(e) => setSelectedUT(e.target.value)}
          aria-label="Filter by Union Territory"
          style={{ 
            padding: "10px 16px", 
            borderRadius: "var(--radius-sm)", 
            border: "1px solid var(--color-border-subtle)",
            backgroundColor: "var(--color-bg-surface-elevated)",
            color: "var(--color-text-primary)",
            fontSize: "var(--text-sm)",
            fontWeight: 500,
            maxWidth: "100%",
            cursor: "pointer",
            boxShadow: "var(--shadow-subtle)"
          }}
        >
          {utOptions.map(ut => (
            <option key={ut} value={ut}>{ut}</option>
          ))}
        </select>
      </div>

      <div style={{ display: "flex", flexWrap: "wrap", gap: "var(--space-xl)", justifyContent: "center" }}>
        {filteredFestivals.map(fest => (
          <BorderGlow 
            key={fest.id} 
            className="card-hoverable" 
            style={{ 
              flex: "1 1 340px", 
              maxWidth: "420px", 
              width: "100%",
              borderColor: "var(--color-border-subtle)",
              boxShadow: "var(--shadow-card)",
            }}
            backgroundColor="var(--color-bg-surface)"
            borderRadius={20}
            glowColor="43 100 58"
            glowRadius={0}
            glowIntensity={0}
            fillOpacity={0}
            edgeSensitivity={44}
            coneSpread={35}
            animated={false}
            colors={[palette.highlight]}
          >
            <div style={{ position: "relative", height: "230px", overflow: "hidden" }}>
              <img src={fest.image} alt={fest.name} style={{ width: "100%", height: "100%", objectFit: "cover" }} loading="lazy" />
            </div>

            <div style={{ padding: "24px", display: "flex", flexDirection: "column", flexGrow: 1 }}>
              
              {/* UT, Category & Date Bar */}
              <div style={{ display: "flex", alignItems: "center", gap: "8px", marginBottom: "14px", flexWrap: "wrap" }}>
                <span style={{ 
                  fontSize: "var(--text-xs)", 
                  fontWeight: 600, 
                  color: "var(--color-text-primary)",
                  background: "var(--color-bg-surface-elevated)",
                  padding: "5px 10px",
                  borderRadius: "6px"
                }}>
                  {fest.ut}
                </span>
                <span style={{ fontSize: "var(--text-xs)", fontWeight: 600, color: "var(--color-text-muted)" }}>
                  • {formatLabel(fest.category)}
                </span>

                <div style={{ 
                  marginLeft: "auto", 
                  display: "flex", 
                  alignItems: "center", 
                  gap: "6px", 
                  fontSize: "var(--text-xs)", 
                  fontWeight: 700, 
                  fontVariantNumeric: "tabular-nums",
                  whiteSpace: "nowrap",
                  flexShrink: 0,
                  color: "var(--color-on-highlight)",
                  padding: "4px 8px",
                  borderRadius: "6px",
                  backgroundColor: "var(--color-highlight)"
                }}>
                  <span style={{ fontSize: "var(--text-sm)" }}>🗓️</span> {fest.displayDate}
                </div>
              </div>

              {/* Title & Location */}
              <h2 className="font-serif" style={{ fontSize: "var(--text-lg)", fontWeight: 700, color: "var(--color-text-primary)", margin: "0 0 6px 0", lineHeight: 1.2 }}>
                {fest.name}
              </h2>
              <div style={{ fontSize: "var(--text-sm)", fontWeight: 600, color: "var(--color-text-secondary)", marginBottom: "14px", display: "flex", alignItems: "center", gap: "6px" }}>
                <span>📍</span> {fest.location}
              </div>
              
              <p style={{ fontSize: "var(--text-sm)", color: "var(--color-text-secondary)", lineHeight: 1.6, marginBottom: "20px", flexGrow: 1 }}>
                {fest.description}
              </p>

              {/* Cultural Legacy Callout Box */}
              <div style={{ 
                background: "var(--color-bg-surface-elevated)", 
                padding: "16px 20px", 
                borderRadius: "10px", 
                marginBottom: "22px" 
              }}>
                <div style={{ fontSize: "var(--text-xs)", fontWeight: 600, color: "var(--color-text-muted)", marginBottom: "6px" }}>
                  Cultural Legacy
                </div>
                <div style={{ fontSize: "var(--text-sm)", color: "var(--color-text-primary)", lineHeight: 1.65, fontWeight: 500 }}>
                  {fest.culturalSignificance}
                </div>
              </div>

              {/* Footer Actions */}
              <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", paddingTop: "18px", borderTop: "1px solid var(--color-border-subtle)" }}>
                <a 
                  href={fest.officialSource.url} 
                  target="_blank" 
                  rel="noopener noreferrer" 
                  style={{ fontSize: "var(--text-xs)", fontWeight: 600, color: "var(--color-text-muted)", textDecoration: "none", transition: "color 0.2s" }}
                  onMouseOver={(e) => e.currentTarget.style.color = 'var(--color-accent)'}
                  onMouseOut={(e) => e.currentTarget.style.color = 'var(--color-text-muted)'}
                >
                  ✓ Source: {fest.officialSource.name} ↗
                </a>
                <Link 
                  href={`/itinerary?festival=${fest.id}`} 
                  style={{
                    background: "var(--color-highlight)",
                    color: "var(--color-on-highlight)",
                    padding: "8px 18px",
                    borderRadius: "20px",
                    fontSize: "var(--text-xs)",
                    fontWeight: 700,
                    textDecoration: "none",
                    whiteSpace: "nowrap",
                    boxShadow: "var(--shadow-subtle)",
                    transition: "transform 0.2s ease, box-shadow 0.2s ease"
                  }}
                  onMouseOver={(e) => {
                    e.currentTarget.style.transform = 'translateY(-2px)';
                    e.currentTarget.style.boxShadow = 'var(--shadow-card)';
                  }}
                  onMouseOut={(e) => {
                    e.currentTarget.style.transform = 'translateY(0)';
                    e.currentTarget.style.boxShadow = 'var(--shadow-subtle)';
                  }}
                >
                  + Itinerary
                </Link>
              </div>
            </div>
          </BorderGlow>
        ))}
      </div>
    </>
  );
}
