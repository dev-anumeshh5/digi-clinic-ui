import type { Metadata } from "next";
import "./globals.css";
import { AppProviders } from "@/providers/app-providers";
import { Toaster } from "sonner";

export const metadata: Metadata = {
  title: {
    default: "Digi Clinic",
    template: "%s | Digi Clinic",
  },
  description: "Scalable hospital management workspace for Digi Clinic.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className="h-full antialiased">
      <body className="min-h-full bg-background text-foreground">
        <AppProviders>{children}</AppProviders>

        <Toaster position="top-right" richColors />
      </body>
    </html>
  );
}
