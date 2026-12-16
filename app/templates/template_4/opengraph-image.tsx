import { readFile } from "node:fs/promises";
import { join } from "node:path";
import { ImageResponse } from "next/og";
import { invitation } from "@/templates/template_4/content/invitation";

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

const IVORY = "#fbf8f1";
const GOLD = "#ead7ab";
const GOLD_DIM = "rgba(234,215,171,0.45)";

/** A tall arched window outline, built from a border with a fully rounded top. */
function ArchOutline({ inset, color, width }: { inset: number; color: string; width: number }) {
  return (
    <div
      style={{
        position: "absolute",
        top: 34 + inset,
        bottom: 34 + inset,
        left: 330 + inset,
        right: 330 + inset,
        border: `${width}px solid ${color}`,
        borderBottomWidth: 0,
        borderRadius: `${270 - inset}px ${270 - inset}px 0 0`,
      }}
    />
  );
}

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
          background: "radial-gradient(ellipse at 50% 55%, #3a4c3f 0%, #2d3b2f 50%, #1c261e 100%)",
        }}
      >
        {/* Warm candle light at the foot of the window */}
        <div
          style={{
            position: "absolute",
            left: 400,
            right: 400,
            bottom: 0,
            height: 300,
            background: "radial-gradient(ellipse at 50% 100%, rgba(255,214,140,0.28) 0%, rgba(255,214,140,0) 70%)",
          }}
        />
        <ArchOutline inset={0} color={GOLD} width={2} />
        <ArchOutline inset={14} color={GOLD_DIM} width={1} />
        <div style={{ position: "absolute", left: 120, right: 120, bottom: 34, height: 1, background: GOLD_DIM }} />

        <div style={{ display: "flex", flexDirection: "column", alignItems: "center", marginTop: 40 }}>
          <div style={{ fontFamily: "Montserrat", fontSize: 19, letterSpacing: 9, color: GOLD }}>HOLY MATRIMONY</div>
          <div
            style={{
              display: "flex",
              flexDirection: "column",
              alignItems: "center",
              marginTop: 18,
              fontFamily: "Cormorant",
              fontSize: 76,
              letterSpacing: 8,
              lineHeight: 1,
              color: IVORY,
            }}
          >
            <span>{couple.bride.toUpperCase()}</span>
            <span style={{ fontFamily: "Great Vibes", fontSize: 80, color: GOLD, letterSpacing: 0, margin: "6px 0 2px" }}>
              &amp;
            </span>
            <span>{couple.groom.toUpperCase()}</span>
          </div>
          <div style={{ fontFamily: "Montserrat", fontSize: 22, letterSpacing: 6, color: IVORY, marginTop: 30 }}>
            {event.dateLabel.toUpperCase()}
          </div>
          <div style={{ fontFamily: "Cormorant", fontSize: 30, color: GOLD, marginTop: 8 }}>{venues[0].name}</div>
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
