import type { Metadata } from "next";
import { Tajawal } from "next/font/google";
import "./globals.css";

const tajawal = Tajawal({
  subsets: ["arabic"],
  weight: ["400", "700", "800"],
  variable: "--font-tajawal",
});

export const metadata: Metadata = {
  title: "تهنئة للظابط محمد عبدالعزيز",
  description: "بمناسبة بقائه في السلاح - تحيا مصر",
  // إزالة خاصية icons لأن Next.js سيتعرف على icon.tsx تلقائياً
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="ar" dir="rtl">
      <body className={`${tajawal.variable} font-arabic antialiased`}>
        {children}
      </body>
    </html>
  );
}