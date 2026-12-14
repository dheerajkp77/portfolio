import { ConstellationCanvas } from "@/components/ConstellationCanvas";
import { CommandPalette } from "@/components/CommandPalette";
import { StatusHeader } from "@/components/StatusHeader";
import { SpatialDock } from "@/components/SpatialDock";
import { HeroStudio } from "@/components/HeroStudio";
import { InteractiveProjectDeck } from "@/components/InteractiveProjectDeck";
import { InteractiveGanttDemo } from "@/components/InteractiveGanttDemo";
import { InteractiveSkillGraph } from "@/components/InteractiveSkillGraph";
import { CareerAndCardSection } from "@/components/CareerAndCardSection";
import { Footer } from "@/components/Footer";

export default function HomePage() {
  return (
    <div className="relative flex min-h-screen flex-col">
      <ConstellationCanvas />
      <CommandPalette />
      <StatusHeader />
      <main className="flex-1">
        <HeroStudio />
        <InteractiveProjectDeck />
        <InteractiveGanttDemo />
        <InteractiveSkillGraph />
        <CareerAndCardSection />
      </main>
      <Footer />
      <SpatialDock />
    </div>
  );
}
