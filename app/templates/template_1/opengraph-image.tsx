import { readFile } from "node:fs/promises";
import { join } from "node:path";
import { ImageResponse } from "next/og";
import { clusterSvg } from "@/templates/template_1/components/ornaments/geometry";
import { invitation } from "@/templates/template_1/content/invitation";

// Link-preview card for WhatsApp, Facebook, Viber etc.
export const alt = invitation.site.title;
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

const fontDir = join(process.cwd(), "assets/fonts");
const [allura, cormorant] = await Promise.all([
  readFile(join(fontDir, "Allura-Regular.ttf")),
  readFile(join(fontDir, "CormorantGaramond-SemiBold.ttf")),
]);

const cluster = `data:image/svg+xml;base64,${Buffer.from(clusterSvg()).toString("base64")}`;

export default function OpenGraphImage() {
  const { couple, event, venues } = invitation;
  return new ImageResponse(
    (
      <div
        style={{
          width: "100%",
          height: "100%",
          display: "flex",
          alignItems: "center",
          justifyContent: "center",
          position: "relative",
          background: "radial-gradient(circle at 50% 45%, #fffdf8 0%, #fbf6ea 55%, #efe5cf 100%)",
        }}
      >
        {/* eslint-disable-next-line @next/next/no-img-element, jsx-a11y/alt-text */}
        <img src={cluster} width={420} height={420} style={{ position: "absolute", left: -110, top: -120 }} />
        {/* eslint-disable-next-line @next/next/no-img-element, jsx-a11y/alt-text */}
        <img
          src={cluster}
          width={420}
          height={420}
          style={{ position: "absolute", right: -110, bottom: -130, transform: "rotate(180deg)" }}
        />
        <div
          style={{
            position: "absolute",
            top: 28,
            left: 28,
            right: 28,
            bottom: 28,
            // The image renderer supports only solid and dashed borders.
            border: "2px dashed rgba(122,150,176,0.6)",
          }}
        />
        <div style={{ display: "flex", flexDirection: "column", alignItems: "center" }}>
          <div style={{ fontFamily: "Cormorant", fontSize: 24, letterSpacing: 10, color: "#7a96b0" }}>
            WEDDING INVITATION
          </div>
          <div
            style={{
              fontFamily: "Allura",
              fontSize: 150,
              color: "#5a7a94",
              marginTop: 4,
              lineHeight: 1.2,
              display: "flex",
              alignItems: "center",
            }}
          >
            {couple.bride}
            <span style={{ color: "#c9a96e", fontSize: 100, margin: "0 24px" }}>&amp;</span>
            {couple.groom}
          </div>
          <div style={{ fontFamily: "Cormorant", fontSize: 40, color: "#3d556e", letterSpacing: 2 }}>{event.dateLabel}</div>
          <div style={{ fontFamily: "Cormorant", fontSize: 30, color: "#5a7a94", marginTop: 8 }}>{venues[0].name}</div>
        </div>
      </div>
    ),
    {
      ...size,
      fonts: [
        { name: "Allura", data: allura, style: "normal", weight: 400 },
        { name: "Cormorant", data: cormorant, style: "normal", weight: 600 },
      ],
    },
  );
}
