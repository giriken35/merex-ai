import { ImageResponse } from "next/og";

export const runtime = "edge";
export const alt = "Merex AI｜海外商品から売れるメルカリ文を10秒で。";
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

async function loadNotoSansJP(text: string): Promise<ArrayBuffer | null> {
  try {
    const uniqueChars = Array.from(new Set(text)).join("");
    const cssUrl = `https://fonts.googleapis.com/css2?family=Noto+Sans+JP:wght@700&text=${encodeURIComponent(
      uniqueChars
    )}`;
    const cssRes = await fetch(cssUrl, {
      headers: {
        "User-Agent":
          "Mozilla/5.0 (Macintosh; U; Intel Mac OS X 10_6_8; de-at) AppleWebKit/533.21.1 (KHTML, like Gecko) Version/5.0.5 Safari/533.21.1",
      },
    });
    if (!cssRes.ok) return null;
    const css = await cssRes.text();
    const match = css.match(
      /src:\s*url\((.+?)\)\s*format\('(opentype|truetype)'\)/
    );
    if (!match) return null;
    const fontRes = await fetch(match[1]);
    if (!fontRes.ok) return null;
    return await fontRes.arrayBuffer();
  } catch {
    return null;
  }
}

export default async function Image() {
  const badge = "無料・即判定ツール";
  const line1 = "Merex AI";
  const line2 = "海外商品から売れるメルカリ文を10秒で";
  const cta = "今すぐ使ってみる";

  const allText = `${badge}${line1}${line2}${cta}`;
  const fontData = await loadNotoSansJP(allText);

  return new ImageResponse(
    (
      <div
        style={{
          width: "1200px",
          height: "630px",
          display: "flex",
          alignItems: "center",
          justifyContent: "center",
          background:
            "linear-gradient(135deg, #FFF1F2 0%, #ffffff 50%, #FFE4E6 100%)",
          fontFamily: fontData ? '"Noto Sans JP", sans-serif' : "sans-serif",
        }}
      >
        {/* 540x540 center safe area for 1:1 note link card crop & 1.91:1 SNS */}
        <div
          style={{
            width: "540px",
            height: "540px",
            display: "flex",
            flexDirection: "column",
            alignItems: "center",
            justifyContent: "center",
            textAlign: "center",
            padding: "36px 28px",
            gap: "24px",
          }}
        >
          {/* 1. Top Badge */}
          <div
            style={{
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
              backgroundColor: "#FFE4E6",
              color: "#BE123C",
              border: "2px solid #FECDD3",
              borderRadius: "9999px",
              padding: "10px 26px",
              fontSize: "24px",
              fontWeight: 700,
            }}
          >
            {badge}
          </div>

          {/* 2. Center Hero Title */}
          <div
            style={{
              display: "flex",
              flexDirection: "column",
              alignItems: "center",
              justifyContent: "center",
              gap: "12px",
              width: "100%",
            }}
          >
            {line1 ? (
              <div
                style={{
                  display: "flex",
                  justifyContent: "center",
                  textAlign: "center",
                  fontSize: "32px",
                  fontWeight: 700,
                  color: "#E11D48",
                  lineHeight: 1.28,
                }}
              >
                {line1}
              </div>
            ) : null}
            {line2 ? (
              <div
                style={{
                  display: "flex",
                  justifyContent: "center",
                  textAlign: "center",
                  fontSize: "38px",
                  fontWeight: 700,
                  color: "#0f172a",
                  lineHeight: 1.28,
                }}
              >
                {line2}
              </div>
            ) : null}
          </div>

          {/* 3. Bottom Action Pill */}
          <div
            style={{
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
              gap: "10px",
              backgroundColor: "#E11D48",
              color: "#ffffff",
              borderRadius: "9999px",
              padding: "14px 34px",
              fontSize: "26px",
              fontWeight: 700,
              boxShadow: "0 10px 24px rgba(15, 23, 42, 0.14)",
              marginTop: "6px",
            }}
          >
            <svg
              width="18"
              height="18"
              viewBox="0 0 18 18"
              fill="none"
              xmlns="http://www.w3.org/2000/svg"
            >
              <path d="M4 2.5L15 9L4 15.5V2.5Z" fill="#ffffff" />
            </svg>
            <span>{cta}</span>
          </div>
        </div>
      </div>
    ),
    {
      ...size,
      fonts: fontData
        ? [
            {
              name: "Noto Sans JP",
              data: fontData,
              style: "normal",
              weight: 700,
            },
          ]
        : [],
    }
  );
}
