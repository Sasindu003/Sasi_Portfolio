import type { Metadata } from "next";
import { Inter, JetBrains_Mono, Space_Grotesk } from "next/font/google";
import Script from "next/script";
import "./globals.css";

const spaceGrotesk = Space_Grotesk({
  subsets: ["latin"],
  variable: "--font-display",
  weight: ["400", "500", "600", "700"],
});

const inter = Inter({
  subsets: ["latin"],
  variable: "--font-inter",
  weight: ["300", "400", "500", "600"],
});

const jetbrainsMono = JetBrains_Mono({
  subsets: ["latin"],
  variable: "--font-mono",
  weight: ["400", "500"],
});

export const metadata: Metadata = {
  title: "Sasindu Akalanka — Information Systems & Full-Stack Portfolio",
  description:
    "Portfolio of Sasindu Akalanka Digoarachchi — Information Systems Engineering undergraduate at SLIIT, Research Assistant at Kantar, Full-Stack Developer, Systems Analyst, and QA Practitioner.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en"
      className={`${spaceGrotesk.variable} ${inter.variable} ${jetbrainsMono.variable}`}
    >
      <body className="bg-black text-white antialiased selection:bg-[#ff5900] selection:text-black">
        <Script
          src="https://www.googletagmanager.com/gtag/js?id=G-GN0Y5VJXDN"
          strategy="afterInteractive"
        />
        <Script id="google-analytics" strategy="afterInteractive">
          {`
            window.dataLayer = window.dataLayer || [];
            function gtag(){dataLayer.push(arguments);}
            gtag('js', new Date());
            gtag('config', 'G-GN0Y5VJXDN');
          `}
        </Script>
        {children}
      </body>
    </html>
  );
}
