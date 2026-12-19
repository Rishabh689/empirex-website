import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "EmpireX — Growth, in Motion",
  description: "EmpireX helps ambitious healthcare, education and automobile brands turn attention into measurable growth.",
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  );
}
