import React, { useEffect } from 'react';
import { MainHeader } from './MainHeader';
import { RainbowHeader } from './RainbowHeader';
import { Footer } from './Footer';

interface PageContainerProps {
  title: string;
  description?: string;
  rainbow?: boolean;
  children: React.ReactNode;
}

export const PageContainer: React.FC<PageContainerProps> = ({
  title,
  description,
  rainbow = false,
  children,
}) => {
  useEffect(() => {
    document.title = `${title} | Jim Valley`;
    if (description) {
      const meta = document.querySelector('meta[name="description"]');
      if (meta) meta.setAttribute('content', description);
    }
    window.scrollTo({ top: 0, behavior: 'instant' });
  }, [title, description]);

  return (
    <div className="min-h-screen flex flex-col bg-[#F4EFDF] text-[#29251F] paper-texture">
      <MainHeader />
      {rainbow && <RainbowHeader />}
      <main className="flex-1">{children}</main>
      <Footer />
    </div>
  );
};
