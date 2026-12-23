'use client';

import { useState, useEffect } from 'react';
import {
  Menu,
  X,
  Home,
  Rocket,
  ShieldCheck,
  Cpu,
  Layers,
  Briefcase,
  Lightbulb,
  GraduationCap,
  Award,
} from 'lucide-react';
import { Button } from '@/components/ui/button';
import { cn } from '@/lib/utils';
import { useFocus } from '@/lib/focus-context';

const SECTIONS = [
  { id: 'hero', label: 'Top', icon: Home, requiresExpand: false },
  { id: 'live-products', label: 'Live Products', icon: Rocket, requiresExpand: true },
  { id: 'case-studies', label: 'Case Studies', icon: ShieldCheck, requiresExpand: true },
  { id: 'tech-arsenal', label: 'Tech Arsenal', icon: Cpu, requiresExpand: true },
  { id: 'projects', label: 'Projects', icon: Layers, requiresExpand: true },
  { id: 'experience', label: 'Experience', icon: Briefcase, requiresExpand: true },
  { id: 'consulting', label: 'Consulting', icon: Lightbulb, requiresExpand: true },
  { id: 'education', label: 'Education', icon: GraduationCap, requiresExpand: true },
  { id: 'awards', label: 'Awards', icon: Award, requiresExpand: true },
];

export function FloatingNav() {
  const [isOpen, setIsOpen] = useState(false);
  const [isMounted, setIsMounted] = useState(false);
  const { expanded, selectAll } = useFocus();

  useEffect(() => {
    setIsMounted(true);
  }, []);

  const performScroll = (id: string) => {
    const element = document.getElementById(id);
    if (!element) return;
    const headerOffset = 96;
    const elementPosition = element.getBoundingClientRect().top;
    const offsetPosition = elementPosition + window.pageYOffset - headerOffset;
    window.scrollTo({
      top: Math.max(0, offsetPosition),
      behavior: 'smooth',
    });
  };

  const scrollToSection = (id: string, requiresExpand: boolean) => {
    if (!isMounted) return;
    setIsOpen(false);

    if (requiresExpand && !expanded) {
      selectAll();
      setTimeout(() => {
        requestAnimationFrame(() => performScroll(id));
      }, 90);
      return;
    }

    performScroll(id);
  };

  if (!isMounted || !expanded) {
    return null;
  }

  return (
    <div className="fixed bottom-6 right-5 z-40">
      <div className="relative">
        <div
          className={cn(
            'absolute bottom-16 right-0 w-52 bg-background/95 backdrop-blur-md border border-white/15 rounded-xl shadow-2xl py-2 transition-all duration-200 ease-out',
            isOpen ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-3 pointer-events-none'
          )}
        >
          <p className="px-3 pb-1.5 text-[10px] font-semibold uppercase tracking-wider text-muted-foreground">
            Quick Jump
          </p>
          <ul className="space-y-0.5">
            {SECTIONS.map((section) => (
              <li key={section.id}>
                <Button
                  type="button"
                  variant="ghost"
                  size="sm"
                  className="w-full justify-start px-3 py-1.5 h-8 text-xs font-medium hover:text-primary cursor-pointer"
                  onClick={() => scrollToSection(section.id, section.requiresExpand)}
                >
                  <section.icon className="mr-2.5 h-3.5 w-3.5 text-primary/80" />
                  {section.label}
                </Button>
              </li>
            ))}
          </ul>
        </div>
        <Button
          type="button"
          variant="outline"
          size="icon"
          aria-label="Quick section navigation"
          className="rounded-full h-14 w-14 shadow-lg flex items-center justify-center relative z-10 bg-background/90 backdrop-blur-sm border-primary/30 hover:border-primary transition-colors cursor-pointer"
          onClick={() => setIsOpen(!isOpen)}
        >
          {isOpen ? <X className="h-6 w-6" /> : <Menu className="h-6 w-6" />}
          <span className="sr-only">Toggle Navigation</span>
        </Button>
      </div>
    </div>
  );
}
