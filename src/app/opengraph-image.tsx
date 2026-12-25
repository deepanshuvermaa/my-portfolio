import { ImageResponse } from "next/og";
import { proof } from "@/components/Hero";
import { profile } from "@/data/site";
import { Frame, OG_SIZE, Stats, Title, ogFonts, publicPng } from "@/lib/og";

export const alt = "Deepanshu Verma, AI Engineer at Mivi and founder of Go2";
export const size = OG_SIZE;
export const contentType = "image/png";

export default async function Image() {
  const avatar = await publicPng("images/avatar.webp", 264);
  return new ImageResponse(
    <Frame
      header={
        <Title
          // eslint-disable-next-line @next/next/no-img-element
          icon={<img src={avatar} width={132} height={132} alt="" style={{ borderRadius: 999, border: "4px solid rgba(255,255,255,0.14)" }} />}
          name={profile.name}
          sub="AI Engineer at Mivi · Founder of Go2"
        />
      }
    >
      <div style={{ fontSize: 54, fontWeight: 600, letterSpacing: "-0.03em", lineHeight: 1.12, maxWidth: 960 }}>
        I build software people pay for, and I build it alone.
      </div>
      <Stats items={proof} />
    </Frame>,
    { ...size, fonts: await ogFonts() },
  );
}
