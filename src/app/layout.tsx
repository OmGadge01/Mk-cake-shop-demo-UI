import "./globals.css";
import type { Metadata } from "next";
import { Poppins } from "next/font/google";

const poppins = Poppins({
  subsets: ["latin"],
  weight: ["300", "400", "500", "600", "700"],
});

export const metadata: Metadata = {
  title: "MK Cake Shop | Best Cakes in Pune",
  description:
    "Order fresh cakes, pastries, and custom designs from MK Cake Shop in Pune. स्वाद और प्यार हर बाइट में 🍰",
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en">
      <body
        className={`${poppins.className} bg-white text-gray-900 scroll-smooth`}
      >
        {children}
      </body>
    </html>
  );
}