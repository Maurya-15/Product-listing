import "./globals.css";

export const metadata = {
  title: "Product Listing",
  description: "Add, search, filter and favourite products",
};

export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <body className="min-h-screen bg-neutral-50 text-neutral-900 antialiased">
        {children}
      </body>
    </html>
  );
}
