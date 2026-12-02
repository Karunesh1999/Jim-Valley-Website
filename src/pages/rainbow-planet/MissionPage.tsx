import React from 'react';
import { ProgramDetailLayout } from '@/components/rainbow-planet/ProgramDetailLayout';

export const MissionPage: React.FC = () => (
  <ProgramDetailLayout
    title="Rainbow Planet Mission"
    eyebrow="Educational Philosophy"
    subtitle="Integrating Language, Music & Movement"
    description="Rainbow Planet exists to bring the joy and magic of music to children everywhere—helping build communities of happy learners who recognize each other’s value."
    image="workshop.jpg"
    imageAlt="Rainbow Planet school workshop"
    highlights={[
      'Integrate language, music, and movement.',
      'Help build a community of happy learners who see each other’s value.',
      'Cultivate cooperation, kindness, and character development.',
      'Promote understanding and appreciation of diversity, nature, and ecology.',
      'Inspire children to create their own songs, stories, and poems.',
      'Celebrate lifelong learning.',
    ]}
  />
);
