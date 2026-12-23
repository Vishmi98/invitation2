import AuthNavbar from "@/modules/auth/ui/AuthNavbar";
import HomeBackground from "./HomeBackground";
import HomeFooter from "./HomeFooter";
import HomeHeader from "./HomeHeader";
import TemplateGrid from "./TemplateGrid";
import { UnlockDialog } from "./UnlockDialog";

export default function HomePage() {
  return (
    <div className="relative min-h-dvh overflow-hidden bg-[#faf6ee] font-serif text-[#3f3a33]">
      <HomeBackground />
      <AuthNavbar />
      <HomeHeader />
      <TemplateGrid />
      <UnlockDialog />
      <HomeFooter />
    </div>
  );
}
