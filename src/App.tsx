import { MotionConfig } from 'motion/react';
import { Analytics } from '@vercel/analytics/react';
import { AntigravityBackdrop } from './components/FloatingElements';
import { Navbar } from './components/Navbar';
import { Hero } from './components/Hero';
import { BoardsStrip } from './components/BoardsStrip';
import { EduverseBento } from './components/EduverseBento';
import { MethodStickyStack } from './components/MethodStickyStack';
import { PhoniverseSection } from './components/PhoniverseSection';
import { TrustAndFaq } from './components/TrustAndFaq';
import { DemoBookingSection } from './components/DemoBookingSection';
import { Footer } from './components/Footer';

export function App() {
  return (
    <MotionConfig reducedMotion="user">
      <div className="relative min-h-screen overflow-x-clip text-[#1E2656]">
        <AntigravityBackdrop />
        <Navbar />
        <main>
          <Hero />
          <BoardsStrip />
          <EduverseBento />
          <MethodStickyStack />
          <PhoniverseSection />
          <TrustAndFaq />
          <DemoBookingSection />
        </main>
        <Footer />
      </div>
      <Analytics />
    </MotionConfig>
  );
}

export default App;
