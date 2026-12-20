import { DM_Sans, Geist_Mono, Titan_One } from "next/font/google";
import "./globals.css";
import SmoothScroll from "@/_components/SmoothScroll";

const dmSans = DM_Sans({
  subsets: ["latin"],
  variable: "--font-dm-sans",
});
const geistMono = Geist_Mono({
  subsets: ["latin"],
  variable: "--font-geist-mono",
});
const titanOne = Titan_One({
  subsets: ["latin"],
  weight: "400",
  variable: "--font-titan-one",
});



export const metadata = {
  icons:{
    icon:"/logo.svg"
  },
  title: "Sorted: your receipts, sorted",
  description: "Snap your receipts and get a clean monthly expense report.",
};

export default function RootLayout({ children }) {
  return (
    <html lang="en" className={`${dmSans.variable} ${geistMono.variable} ${titanOne.variable}`}>
      <body>
        <SmoothScroll>{children}</SmoothScroll>
      </body>
    </html>
  );
}
