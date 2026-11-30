import { notFound } from "next/navigation";
import SitePage from "@/components/SitePage";
import { getDictionary, isLocale } from "@/lib/i18n";

export default async function LocaleHome({ params }: PageProps<"/[locale]">) {
  const { locale } = await params;
  if (!isLocale(locale)) notFound();

  return <SitePage d={getDictionary(locale)} />;
}
