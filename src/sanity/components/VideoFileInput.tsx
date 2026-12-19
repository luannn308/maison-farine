"use client";

import type { FileValue, ObjectInputProps } from "sanity";
import { sanityDataset, sanityProjectId } from "@/sanity/env";

function sanityFileRefToUrl(ref?: string): string | null {
  if (!ref || !sanityProjectId) return null;
  // Sanity file asset _ref format: "file-<hash>-<ext>"
  const match = ref.match(/^file-([a-zA-Z0-9]+)-([a-zA-Z0-9]+)$/);
  if (!match) return null;
  const [, id, ext] = match;
  return `https://cdn.sanity.io/files/${sanityProjectId}/${sanityDataset}/${id}.${ext}`;
}

export function VideoFileInput(props: ObjectInputProps<FileValue>) {
  const videoUrl = sanityFileRefToUrl(props.value?.asset?._ref);

  return (
    <div style={{ display: "flex", flexDirection: "column", gap: "12px" }}>
      {props.renderDefault(props)}
      {videoUrl && (
        <div
          style={{
            borderRadius: "10px",
            overflow: "hidden",
            border: "1px solid rgba(255,255,255,0.12)",
            background: "#111",
          }}
        >
          <video
            key={videoUrl}
            src={videoUrl}
            controls
            muted
            playsInline
            preload="metadata"
            style={{
              width: "100%",
              maxHeight: "320px",
              display: "block",
              objectFit: "cover",
            }}
          />
        </div>
      )}
    </div>
  );
}
