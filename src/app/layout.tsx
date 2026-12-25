import type { Metadata } from "next";
import { Plus_Jakarta_Sans, Inter } from "next/font/google";
import "./globals.css";
import { BRAND } from "@/config/brand";

const plusJakarta = Plus_Jakarta_Sans({
  subsets: ["latin"],
  weight: ["600", "700", "800"],
  variable: "--font-plus-jakarta",
  display: "swap",
});

const inter = Inter({
  subsets: ["latin"],
  weight: ["400", "500", "600"],
  variable: "--font-inter",
  display: "swap",
});

export const metadata: Metadata = {
  metadataBase: new URL(BRAND.domain),
  title: {
    default:
      "Car Hire, Airport Transfers & Safaris in Uganda | Sea View Tours & Travel",
    template: "%s | Sea View Tours & Travel Uganda",
  },
  description:
    "Reliable car hire in Kampala & Entebbe, airport transfers, bridal car hire, and Uganda safari packages. Transparent USD/UGX pricing, instant WhatsApp booking. ...we care...",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body className={`${plusJakarta.variable} ${inter.variable} antialiased`}>
        {children}
      </body>
    </html>
  );
}