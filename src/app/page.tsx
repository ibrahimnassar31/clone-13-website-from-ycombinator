import Navigation from "@/components/sections/navigation";
import HeroSection from "@/components/sections/hero";
import RoleTypesSection from "@/components/sections/role-types";
import ActionButtons from "@/components/sections/action-buttons";
import GoldenRules from "@/components/sections/golden-rules";
import StartSomethingBeautiful from "@/components/sections/start-something-beautiful";
import JourneySteps from "@/components/sections/journey-steps";
import CallToAction from "@/components/sections/call-to-action";
import FounderQuote from "@/components/sections/founder-quote";
import Footer from "@/components/sections/footer";

export default function HomePage() {
  return (
    <main className="min-h-screen">
      <Navigation />
      <HeroSection />
      <RoleTypesSection />
      <ActionButtons />
      <GoldenRules />
      <StartSomethingBeautiful />
      <JourneySteps />
      <CallToAction />
      <FounderQuote />
      <Footer />
    </main>
  );
}