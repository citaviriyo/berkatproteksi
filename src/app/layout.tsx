import type { Metadata } from "next";
import localFont from "next/font/local";
import { ThemeProvider } from "next-themes";
import "./globals.css";

const geist = localFont({
  src: "./fonts/geist-latin.woff2",
  variable: "--font-geist-sans",
  weight: "100 900",
  display: "swap",
});

const title = "Berkat Proteksi | Asuransi Mobil dan Bantuan Klaim";
const description =
  "Bandingkan paket asuransi mobil, cek premi, dan dapatkan pendampingan klaim dari Berkat Proteksi.";
const image = {
  url: "/mobil-pesisir.webp",
  width: 1774,
  height: 887,
  alt: "Mobil kuning di jalan pesisir",
};

export const metadata: Metadata = {
  metadataBase: new URL("https://berkatproteksi.my.id"),
  title,
  description,
  authors: [{ name: "Berkat Proteksi" }],
  alternates: { canonical: "/" },
  icons: { icon: "/Favicon.PNG", apple: "/Favicon.PNG" },
  openGraph: {
    title, description, url: "/", locale: "id_ID",
    siteName: "Berkat Proteksi", type: "website", images: [image],
  },
  twitter: { card: "summary_large_image", title, description, images: [image.url] },
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="id" className={geist.variable} suppressHydrationWarning>
      <body className="bg-background text-foreground font-sans antialiased">
        <ThemeProvider attribute="class" defaultTheme="system" enableSystem disableTransitionOnChange>
          {children}
        </ThemeProvider>
      </body>
    </html>
  );
}
