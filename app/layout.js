import { Anek_Latin } from "next/font/google";
import "./globals.css";

// Downloaded at build time and served from our own app, not from Google.
const anek = Anek_Latin({
  subsets: ["latin", "latin-ext"], // latin-ext contains the ₹ sign
  axes: ["wdth"], // lets headings and prices use a narrower width
  variable: "--font-anek",
});

export const metadata = {
  title: "Product Listing",
  description: "Add, search, filter and favourite products",
};

export default function RootLayout({ children }) {
  return (
    <html lang="en" className={anek.variable}>
      <body className="min-h-screen bg-page font-sans text-ink antialiased">{children}</body>
    </html>
  );
}
