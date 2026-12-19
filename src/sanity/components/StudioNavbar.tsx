"use client";

import type { NavbarProps } from "sanity";

/**
 * Reusable Client-Friendly Top Bar for Sanity Studio.
 * Gives non-technical clients a clear brand header, one-line reminder,
 * and a 1-click button to view their live website.
 */
export function StudioNavbar(props: NavbarProps) {
  return (
    <div>
      <div
        style={{
          display: "flex",
          alignItems: "center",
          justifyContent: "space-between",
          flexWrap: "wrap",
          gap: "12px",
          padding: "10px 18px",
          backgroundColor: "#234232",
          color: "#FAF7F2",
          fontFamily:
            'system-ui, -apple-system, BlinkMacSystemFont, "Segoe UI", sans-serif',
          fontSize: "13px",
        }}
      >
        <div style={{ display: "flex", alignItems: "center", gap: "12px" }}>
          <span
            style={{
              fontWeight: 700,
              letterSpacing: "0.14em",
              textTransform: "uppercase",
              fontSize: "12px",
            }}
          >
            Maison Farine · Content Manager
          </span>
          <span
            style={{
              opacity: 0.82,
              fontSize: "12.5px",
            }}
          >
            Edit any section below, then click <strong>Publish</strong> at the
            bottom right to update your website.
          </span>
        </div>

        <a
          href="/"
          target="_blank"
          rel="noopener noreferrer"
          style={{
            display: "inline-flex",
            alignItems: "center",
            gap: "6px",
            padding: "6px 14px",
            borderRadius: "9999px",
            backgroundColor: "#FAF7F2",
            color: "#234232",
            fontWeight: 600,
            fontSize: "12px",
            textDecoration: "none",
            whiteSpace: "nowrap",
          }}
        >
          View Live Site ↗
        </a>
      </div>

      {props.renderDefault(props)}
    </div>
  );
}
