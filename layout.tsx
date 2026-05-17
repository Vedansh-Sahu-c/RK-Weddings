import type { Metadata } from "next";
import { Playfair_Display, Poppins } from "next/font/google";
import "./globals.css";
import WhatsAppButton from "@/components/WhatsAppButton";

const playfair = Playfair_Display({ 
  subsets: ["latin"],
  style: ['normal', 'italic'],
  variable: '--font-playfair'
});

const poppins = Poppins({ 
  weight: ['300', '400', '500', '600'],
  subsets: ["latin"],
  variable: '--font-poppins'
});

export const metadata: Metadata = {
  title: "RK Weddings | Your Love Story, Told Forever",
  description: "Photography · Cinematography · Drone · Reels. Indian wedding photography based in India since 2011.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body className={`${playfair.variable} ${poppins.variable} font-poppins bg-background text-text overflow-x-hidden relative`}>
        {children}
        <WhatsAppButton />
      </body>
    </html>
  );
}
