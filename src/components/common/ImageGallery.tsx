import React, { useState } from 'react';
import { ZoomIn } from 'lucide-react';
import { ResponsiveImage } from './ResponsiveImage';
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
} from '@/components/ui/dialog';

export interface GalleryItem {
  image: string;
  title: string;
  caption?: string;
}

export const ImageGallery: React.FC<{
  items: GalleryItem[];
  columns?: 2 | 3 | 4;
}> = ({ items, columns = 3 }) => {
  const [selected, setSelected] = useState<GalleryItem | null>(null);

  const gridClass = {
    2: 'grid-cols-1 sm:grid-cols-2',
    3: 'grid-cols-1 sm:grid-cols-2 lg:grid-cols-3',
    4: 'grid-cols-1 sm:grid-cols-2 lg:grid-cols-4',
  }[columns];

  return (
    <>
      <div className={`grid ${gridClass} gap-5`}>
        {items.map((item, i) => (
          <button
            key={`${item.image}-${i}`}
            type="button"
            onClick={() => setSelected(item)}
            className="group relative overflow-hidden rounded-xl border border-[#DCD3BE] bg-[#FCFAF3] text-left shadow-sm transition-all hover:shadow-md hover:border-[#174B55] cursor-pointer"
          >
            <div className="aspect-[4/3] w-full overflow-hidden bg-[#F4EFDF] p-2">
              <ResponsiveImage
                assetKey={item.image}
                alt={item.title}
                fit="contain"
                className="h-full w-full"
                imgClassName="transition-transform duration-300 group-hover:scale-105"
              />
            </div>
            <div className="flex items-center justify-between gap-2 p-3.5">
              <div>
                <p className="font-serif text-sm font-semibold text-[#174B55] line-clamp-1">
                  {item.title}
                </p>
                {item.caption && (
                  <p className="text-xs text-[#746E63] line-clamp-1 mt-0.5">{item.caption}</p>
                )}
              </div>
              <ZoomIn className="h-4 w-4 shrink-0 text-[#C68A22]" />
            </div>
          </button>
        ))}
      </div>

      <Dialog open={!!selected} onOpenChange={(open) => !open && setSelected(null)}>
        <DialogContent className="max-w-3xl">
          {selected && (
            <>
              <DialogHeader>
                <DialogTitle>{selected.title}</DialogTitle>
              </DialogHeader>
              <div className="overflow-hidden rounded-lg border border-[#DCD3BE] bg-[#F4EFDF]">
                <ResponsiveImage
                  assetKey={selected.image}
                  alt={selected.title}
                  imgClassName="max-h-[70vh] w-full object-contain"
                />
              </div>
              {selected.caption && (
                <p className="text-sm text-[#746E63]">{selected.caption}</p>
              )}
            </>
          )}
        </DialogContent>
      </Dialog>
    </>
  );
};
