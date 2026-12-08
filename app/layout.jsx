import "./globals.css";

export const metadata = {
  title: {
    default: "Premium 3D Experience",
    template: "%s | Premium 3D Experience",
  },
  description:
    "An immersive digital experience combining interactive 3D visuals, thoughtful motion, and modern web design.",
  openGraph: {
    title: "Premium 3D Experience",
    description:
      "Explore an immersive digital experience built with interactive 3D and modern web technologies.",
    type: "website",
  },
  robots: {
    index: true,
    follow: true,
  },
};

export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  );
}
