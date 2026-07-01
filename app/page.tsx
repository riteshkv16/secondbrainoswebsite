import { Nav } from "@/components/Nav";
import { Hero } from "@/components/Hero";
import { Problem } from "@/components/Problem";
import { Founder } from "@/components/Founder";
import { SystemStack } from "@/components/SystemStack";
import { Process } from "@/components/Process";
import { Offer } from "@/components/Offer";
import { Objections } from "@/components/Objections";
import { FinalCTA } from "@/components/FinalCTA";
import { Footer } from "@/components/Footer";

export default function Home() {
  return (
    <>
      <Nav />
      <main>
        <Hero />
        <Problem />
        <Founder />
        <SystemStack />
        <Process />
        <Offer />
        <Objections />
        <FinalCTA />
      </main>
      <Footer />
    </>
  );
}
