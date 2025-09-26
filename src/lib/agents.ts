export type Agent = {
  name: string;
  role: 'Duelist' | 'Controller' | 'Initiator' | 'Sentinel';
  description: string;
  image: string; // id from placeholder-images.json
};

export const agents: Agent[] = [
  {
    name: 'Jett',
    role: 'Duelist',
    description: 'Agile and evasive, Jett excels at outmaneuvering opponents and taking risks.',
    image: 'agent-jett',
  },
  {
    name: 'Phoenix',
    role: 'Duelist',
    description: 'Phoenix shines with his star power, bringing a flash and flare to the fight.',
    image: 'agent-phoenix',
  },
  {
    name: 'Sage',
    role: 'Sentinel',
    description: 'The bastion of her team, Sage provides safety for herself and her allies.',
    image: 'agent-sage',
  },
  {
    name: 'Omen',
    role: 'Controller',
    description: 'A phantom of a memory, Omen hunts in the shadows, striking with paranoia.',
    image: 'agent-omen',
  },
  {
    name: 'Cypher',
    role: 'Sentinel',
    description: 'The one-man surveillance network, Cypher traps and reveals enemy movements.',
    image: 'agent-cypher',
  },
  {
    name: 'Sova',
    role: 'Initiator',
    description: 'Sova tracks, finds, and eliminates enemies with ruthless efficiency and precision.',
    image: 'agent-sova',
  },
];
