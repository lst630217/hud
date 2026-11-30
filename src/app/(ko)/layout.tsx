import type { Viewport } from "next";
import "../globals.css";
import { fontClass } from "@/lib/fonts";
import { buildMetadata } from "@/lib/i18n/metadata";

export const metadata = buildMetadata("ko");

export const viewport: Viewport = {
  themeColor: "#07070a",
  colorScheme: "dark",
};

export default function KoLayout({ children }: LayoutProps<"/">) {
  return (
    <html lang="ko" className={fontClass}>
      <body className="min-h-dvh">{children}</body>
    </html>
  );
}
