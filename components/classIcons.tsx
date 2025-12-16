
import React from 'react';

const SwordIcon: React.FC<React.SVGProps<SVGSVGElement>> = (props) => (
  <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" {...props}>
    <path d="M14.5 17.5 3 6l3-3 11.5 11.5"/>
    <path d="m21 21-9-9"/>
    <path d="m15 12-3 3"/>
    <path d="M9.5 17.5 4 22"/>
  </svg>
);

const StaffIcon: React.FC<React.SVGProps<SVGSVGElement>> = (props) => (
  <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" {...props}>
    <path d="M14.5 2H18a2 2 0 0 1 2 2v2a2 2 0 0 1-2 2h-1.5"/>
    <path d="M6 22v-4"/>
    <path d="M9.5 2h-3a2 2 0 0 0-2 2v2a2 2 0 0 0 2 2h1.5"/>
    <path d="m12 18 3.5-16"/>
  </svg>
);

const DaggerIcon: React.FC<React.SVGProps<SVGSVGElement>> = (props) => (
  <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" {...props}>
    <path d="M14.5 17.5 3 6l3-3 11.5 11.5"/>
    <path d="M13 19l6-6"/>
    <path d="M16 16l4 4"/>
  </svg>
);

const BowIcon: React.FC<React.SVGProps<SVGSVGElement>> = (props) => (
  <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" {...props}>
    <path d="M3 21c3-3 6-3 9 0"/>
    <path d="M21 3c-3 3-6 3-9 0"/>
    <path d="m12 12 9-9"/>
    <path d="m3 21 9-9"/>
  </svg>
);

const ShieldIcon: React.FC<React.SVGProps<SVGSVGElement>> = (props) => (
  <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" {...props}>
    <path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10"/>
  </svg>
);

const FeatherIcon: React.FC<React.SVGProps<SVGSVGElement>> = (props) => (
  <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" {...props}>
    <path d="M20.24 12.24a6 6 0 0 0-8.49-8.49L5 10.5V19h8.5z"/>
    <path d="M16 8 2 22"/>
    <path d="M17.5 15H9"/>
  </svg>
);

const classIconMap: { [key: string]: React.FC<React.SVGProps<SVGSVGElement>> } = {
  warrior: SwordIcon,
  fighter: SwordIcon,
  mage: StaffIcon,
  wizard: StaffIcon,
  sorcerer: StaffIcon,
  rogue: DaggerIcon,
  thief: DaggerIcon,
  assassin: DaggerIcon,
  ranger: BowIcon,
  hunter: BowIcon,
  cleric: ShieldIcon,
  paladin: ShieldIcon,
  bard: FeatherIcon,
  minstrel: FeatherIcon,
};

export const getClassIcon = (className: string): React.FC<React.SVGProps<SVGSVGElement>> => {
  const lowerClassName = className.toLowerCase();
  return classIconMap[lowerClassName] || SwordIcon; // Default to SwordIcon
};
