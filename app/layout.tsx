import type { Metadata } from "next";
import localFont from "next/font/local";
import { Analytics } from "@vercel/analytics/next";

import "./globals.css";

const glahoSylfaen = localFont({
  src: "./fonts/bpg_glaho_sylfaen.woff2",
  variable: "--font-primary",
  display: "swap",
});

export const metadata: Metadata = {
  metadataBase: new URL("https://gconstruction.webuild.ge"),
  title: "G-Construction - სამშენებლო კომპანია",
  description:
    "G-Construction - მშენებლობა, სადაც ხარისხი და გამოცდილება ერთმანეთს ხვდება. შიდა სარემონტო სამუშაოები, ფასადის მოპირკეთება, სრული სამშენებლო მომსახურება.",
  openGraph: {
    title: "G-Construction - სამშენებლო კომპანია",
    description: "მშენებლობა, სადაც ხარისხი და გამოცდილება ერთმანეთს ხვდება.",
    locale: "ka_GE",
    type: "website",
    images: [{ url: "/assets/images/logo.jpg" }],
  },
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="ka">
      <body className={`${glahoSylfaen.variable} font-primary antialiased`}>
        {children}
        <Analytics />
      </body>
    </html>
  );
}
