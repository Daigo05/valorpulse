import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Swords, Shield, BrainCircuit, Target } from 'lucide-react';
import { AnimatedSection } from './animated-section';

const features = [
  {
    icon: <Swords className="h-10 w-10 text-primary" />,
    title: 'Precise Gunplay',
    description: 'Hypernatural, high-fidelity gunplay with a diverse arsenal of weapons.',
  },
  {
    icon: <Shield className="h-10 w-10 text-primary" />,
    title: 'Agent Abilities',
    description: 'More than guns and bullets, you’ll choose an Agent armed with adaptive, swift, and lethal abilities.',
  },
  {
    icon: <BrainCircuit className="h-10 w-10 text-primary" />,
    title: 'Tactical Gameplay',
    description: 'Creativity is your greatest weapon. Adapt to new situations and outwit your opponents.',
  },
  {
    icon: <Target className="h-10 w-10 text-primary" />,
    title: 'Competitive Stages',
    description: 'Fight for glory on a global competitive stage, from local tournaments to international championships.',
  },
];

export function GameplayFeatures() {
  return (
    <AnimatedSection className="py-20 lg:py-32 bg-card">
      <div className="container mx-auto px-4">
        <h2 className="text-4xl md:text-5xl font-bold text-center mb-12">Gameplay Features</h2>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
          {features.map((feature, index) => (
            <Card key={index} className="bg-background border-border/50 text-center p-6 transition-all duration-300 hover:border-primary hover:shadow-lg hover:shadow-primary/20 hover:-translate-y-2">
              <div className="flex justify-center mb-4">
                {feature.icon}
              </div>
              <CardHeader className="p-0">
                <CardTitle className="text-2xl mb-2 text-foreground">{feature.title}</CardTitle>
              </CardHeader>
              <CardContent className="p-0">
                <p className="text-muted-foreground">{feature.description}</p>
              </CardContent>
            </Card>
          ))}
        </div>
      </div>
    </AnimatedSection>
  );
}
