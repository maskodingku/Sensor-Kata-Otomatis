import { useState } from 'react';
import Navbar from './components/Navbar';
import HeroSection from './components/HeroSection';
import FeaturesSection from './components/FeaturesSection';
import WorkflowSection from './components/WorkflowSection';
import ScreenshotGallery from './components/ScreenshotGallery';
import LightboxModal from './components/LightboxModal';
import PresetsAndPrivacySection from './components/PresetsAndPrivacySection';
import InstallGuideSection from './components/InstallGuideSection';
import FaqSection from './components/FaqSection';
import ChangelogSection from './components/ChangelogSection';
import Footer from './components/Footer';

export default function App() {
  const [selectedScreenshot, setSelectedScreenshot] = useState(null);

  return (
    <div className="min-h-screen bg-slate-950 text-slate-100">
      <Navbar />
      <main>
        <HeroSection />
        <FeaturesSection />
        <WorkflowSection />
        <ScreenshotGallery onSelectScreenshot={setSelectedScreenshot} />
        <PresetsAndPrivacySection />
        <InstallGuideSection />
        <FaqSection />
        <ChangelogSection />
      </main>
      <Footer />
      <LightboxModal
        activeIndex={selectedScreenshot}
        onClose={() => setSelectedScreenshot(null)}
        onNavigate={setSelectedScreenshot}
      />
    </div>
  );
}
