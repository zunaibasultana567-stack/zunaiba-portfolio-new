import { ImageResponse } from "next/og";
import { site } from "@/data/site";

// Preview picture shown when the website link is shared.
export const alt = `${site.name}, ${site.role}`;
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

export default function Image() {
  return new ImageResponse(
    (
      <div
        style={{
          width: "100%",
          height: "100%",
          display: "flex",
          flexDirection: "column",
          alignItems: "center",
          justifyContent: "center",
          background: "linear-gradient(135deg, #172554 0%, #1e3a8a 60%, #2563eb 100%)",
          color: "white",
        }}
      >
        <div style={{ display: "flex", fontSize: 84 }}>{site.name}</div>
        <div style={{ display: "flex", fontSize: 40, marginTop: 12, color: "#dbeafe" }}>
          {site.role}
        </div>
        <div
          style={{
            display: "flex",
            marginTop: 56,
            padding: "20px 44px",
            borderRadius: 999,
            background: "white",
            color: "#172554",
            fontSize: 34,
          }}
        >
          {`${site.hook[0]} ${site.hook[1]}`}
        </div>
      </div>
    ),
    size,
  );
}
