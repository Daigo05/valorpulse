import { HeroSection } from '@/components/landing/hero-section';
import { AgentShowcase } from '@/components/landing/agent-showcase';
import { GameplayFeatures } from '@/components/landing/gameplay-features';
import { CommunityHighlights } from '@/components/landing/community-highlights';
import { PlaySuggestion } from '@/components/landing/play-suggestion';
import { Footer } from '@/components/landing/footer';

export default function Home() {
  return (
    <main className="flex-1">
      <HeroSection />
      <AgentShowcase />
      <GameplayFeatures />
      <CommunityHighlights />
      <PlaySuggestion />
      <Footer />
    </main>
  );
}
