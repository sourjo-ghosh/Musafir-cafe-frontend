import type { Metadata } from "next";
import { Caveat, Epilogue, Lora } from "next/font/google";
import "./globals.css";
import { OrderProvider } from "@/context/OrderProvider";

const lora = Lora({
  variable: "--font-lora",
  subsets: ["latin"],
  weight: ["500", "600"],
  style: ["normal", "italic"],
});

const epilogue = Epilogue({
  variable: "--font-epilogue",
  subsets: ["latin"],
  weight: ["400", "500", "600"],
});

const caveat = Caveat({
  variable: "--font-caveat",
  subsets: ["latin"],
  weight: ["500", "600"],
});

export const metadata: Metadata = {
  title: "Musafir Cafe — Slow Coffee & Warm Corners",
  description:
    "Slow coffee, warm corners, and stories from people passing through.",
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html
      lang="en"
      className={`${lora.variable} ${epilogue.variable} ${caveat.variable} h-full scroll-smooth antialiased`}
    >
      <body className="min-h-full flex flex-col bg-surface text-on-surface font-body selection:bg-secondary-container selection:text-on-surface">
        <OrderProvider>{children}</OrderProvider>
      </body>
    </html>
  );
}
