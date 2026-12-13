import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "MDC Learning Academy | Admissions Open",
  description: "Apply for the Postgraduate Diploma in Biostatistics or Certificate in Statistics at MDC Learning Academy.",
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return <html lang="en"><body>{children}</body></html>;
}
