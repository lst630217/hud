import type { Viewport } from "next";
import "../../globals.css";
import { buildMetadata } from "@/lib/i18n/metadata";
import { IntlShell } from "../shell";

/** 중국어 페이지. 틀은 ../shell.tsx 에 있습니다. */
export const metadata = buildMetadata("zh");

export const viewport: Viewport = {
  themeColor: "#07070a",
  colorScheme: "dark",
};

export default function Layout({ children }: LayoutProps<"/zh">) {
  return <IntlShell locale="zh">{children}</IntlShell>;
}
