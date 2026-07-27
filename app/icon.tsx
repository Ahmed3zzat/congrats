// app/icon.tsx
import { ImageResponse } from "next/og";

// حجم الأيقونة
export const size = {
  width: 64,
  height: 64,
};

// نوع المحتوى
export const contentType = "image/png";

// دالة توليد الأيقونة
export default function Icon() {
  return new ImageResponse(
    (
      <div
        style={{
          width: "100%",
          height: "100%",
          display: "flex",
          alignItems: "center",
          justifyContent: "center",
          background: "#2d4b2c",
          borderRadius: "12px",
        }}
      >
        <span style={{ fontSize: 40, color: "#d4af37" }}>⭐</span>
      </div>
    ),
    {
      ...size,
    }
  );
}