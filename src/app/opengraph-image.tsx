import { ImageResponse } from "next/og";
import { portfolio } from "@/data/portfolio";

export const alt = `${portfolio.profile.name} — Software Engineer`;
export const size = {
  width: 1200,
  height: 630,
};
export const contentType = "image/png";

export default function OpenGraphImage() {
  return new ImageResponse(
    (
      <div
        style={{
          height: "100%",
          width: "100%",
          display: "flex",
          flexDirection: "column",
          justifyContent: "space-between",
          backgroundColor: "#1C1C1C",
          color: "#F4F4F4",
          padding: "68px 76px",
          position: "relative",
          fontFamily: "Georgia, serif",
        }}
      >
        {/* Top bar */}
        <div
          style={{
            display: "flex",
            alignItems: "center",
            justifyContent: "space-between",
            width: "100%",
          }}
        >
          <div style={{ display: "flex", alignItems: "center", gap: "14px" }}>
            <div
              style={{
                width: "46px",
                height: "46px",
                borderRadius: "12px",
                border: "1.5px solid rgba(191, 161, 129, 0.55)",
                display: "flex",
                alignItems: "center",
                justifyContent: "center",
                fontSize: "20px",
                color: "#F4F4F4",
                backgroundColor: "#252422",
              }}
            >
              {portfolio.profile.monogram}
            </div>
            <span
              style={{
                fontFamily: "sans-serif",
                fontSize: "17px",
                letterSpacing: "0.14em",
                textTransform: "uppercase",
                color: "#BFA181",
              }}
            >
              Portfolio
            </span>
          </div>

          <span
            style={{
              fontFamily: "sans-serif",
              fontSize: "18px",
              color: "#D4C5B0",
            }}
          >
            VIT Chennai · B.Tech CSE
          </span>
        </div>

        {/* Main title */}
        <div style={{ display: "flex", flexDirection: "column", gap: "20px", maxWidth: "960px" }}>
          <div
            style={{
              fontSize: "86px",
              lineHeight: 1.05,
              letterSpacing: "-0.02em",
              color: "#F4F4F4",
            }}
          >
            {portfolio.profile.name}
          </div>
          <div
            style={{
              fontFamily: "sans-serif",
              fontSize: "29px",
              lineHeight: 1.4,
              color: "#D4C5B0",
            }}
          >
            {portfolio.profile.headline}
          </div>
        </div>

        {/* Footer tags */}
        <div
          style={{
            display: "flex",
            alignItems: "center",
            justifyContent: "space-between",
            borderTop: "1px solid rgba(212, 197, 176, 0.2)",
            paddingTop: "26px",
            fontFamily: "sans-serif",
            fontSize: "19px",
            color: "#D4C5B0",
          }}
        >
          <span>{portfolio.profile.email}</span>
          <span style={{ color: "#BFA181" }}>Software · AI · Data Engineering</span>
        </div>
      </div>
    ),
    {
      ...size,
    }
  );
}
