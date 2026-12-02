import React from 'react';
import { ProgramDetailLayout } from '@/components/rainbow-planet/ProgramDetailLayout';

export const WhyRainbowPlanetPage: React.FC = () => (
  <ProgramDetailLayout
    title="Why Rainbow Planet?"
    eyebrow="Educational Benefits"
    subtitle="“I am special, You are special, We are special together”"
    description="Children love to learn Rainbow Planet songs—to sing, dance, and act with them. The Rainbow Planet Workshop helps children discover that they can create meaningful songs of their own."
    image="jim-at-maui.gif"
    imageAlt="Jim Valley at Maui school workshop"
    highlights={[
      'Creativity & Songwriting: Students turn their own poems and ideas into original songs.',
      'Friendship & Self-Esteem: Singing Rainbow Planet songs sends the message that every child can make a positive difference.',
      'Cultural Diversity & Global Awareness: Songs inspired by children across 20 countries.',
      'Environmental Awareness & Ecology: Celebrating stewardship of our shared planet.',
      'Music, Movement & Sign Language: Infectious energy uniting art, dance, and literacy.',
    ]}
  />
);
