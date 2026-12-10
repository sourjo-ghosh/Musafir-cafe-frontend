import type { Metadata } from "next";
import { Caveat, Epilogue, Geist_Mono, Lora } from "next/font/google";
import "./globals.css";
import { Navbar } from "@/components/Navbar";
import { Footer } from "@/components/Footer";
import { OrderProvider } from "@/components/providers/OrderProvider";

// Editorial serif for headlines, brand wordmark, and story quotes
const lora = Lora({
  variable: "--font-lora",
  subsets: ["latin"],
  weight: ["500", "600"],
  style: ["normal", "italic"],
});

// Clean modern sans-serif for body copy, navigation, and UI controls
const epilogue = Epilogue({
  variable: "--font-epilogue",
  subsets: ["latin"],
  weight: ["400", "500", "600"],
});

// Warm handwritten script for guest wall notes and footer sign-off
const caveat = Caveat({
  variable: "--font-caveat",
  subsets: ["latin"],
  weight: ["500", "600"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: "Musafir Cafe — Slow Coffee & Warm Corners",
  description:
    "Slow coffee, warm corners, and stories from people passing through. Specialty cafe and online pickup ordering.",
};

/**
 * Root layout providing the Musafir Cafe design-system font variables,
 * shared cart/order drawer context, sticky Navbar, and editorial Footer.
 */
export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html
      lang="en"
      className={`${lora.variable} ${epilogue.variable} ${caveat.variable} ${geistMono.variable} h-full scroll-smooth antialiased`}
    >
      <body className="min-h-full flex flex-col bg-light-surface text-light-on-surface font-body selection:bg-light-secondary-container selection:text-light-on-surface">
        <OrderProvider>
          <div className="min-h-screen flex flex-col paper-grain">
            <Navbar />
            {children}
            <Footer />
          </div>
        </OrderProvider>
      </body>
    </html>
  );
}
