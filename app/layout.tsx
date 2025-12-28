import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "سیستم تولید پروپوزال - آماج",
  description: "سیستم تولید و مدیریت پروپوزال‌های حرفه‌ای",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="fa" dir="rtl">
      <head>
        <link
          href="https://cdn.jsdelivr.net/gh/rastikerdar/vazirfont@v30.1.0/dist/font-face.css"
          rel="stylesheet"
          type="text/css"
        />
      </head>
      <body className="antialiased">
        {children}
      </body>
    </html>
  );
}
