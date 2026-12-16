import { readFile } from "node:fs/promises";
import { join } from "node:path";
import { ImageResponse } from "next/og";
import { invitation } from "@/templates/template_5/content/invitation";

export const alt = invitation.site.title;
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

const fontDir = join(process.cwd(), "assets/fonts");
const [serif, script, label] = await Promise.all([
  readFile(join(fontDir, "CormorantGaramond-SemiBold.ttf")),
  readFile(join(fontDir, "GreatVibes-Regular.ttf")),
  readFile(join(fontDir, "Montserrat-Medium.ttf")),
]);

export default function OpenGraphImage() {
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
          overflow: "hidden",
          background: "radial-gradient(ellipse at 50% 30%, #fffaf1 0%, #f7f1e7 56%, #e9d8c3 100%)",
          color: "#3c2c25",
        }}
      >
        <div style={{ display: "flex", position: "absolute", inset: 24, border: "1px solid rgba(135,63,48,.35)" }} />
        <div style={{ display: "flex", position: "absolute", top: 0, right: 0, width: 320, height: 260, background: "radial-gradient(ellipse, rgba(101,112,79,.16), transparent 70%)" }} />
        <div style={{ display: "flex", position: "absolute", bottom: 0, left: 0, width: 320, height: 260, background: "radial-gradient(ellipse, rgba(173,98,70,.15), transparent 70%)" }} />
        <div style={{ display: "flex", flexDirection: "column", alignItems: "center", textAlign: "center" }}>
          <div style={{ display: "flex", fontFamily: "Montserrat", fontSize: 17, letterSpacing: 7, color: "#873f30" }}>A WEDDING CELEBRATION</div>
          <div style={{ display: "flex", alignItems: "center", gap: 20, marginTop: 26, fontFamily: "Cormorant", fontSize: 96, lineHeight: 1.05, color: "#4b3027" }}>
            <span>{invitation.couple.bride}</span>
            <span style={{ fontFamily: "GreatVibes", color: "#bc9561" }}>&amp;</span>
            <span>{invitation.couple.groom}</span>
          </div>
          <div style={{ display: "flex", marginTop: 20, fontFamily: "Montserrat", fontSize: 20, letterSpacing: 5, color: "#873f30" }}>
            {invitation.event.dateLabel.toUpperCase()}
          </div>
          <div style={{ display: "flex", marginTop: 18, fontFamily: "Cormorant", fontSize: 28, color: "#806b5d" }}>{invitation.venue.name}</div>
          <div style={{ display: "flex", marginTop: 32, width: 400, height: 1, background: "rgba(135,63,48,.35)" }} />
          <div style={{ display: "flex", marginTop: 18, fontFamily: "GreatVibes", fontSize: 34, color: "#873f30" }}>An autumn day made brighter by love</div>
        </div>
      </div>
    ),
    {
      ...size,
      fonts: [
        { name: "Cormorant", data: serif, style: "normal", weight: 600 },
        { name: "GreatVibes", data: script, style: "normal", weight: 400 },
        { name: "Montserrat", data: label, style: "normal", weight: 500 },
      ],
    },
  );
}
