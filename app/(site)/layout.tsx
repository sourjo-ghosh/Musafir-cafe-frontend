import { Footer } from "@/components/Footer";
import { Navbar } from "@/components/Navbar";

/**
 * Storefront layout providing the sticky Navbar and editorial Footer
 * for main cafe pages while keeping auth routes minimal.
 */
export default function SiteLayout({ children }: LayoutProps<"/">) {
  return (
    <>
      <Navbar />
      {children}
      <Footer />
    </>
  );
}
