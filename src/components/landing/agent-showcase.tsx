import Image from 'next/image';
import { agents } from '@/lib/agents';
import { PlaceHolderImages } from '@/lib/placeholder-images';
import { Badge } from '@/components/ui/badge';
import { AnimatedSection } from './animated-section';

export function AgentShowcase() {
  const imageMap = new Map(PlaceHolderImages.map(img => [img.id, img]));

  return (
    <AnimatedSection className="py-20 lg:py-32">
      <div className="container mx-auto px-4">
        <h2 className="text-4xl md:text-5xl font-bold text-center mb-12">Meet the Agents</h2>
        <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-6 gap-4 md:gap-6">
          {agents.map((agent) => {
            const agentImage = imageMap.get(agent.image);
            return (
              <div key={agent.name} className="group relative overflow-hidden rounded-lg shadow-lg aspect-[2/3]">
                {agentImage && (
                  <Image
                    src={agentImage.imageUrl}
                    alt={`Image of ${agent.name}`}
                    fill
                    className="object-cover transition-transform duration-500 group-hover:scale-110"
                    data-ai-hint={agentImage.imageHint}
                    sizes="(max-width: 640px) 50vw, (max-width: 768px) 33vw, 16vw"
                  />
                )}
                <div className="absolute inset-0 bg-gradient-to-t from-black/80 to-transparent"></div>
                <div className="absolute inset-0 flex flex-col justify-end p-4 transition-all duration-300">
                   <div className="translate-y-10 group-hover:translate-y-0 transition-transform duration-500 ease-in-out">
                     <h3 className="text-xl lg:text-2xl font-bold text-white mb-1">{agent.name}</h3>
                     <Badge variant='secondary' className="bg-primary/80 text-primary-foreground border-transparent mb-2 text-xs">
                       {agent.role}
                     </Badge>
                     <p className="text-white/80 text-xs sm:text-sm opacity-0 group-hover:opacity-100 transition-opacity duration-300 delay-200">{agent.description}</p>
                   </div>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </AnimatedSection>
  );
}
