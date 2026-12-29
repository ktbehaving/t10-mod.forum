import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "T10 Documentation",
  description: "Technical reference for the T10 engine and file formats.",
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return <html lang="en"><body>{children}</body></html>;
}
