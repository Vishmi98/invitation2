import { readFile } from "node:fs/promises";
import { join } from "node:path";
import { ImageResponse } from "next/og";
import { invitation } from "@/templates/template_3/content/invitation";

// Link-preview card for WhatsApp, Facebook, Viber etc.
export const alt = invitation.site.title;
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

const fontDir = join(process.cwd(), "assets/fonts");
const [cormorant, montserrat, greatVibes] = await Promise.all([
  readFile(join(fontDir, "CormorantGaramond-SemiBold.ttf")),
  readFile(join(fontDir, "Montserrat-Medium.ttf")),
  readFile(join(fontDir, "GreatVibes-Regular.ttf")),
]);

const NAVY = "#25334b";
const SILVER = "#b9c0ca";
const PEARL = "#f6f5f1";

/** One small diamond for the frame corners. */
function Corner({ x, y }: { x: "left" | "right"; y: "top" | "bottom" }) {
  return (
    <div
      style={{
        position: "absolute",
        [x]: 54,
        [y]: 24,
        width: 14,
        height: 14,
        transform: "rotate(45deg)",
        border: `2px solid ${SILVER}`,
        background: "#1a2437",
      }}
    />
  );
}

export default function OpenGraphImage() {
  const { couple, event, venue } = invitation;
  const [first, second] = couple.monogram;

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
          background: "radial-gradient(ellipse at 50% 40%, #33445f 0%, #1e2a40 55%, #121a2b 100%)",
        }}
      >
        {/* Double-rule frame with diamond corners */}
        <div
          style={{
            position: "absolute",
            top: 30,
            left: 60,
            right: 60,
            bottom: 30,
            border: "2px solid rgba(185,192,202,0.7)",
          }}
        />
        <div
          style={{
            position: "absolute",
            top: 42,
            left: 72,
            right: 72,
            bottom: 42,
            border: "1px solid rgba(185,192,202,0.35)",
          }}
        />
        <Corner x="left" y="top" />
        <Corner x="right" y="top" />
        <Corner x="left" y="bottom" />
        <Corner x="right" y="bottom" />

        <div style={{ display: "flex", flexDirection: "column", alignItems: "center" }}>
          {/* Silver seal */}
          <div
            style={{
              width: 150,
              height: 150,
              borderRadius: 75,
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
              background: "linear-gradient(135deg, #fbfcfd 0%, #d7dce1 30%, #a4acb6 56%, #e2e6ea 78%, #808994 100%)",
              boxShadow: "0 16px 30px rgba(0,0,0,0.45)",
            }}
          >
            <div
              style={{
                width: 112,
                height: 112,
                borderRadius: 56,
                display: "flex",
                alignItems: "center",
                justifyContent: "center",
                background: "radial-gradient(circle at 38% 34%, #f4f6f8 0%, #c8ced5 55%, #929ba6 100%)",
                border: "3px solid #eef0f2",
                fontFamily: "Cormorant",
                fontSize: 46,
                color: NAVY,
              }}
            >
              {first}
              <span style={{ fontFamily: "Great Vibes", fontSize: 48, color: "#56657e", margin: "0 2px" }}>&amp;</span>
              {second}
            </div>
          </div>

          <div style={{ fontFamily: "Montserrat", fontSize: 21, letterSpacing: 10, color: SILVER, marginTop: 34 }}>
            YOU ARE INVITED TO THE WEDDING OF
          </div>
          <div
            style={{
              fontFamily: "Cormorant",
              fontSize: 80,
              letterSpacing: 6,
              color: PEARL,
              marginTop: 8,
              display: "flex",
              alignItems: "center",
            }}
          >
            {couple.bride.toUpperCase()}
            <span style={{ fontFamily: "Great Vibes", fontSize: 78, color: SILVER, margin: "0 22px", letterSpacing: 0 }}>
              &amp;
            </span>
            {couple.groom.toUpperCase()}
          </div>
          <div style={{ fontFamily: "Montserrat", fontSize: 25, letterSpacing: 6, color: PEARL, marginTop: 12 }}>
            {event.dateLabel.toUpperCase()}
          </div>
          <div style={{ fontFamily: "Cormorant", fontSize: 32, color: SILVER, marginTop: 10 }}>{venue.name}</div>
        </div>
      </div>
    ),
    {
      ...size,
      fonts: [
        { name: "Cormorant", data: cormorant, style: "normal", weight: 600 },
        { name: "Montserrat", data: montserrat, style: "normal", weight: 500 },
        { name: "Great Vibes", data: greatVibes, style: "normal", weight: 400 },
      ],
    },
  );
}
