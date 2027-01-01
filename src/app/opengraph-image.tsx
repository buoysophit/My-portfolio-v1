import { ImageResponse } from "next/og";
import { DATA } from "@/data/resume";

export const alt = `${DATA.name} - Portfolio`;
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

export default function OpengraphImage() {
  return new ImageResponse(
    (
      <div
        style={{
          width: "100%",
          height: "100%",
          display: "flex",
          flexDirection: "column",
          justifyContent: "space-between",
          padding: 80,
          background: "#0a0a0a",
          color: "#fafafa",
        }}
      >
        <div style={{ display: "flex", fontSize: 30, color: "#a1a1aa" }}>
          {DATA.location}
        </div>
        <div style={{ display: "flex", flexDirection: "column" }}>
          <div style={{ display: "flex", fontSize: 110 }}>{DATA.name}</div>
          <div
            style={{
              display: "flex",
              marginTop: 24,
              fontSize: 36,
              lineHeight: 1.4,
              color: "#d4d4d8",
            }}
          >
            {DATA.description}
          </div>
        </div>
        <div style={{ display: "flex", fontSize: 30, color: "#a1a1aa" }}>
          {new URL(DATA.url).host}
        </div>
      </div>
    ),
    size,
  );
}
