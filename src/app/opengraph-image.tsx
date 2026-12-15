import { ImageResponse } from "next/og";

export const alt = "Real Sweetner — natural sweetness for everyday moments";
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
          padding: "64px 72px",
          background:
            "linear-gradient(135deg, #183B27 0%, #246B3B 52%, #2E8B45 100%)",
          color: "#f8f5eb",
          fontFamily: "sans-serif",
          position: "relative",
        }}
      >
        <div
          style={{
            position: "absolute",
            right: -120,
            top: -140,
            width: 520,
            height: 520,
            borderRadius: "50%",
            background: "rgba(168, 207, 56, 0.14)",
          }}
        />
        <div
          style={{
            position: "absolute",
            right: 90,
            bottom: -180,
            width: 420,
            height: 420,
            borderRadius: "50%",
            background: "rgba(141, 187, 101, 0.12)",
          }}
        />

        <div style={{ display: "flex", alignItems: "center", gap: 18 }}>
          <div
            style={{
              width: 68,
              height: 68,
              borderRadius: 20,
              background: "#A8CF38",
              color: "#183B27",
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
              fontSize: 30,
              fontWeight: 700,
              letterSpacing: -1,
            }}
          >
            RS
          </div>
          <div style={{ display: "flex", flexDirection: "column" }}>
            <span
              style={{
                fontSize: 26,
                fontWeight: 700,
                letterSpacing: 8,
                textTransform: "uppercase",
              }}
            >
              Real Sweetner
            </span>
            <span
              style={{
                marginTop: 4,
                fontSize: 16,
                letterSpacing: 6,
                textTransform: "uppercase",
                color: "#A8CF38",
              }}
            >
              Natural Sweetener
            </span>
          </div>
        </div>

        <div style={{ display: "flex", flexDirection: "column" }}>
          <span style={{ fontSize: 92, fontWeight: 700, lineHeight: 1.05 }}>
            Sweetness,
          </span>
          <span
            style={{
              fontSize: 92,
              fontWeight: 700,
              lineHeight: 1.05,
              color: "#b7e84f",
              marginTop: 4,
            }}
          >
            Naturally.
          </span>
          <span
            style={{
              marginTop: 26,
              fontSize: 28,
              lineHeight: 1.4,
              color: "rgba(248, 245, 235, 0.78)",
              maxWidth: 720,
            }}
          >
            A thoughtfully crafted sweetener for tea, coffee, baking and
            everyday moments.
          </span>
        </div>

        <div style={{ display: "flex", gap: 14 }}>
          {["Monk Fruit", "Zero Added Sugar", "Small Batches"].map((label) => (
            <div
              key={label}
              style={{
                display: "flex",
                alignItems: "center",
                padding: "12px 24px",
                borderRadius: 999,
                border: "1px solid rgba(248, 245, 235, 0.28)",
                fontSize: 18,
                fontWeight: 600,
                letterSpacing: 2,
                textTransform: "uppercase",
              }}
            >
              {label}
            </div>
          ))}
        </div>
      </div>
    ),
    size,
  );
}
