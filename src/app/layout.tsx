import type { Metadata } from "next";
import { Inter, Cairo, Tajawal } from "next/font/google";
import "./globals.css";
import { Toaster } from "@/components/ui/toaster";
import { ThemeProvider } from "@/contexts/ThemeContext";
import { CartProvider } from "@/contexts/CartContext";
import { LanguageProvider } from "@/contexts/LanguageContext";

const inter = Inter({
  variable: "--font-inter",
  subsets: ["latin"],
});

const cairo = Cairo({
  variable: "--font-cairo",
  subsets: ["arabic"],
  weight: ["400", "500", "700"],
  preload: false,
});

const tajawal = Tajawal({
  variable: "--font-tajawal", 
  subsets: ["arabic"],
  weight: ["400", "500", "700"],
  preload: false,
});

export const metadata: Metadata = {
  title: "Qahwa+ - Premium Coffee Shop",
  description: "Experience the perfect blend of tradition and taste at Qahwa+. Premium coffee, signature drinks, and delicious desserts.",
  keywords: ["Qahwa+", "Coffee", "Jordan", "Amman", "Cafe", "Turkish Coffee", "Latte", "Desserts"],
  authors: [{ name: "Qahwa+ Team" }],
  icons: {
    icon: [
      { url: "/favicon.svg", type: "image/svg+xml" },
      { url: "/logo.svg", type: "image/svg+xml" },
    ],
    shortcut: [{ url: "/favicon.svg", type: "image/svg+xml" }],
    apple: [{ url: "/logo.svg", type: "image/svg+xml" }],
  },
  openGraph: {
    title: "Qahwa+ - Premium Coffee Shop",
    description: "Experience the perfect blend of tradition and taste",
    url: "https://qahwaplus.com",
    siteName: "Qahwa+",
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: "Qahwa+ - Premium Coffee Shop",
    description: "Experience the perfect blend of tradition and taste",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" suppressHydrationWarning>
      <body
        className={`${inter.variable} ${cairo.variable} ${tajawal.variable} antialiased bg-background text-foreground`}
      >
        <ThemeProvider
          attribute="class"
          defaultTheme="system"
          enableSystem
          disableTransitionOnChange
        >
          <LanguageProvider>
            <CartProvider>
              {children}
              <Toaster />
            </CartProvider>
          </LanguageProvider>
        </ThemeProvider>
      </body>
    </html>
  );
}
