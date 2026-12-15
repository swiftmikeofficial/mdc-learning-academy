
import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  metadataBase: new URL("https://mdclearningacademy.netlify.app"),

  title: "MDC Learning Academy | Admissions Open",

  description:
    "Apply for the Postgraduate Diploma in Biostatistics or Certificate in Biostatistics at MDC Learning Academy. Online programmes with applications now open.",

  openGraph: {
    title: "MDC Learning Academy | Admissions Now Open",
    description:
      "Applications are now open for the Postgraduate Diploma and Certificate in Biostatistics. Apply online today.",
    url: "https://mdclearningacademy.netlify.app/",
    siteName: "MDC Learning Academy",
    images: [
      {
        url: "/mdc-preview.jpg.png",
        width: 1200,
        height: 630,
        alt: "MDC Learning Academy — Admissions Now Open",
      },
    ],
    locale: "en_NG",
    type: "website",
  },

  twitter: {
    card: "summary_large_image",
    title: "MDC Learning Academy | Admissions Now Open",
    description:
      "Apply online for our Biostatistics programmes.",
    images: ["/mdc-preview.jpg.png"],
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  );
}
