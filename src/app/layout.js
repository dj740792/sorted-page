import { Fraunces, Geist_Mono } from "next/font/google";
import "./globals.css";
import SmoothScroll from "@/_components/SmoothScroll";

const fraunces = Fraunces({
  subsets: ["latin"],
  weight: ["400", "500", "600"],
  variable: "--font-fraunces",
});
const geistMono = Geist_Mono({
  subsets: ["latin"],
  variable: "--font-geist-mono",
});

export const metadata = {
  title: "Sorted: your receipts, sorted",
  description: "Snap your receipts and get a clean monthly expense report.",
};

export default function RootLayout({ children }) {
  return (
    <html lang="en" className={`${fraunces.variable} ${geistMono.variable}`}>
      <body>
        <SmoothScroll>{children}</SmoothScroll>
      </body>
    </html>
  );
}
