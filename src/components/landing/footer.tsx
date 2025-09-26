import { RiotGamesLogo } from './riot-games-logo';
import { ValorantLogo } from './valorant-logo';
import { Twitter, Youtube, Instagram, Facebook } from 'lucide-react';

const socialLinks = [
  { icon: <Twitter />, href: '#', name: 'Twitter' },
  { icon: <Youtube />, href: '#', name: 'YouTube' },
  { icon: <Instagram />, href: '#', name: 'Instagram' },
  { icon: <Facebook />, href: '#', name: 'Facebook' },
];

const footerLinks = [
  { label: 'Privacy Notice', href: '#' },
  { label: 'Terms of Service', href: '#' },
  { label: 'Cookie Preferences', href: '#' },
];

export function Footer() {
  return (
    <footer className="bg-black text-muted-foreground py-12">
      <div className="container mx-auto px-4">
        <div className="flex flex-col md:flex-row items-center justify-between gap-8">
          <div className="flex items-center gap-4">
            <RiotGamesLogo className="h-8 w-auto" />
            <div className="w-px h-8 bg-border"></div>
            <ValorantLogo className="h-6 w-auto" />
          </div>
          <div className="flex gap-4">
            {socialLinks.map((link) => (
              <a
                key={link.name}
                href={link.href}
                aria-label={link.name}
                className="p-2 rounded-full bg-secondary hover:bg-primary hover:text-primary-foreground transition-colors"
              >
                {link.icon}
              </a>
            ))}
          </div>
        </div>
        <div className="mt-8 pt-8 border-t border-border flex flex-col sm:flex-row items-center justify-between gap-4">
          <p className="text-xs text-center sm:text-left">
            &copy; {new Date().getFullYear()} Riot Games, Inc. Riot Games, Valorant, and any associated logos are trademarks, service marks, and/or registered trademarks of Riot Games, Inc.
          </p>
          <nav className="flex gap-4 text-xs">
            {footerLinks.map((link) => (
              <a key={link.label} href={link.href} className="hover:text-foreground transition-colors">
                {link.label}
              </a>
            ))}
          </nav>
        </div>
      </div>
    </footer>
  );
}
