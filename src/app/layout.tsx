import "./globals.css";
import Header from "../components/layout/Header";
import Footer from "../components/layout/Footer";
import { Inter, Playfair_Display } from "next/font/google";

const inter = Inter({
  subsets: ["latin"],
  variable: "--font-inter",
});

const playfair = Playfair_Display({
  subsets: ["latin"],
  variable: "--font-playfair",
});

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="fr" className={`${inter.variable} ${playfair.variable}`}>
      <body className="bg-white text-slate-900 font-inter">
        <Header />
        {children}
        <Footer />
      </body>
    </html>
  );
}
