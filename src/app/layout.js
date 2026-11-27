
import "./globals.css";
import { Analytics } from '@vercel/analytics/next';

export const metadata = {
  metadataBase: new URL("https://edenicgrid.com"),

  title: "The Edenic Grid",
  description: "The Edenic Grid is a planetary infrastructure architecture for New Earth — a living, intelligent, and self-healing system of technology, consciousness, sacred economy and culture.",

  alternates: {
    canonical: "/",
  },

  icons: {
    icon: [
      { url: "/favicon.ico" },
      { url: "/favicon-16x16.png", sizes: "16x16", type: "image/png" },
      { url: "/favicon-32x32.png", sizes: "32x32", type: "image/png" },
      { url: "/favicon-48x48.png", sizes: "48x48", type: "image/png" },
    ],
    apple: "/apple-touch-icon.png",
  },

  openGraph: {
    title: "The Edenic Grid",
    description: "The Edenic Grid is a planetary infrastructure architecture for New Earth — a living, intelligent, and self-healing system of technology, consciousness, sacred economy and culture.",
    url: "https://edenicgrid.com",
    siteName: "The Edenic Grid",
    images: [
      {
        url: "/og_image.png",
        alt: "The Edenic Grid",
      },
    ],
    locale: "en_GB",
    type: "website",
  },

  twitter: {
    card: "summary_large_image",
    title: "The Edenic Grid",
    description: "The Edenic Grid is a planetary infrastructure architecture for New Earth — a living, intelligent, and self-healing system of technology, consciousness, sacred economy and culture.",
    images: ["/og_image.png"],
  },

  robots: {
    index: true,
    follow: true,
  },
};

export default function RootLayout({ children }) {
  return (
    <html lang="en-GB">
      <body>
        <Analytics />
        {children}
      </body>
    </html>
  );
}

