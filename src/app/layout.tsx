import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "Wave 22",
  description: "Wave 22 by codave.space",
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      

      <body >
        {children}
      </body>
    </html>
  );
}
