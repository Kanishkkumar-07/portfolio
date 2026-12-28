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
          backgroundColor: "#0A0C0F",
          color: "#F2F4F7",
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
          <div
            style={{
              display: "flex",
              alignItems: "center",
              gap: "14px",
            }}
          >
            <div
              style={{
                width: "46px",
                height: "46px",
                borderRadius: "12px",
                border: "1.5px solid rgba(45, 212, 191, 0.45)",
                display: "flex",
                alignItems: "center",
                justifyContent: "center",
                fontSize: "20px",
                color: "#F2F4F7",
                backgroundColor: "#11161C",
              }}
            >
              {portfolio.profile.monogram}
            </div>
            <span
              style={{
                fontFamily: "sans-serif",
                fontSize: "18px",
                letterSpacing: "0.08em",
                textTransform: "uppercase",
                color: "#2DD4BF",
              }}
            >
              Portfolio
            </span>
          </div>

          <span
            style={{
              fontFamily: "sans-serif",
              fontSize: "18px",
              color: "#98A2B3",
            }}
          >
            VIT Chennai · B.Tech CSE
          </span>
        </div>

        {/* Main title */}
        <div style={{ display: "flex", flexDirection: "column", gap: "20px", maxWidth: "960px" }}>
          <div
            style={{
              fontSize: "84px",
              lineHeight: 1.05,
              letterSpacing: "-0.02em",
              color: "#F2F4F7",
            }}
          >
            {portfolio.profile.name}
          </div>
          <div
            style={{
              fontFamily: "sans-serif",
              fontSize: "30px",
              lineHeight: 1.38,
              color: "#98A2B3",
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
            borderTop: "1px solid rgba(242, 244, 247, 0.12)",
            paddingTop: "26px",
            fontFamily: "sans-serif",
            fontSize: "19px",
            color: "#D0D5DD",
          }}
        >
          <span>{portfolio.profile.email}</span>
          <span style={{ color: "#2DD4BF" }}>Web · Backend · AI/RAG · GCP</span>
        </div>
      </div>
    ),
    {
      ...size,
    }
  );
}
