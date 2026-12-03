import SitePage from "@/components/SitePage";
import { getDictionary } from "@/lib/i18n";

export default function Home() {
  return <SitePage d={getDictionary("zh")} />;
}
