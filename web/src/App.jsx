import { useState } from 'react';
import { scenarios } from './data/content.js';
import {  FinalCtaSection, SiteFooter } from './components/AppPromotionSections.jsx';
import Hero from './components/Hero.jsx';
import { HowItWorksSection } from './components/JourneySections.jsx';
import PrototypeGallery from './components/PrototypeGallery.jsx';
import {  PillarsSection, ProblemSection, TeamSection } from './components/ProblemAndFeatures.jsx';
import RoadSafetyShowcase from './components/RoadSafetyShowcase.jsx';
import SiteHeader from './components/SiteHeader.jsx';

export default function App() {
  const [activeScenario, setActiveScenario] = useState(scenarios[0]);

  function chooseScenario(scenario) {
    setActiveScenario(scenario ?? scenarios[0]);
  }

  return (
    <>
      <SiteHeader />
      <main id="main">
        <Hero />
        <RoadSafetyShowcase activeScenario={activeScenario} onSelectScenario={chooseScenario} />
        <ProblemSection />
        <PillarsSection />
        <HowItWorksSection />
        <PrototypeGallery />
        <TeamSection />
        <FinalCtaSection />
      </main>
      <SiteFooter />
    </>
  );
}
